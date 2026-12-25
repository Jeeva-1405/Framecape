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

const styles = `
<style>
  :root{
    --paper:#FFFFFF;
    --ink:#111111;
    --steel:#5A5A5A;
    --fog:#8C8C8C;
    --line:rgba(17,17,17,0.12);
    --red:#E71F1F;
    --white:#FFFFFF;
  }
  *{box-sizing:border-box; margin:0; padding:0;}
  body{
    background:var(--paper);
    color:var(--ink);
    font-family:'Inter', sans-serif;
    -webkit-font-smoothing:antialiased;
  }
  .nav-bar{
    display:flex; align-items:center; justify-content:space-between;
    padding:24px 8vw;
    border-bottom:1px solid var(--line);
  }
  .nav-logo{ font-family:'Inter', sans-serif; font-weight:700; font-size:19px; text-decoration:none; color:var(--ink); }
  .nav-logo span{ color:var(--red); }
  .nav-keys{ display:flex; gap:10px; }
  .nav-key{
    font-family:'Inter', sans-serif;
    font-size:11px; text-transform:uppercase; letter-spacing:0.02em;
    color:var(--ink); text-decoration:none;
    background:var(--white); border:1.5px solid var(--ink); border-radius:20px;
    padding:9px 15px;
  }
  .nav-key.active{ background:var(--ink); color:var(--white); }
  .nav-key.cta{ background:var(--ink); color:var(--white); border-radius:6px; }

  .wrap{ padding:150px 8vw 110px; }
  .eyebrow{
    font-family:'Inter', sans-serif;
    font-size:12px; letter-spacing:0.14em; text-transform:uppercase;
    color:var(--red); margin-bottom:16px;
  }
  .head h1{
    font-family:'Inter', sans-serif;
    font-weight:700;
    font-size:clamp(36px, 5.6vw, 60px);
    line-height:1.05;
    max-width:16ch;
  }
  .head h1 em{ color:var(--red); font-style:italic; font-weight:600; }
  .head p{
    margin-top:18px;
    color:var(--steel);
    font-size:15.5px;
    line-height:1.65;
    max-width:52ch;
  }

  .post-meta{ display:flex; justify-content:space-between; align-items:center; font-family:'Inter', sans-serif; font-size:11.5px; color:var(--fog); margin-top: auto; }
  .read-btn { font-family:'Inter', sans-serif; font-size:12.5px; font-weight:500; color:var(--ink); border: 1.5px solid var(--ink); padding:6px 14px; border-radius:20px; transition:all 0.2s ease; }
  .card:hover .read-btn { background:var(--ink); color:var(--white); }

  .grid{
    margin-top:50px;
    display:grid;
    grid-template-columns:repeat(3, 1fr);
    gap:20px;
    align-items:stretch;
  }
  .card{
    background:var(--white);
    border:1px solid var(--line);
    border-radius:10px;
    overflow:hidden;
    text-decoration:none;
    color:inherit;
    display:flex;
    flex-direction:column;
    height:100%;
  }
  .card-thumb{
    aspect-ratio:16/10;
    width:100%;
    background:#EDEBE5;
    display:flex; align-items:center; justify-content:center;
    border-bottom:1px solid var(--line);
    overflow:hidden;
    flex-shrink:0;
  }
  .card-thumb img{
    width:100%; height:100%; object-fit:cover; display:block;
  }
  .card-body{ padding:22px 22px 24px; flex:1; display:flex; flex-direction:column; }
  .card-body h3{
    font-family:'Inter', sans-serif;
    font-weight:700;
    font-size:18px;
    line-height:1.3;
    margin-bottom:10px;
  }
  .card-body p{ color:var(--steel); font-size:13px; line-height:1.55; margin-bottom:16px; flex:1; }

  .strip{
    margin-top:64px;
    border-top:1px solid var(--line);
    padding-top:44px;
    display:flex; align-items:center; justify-content:space-between;
    flex-wrap:wrap; gap:20px;
  }
  .strip h2{
    font-family:'Inter', sans-serif;
    font-weight:700;
    font-size:clamp(22px, 2.8vw, 28px);
  }
  .strip a{
    text-decoration:none;
    font-size:13.5px; font-weight:500;
    color:var(--white); background:var(--ink);
    border-radius:7px; padding:12px 22px;
    flex-shrink:0;
  }

  .article-wrap { max-width: 720px; margin: 0 auto; padding-top: 60px; }
  .article-title { font-family: \'Inter\', sans-serif; font-size: clamp(32px, 5vw, 48px); font-weight: 700; line-height: 1.15; margin-bottom: 20px; }
  .article-meta { font-family: \'Inter\', sans-serif; font-size: 13px; color: var(--fog); margin-bottom: 40px; padding-bottom: 20px; border-bottom: 1px solid var(--line); }
  .article-content { font-size: 17px; line-height: 1.7; color: var(--ink); }
  .article-content p { margin-bottom: 20px; }
  .article-content h2 { font-family: \'Inter\', sans-serif; font-size: 28px; margin: 40px 0 20px; }
  .article-content h3 { font-family: \'Inter\', sans-serif; font-size: 22px; margin: 30px 0 15px; }
  .article-content ul, .article-content ol { margin-bottom: 20px; padding-left: 20px; }
  .article-content li { margin-bottom: 10px; }
  .article-content blockquote { border-left: 3px solid var(--red); padding-left: 20px; margin: 30px 0; font-style: italic; color: var(--steel); }
  .article-content img { max-width: 100%; height: auto; border-radius: 8px; margin: 30px 0; }
  
  .more-section { max-width: 720px; margin: 60px auto 0; padding-top: 40px; border-top: 1px solid var(--line); }
  .more-section h3 { font-family: \'Inter\', sans-serif; font-size: 24px; margin-bottom: 24px; }

  @media (max-width:980px){ .grid{ grid-template-columns:1fr 1fr; } }
  @media (max-width:640px){ .grid{ grid-template-columns:1fr; } .nav-keys{ display:none; } }
</style>
`;

function formatDate(isoStr) {
  const date = new Date(isoStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function renderBlogList(featured, posts) {
  // Merge featured + rest into a single unified list so all cards are identical
  const allPosts = featured ? [featured, ...posts] : posts;

  const postsHtml = allPosts.map(p => {
    const href = p.slug ? `/blog/${p.slug}` : p.link;
    const isExternal = !p.slug;
    return `
    <a href="${href}"${isExternal ? ' target="_blank" rel="noopener noreferrer"' : ''} class="card">
      <div class="card-thumb">${p.image ? `<img src="${p.image}" alt="Cover image for blog post: ${p.title}" loading="lazy">` : ''}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        <div class="post-meta">
          <span>${formatDate(p.date)}</span>
          <span class="read-btn">Read article →</span>
        </div>
      </div>
    </a>
  `;
  }).join('');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>Web Development Blog | Framecape — Salem, Tamil Nadu</title>
<meta name="description" content="The Framecape blog — DPDP compliance, hand-coded web development, UI/UX, and digital strategy from a studio in Salem, Tamil Nadu that actually builds things.">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<link rel="canonical" href="https://framecape.com/blog">

<meta property="og:type" content="website">
<meta property="og:url" content="https://framecape.com/blog">
<meta property="og:title" content="Web Development Blog | Framecape — Salem, Tamil Nadu">
<meta property="og:description" content="Notes on the build — DPDP compliance, hand-coded web development, and what we're learning from real client work.">
<meta property="og:image" content="https://framecape.com/og-card.png">

<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:url" content="https://framecape.com/blog">
<meta name="twitter:title" content="Web Development Blog | Framecape — Salem, Tamil Nadu">
<meta name="twitter:description" content="Notes on the build — DPDP compliance, hand-coded web development, and what we're learning from real client work.">
<meta name="twitter:image" content="https://framecape.com/og-card.png">

<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" href="/favicon.png">
<link rel="icon" type="image/jpeg" href="/favicon.jpg">
<link rel="shortcut icon" href="/favicon.ico" type="image/x-icon">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">

<script type="application/ld+json">
{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://framecape.com/"},{"@type":"ListItem","position":2,"name":"Blog","item":"https://framecape.com/blog"}]}
<\/script>

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="/style.css">
${styles}
</head>
<body>
${navHtml}
<div class="wrap">
  <div class="head">
    <div class="eyebrow">Blog</div>
    <h1>Notes on <em>the build.</em></h1>
    <p>DPDP compliance, hand coded web development, and what we're learning from real client work written by the people actually doing it.</p>
  </div>
  <div class="grid">
    ${postsHtml}
  </div>
  <div class="strip">
    <h2>Want DPDP news as we publish it?</h2>
    <a href="https://framecape.com/#contact">Get in touch →</a>
  </div>
</div>
  
${footerHtml}
<script src="/site.js"></script>
</body>
</html>`;
}

module.exports = { renderBlogList };
