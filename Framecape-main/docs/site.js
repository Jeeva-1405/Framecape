/* Framecape shared lead-generation helpers.
   Loaded on every docs/ page. Adds the header call button, WhatsApp
   button, sticky mobile bar and the free-audit section when the page
   does not already have them.
   The audit copy is page-relevant: a page sets data-audit-variant
   (website | app | seo | automation | partner) and data-audit-after
   to place it. Each page carries its own single closing block in its
   own HTML — nothing is injected after it. The careers email address
   is never presented as the sales route in hero or CTA copy — Calendly
   and WhatsApp lead; email stays in the footer and contact cards only.
   The audit reads as a mid-page service section ("What the free audit covers"),
   never as a closing ask — it carries no button, only a plain text link.
   The mobile number is intentionally absent from the site. */
(function () {
  var CALENDLY = 'https://calendly.com/framecapewebdevelopment/30min';
  var WHATSAPP = 'https://wa.me/919790555548';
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
      eyebrow: 'Free audit - what is included',
      title: 'What the free audit covers.',
      intro: 'Every website project starts with a free audit. We send 3 fixes you can use even if you never hire us.',
      steps: [
        ['Share your website address', 'Tell us your URL on the call.'],
        ['We review speed, SEO and usability', 'By hand, not with a generic report tool.'],
        ['You get 3 fixes the next working day', 'Plain, specific and yours to keep.']
      ],
      boxTitle: 'Free, no obligation',
      boxText: 'If the fixes help, we can talk about the rest.'
    },
    app: {
      eyebrow: 'Free review - what is included',
      title: 'What the free app review covers.',
      intro: 'Every app project starts with a free review. We tell you honestly what it will take to build - and what it should cost.',
      steps: [
        ['Share what the app must do', 'Tell us the idea, the users and the must-haves on the call.'],
        ['We review scope, stack and cost', 'By hand, not with a generic estimator.'],
        ['You get a fixed quote the next working day', 'Plain, specific and yours to keep.']
      ],
      boxTitle: 'Free, no obligation',
      boxText: 'If the quote makes sense, we can talk about the build.'
    },
    seo: {
      eyebrow: 'Free audit - what is included',
      title: 'What the free SEO audit covers.',
      intro: 'Every SEO project starts with a free audit. We send 3 fixes you can use even if you never hire us.',
      steps: [
        ['Share your website address', 'Tell us your URL on the call.'],
        ['We review technical SEO, content and local search', 'By hand, not with a generic report tool.'],
        ['You get 3 fixes the next working day', 'Plain, specific and yours to keep.']
      ],
      boxTitle: 'Free, no obligation',
      boxText: 'If the fixes help, we can talk about the rest.'
    },
    automation: {
      eyebrow: 'Free review - what is included',
      title: 'What the free automation review covers.',
      intro: 'Every automation project starts with a free review. We tell you honestly what can be automated - and what it would save.',
      steps: [
        ['Share the task you repeat', 'Tell us what your team does by hand today, on the call.'],
        ['We review the workflow and the tools', 'By hand, against the official WhatsApp or Telegram API.'],
        ['You get a plain answer the next working day', 'What can be automated, what it costs, and what it saves.']
      ],
      boxTitle: 'Free, no obligation',
      boxText: 'If the numbers make sense, we can talk about the build.'
    },
    partner: {
      eyebrow: 'Free audit - what is included',
      title: 'What the free client audit covers.',
      intro: 'Send us a client site. We send 3 fixes you can pass on - white-label, under your name.',
      steps: [
        ['Share the client website', 'Share the URL on the call - no client contact from us, ever.'],
        ['We review speed, SEO and usability', 'By hand, not with a generic report tool.'],
        ['You get 3 fixes the next working day', 'Plain, specific, and ready to pass on to your client.']
      ],
      boxTitle: 'Free, no obligation',
      boxText: 'White-label, under your brand.'
    }
  };

  /* 1. Header: Book a call, if the nav does not already link to Calendly */
  var keys = document.querySelector('.nav3-keys');
  if (keys && !keys.querySelector('a[href*="calendly.com"]')) {
    var cta = el('a', 'nav3-key cta', 'Book a call');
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

  /* 3. Sticky mobile CTA bar: WhatsApp / Book a call */
  if (!document.querySelector('.fc-mobile-bar')) {
    var bar = el('nav', 'fc-mobile-bar');
    bar.setAttribute('aria-label', 'Contact');
    var wapp = el('a', '', 'WhatsApp');
    wapp.href = WHATSAPP;
    wapp.target = '_blank';
    wapp.rel = 'noopener';
    var book = el('a', 'fc-book', 'Book a call');
    book.href = CALENDLY;
    book.target = '_blank';
    book.rel = 'noopener';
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
        '<div><p class="eyebrow">' + copy.eyebrow + '</p>' +
        '<h2>' + copy.title + '</h2>' +
        '<p class="section-intro">' + copy.intro + '</p>' +
        '<ol>' + stepsHtml + '</ol></div>' +
        '<div class="fc-audit-box"><h3>' + copy.boxTitle + '</h3>' +
        '<p>' + copy.boxText + '</p>' +
        '<a class="fc-audit-link" href="' + CALENDLY + '" target="_blank" rel="noopener">Book a call to start yours &rarr;</a></div></div>';
      hero.parentNode.insertBefore(audit, hero.nextSibling);
    }
  }
})();
