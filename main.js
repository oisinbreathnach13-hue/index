/* ══════════════════════════════════════════════════════════════
   PROJECT TRINITY — SITE BEHAVIOUR
   Content comes from data/content.js (window.TRINITY_DATA).
══════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var D = window.TRINITY_DATA || {};
  var B = D.booking || {};

  /* ── helpers ─────────────────────────────────────────────── */

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  // A session is bookable if it (or the site) has a booking link.
  // Otherwise the button degrades to the contact form — never a dead end.
  function bookLink(url) {
    var href = url || B.defaultBookingUrl || '';
    if (href) return { href: href, label: 'Book a place', external: true };
    return { href: '#contact', label: 'Enquire', external: false };
  }

  function bookBtn(url, cls) {
    var l = bookLink(url);
    return '<a class="' + cls + '" href="' + esc(l.href) + '"' +
      (l.external ? ' target="_blank" rel="noopener"' : '') + '>' + l.label + '</a>';
  }

  function mount(id) { return document.getElementById(id); }

  /* ── 1. THIS WEEK'S SCHEDULE ──────────────────────────────── */

  function renderSchedule() {
    var host = mount('scheduleList');
    if (!host) return;
    var rows = D.schedule || [];

    if (!rows.length) {
      host.innerHTML = '<p class="sched-empty">No sessions listed this week. ' +
        '<a href="#contact">Get in touch</a> and we\'ll let you know what\'s next.</p>';
      return;
    }

    host.innerHTML = rows.map(function (s) {
      var time = s.timeTbc ? 'Time TBC' : esc(s.time);
      return '' +
        '<article class="sched-card" role="listitem">' +
          '<div class="sched-when">' +
            '<span class="sched-day">' + esc(s.day) + '</span>' +
            '<span class="sched-time">' + time + '</span>' +
          '</div>' +
          '<span class="sched-kind">' + esc(s.kind) + '</span>' +
          '<h3 class="sched-title">' + esc(s.title) + '</h3>' +
          '<p class="sched-meta">' +
            [s.duration, s.facilitator, s.price].filter(Boolean).map(esc).join(' \u00b7 ') +
          '</p>' +
          (s.note ? '<p class="sched-note">' + esc(s.note) + '</p>' : '') +
          '<div class="sched-act">' + bookBtn(s.bookingUrl, 'sched-btn') + '</div>' +
        '</article>';
    }).join('');

    var label = mount('weekLabel');
    if (label && D.weekLabel) label.textContent = D.weekLabel;
    var note = mount('weekNote');
    if (note && D.weekNote) note.textContent = D.weekNote;
  }

  /* ── 2. UPCOMING EVENTS ───────────────────────────────────── */

  function renderUpcoming() {
    var host = mount('upcomingGrid');
    if (!host) return;
    var rows = D.upcoming || [];
    if (!rows.length) { host.closest('.upcoming-block').hidden = true; return; }

    host.innerHTML = rows.map(function (e) {
      return '' +
        '<article class="event-card">' +
          '<span class="event-date">' + esc(e.date) + '</span>' +
          '<h3 class="event-title">' + esc(e.title) + '</h3>' +
          '<p class="event-blurb">' + esc(e.blurb) + '</p>' +
          '<p class="event-meta">' +
            [e.duration, e.price].filter(Boolean).map(esc).join(' · ') +
          '</p>' +
          bookBtn(e.bookingUrl, 'event-btn') +
        '</article>';
    }).join('');
  }

  /* ── 3. WORKSHOP TRILOGY + VIDEO SLOTS ────────────────────── */

  // Click-to-load facade: no YouTube iframe (and no YouTube cookies)
  // until the visitor actually asks for the video.
  function renderWorkshops() {
    var host = mount('workshopGrid');
    if (!host) return;
    var rows = D.workshops || [];

    host.innerHTML = rows.map(function (w) {
      var video = w.youtubeId
        ? '<button class="wk-video" data-yt="' + esc(w.youtubeId) + '" ' +
            'aria-label="Play the ' + esc(w.title) + ' introduction video">' +
            '<img src="https://i.ytimg.com/vi/' + esc(w.youtubeId) + '/hqdefault.jpg" alt="" loading="lazy">' +
            '<span class="wk-play" aria-hidden="true"></span>' +
            '<span class="wk-video-label">1–2 min intro</span>' +
          '</button>'
        : '<div class="wk-video wk-video--empty" aria-hidden="true">' +
            '<span>Intro video coming soon</span>' +
          '</div>';

      return '' +
        '<article class="wk-card" id="workshop-' + esc(w.id) + '">' +
          video +
          '<div class="wk-body">' +
            '<span class="wk-num">' + esc(w.number) + '</span>' +
            '<h3 class="wk-title">' + esc(w.title) + '</h3>' +
            '<p class="wk-sub">' + esc(w.subtitle) + '</p>' +
            '<p class="wk-blurb">' + esc(w.blurb) + '</p>' +
            '<p class="wk-meta">' + [w.duration, w.price].filter(Boolean).map(esc).join(' · ') + '</p>' +
            bookBtn(w.bookingUrl, 'wk-btn') +
          '</div>' +
        '</article>';
    }).join('');

    host.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.wk-video[data-yt]');
      if (!btn) return;
      var id = btn.getAttribute('data-yt');
      var frame = document.createElement('iframe');
      frame.className = 'wk-iframe';
      frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0';
      frame.title = 'Workshop introduction video';
      frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture';
      frame.allowFullscreen = true;
      frame.setAttribute('loading', 'lazy');
      btn.replaceWith(frame);
    });
  }

  /* ── 4. PARTICIPANT REFLECTIONS (hidden until populated) ──── */

  function renderTestimonials() {
    var block = mount('reflections');
    if (!block) return;
    var rows = D.testimonials || [];
    if (!rows.length) { block.hidden = true; return; }

    mount('reflectionsGrid').innerHTML = rows.map(function (t) {
      return '' +
        '<figure class="quote-card">' +
          '<blockquote class="quote-text">' + esc(t.quote) + '</blockquote>' +
          '<figcaption class="quote-by">' +
            esc(t.name) + (t.context ? ' <span>· ' + esc(t.context) + '</span>' : '') +
          '</figcaption>' +
        '</figure>';
    }).join('');
  }

  /* ── 5. DIGITAL PRODUCTS ──────────────────────────────────── */

  function renderProducts() {
    var host = mount('productGrid');
    if (!host) return;
    var rows = D.products || [];
    if (!rows.length) { host.closest('.product-block').hidden = true; return; }

    host.innerHTML = rows.map(function (p) {
      var action = (p.available && p.checkoutUrl)
        ? '<a class="product-btn" href="' + esc(p.checkoutUrl) + '" target="_blank" rel="noopener">Buy · ' + esc(p.price) + '</a>'
        : '<a class="product-btn product-btn--soon" href="#newsletter">Tell me when it\'s out</a>';

      return '' +
        '<article class="product-card">' +
          '<span class="product-status">' + esc(p.status) + '</span>' +
          '<h3 class="product-title">' + esc(p.title) + '</h3>' +
          '<p class="product-format">' + esc(p.format) + '</p>' +
          '<p class="product-blurb">' + esc(p.blurb) + '</p>' +
          '<p class="product-price">' + esc(p.price) +
            (p.priceNote ? ' <span>' + esc(p.priceNote) + '</span>' : '') +
          '</p>' +
          action +
        '</article>';
    }).join('');
  }

  /* ── 6. LINKS DRIVEN BY THE DATA FILE ─────────────────────── */

  function wireLinks() {
    // WhatsApp links appear only once a number is configured.
    document.querySelectorAll('[data-link="whatsapp"]').forEach(function (el) {
      if (B.whatsappUrl) {
        el.href = B.whatsappUrl;
      } else {
        el.hidden = true;
      }
    });

    // Newsletter form falls back to the existing contact endpoint.
    var nl = mount('newsletterForm');
    if (nl && B.newsletterActionUrl) nl.action = B.newsletterActionUrl;

    // Every generic "book" CTA on the page.
    document.querySelectorAll('[data-link="book"]').forEach(function (el) {
      var l = bookLink('');
      el.href = l.href;
      if (l.external) { el.target = '_blank'; el.rel = 'noopener'; }
    });
  }

  /* ── 7. GET-INVOLVED ACCORDION ────────────────────────────── */

  function wireAccordion() {
    document.querySelectorAll('.acc-item').forEach(function (item) {
      var trigger = item.querySelector('.acc-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', function () {
        var wasOpen = item.classList.contains('open');
        document.querySelectorAll('.acc-item').forEach(function (i) {
          i.classList.remove('open');
          i.querySelector('.acc-trigger').setAttribute('aria-expanded', 'false');
          i.querySelector('.acc-icon').textContent = '+';
        });
        if (!wasOpen) {
          item.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
          item.querySelector('.acc-icon').textContent = '−';
        }
      });
    });
  }

  /* ── 8. NAV: shrink, hamburger, active link ───────────────── */

  function wireNav() {
    var navWrap = document.querySelector('.nav-wrap');
    if (navWrap) {
      window.addEventListener('scroll', function () {
        navWrap.style.paddingTop = window.scrollY > 20 ? '8px' : '20px';
      }, { passive: true });
    }

    var hamburger = mount('hamburger');
    var mobileNav = mount('mobileNav');

    function closeMenu() {
      if (!hamburger || !mobileNav) return;
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.classList.remove('open');
      mobileNav.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    if (hamburger && mobileNav) {
      hamburger.addEventListener('click', function () {
        if (hamburger.getAttribute('aria-expanded') === 'true') {
          closeMenu();
        } else {
          hamburger.setAttribute('aria-expanded', 'true');
          mobileNav.classList.add('open');
          mobileNav.setAttribute('aria-hidden', 'false');
          document.body.style.overflow = 'hidden';
        }
      });
      mobileNav.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', closeMenu);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeMenu();
      });
    }

    var navSections = ['about', 'contribution', 'contact'];
    var allNavLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a');

    function updateActiveLink() {
      var y = window.scrollY + 120;
      var activeId = '';
      navSections.forEach(function (id) {
        var el = document.getElementById(id);
        if (el && el.offsetTop <= y) activeId = id;
      });
      allNavLinks.forEach(function (a) {
        a.classList.toggle('active', a.getAttribute('href') === '#' + activeId);
      });
    }

    window.addEventListener('scroll', updateActiveLink, { passive: true });
    updateActiveLink();
  }

  /* ── BOOT ─────────────────────────────────────────────────── */

  renderSchedule();
  renderUpcoming();
  renderWorkshops();
  renderTestimonials();
  renderProducts();
  wireLinks();
  wireAccordion();
  wireNav();
})();
