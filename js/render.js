/* =============================================================================
   Builds the page from js/content.js. You shouldn't need to edit this file.
   Runs before interface.js so the carousels and animations see the content.
   ============================================================================= */
(function () {
  'use strict';

  var S = window.SITE || {};

  /* ---------- helpers ---------- */

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  // *word* -> red accent, \n -> line break
  function rich(s) {
    return esc(s)
      .replace(/\*([^*]+)\*/g, '<span class="text-primary">$1</span>')
      .replace(/\n/g, '<br> ');
  }

  // blank line -> new paragraph
  function paras(s, cls) {
    return String(s || '').split(/\n\s*\n/).filter(function (t) { return t.trim(); })
      .map(function (t, i, all) {
        return '<p class="' + (cls || '') + (i === all.length - 1 ? ' mb-0' : '') + '">' + rich(t.trim()) + '</p>';
      }).join('');
  }

  function has(a) { return Array.isArray(a) && a.length > 0; }
  function el(id) { return document.getElementById(id); }
  function set(id, html) { var e = el(id); if (e) e.innerHTML = html; }
  function remove(id) { var e = el(id); if (e) e.parentNode.removeChild(e); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function chunk(arr, size) {
    var out = [];
    for (var i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
    return out;
  }

  function link(url, inner, cls) {
    if (!url) return inner;
    var ext = /^https?:\/\//.test(url);
    return '<a href="' + esc(url) + '"' + (cls ? ' class="' + cls + '"' : '') +
      (ext ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>';
  }

  // photos below the opening screen download only when they're scrolled near
  var LAZY = ' loading="lazy" decoding="async"';

  // clicking a photo opens it full size (js/lightbox.js)
  function lb(group, index, caption, sub) {
    return ' data-lightbox="' + group + '" data-index="' + index + '" data-caption="' + esc(caption) + '"' +
      (sub ? ' data-sub="' + esc(sub) + '"' : '');
  }

  var LINES =
    '<div class="lines"><div class="container{{px}}"><div class="row">' +
    '<div class="col-md-6 col-lg-4"></div>' +
    '<div class="col-md-6 hidden-sm col-lg-4"></div>' +
    '<div class="col-md-6 col-lg-4 hidden-md"></div>' +
    '</div></div></div>';

  /* ---------- icons (inline SVG, no external icon library) ---------- */

  var ICONS = {
    linkedin: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
    x: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.64 7.58H.47l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/></svg>',
    facebook: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M24 12.07C24 5.45 18.63.07 12 .07S0 5.45 0 12.07c0 5.99 4.39 10.95 10.13 11.85v-8.38H7.08v-3.47h3.05V9.43c0-3.01 1.79-4.67 4.53-4.67 1.31 0 2.69.24 2.69.24v2.95h-1.51c-1.49 0-1.96.93-1.96 1.87v2.25h3.33l-.53 3.47h-2.8v8.38C19.61 23.03 24 18.06 24 12.07z"/></svg>',
    instagram: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2.5" y="2.5" width="19" height="19" rx="5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none"/></svg>',
    github: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .3a12 12 0 0 0-3.8 23.38c.6.12.83-.26.83-.57l-.02-2.04c-3.34.72-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.24 1.84 1.24 1.07 1.83 2.8 1.3 3.49 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.64 1.66.24 2.88.12 3.18a4.65 4.65 0 0 1 1.23 3.22c0 4.61-2.8 5.63-5.48 5.92.42.36.81 1.1.81 2.22l-.01 3.29c0 .31.2.69.82.57A12 12 0 0 0 12 .3"/></svg>',
    email: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="M2.5 5.5l9.5 7.5 9.5-7.5"/></svg>',
    website: '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2c2.8 3 4 6.4 4 10s-1.2 7-4 10c-2.8-3-4-6.4-4-10s1.2-7 4-10z"/></svg>'
  };
  ICONS.twitter = ICONS.x;

  function socials() {
    if (!has(S.socials)) return '';
    return S.socials.map(function (s) {
      var type = String(s.type || 'website').toLowerCase();
      var url = type === 'email' && s.url && s.url.indexOf('mailto:') !== 0 ? 'mailto:' + s.url : s.url;
      return '<li><a href="' + esc(url) + '" aria-label="' + esc(type) + '"' +
        (type === 'email' ? '' : ' target="_blank" rel="noopener"') + '>' +
        (ICONS[type] || ICONS.website) + '</a></li>';
    }).join('');
  }

  /* ---------- sections ---------- */

  function renderHero() {
    var h = S.hero || {};
    set('hero-role', esc(h.role));
    set('hero-title', rich(h.name || S.name));
    var sub = Array.isArray(h.subtitle) ? h.subtitle : (h.subtitle ? [h.subtitle] : []);
    set('hero-sub', sub.map(function (l, i) {
      return i === 0 ? '<strong class="text-dark">' + esc(l) + '</strong>' : esc(l);
    }).join('<br>'));

    var p = el('hero-portrait');
    if (h.portrait) {
      p.src = h.portrait; p.alt = S.name || '';
      p.setAttribute('data-lightbox', 'portrait'); p.setAttribute('data-index', '0');
      p.setAttribute('data-caption', S.name || ''); p.setAttribute('data-sub', h.role || '');
    } else remove('hero-portrait');

    var logo = el('hero-backdrop-logo');
    if (h.backdropLogo) logo.src = h.backdropLogo; else remove('hero-backdrop');
  }

  function renderAbout() {
    var a = S.about;
    if (!a || (!a.mission && !has(a.services))) return remove('about');
    set('about-years', '<span>' + esc(a.years) + '</span><span class="plus">+</span>');
    set('about-years-label', rich(a.yearsLabel));
    set('about-mission', rich(a.mission));
    set('about-image', a.image ? '<img' + LAZY + lb('about', 0, S.name) + ' alt="' + esc(S.name) + '" class="w-100" src="' + esc(a.image) + '">' : '');
    if (!a.years) { set('about-years', ''); set('about-years-label', ''); }
    if (a.text) set('about-text', paras(a.text)); else remove('about-text');
    if (a.servicesHeading) set('about-services-heading', esc(a.servicesHeading)); else remove('about-services-heading');
    set('about-services', (a.services || []).map(function (s, i) {
      var label = typeof s === 'string' ? s : s.name;
      var url = typeof s === 'string' ? '' : s.link;
      var inner = '<span class="media"><span class="pr-4">' + pad(i + 1) + '.</span>' +
        '<span class="media-body">' + esc(label) + '</span></span>';
      return '<li data-aos="fade-up"' + (i ? ' data-aos-delay="' + (i * 100) + '"' : '') + '>' +
        (url ? link(url, inner, 'text-body') : '<span class="text-body d-block">' + inner + '</span>') + '</li>';
    }).join(''));
  }

  function renderSpecialization() {
    var s = S.specialization;
    if (!s || (!s.heading && !has(s.skills))) return remove('specialization');
    set('spec-heading', rich(s.heading));
    if (s.image) {
      set('spec-image', '<img' + LAZY + lb('leadership', 0, s.heading ? s.heading.replace(/\*/g, '') : '') + ' alt="" class="w-100" src="' + esc(s.image) + '">');
      set('spec-text', paras(s.text, 'pl-md-30px'));
    } else {
      // no photo: heading on the left, text on the right
      remove('spec-image');
      el('specialization').className = 'section pb-0';
      el('spec-heading-col').className = 'col-lg-4 px-0';
      el('spec-heading').className = 'my-0 mb-5 mb-lg-0';
      el('spec-text-col').className = 'col-lg-6 offset-lg-2 px-0';
      set('spec-text', paras(s.text));
    }
    if (!has(s.skills)) return remove('spec-skills');
    set('spec-skills-row', s.skills.map(function (k, i) {
      var p = Math.max(0, Math.min(100, Number(k.percent) || 0));
      return '<div class="col-md-12 col-lg-4 px-0 pr-lg-30px mb-5">' +
        '<div class="d-flex justify-content-between">' +
        '<h6 class="mt-0 d-flex">' + esc(k.name) + '</h6><h6 class="mt-0 d-flex">' + p + '%</h6></div>' +
        '<div class="progress"><div class="progress-bar" role="progressbar" style="width:' + p + '%" ' +
        'aria-valuenow="' + p + '" aria-valuemin="0" aria-valuemax="100">' +
        '<div class="progress-bar-line" data-aos="width"' + ((i % 3) ? ' data-aos-delay="' + ((i % 3) * 200) + '"' : '') + '></div>' +
        '</div></div></div>';
    }).join(''));
  }

  function renderProjects() {
    var p = S.projects;
    if (!p || !has(p.items)) return remove('works');
    set('works-heading', rich(p.heading));
    set('works-carousel', p.items.map(function (w, i) {
      var fig = '<figure class="hover"><img' + LAZY + lb('gallery', i, w.title, w.category) + ' alt="' + esc(w.title) + '" class="img-responsive" src="' + esc(w.image) + '">' +
        '<figcaption><mark class="h3 my-0 text-white">' + esc(w.title) + '</mark><br>' +
        (w.category ? '<mark class="mt-2 category">' + esc(w.category) + '</mark>' : '') +
        '</figcaption></figure>';
      return '<div>' + link(w.link, fig) + '</div>';
    }).join(''));
  }

  function expMedia(x) {
    return '<div class="media align-items-center">' +
      (x.logo ? '<img' + LAZY + ' alt="' + esc(x.company) + '" class="mr-4" src="' + esc(x.logo) + '">' : '') +
      '<div class="media-body"><h5 class="my-0">' + esc(x.role) + (x.company ? ',<br> <span class="text-body font-weight-normal">' + esc(x.company) + '</span>' : '') +
      '</h5></div></div>';
  }

  function expPlain(x) {
    return '<div class="row mx-0" data-aos="fade-in">' +
      '<div class="col-lg-4 px-0 text-dark mb-2 mb-lg-0">' + esc(x.years) + '</div>' +
      '<div class="col-lg-4 pl-0 mb-4 mb-lg-0">' + expMedia(x) + '</div>' +
      '<div class="col-lg-4 px-0"><p class="mb-0">' + esc(x.description) + '</p></div></div>';
  }

  function expBoxed(x) {
    return '<div class="section-sm" data-aos="fade-in"><div class="position-relative section-sm bg-gray">' +
      LINES.replace('{{px}}', ' px-0') +
      '<section class="row mx-0">' +
      '<div class="col-lg-4 order-2 pl-0 mb-4 mb-lg-0">' + expMedia(x) + '</div>' +
      '<div class="col-lg-4 order-3 pl-0"><p class="mb-0">' + esc(x.description) + '</p></div>' +
      '<div class="col-lg-4 order-1 order-lg-3 text-dark text-right mb-2 mb-lg-0 px-0">' + esc(x.years) + '</div>' +
      '</section></div></div>';
  }

  function renderExperience() {
    var e = S.experience;
    if (!e || !has(e.items)) return remove('experience');
    set('experience-heading', rich(e.heading));
    set('experience-carousel', chunk(e.items, 3).map(function (slide) {
      return '<div>' + slide.map(function (x) { return '<div class="exp-item">' + expPlain(x) + '</div>'; }).join('') + '</div>';
    }).join(''));
  }

  function renderTestimonials() {
    var t = S.testimonials;
    if (!t || !has(t.items)) return remove('testimonials');
    set('testimonials-heading', rich(t.heading));
    set('testimonials-carousel', t.items.map(function (q, i) {
      return '<div><div class="row align-items-center mx-0">' +
        (q.photo ? '<div class="col-lg-6 col-xl-auto px-0 mr-xl-4" data-aos="blur"><img' + LAZY + lb('testimonials', i, q.name, q.company) + ' alt="' + esc(q.name) + '" class="w-100" src="' + esc(q.photo) + '"></div>' : '') +
        '<div class="col-lg-6 col-xl-5 offset-xl-1 px-0 pl-lg-30px pl-xl-0 mt-5 mt-lg-0">' +
        '<div class="quote mb-5"><img' + LAZY + ' alt="" src="img/quote.png"></div>' +
        '<p class="mb-0">"' + esc(q.quote) + '"</p>' +
        '<h5 class="mt-4 mb-0">' + esc(q.name) + (q.company ? '<br> <span class="text-body font-weight-normal">' + esc(q.company) + '</span>' : '') + '</h5>' +
        '</div></div></div>';
    }).join(''));
  }

  function renderPartners() {
    if (!has(S.partners)) return remove('partners');
    set('partners-row', S.partners.map(function (p, i) {
      var img = '<img' + LAZY + ' alt="' + esc(p.name) + '" src="' + esc(p.logo) + '">';
      return '<div class="col-sm-auto my-4 my-lg-0" data-aos="fade-up"' + (i ? ' data-aos-delay="' + (i * 100) + '"' : '') + '>' +
        link(p.link, img) + '</div>';
    }).join(''));
  }

  function renderJournal() {
    var j = S.journal;
    if (!j || !has(j.posts)) return remove('news');
    set('news-heading', rich(j.heading));
    set('news-posts', j.posts.map(function (p, i) {
      var img = '<figure class="hover"><img' + LAZY + lb('highlights', i, p.title, p.category) + ' alt="' + esc(p.title) + '" class="w-100" src="' + esc(p.image) + '"></figure>';
      var imgLinked = p.link ? link(p.link, img) : img;
      var title = '<h4 class="my-0 mb-2">' + link(p.link, esc(p.title)) + '</h4>' +
        '<p>' + (p.category ? '<span class="text-dark font-weight-bold">' + esc(p.category) + '</span>' + (p.date ? ' / ' : '') : '') + esc(p.date) + '</p>';
      var excerpt = '<p class="mb-0">' + esc(p.excerpt) + (p.link ? '... ' + link(p.link, 'read more') : '') + '</p>';

      if (i % 2 === 0) {
        return '<div class="row mx-0 align-items-center' + (i ? ' mt-5 mt-lg-0' : '') + '" data-aos="fade-up">' +
          '<div class="col-md-6 col-lg-4 px-0" data-aos="blur">' + imgLinked + '</div>' +
          '<div class="col-md-6 col-lg-4 mt-5 mt-md-0 px-sm-0 pl-md-30px pr-lg-30px">' + title + '</div>' +
          '<div class="col-md-6 col-lg-4 px-0 mt-4 mt-lg-0">' + excerpt + '</div></div>';
      }
      return '<div class="row mx-0 align-items-center mt-5 mt-lg-0" data-aos="fade-up">' +
        '<div class="col-md-6 col-lg-4 mt-5 mt-md-0 order-2 order-md-1 pl-0 pr-md-30px">' + title + '</div>' +
        '<div class="col-md-6 offset-md-6 offset-lg-0 col-lg-4 order-3 order-lg-2 pl-0 pr-md-30px"><div class="mt-4 mt-lg-0">' + excerpt + '</div></div>' +
        '<div class="col-md-6 col-lg-4 order-1 order-md-2 order-lg-3 px-0" data-aos="blur">' + imgLinked + '</div></div>';
    }).join(''));
  }

  function renderContact() {
    var c = S.contact;
    if (!c) return remove('contact');
    set('contact-heading', rich(c.heading));
    set('contact-intro', esc(c.intro));
    set('contact-address', esc(c.address));
    set('contact-phone', c.phone ? '<a class="text-dark" href="tel:' + esc(String(c.phone).replace(/[^\d+]/g, '')) + '">' + esc(c.phone) + '</a>' : '');
    set('contact-email', c.email ? '<a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '');
    set('contact-callout', rich(c.callout));
    var li = (S.socials || []).filter(function (x) { return String(x.type).toLowerCase() === 'linkedin' && x.url; })[0];
    var btns = [];
    if (c.email) btns.push('<a class="btn" href="mailto:' + esc(c.email) + '">Email me</a>');
    if (c.phone) btns.push('<a class="btn" href="tel:' + esc(String(c.phone).replace(/[^\d+]/g, '')) + '">Call me</a>');
    if (li) btns.push('<a class="btn" href="' + esc(li.url) + '" target="_blank" rel="noopener">LinkedIn</a>');
    set('contact-buttons', btns.join(''));
    if (!c.callout && !btns.length) remove('contact-cta');
    if (!c.address) remove('contact-address-wrap');
    if (!c.phone && !c.email) remove('contact-details');
  }

  function renderNav() {
    function lbl(sec, def) { return (sec && sec.navLabel) || def; }
    var items = [
      ['home', 'Home'],
      ['about', lbl(S.about, 'About')],
      ['specialization', lbl(S.specialization, 'Specialization')],
      ['works', lbl(S.projects, 'Projects')],
      ['experience', lbl(S.experience, 'Experience')],
      ['news', lbl(S.journal, 'Journal')],
      ['contact', lbl(S.contact, 'Contact')]
    ].filter(function (n) { return el(n[0]); });
    var html = items.map(function (n) {
      return '<li><a class="nav-link" href="#' + n[0] + '">' + esc(n[1]) + '</a></li>';
    }).join('');
    ['nav-desktop', 'nav-mobile', 'nav-footer'].forEach(function (id) { set(id, html); });
  }

  function renderFooterAndChrome() {
    var c = S.contact || {}, f = S.footer || {}, nl = f.newsletter || {};
    var year = new Date().getFullYear();
    var copy = f.copyright || ('© ' + (S.name || '') + '. ' + year);

    ['brand-nav', 'brand-footer'].forEach(function (id) { set(id, esc(S.name)); });
    set('footer-tagline', esc(f.tagline));
    set('footer-address', esc(c.address));
    set('footer-email', c.email ? '<a class="text-body" href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>' : '');
    if (!c.address) remove('footer-address-wrap');
    if (!c.email) remove('footer-email-wrap');
    set('footer-copyright', esc(copy) + '<br> All Rights Reserved');
    set('mobile-copyright', esc(copy) + '. All Rights Reserved.');

    var soc = socials();
    ['social-nav', 'social-footer'].forEach(function (id) { set(id, soc); });

    if (nl.mailchimpUrl) set('newsletter-text', esc(nl.text));
    else remove('newsletter');

    if (S.pageTitle || S.name) document.title = S.pageTitle || S.name;
    setFavicon();
  }

  // Use the given favicon, or draw one from the first letter of the name.
  function setFavicon() {
    var href = S.favicon;
    if (!href) {
      try {
        var cv = document.createElement('canvas');
        cv.width = cv.height = 64;
        var g = cv.getContext('2d');
        g.fillStyle = '#E82E31';
        g.fillRect(0, 0, 64, 64);
        g.fillStyle = '#fff';
        g.font = 'bold 40px Helvetica, Arial, sans-serif';
        g.textAlign = 'center';
        g.textBaseline = 'middle';
        g.fillText(String(S.name || '?').trim().charAt(0).toUpperCase(), 32, 35);
        href = cv.toDataURL('image/png');
      } catch (e) { return; }
    }
    var l = document.querySelector('link[rel="icon"]') || document.createElement('link');
    l.rel = 'icon';
    l.href = href;
    document.head.appendChild(l);
  }

  /* ---------- go ---------- */

  renderHero();
  renderAbout();
  renderSpecialization();
  renderProjects();
  renderExperience();
  renderTestimonials();
  renderPartners();
  renderJournal();
  renderContact();
  renderNav();
  renderFooterAndChrome();

})();
