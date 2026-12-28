require("dotenv").config();
const express = require("express");
const multer = require("multer");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const Razorpay = require("razorpay");
const { renderBlogList } = require("./blog-views");
const { renderBlogPost, slugify } = require("./blog-post-template");
const startKeepAlive = require("./utils/keepAlive");

const app = express();
// Behind Render's proxy: trust X-Forwarded-For so req.ip is the real visitor
// IP (the order rate limiter keys on it; without this, all visitors share one bucket).
app.set("trust proxy", 1);
const PORT = process.env.PORT || 4000;
const API_KEY = process.env.FRAMECAPE_API_KEY || "REPLACE_WITH_YOUR_OWN_SECRET";

// ── Persistent data directory ───────────────────────────────────────────────
// Locally: defaults to this server/ folder (no change to current behaviour).
// On production with a persistent disk (e.g. Render Disk mounted at /data):
//   Set DATA_DIR=/data in your environment variables.
//   Files written there survive redeploys. The server will seed from
//   server/seeds/ on first run if the data files don't yet exist.
const DATA_DIR = process.env.DATA_DIR
  ? path.resolve(process.env.DATA_DIR)
  : __dirname;

const SEEDS_DIR  = path.join(__dirname, 'seeds');
const DB_FILE    = path.join(DATA_DIR, 'interns.json');
const BLOG_DB_FILE = path.join(DATA_DIR, 'blogs.json');
const PAYMENTS_FILE = path.join(DATA_DIR, 'payments.json');
const CERT_DIR   = path.join(DATA_DIR, 'uploads', 'certificates');

// ── Razorpay (internship program fee) ────────────────────────────────────────
// Keys come only from environment variables — never hard-code them.
// Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env locally / on Render.
const INTERNSHIP_FEE_PAISE = 50000; // ₹500, one-time program fee
const INTERNSHIP_CURRENCY = "INR";

// ── Razorpay order rate limit (in-memory, per IP, no new dependency) ───────
// At most 10 order creations per IP per 10 minutes, to stop order spam.
// Limits are overridable via env only so tests can use a short window;
// the defaults above are the production values — never lower them in prod.
// Stale entries are pruned on each check so the map cannot grow unboundedly.
const ORDER_RATE_LIMIT = Math.max(1, parseInt(process.env.RAZORPAY_ORDER_RATE_LIMIT || "10", 10) || 10);
const ORDER_RATE_WINDOW_MS = Math.max(1000, parseInt(process.env.RAZORPAY_ORDER_RATE_WINDOW_MS || String(10 * 60 * 1000), 10) || 10 * 60 * 1000);
const orderAttemptsByIp = new Map(); // ip -> array of attempt timestamps (ms)

// Returns true (and sends HTTP 429) when the IP is over the limit.
function orderRateLimited(req, res) {
  const ip = req.ip || "unknown";
  const now = Date.now();
  for (const [otherIp, times] of orderAttemptsByIp) {
    const fresh = times.filter((t) => now - t < ORDER_RATE_WINDOW_MS);
    if (fresh.length === 0) orderAttemptsByIp.delete(otherIp);
    else orderAttemptsByIp.set(otherIp, fresh);
  }
  const attempts = orderAttemptsByIp.get(ip) || [];
  if (attempts.length >= ORDER_RATE_LIMIT) {
    res.status(429).json({ error: "Too many payment attempts. Please try again later." });
    return true;
  }
  attempts.push(now);
  orderAttemptsByIp.set(ip, attempts);
  return false;
}

// ── Bootstrap data files ─────────────────────────────────────────────────────
function seedIfMissing(targetPath, seedName) {
  if (!fs.existsSync(targetPath)) {
    const seedPath = path.join(SEEDS_DIR, seedName);
    if (fs.existsSync(seedPath)) {
      fs.copyFileSync(seedPath, targetPath);
      console.log(`  Seeded ${seedName} from seeds/ (first run)`);
    } else {
      fs.writeFileSync(targetPath, '[]');
      console.log(`  Created empty ${seedName}`);
    }
  }
}

fs.mkdirSync(DATA_DIR,  { recursive: true });
fs.mkdirSync(CERT_DIR,  { recursive: true });
seedIfMissing(DB_FILE,      'interns.json');
seedIfMissing(BLOG_DB_FILE, 'blogs.json');

app.use(cors());
app.use(express.json());
app.use("/certificates", express.static(CERT_DIR)); // public PDF viewing
app.use(express.static(path.join(__dirname, "../docs"), { extensions: ['html'] })); // Serve frontend at root

app.get("/health", (req, res) => {
  res.status(200).json({ ok: true, timestamp: new Date().toISOString() });
});

// ---------- helpers ----------
function readInterns() {
  return JSON.parse(fs.readFileSync(DB_FILE, "utf-8"));
}
function writeInterns(list) {
  fs.writeFileSync(DB_FILE, JSON.stringify(list, null, 2));
}
function readBlogs() {
  return JSON.parse(fs.readFileSync(BLOG_DB_FILE, "utf-8"));
}
function writeBlogs(list) {
  fs.writeFileSync(BLOG_DB_FILE, JSON.stringify(list, null, 2));
}
// Verified Razorpay payments for the internship program fee.
// Created lazily on first verified payment; never committed to git.
function readPayments() {
  if (!fs.existsSync(PAYMENTS_FILE)) return [];
  return JSON.parse(fs.readFileSync(PAYMENTS_FILE, "utf-8"));
}
function writePayments(list) {
  fs.writeFileSync(PAYMENTS_FILE, JSON.stringify(list, null, 2));
}

// only Jeeva, via Postman with the API key, can create/delete entries
function requireApiKey(req, res, next) {
  const key = req.header("x-api-key");
  if (!key || key !== API_KEY) {
    return res.status(401).json({ error: "Invalid or missing x-api-key header." });
  }
  next();
}

// certificate PDF upload — stored under a random filename so URLs can't be guessed
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, CERT_DIR),
  filename: (req, file, cb) => {
    const id = crypto.randomBytes(8).toString("hex");
    cb(null, `${id}${path.extname(file.originalname) || ".pdf"}`);
  },
});
const upload = multer({
  storage,
  limits: { fileSize: 8 * 1024 * 1024 }, // 8MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      return cb(new Error("Only PDF files are accepted for certificates."));
    }
    cb(null, true);
  },
});

// ---------- public routes ----------

// GET /api/interns  — full list, or filtered with ?q=name-or-certid
app.get("/api/interns", (req, res) => {
  const list = readInterns();
  const q = (req.query.q || "").trim().toLowerCase();
  if (!q) return res.json(list);
  const filtered = list.filter(
    (i) => i.name.toLowerCase().includes(q) || i.certId.toLowerCase().includes(q)
  );
  res.json(filtered);
});

// GET /api/interns/:certId — single-record verification lookup
app.get("/api/interns/:certId", (req, res) => {
  const list = readInterns();
  const record = list.find(
    (i) => i.certId.toLowerCase() === req.params.certId.toLowerCase()
  );
  if (!record) return res.status(404).json({ error: "No certificate found with that ID." });
  res.json(record);
});


// ---------- public blog HTML routes ----------

app.get("/blog", (req, res) => {
  const blogs = readBlogs().sort((a, b) => new Date(b.date) - new Date(a.date));
  const page = parseInt(req.query.page) || 1;
  const limit = 9;
  
  const featured = blogs.length > 0 ? blogs[0] : null;
  const remaining = blogs.length > 1 ? blogs.slice(1) : [];
  
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginated = remaining.slice(startIndex, endIndex);
  
  const html = renderBlogList(featured, paginated);
  res.send(html);
});

app.get("/sitemap-blog.xml", (req, res) => {
  const baseUrl = 'https://framecape.com';
  const blogs = readBlogs();
  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
  xml += `  <url>\n`;
  xml += `    <loc>${baseUrl}/blog</loc>\n`;
  xml += `    <changefreq>weekly</changefreq>\n`;
  xml += `    <priority>0.9</priority>\n`;
  xml += `  </url>\n`;
  blogs.forEach(post => {
    if (post.slug) {
      xml += `  <url>\n`;
      xml += `    <loc>${baseUrl}/blog/${post.slug}</loc>\n`;
      xml += `    <lastmod>${post.date ? post.date.slice(0, 10) : new Date().toISOString().slice(0, 10)}</lastmod>\n`;
      xml += `    <changefreq>monthly</changefreq>\n`;
      xml += `    <priority>0.8</priority>\n`;
      xml += `  </url>\n`;
    }
  });
  xml += `</urlset>`;
  res.set('Content-Type', 'text/xml');
  res.send(xml);
});

// GET /blog/:slug — full article page
app.get("/blog/:slug", (req, res) => {
  const blogs = readBlogs();
  const post = blogs.find(b => b.slug === req.params.slug);
  if (!post) {
    return res.status(404).send(`<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8"><title>Post Not Found | Framecape Blog</title><link rel="stylesheet" href="/style.css"></head><body style="display:flex;align-items:center;justify-content:center;min-height:100vh;font-family:Inter,sans-serif;"><div style="text-align:center;"><p style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#A39E96;margin-bottom:16px;">404</p><h1 style="font-family:'Playfair Display',serif;font-size:clamp(28px,5vw,42px);">Post not found.</h1><a href="/blog" style="display:inline-block;margin-top:24px;color:#E8362A;">← Back to blog</a></div></body></html>`);
  }
  const allBlogs = readBlogs().sort((a, b) => new Date(b.date) - new Date(a.date));
  const html = renderBlogPost(post, allBlogs);
  res.send(html);
});


// ---------- JSON API (public) ----------

app.get("/api/blog", (req, res) => {
  const list = readBlogs().sort((a, b) => new Date(b.date) - new Date(a.date));
  res.json(list);
});

// ---------- Razorpay checkout (internship program fee, fixed ₹500) ----------

function razorpayNotConfigured(res) {
  return res.status(500).json({ error: "Razorpay is not configured yet." });
}

// GET /api/razorpay/key — publishable key id for checkout.js (safe to expose)
app.get("/api/razorpay/key", (req, res) => {
  const keyId = process.env.RAZORPAY_KEY_ID;
  if (!keyId) return razorpayNotConfigured(res);
  res.json({ keyId });
});

// POST /api/razorpay/order — creates a Razorpay order for the fixed ₹500 fee.
// The amount is always fixed server-side; no amount is accepted from the client.
app.post("/api/razorpay/order", async (req, res) => {
  if (orderRateLimited(req, res)) return;
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!keyId || !keySecret) return razorpayNotConfigured(res);
  try {
    const rzp = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await rzp.orders.create({
      amount: INTERNSHIP_FEE_PAISE,
      currency: INTERNSHIP_CURRENCY,
      receipt: `framecape-internship-${Date.now()}`,
    });
    res.json({
      orderId: order.id,
      amount: INTERNSHIP_FEE_PAISE,
      currency: INTERNSHIP_CURRENCY,
      keyId,
    });
  } catch (err) {
    console.error("Razorpay order creation failed:", err && err.message);
    res.status(500).json({ error: "Could not create a Razorpay order. Please try again." });
  }
});

// POST /api/razorpay/verify — verifies the HMAC-SHA256 payment signature,
// then confirms the payment with Razorpay (order, amount, currency, status).
// On a verified payment, records it in payments.json (DATA_DIR).
// Replays of an already-recorded payment return ok:true without a duplicate.
app.post("/api/razorpay/verify", async (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body || {};
  const keyId = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;
  if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature || !keyId || !keySecret) {
    return res.json({ ok: false });
  }
  // Timing-safe comparison of the hex digests (timingSafeEqual throws on
  // different lengths, so the length check comes first).
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${razorpay_order_id}|${razorpay_payment_id}`)
    .digest("hex");
  const expectedBuf = Buffer.from(expected, "utf8");
  const signatureBuf = Buffer.from(String(razorpay_signature), "utf8");
  if (
    expectedBuf.length !== signatureBuf.length ||
    !crypto.timingSafeEqual(expectedBuf, signatureBuf)
  ) {
    return res.json({ ok: false });
  }
  // Confirm the payment with Razorpay: right order, ₹500, INR, captured.
  // The signature alone proves Razorpay signed it; this proves the payment
  // is for this order at this amount and the money actually landed.
  try {
    const rzp = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const payment = await rzp.payments.fetch(razorpay_payment_id);
    if (
      payment.order_id !== razorpay_order_id ||
      payment.amount !== INTERNSHIP_FEE_PAISE ||
      payment.currency !== INTERNSHIP_CURRENCY ||
      payment.status !== "captured"
    ) {
      console.error("Razorpay payment verification failed: payment does not match the expected order, amount, currency or status.");
      return res.json({ ok: false });
    }
  } catch (err) {
    console.error("Razorpay payment fetch failed:", err && err.message);
    return res.json({ ok: false });
  }
  // Idempotent record: a replay returns ok:true without a duplicate entry.
  try {
    const list = readPayments();
    if (!list.some((p) => p.paymentId === razorpay_payment_id)) {
      list.push({
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        amount: INTERNSHIP_FEE_PAISE,
        currency: INTERNSHIP_CURRENCY,
        date: new Date().toISOString(),
      });
      writePayments(list);
    }
  } catch (err) {
    console.error("Could not record verified payment:", err && err.message);
  }
  res.json({ ok: true, paymentId: razorpay_payment_id });
});

// GET /api/blog/export — dump current blogs.json (protected)
// Use this before every git push to capture API-added posts.
// Copy the JSON → overwrite server/seeds/blogs.json → commit → push.
app.get("/api/blog/export", requireApiKey, (req, res) => {
  const list = readBlogs();
  res.setHeader('Content-Disposition', 'attachment; filename="blogs-export.json"');
  res.setHeader('Content-Type', 'application/json');
  res.send(JSON.stringify(list, null, 2));
});

// POST /api/blog/sync-seed — writes current runtime data back into seeds/
// so the NEXT fresh deploy will start with this dataset (protected).
// Call this from Postman after adding new posts, then git-commit seeds/blogs.json.
app.post("/api/blog/sync-seed", requireApiKey, (req, res) => {
  const list = readBlogs();
  const seedPath = path.join(__dirname, 'seeds', 'blogs.json');
  try {
    fs.mkdirSync(path.dirname(seedPath), { recursive: true });
    fs.writeFileSync(seedPath, JSON.stringify(list, null, 2));
    res.json({
      ok: true,
      message: `seeds/blogs.json updated with ${list.length} posts. Now commit server/seeds/blogs.json and push.`,
      posts: list.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


// ---------- protected routes (Postman + x-api-key) ----------

app.post("/api/interns", requireApiKey, upload.single("certificate"), (req, res) => {
  const { name, certId, duration, project } = req.body;

  if (!name || !certId || !duration) {
    return res.status(400).json({ error: "name, certId, and duration are required." });
  }

  const list = readInterns();
  const exists = list.some((i) => i.certId.toLowerCase() === certId.toLowerCase());
  if (exists) {
    return res.status(409).json({ error: `Certificate ID "${certId}" is already in use.` });
  }

  const record = {
    certId,
    name,
    duration,
    description: project || "",
    certificateUrl: req.file ? `/certificates/${req.file.filename}` : null,
    addedAt: new Date().toISOString(),
  };

  list.unshift(record); // newest first
  writeInterns(list);
  res.status(201).json(record);
});

app.put("/api/interns/:certId", requireApiKey, upload.single("certificate"), (req, res) => {
  const list = readInterns();
  const idx = list.findIndex(
    (i) => i.certId.toLowerCase() === req.params.certId.toLowerCase()
  );
  if (idx === -1) return res.status(404).json({ error: "No certificate found with that ID." });

  const { name, duration, project } = req.body;
  const record = list[idx];

  if (name) record.name = name;
  if (duration) record.duration = duration;
  if (project !== undefined) record.description = project;

  // if a new PDF was uploaded, replace the old file and delete the old one
  if (req.file) {
    if (record.certificateUrl) {
      const oldPath = path.join(CERT_DIR, path.basename(record.certificateUrl));
      fs.existsSync(oldPath) && fs.unlinkSync(oldPath);
    }
    record.certificateUrl = `/certificates/${req.file.filename}`;
  }

  record.updatedAt = new Date().toISOString();
  list[idx] = record;
  writeInterns(list);
  res.json(record);
});

app.delete("/api/interns/:certId", requireApiKey, (req, res) => {
  const list = readInterns();
  const idx = list.findIndex(
    (i) => i.certId.toLowerCase() === req.params.certId.toLowerCase()
  );
  if (idx === -1) return res.status(404).json({ error: "Not found." });
  const [removed] = list.splice(idx, 1);
  if (removed.certificateUrl) {
    const filePath = path.join(CERT_DIR, path.basename(removed.certificateUrl));
    fs.existsSync(filePath) && fs.unlinkSync(filePath);
  }
  writeInterns(list);
  res.json({ removed });
});

app.post("/api/blog", requireApiKey, (req, res) => {
  const { title, description, date, link, image, content, slug } = req.body;
  
  if (!title || !description || !date) {
    return res.status(400).json({ error: "title, description, and date are required." });
  }

  const list = readBlogs();
  const postSlug = slug || slugify(title);

  // Ensure slug is unique
  const slugExists = list.some(b => b.slug === postSlug);
  if (slugExists) {
    return res.status(409).json({ error: `Slug "${postSlug}" is already in use. Provide a unique slug field.` });
  }
  
  const post = {
    id: crypto.randomBytes(8).toString("hex"),
    slug: postSlug,
    title,
    description,
    date,
    link: link || `https://framecape.com/blog/${postSlug}`,  // default to internal URL
    image: image || null,
    content: content || null   // full HTML body of the article
  };

  list.unshift(post);
  writeBlogs(list);
  res.status(201).json(post);
});

app.put("/api/blog/:id", requireApiKey, (req, res) => {
  const list = readBlogs();
  const idx = list.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Blog post not found." });

  let { title, description, date, link, image, content, slug } = req.body;
  const post = list[idx];

  if (title !== undefined) post.title = title;
  if (description !== undefined) post.description = description;
  if (date !== undefined) post.date = date;
  if (link !== undefined) post.link = link;
  if (image !== undefined) post.image = image;
  if (content !== undefined) post.content = content;
  if (slug !== undefined) post.slug = slug;

  post.updatedAt = new Date().toISOString();
  list[idx] = post;
  writeBlogs(list);
  res.json(post);
});

app.delete("/api/blog/:id", requireApiKey, (req, res) => {
  const list = readBlogs();
  const idx = list.findIndex(b => b.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: "Blog post not found." });
  
  const [removed] = list.splice(idx, 1);
  writeBlogs(list);
  res.json({ removed });
});

app.listen(PORT, () => {
  console.log(`Framecape API running on http://localhost:${PORT}`);
  console.log(`📂 Data directory: ${DATA_DIR}`);
  console.log(`📝 Blog posts loaded: ${readBlogs().length}`);
  if (API_KEY === "REPLACE_WITH_YOUR_OWN_SECRET") {
    console.log(`⚠️  WARNING: Using the default API key. Set FRAMECAPE_API_KEY in .env and restart.`);
  } else {
    console.log(`✅ API key loaded from .env.`);
  }
  startKeepAlive();
});
