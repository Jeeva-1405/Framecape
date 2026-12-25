/**
 * blog-post-template.js
 * Renders a full single blog post page for /blog/:slug
 * Shares the same design language as blog-views.js
 */

const navHtml = `
  <header class="nav3-bar">
    <div class="nav3-inner">
      <a class="nav3-logo" href="/"><svg class=\"logo-mark\" viewBox=\"0 0 88 48\" aria-hidden=\"true\"><polygon points=\"0,0 32,24 0,48 12,48 44,24 12,0\" fill=\"#000000\"/><polygon points=\"22,0 54,24 22,48 34,48 66,24 34,0\" fill=\"#CBCBCB\"/><polygon points=\"44,0 76,24 44,48 56,48 88,24 56,0\" fill=\"#E71F1F\"/></svg><span class="logo-word">FRAMECAPE<span class="logo-dot">.</span></span></a>
      <nav class="nav3-keys">
        <a class="nav3-key" href="/#services">Services</a>
        <a class="nav3-key" href="/#work">Our Work</a>
        <a class="nav3-key" href="/#process">Process</a>
        <a class="nav3-key" href="/#pricing">Pricing</a>
        <a class="nav3-key" href="/#faq">FAQ</a>
        <a class="nav3-key" href="/#contact">Contact</a>
        <a class="nav3-key cta" href="https://calendly.com/framecapewebdevelopment/30min" target="_blank" rel="noopener">Book a free call</a>
      </nav>
    </div>
  </header>
`;

const footerHtml = `
<footer class=\"footer-curtain\">
        <div class=\"footer-talk\">
            <h2>Let&rsquo;s talk<span class=\"logo-dot\">.</span></h2>
            <p>Tell us about your project &mdash; or just say hello. We reply within 24 hours.</p>
        </div>
        <div class=\"footer-big\">
            <a href=\"mailto:careers@framecape.com\">careers@framecape.com</a>
            <a href=\"tel:+919790555548\">+91 97905 55548</a>
        </div>
        <div class=\"footer-inner\">
            <div>
                <p class=\"footer-logo\"><svg class=\"logo-mark\" viewBox=\"0 0 88 48\" aria-hidden=\"true\"><polygon points=\"0,0 32,24 0,48 12,48 44,24 12,0\" fill=\"#000000\"/><polygon points=\"22,0 54,24 22,48 34,48 66,24 34,0\" fill=\"#CBCBCB\"/><polygon points=\"44,0 76,24 44,48 56,48 88,24 56,0\" fill=\"#E71F1F\"/></svg><span class=\"logo-word\">FRAMECAPE<span class=\"logo-dot\">.</span></span></p>
                <p class=\"footer-desc\">Hand-coded websites, apps and automation from Salem, Tamil Nadu.</p>
            </div>
            <nav class=\"footer-nav\" aria-label=\"Services\">
                <p class=\"footer-col-title\">Services</p>
                <a href=\"/web-development-salem/\">Web development in Salem</a>
                <a href=\"/landing-pages/\">Landing pages</a>
                <a href=\"/website-redesign/\">Website redesign</a>
                <a href=\"/web-apps/\">Web apps</a>
                <a href=\"/app-development/\">App development</a>
                <a href=\"/whatsapp-automation/\">WhatsApp automation</a>
                <a href=\"/telegram-automation/\">Telegram automation</a>
                <a href=\"/seo-services/\">SEO services</a>
                <a href=\"/white-label-web-development/\">White-label development</a>
            </nav>
            <nav class=\"footer-nav\" aria-label=\"Company\">
                <p class=\"footer-col-title\">Company</p>
                <a href=\"/blog\">Blog</a>
                <a href=\"/careers.html\">Careers</a>
                <a href=\"/internships.html\">Internships</a>
                <a href=\"https://calendly.com/framecapewebdevelopment/30min\" target=\"_blank\" rel=\"noopener\">Book a free call</a>
            </nav>
            <div class=\"footer-contact\">
                <p class=\"footer-col-title\">Contact</p>
                <a href=\"https://wa.me/919790555548\" target=\"_blank\" rel=\"noopener\">WhatsApp: +91 97905 55548</a>
                <a href=\"tel:+919790555548\">+91 97905 55548</a>
                <a href=\"mailto:careers@framecape.com\">careers@framecape.com</a>
                <a href=\"https://www.linkedin.com/company/framecape\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>
            </div>
        </div>
        <div class=\"fc-bottom-bar\">
            <span>&copy; 2026 Framecape &middot; Salem, Tamil Nadu</span>
            <span>Site last updated December 2026</span>
            <span>Hand-coded in Salem</span>
        </div>
    </footer>
`;

const postStyles = `
<style>
  :root {
    --paper: #FAF9F6;
    --ink: #101828;
    --steel: #475467;
    --fog: #98a2b3;
    --line: rgba(16, 24, 40, 0.12);
    --red: #E71F1F;
    --white: #FFFFFF;
  }
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: var(--paper);
    color: var(--ink);
    font-family: 'Inter', sans-serif;
    -webkit-font-smoothing: antialiased;
  }

  /* ── Article layout ── */
  .article-outer {
    max-width: 720px;
    margin: 0 auto;
    padding: 120px 24px 80px;
  }

  /* Breadcrumb */
  .article-crumb {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--fog);
    margin-bottom: 32px;
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .article-crumb a { color: var(--fog); text-decoration: none; }
  .article-crumb a:hover { color: var(--ink); }
  .article-crumb span { color: var(--red); }

  /* Hero */
  .article-cover {
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
    border-radius: 4px;
    margin-bottom: 40px;
    display: block;
  }
  .article-cover-wrap {
    margin-bottom: 40px;
  }
  .article-cover-wrap picture, .article-cover-wrap img {
    width: 100%;
    aspect-ratio: 16/9;
    object-fit: cover;
    border-radius: 4px;
    display: block;
  }

  /* Title block */
  .article-eyebrow {
    font-family: 'Inter', sans-serif;
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--red);
    margin-bottom: 16px;
  }
  .article-title {
    font-family: 'Inter', sans-serif;
    font-weight: 700;
    font-size: clamp(30px, 5vw, 46px);
    line-height: 1.1;
    letter-spacing: -0.01em;
    margin-bottom: 20px;
  }
  .article-title em { color: var(--red); font-style: italic; font-weight: 600; }

  .article-meta {
    display: flex;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    font-family: 'Inter', sans-serif;
    font-size: 11.5px;
    color: var(--fog);
    padding-bottom: 28px;
    border-bottom: 1px solid var(--line);
    margin-bottom: 40px;
  }
  .article-meta .author { color: var(--ink); font-weight: 500; }

  /* Body typography */
  .article-body { font-size: 17px; line-height: 1.75; color: var(--ink); }
  .article-body p { margin-bottom: 24px; }
  .article-body h2 {
    font-family: 'Inter', sans-serif;
    font-size: clamp(22px, 3vw, 28px);
    font-weight: 700;
    margin: 52px 0 18px;
    line-height: 1.2;
  }
  .article-body h3 {
    font-family: 'Inter', sans-serif;
    font-size: clamp(18px, 2.5vw, 22px);
    font-weight: 600;
    margin: 36px 0 14px;
    line-height: 1.3;
  }
  .article-body ul, .article-body ol {
    margin: 0 0 24px 22px;
  }
  .article-body li { margin-bottom: 10px; line-height: 1.65; }
  .article-body blockquote {
    border-left: 3px solid var(--red);
    padding: 2px 0 2px 24px;
    margin: 36px 0;
    color: var(--steel);
    font-style: italic;
    font-size: 18px;
    line-height: 1.6;
  }
  .article-body strong { font-weight: 700; color: var(--ink); }
  .article-body em { font-style: italic; color: var(--steel); }
  .article-body a { color: var(--red); text-decoration: none; border-bottom: 1px solid transparent; transition: border-color 0.15s; }
  .article-body a:hover { border-bottom-color: var(--red); }

  /* Inline CTA callout */
  .inline-cta {
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 28px 28px 28px 24px;
    margin: 48px 0;
    background: var(--white);
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .inline-cta-label {
    font-family: 'Inter', sans-serif;
    font-size: 10px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--red);
  }
  .inline-cta h4 {
    font-family: 'Inter', sans-serif;
    font-size: 18px;
    font-weight: 600;
    line-height: 1.3;
  }
  .inline-cta p { font-size: 14px; color: var(--steel); margin: 0; }
  .inline-cta a.cta-btn {
    display: inline-block;
    margin-top: 4px;
    font-size: 13px;
    font-weight: 500;
    color: var(--white);
    background: var(--ink);
    border-radius: 6px;
    padding: 10px 20px;
    text-decoration: none;
    width: fit-content;
    transition: background 0.15s;
  }
  .inline-cta a.cta-btn:hover { background: var(--red); border-bottom: none; }

  /* Footer strip */
  .article-footer {
    margin-top: 72px;
    padding-top: 40px;
    border-top: 1px solid var(--line);
    display: flex;
    align-items: center;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 20px;
  }
  .byline { font-size: 13.5px; color: var(--steel); }
  .byline a { color: var(--ink); font-weight: 600; text-decoration: none; }
  .byline a:hover { color: var(--red); }
  .back-btn {
    font-size: 13px;
    font-weight: 500;
    color: var(--ink);
    text-decoration: none;
    border: 1.5px solid var(--ink);
    border-radius: 6px;
    padding: 9px 18px;
    transition: all 0.15s;
  }
  .back-btn:hover { background: var(--ink); color: var(--white); }

  /* More posts strip */
  .more-strip {
    max-width: 720px;
    margin: 0 auto 80px;
    padding: 0 24px;
  }
  .more-strip h3 {
    font-family: 'Inter', sans-serif;
    font-size: 22px;
    font-weight: 700;
    margin-bottom: 20px;
  }
  .more-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
  .more-card {
    background: var(--white);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 20px;
    text-decoration: none;
    color: var(--ink);
    transition: border-color 0.15s;
  }
  .more-card:hover { border-color: var(--ink); }
  .more-card-date { font-family: 'Inter', sans-serif; font-size: 10.5px; color: var(--fog); margin-bottom: 8px; }
  .more-card h4 { font-family: 'Inter', sans-serif; font-size: 16px; font-weight: 600; line-height: 1.3; }

  @media (max-width: 640px) {
    .article-outer { padding: 100px 20px 60px; }
    .more-grid { grid-template-columns: 1fr; }
  }
</style>
`;

function formatDate(isoStr) {
  const date = new Date(isoStr);
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
}

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

/**
 * Generates 1-2 contextual inline CTAs based on post content keywords.
 * Inserts them after approximately the 3rd paragraph.
 */
function injectInlineCTAs(content, post) {
  const isDPDP = /dpdp|compliance|data protection|personal data/i.test(content + post.title);
  const isPricing = /cost|price|pricing|₹|budget|afford/i.test(content + post.title);

  let cta = '';
  if (isDPDP) {
    cta = `
<div class="inline-cta">
  <span class="inline-cta-label">Framecape Service</span>
  <h4>DPDP compliance built into your product from day one.</h4>
  <p>We handle consent flows, data mapping, and policy drafting — so you're not scrambling after a legal notice.</p>
  <a href="/#services" class="cta-btn">See our DPDP service →</a>
</div>`;
  } else if (isPricing) {
    cta = `
<div class="inline-cta">
  <span class="inline-cta-label">Framecape Pricing</span>
  <h4>Transparent, itemized pricing — no surprise line items.</h4>
  <p>See exactly what's built at each tier before you commit. Starting from ₹1,999 for a hand-coded static site.</p>
  <a href="/#pricing" class="cta-btn">View our pricing →</a>
</div>`;
  } else {
    cta = `
<div class="inline-cta">
  <span class="inline-cta-label">Framecape</span>
  <h4>A website that actually works for your business.</h4>
  <p>Hand-coded, fast, and SEO-ready. No templates, no page builders — just clean code shipped by people who care.</p>
  <a href="/#services" class="cta-btn">See what we build →</a>
</div>`;
  }

  // Inject after 3rd closing </p> tag
  let count = 0;
  return content.replace(/<\/p>/g, (match) => {
    count++;
    if (count === 3) return match + cta;
    return match;
  });
}

function renderBlogPost(post, allPosts) {
  const contentWithCTA = injectInlineCTAs(post.content || '<p>Full article coming soon.</p>', post);
  const otherPosts = allPosts.filter(p => p.slug !== post.slug).slice(0, 2);

  const moreCardsHtml = otherPosts.map(p => `
    <a href="/blog/${p.slug}" class="more-card">
      <div class="more-card-date">${formatDate(p.date)}</div>
      <h4>${p.title}</h4>
    </a>
  `).join('');

  const canonicalUrl = `https://framecape.com/blog/${post.slug}`;
  const ogImage = post.image || 'https://framecape.com/og-card.png';

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://framecape.com/" },
          { "@type": "ListItem", "position": 2, "name": "Blog", "item": "https://framecape.com/blog" },
          { "@type": "ListItem", "position": 3, "name": post.title, "item": canonicalUrl }
        ]
      },
      {
        "@type": "Article",
        "headline": post.title,
        "description": post.description,
        "image": ogImage,
        "datePublished": post.date,
        "dateModified": post.updatedAt || post.date,
        "url": canonicalUrl,
        "author": {
          "@type": "Person",
          "name": "Jeeva Elango",
          "url": "https://framecape.com"
        },
        "publisher": {
          "@type": "Organization",
          "name": "Framecape",
          "url": "https://framecape.com",
          "logo": {
            "@type": "ImageObject",
            "url": "https://framecape.com/favicon.jpg"
          }
        },
        "mainEntityOfPage": {
          "@type": "WebPage",
          "@id": canonicalUrl
        }
      }
    ]
  };

  // Truncate description to 160 chars for meta
  const metaDesc = post.description.length > 160
    ? post.description.slice(0, 157) + '...'
    : post.description; const shortTitle = (t => { t = t.replace(/\s*\([^)]*\)\s*$/, '').replace(/\s+—\s+.*$/, '').trim(); const s = ' | Framecape'; if (t.length + s.length > 60) { t = t.slice(0, 60 - s.length).trimEnd(); const c = t.lastIndexOf(' '); if (c > 0) t = t.slice(0, c); } return t; })(post.title || '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${shortTitle} | Framecape</title>
<meta name="description" content="${metaDesc}">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<link rel="canonical" href="${canonicalUrl}">

<meta property="og:type" content="article">
<meta property="og:url" content="${canonicalUrl}">
<meta property="og:title" content="${shortTitle} | Framecape">
<meta property="og:description" content="${metaDesc}">
<meta property="og:image" content="${ogImage}">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="${canonicalUrl}">
<meta name="twitter:title" content="${shortTitle} | Framecape">
<meta name="twitter:description" content="${metaDesc}">
<meta name="twitter:image" content="${ogImage}">

<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" type="image/jpeg" href="/favicon.jpg">
<link rel="shortcut icon" href="/favicon.ico" type="image/x-icon">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
<\/script>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
${postStyles}
</head>
<body>
${navHtml}

<main>
  <div class="article-outer">

    <nav class="article-crumb" aria-label="Breadcrumb">
      <a href="/">Home</a>
      <span>/</span>
      <a href="/blog">Blog</a>
      <span>/</span>
      <span style="color:var(--ink)">${post.title}</span>
    </nav>

    ${post.image ? `
    <div class="article-cover-wrap">
      <picture>
        <img src="${post.image}" alt="Cover image for: ${post.title}" loading="eager">
      </picture>
    </div>` : ''}

    <div class="article-eyebrow">Blog</div>
    <h1 class="article-title">${post.title}</h1>

    <div class="article-meta">
      <span class="author">By <a href="/">Jeeva Elango, Framecape</a></span>
      <span>${formatDate(post.date)}</span>
      <span>${post.readTime || estimateReadTime(post.content)} min read</span>
    </div>

    <article class="article-body">
      ${contentWithCTA}
    </article>

    <footer class="article-footer">
      <p class="byline">Written by <a href="/">Framecape</a> — a two-person hand-coded web studio in Salem, Tamil Nadu. We build websites that build businesses.</p>
      <a href="/blog" class="back-btn">← All articles</a>
    </footer>

  </div>

  ${otherPosts.length > 0 ? `
  <div class="more-strip">
    <h3>More from the blog</h3>
    <div class="more-grid">
      ${moreCardsHtml}
    </div>
  </div>` : ''}
</main>

${footerHtml}
<script src="/site.js"></script>
</body>
</html>`;
}

function estimateReadTime(content) {
  if (!content) return 5;
  const wordCount = content.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(wordCount / 200));
}

module.exports = { renderBlogPost, slugify };
