/* Framecape shared lead-generation helpers.
   Loaded on every docs/ page. Adds the header call button, WhatsApp
   button, sticky mobile bar, free-audit section, contact strip and the
   final CTA band when the page does not already have them.
   Final CTA copy is page-relevant: a page can set data-cta-title,
   data-cta-text and data-cta-offer on <body>; otherwise the $1,000
   offer default is used. The audit copy is page-relevant too: a page
   sets data-audit-variant (website | app | seo | automation | partner)
   and data-audit-after to place it. The careers email address is never
   presented as the sales route in hero or CTA copy — Calendly, WhatsApp
   and phone lead; email stays in the footer and contact strip only. */
(function () {
  var CALENDLY = 'https://calendly.com/framecapewebdevelopment/30min';
  var WHATSAPP = 'https://wa.me/919790555548';
  var TEL = 'tel:+91979055548';
  var EMAIL = 'careers@framecape.com';
  var OFFER = '$1,000 \u2014 $500 to start, $500 before launch. Fixed quote, 10\u201314 day delivery, 2 revision rounds.';
  var REPLY = 'We reply within 24 hours.';
  var path = window.location.pathname;
  var isJobsPage = /careers|internship/.test(path);
  var body = document.body;

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  }

  /* Audit copy per page type. A page sets data-audit-variant on <body>;
     "website" is the default. */
  var AUDITS = {
    website: {
      title: 'Get a free audit of your current website.',
      intro: 'We will send 3 fixes you can use even if you never hire us.',
      steps: [
        ['Share your website address', 'Book a free call and tell us your URL.'],
        ['We review speed, SEO and usability', 'By hand, not with a generic report tool.'],
        ['You get 3 fixes within 24 hours', 'Plain, specific and yours to keep.']
      ],
      boxTitle: 'Start with the audit',
      boxText: 'Free. No obligation. If the fixes help, we can talk about the rest.'
    },
    app: {
      title: 'Get a free review of your app idea.',
      intro: 'We will tell you honestly what it will take to build \u2014 and what it should cost.',
      steps: [
        ['Share what the app must do', 'Book a free call and tell us the idea, the users and the must-haves.'],
        ['We review scope, stack and cost', 'By hand, not with a generic estimator.'],
        ['You get a fixed quote within 24 hours', 'Plain, specific and yours to keep.']
      ],
      boxTitle: 'Start with the review',
      boxText: 'Free. No obligation. If the quote makes sense, we can talk about the build.'
    },
    seo: {
      title: 'Get a free SEO audit of your website.',
      intro: 'We will send 3 fixes you can use even if you never hire us.',
      steps: [
        ['Share your website address', 'Book a free call and tell us your URL.'],
        ['We review technical SEO, content and local search', 'By hand, not with a generic report tool.'],
        ['You get 3 fixes within 24 hours', 'Plain, specific and yours to keep.']
      ],
      boxTitle: 'Start with the audit',
      boxText: 'Free. No obligation. If the fixes help, we can talk about the rest.'
    },
    automation: {
      title: 'Get a free automation review.',
      intro: 'Tell us the repetitive work. We will tell you honestly what can be automated \u2014 and what it would save.',
      steps: [
        ['Share the task you repeat', 'Book a free call and tell us what your team does by hand today.'],
        ['We review the workflow and the tools', 'By hand, against the official WhatsApp or Telegram API.'],
        ['You get a plain answer within 24 hours', 'What can be automated, what it costs, and what it saves.']
      ],
      boxTitle: 'Start with the review',
      boxText: 'Free. No obligation. If the numbers make sense, we can talk about the build.'
    },
    partner: {
      title: 'Get a free audit for your client\u2019s website.',
      intro: 'Send us a client site. We will send 3 fixes you can pass on \u2014 white-label, under your name.',
      steps: [
        ['Share the client website', 'Book a free call and tell us the URL \u2014 no client contact from us, ever.'],
        ['We review speed, SEO and usability', 'By hand, not with a generic report tool.'],
        ['You get 3 fixes within 24 hours', 'Plain, specific, and ready to pass on to your client.']
      ],
      boxTitle: 'Start with the audit',
      boxText: 'Free. No obligation. White-label, under your brand.'
    }
  };

  /* 1. Header: Book a free call, if the nav does not already link to Calendly */
  var keys = document.querySelector('.nav3-keys');
  if (keys && !keys.querySelector('a[href*="calendly.com"]')) {
    var cta = el('a', 'nav3-key cta', 'Book a free call');
    cta.href = CALENDLY;
    cta.target = '_blank';
    cta.rel = 'noopener';
    keys.appendChild(cta);
  }

  /* 2. WhatsApp chat button */
  if (!document.querySelector('.fc-whatsapp')) {
    var wa = el('a', 'fc-whatsapp', 'Chat on WhatsApp');
    wa.href = WHATSAPP;
    wa.target = '_blank';
    wa.rel = 'noopener';
    wa.setAttribute('aria-label', 'Chat with Framecape on WhatsApp');
    document.body.appendChild(wa);
  }

  /* 3. Sticky mobile CTA bar: Call / WhatsApp / Book a call */
  if (!document.querySelector('.fc-mobile-bar')) {
    var bar = el('nav', 'fc-mobile-bar');
    bar.setAttribute('aria-label', 'Contact');
    var call = el('a', '', 'Call');
    call.href = TEL;
    var wapp = el('a', '', 'WhatsApp');
    wapp.href = WHATSAPP;
    wapp.target = '_blank';
    wapp.rel = 'noopener';
    var book = el('a', 'fc-book', 'Book a call');
    book.href = CALENDLY;
    book.target = '_blank';
    book.rel = 'noopener';
    bar.appendChild(call);
    bar.appendChild(wapp);
    bar.appendChild(book);
    document.body.appendChild(bar);
  }

  /* 4. Free audit, page-relevant (service and home pages only).
     A page can set data-audit-after on <body> to place it after another
     section instead of the hero. */
  if (!isJobsPage && !document.querySelector('.fc-audit')) {
    var variant = body.getAttribute('data-audit-variant') || 'website';
    var copy = AUDITS[variant] || AUDITS.website;
    var anchorSel = body.getAttribute('data-audit-after');
    var anchor = anchorSel ? document.querySelector(anchorSel) : null;
    var hero = anchor || document.querySelector('.hero, .service-hero');
    if (hero && hero.parentNode) {
      var stepsHtml = '';
      for (var i = 0; i < copy.steps.length; i++) {
        stepsHtml += '<li><strong>' + copy.steps[i][0] + '</strong>' + copy.steps[i][1] + '</li>';
      }
      var audit = el('section', 'fc-audit');
      audit.innerHTML =
        '<div class="section-inner fc-audit-grid">' +
        '<div><p class="eyebrow">Free audit</p>' +
        '<h2>' + copy.title + '</h2>' +
        '<p class="section-intro">' + copy.intro + '</p>' +
        '<ol>' + stepsHtml + '</ol></div>' +
        '<div class="fc-audit-box"><h3>' + copy.boxTitle + '</h3>' +
        '<p>' + copy.boxText + '</p>' +
        '<a class="btn btn-primary" href="' + CALENDLY + '" target="_blank" rel="noopener">Get my free audit</a>' +
        '<p class="fc-reply">' + REPLY + '</p></div></div>';
      hero.parentNode.insertBefore(audit, hero.nextSibling);
    }
  }

  /* 5. Contact strip + final CTA band, before the footer.
     Page-relevant CTA copy comes from body data attributes when set.
     The band is a full-width statement: copy on the left, the phone
     number and both actions on the right. */
  var footer = document.querySelector('.footer-curtain, footer, .site-footer');
  if (!document.querySelector('.fc-final')) {
    var ctaTitle = (body.getAttribute('data-cta-title') || 'Tell us about your project.').trim();
    var ctaText = (body.getAttribute('data-cta-text') || 'Book a free 30-minute call. We will tell you honestly whether we are the right fit, and what it will cost.').trim();
    var ctaOffer = body.hasAttribute('data-cta-offer')
      ? body.getAttribute('data-cta-offer').trim()
      : OFFER;
    var strip = el('div', 'fc-contact-strip');
    strip.innerHTML =
      '<div class="fc-strip-inner"><span>' + REPLY + '</span>' +
      '<a href="' + CALENDLY + '" target="_blank" rel="noopener">Book a free call</a>' +
      '<a href="' + TEL + '">+91 97905 55548</a>' +
      '<a href="' + WHATSAPP + '" target="_blank" rel="noopener">WhatsApp us</a>' +
      '<a href="mailto:' + EMAIL + '">' + EMAIL + '</a></div>';
    var final = el('section', 'fc-final');
    final.innerHTML =
      '<div class="fc-final-inner"><div>' +
      '<h2>' + ctaTitle + '</h2>' +
      (ctaOffer ? '<p class="fc-offer">' + ctaOffer + '</p>' : '') +
      '<p>' + ctaText + '</p></div>' +
      '<div class="fc-final-side">' +
      '<a class="fc-final-phone" href="' + TEL + '">+91 97905 55548</a>' +
      '<div class="fc-final-actions">' +
      '<a class="btn btn-primary" href="' + CALENDLY + '" target="_blank" rel="noopener">Book a free call</a>' +
      '<a class="btn btn-white" href="' + WHATSAPP + '" target="_blank" rel="noopener">Chat on WhatsApp</a>' +
      '</div><p class="fc-reply">' + REPLY + '</p></div></div>';
    if (footer) { footer.parentNode.insertBefore(strip, footer); } else { document.body.appendChild(strip); }
    if (footer) { footer.parentNode.insertBefore(final, footer); } else { document.body.appendChild(final); }
  }
})();
