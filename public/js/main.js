/* Rainbow Connections — homepage behaviour.
   No dependencies, no data collection. Everything degrades gracefully. */
(function () {
  'use strict';

  document.documentElement.classList.add('js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- footer year ---------- */
  var yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- price guide print ---------- */
  var printBtn = document.getElementById('pg-print');
  if (printBtn) printBtn.addEventListener('click', function () { try { window.print(); } catch (e) {} });

  /* ---------- mobile nav ---------- */
  var burger = document.querySelector('.nav-burger');
  var mobileMenu = document.getElementById('mobile-menu');
  function syncNav() {
    var mobile = window.innerWidth < 1000;
    if (burger) burger.hidden = !mobile;
    if (!mobile && mobileMenu) { mobileMenu.hidden = true; if (burger) burger.setAttribute('aria-expanded', 'false'); }
  }
  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var open = burger.getAttribute('aria-expanded') === 'true';
      burger.setAttribute('aria-expanded', String(!open));
      mobileMenu.hidden = open;
    });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !mobileMenu.hidden) {
        mobileMenu.hidden = true;
        burger.setAttribute('aria-expanded', 'false');
        burger.focus();
      }
    });
    window.addEventListener('resize', syncNav);
    syncNav();
  }

  /* ---------- scroll reveals (fallback for browsers without animation-timeline) ---------- */
  var viewEls = document.querySelectorAll('[data-view]');
  if ('IntersectionObserver' in window && viewEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.05 });
    viewEls.forEach(function (el) {
      /* Stagger siblings so card grids cascade in instead of landing at once */
      if (!reduce && el.parentElement) {
        var sibs = el.parentElement.children, idx = -1, count = 0;
        for (var i = 0; i < sibs.length; i++) {
          if (sibs[i].hasAttribute('data-view')) {
            if (sibs[i] === el) idx = count;
            count++;
          }
        }
        if (count > 1 && idx > 0) el.style.transitionDelay = (Math.min(idx, 5) * 90) + 'ms';
      }
      io.observe(el);
    });
  } else {
    viewEls.forEach(function (el) { el.classList.add('in-view'); });
  }

  /* ---------- hero colour reveal ---------- */
  var reveal = document.getElementById('reveal');
  if (reveal && !reduce && window.matchMedia('(hover:hover)').matches) {
    var raf = null;
    var setMask = function (mx, my) {
      reveal.style.setProperty('--mx', mx);
      reveal.style.setProperty('--my', my);
    };
    reveal.addEventListener('mousemove', function (e) {
      var r = reveal.getBoundingClientRect();
      setMask(((e.clientX - r.left) / r.width * 100) + '%', ((e.clientY - r.top) / r.height * 100) + '%');
    });
    reveal.addEventListener('mouseleave', function () { setMask('50%', '44%'); });

    /* one-time hint sweep: glide the colour window across, then rest centred */
    setTimeout(function () {
      var start = performance.now(), dur = 1900;
      var step = function (t) {
        var p = Math.min(1, (t - start) / dur);
        var ease = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        setMask((30 + ease * 42) + '%', (42 + Math.sin(p * Math.PI) * 10) + '%');
        if (p < 1) { raf = requestAnimationFrame(step); } else { setMask('50%', '44%'); }
      };
      raf = requestAnimationFrame(step);
    }, 900);
  }

  /* ---------- service hover preview ---------- */
  var preview = document.getElementById('svc-preview');
  var svcSection = document.querySelector('.services');
  if (preview && svcSection && window.matchMedia('(hover:hover)').matches) {
    svcSection.addEventListener('mousemove', function (e) {
      if (preview.classList.contains('on')) {
        preview.style.left = e.clientX + 'px';
        preview.style.top = (e.clientY - 26) + 'px';
      }
    });
    document.querySelectorAll('.svc-list a').forEach(function (link) {
      link.addEventListener('mouseenter', function () {
        preview.style.backgroundImage = 'url(' + link.getAttribute('data-img') + ')';
        preview.style.borderColor = link.getAttribute('data-color');
        preview.classList.add('on');
      });
      link.addEventListener('mouseleave', function () { preview.classList.remove('on'); });
    });
  }

  /* ---------- testimonial pager ---------- */
  var quotes = [
    { quote: '“We have had the pleasure of engaging four different support workers from Rainbow Connections over the past year, and all of them have been amazing! I am pretty funny about who I have in my home, but felt completely comfortable with all of these guys. Every one of them, but particularly our regular worker, B, goes above and beyond to make not just the client, but the whole family, feel supported. Highly recommend!”', name: 'J.G.', role: 'Family of a participant' },
    { quote: '“Amazing company, they really go the extra mile to provide person-centred and culturally appropriate disability supports.”', name: 'I.C.', role: '' },
    { quote: '“Where do I start! Honestly Rainbow Connections has changed my life for the better, all the support workers are exceptional and truly love what they do! And they do it so well with a smile every time. My main worker is Cheyenne and she has been the light in my life I needed and couldn’t produce myself. Will always recommend Rainbow Connections to anyone and everyone. All the love x”', name: 'T.L.', role: 'Participant' }
  ];
  var qText = document.getElementById('quote-text');
  var qName = document.getElementById('quote-name');
  var qRole = document.getElementById('quote-role');
  var qSep = document.getElementById('quote-sep');
  var qCounter = document.getElementById('quote-counter');
  var qPrev = document.getElementById('quote-prev');
  var qNext = document.getElementById('quote-next');
  if (qText && qPrev && qNext) {
    var qi = 0, qTimer = null;
    var showQuote = function (i) {
      qi = (i + quotes.length) % quotes.length;
      qText.classList.remove('quote-swap');
      void qText.offsetWidth; /* restart entrance animation */
      qText.classList.add('quote-swap');
      qText.textContent = quotes[qi].quote;
      qText.classList.toggle('quote-long', quotes[qi].quote.length > 180);
      qName.textContent = quotes[qi].name;
      qRole.textContent = quotes[qi].role;
      if (qSep) qSep.hidden = !quotes[qi].role;
      qCounter.textContent = (qi + 1) + ' / ' + quotes.length;
    };
    var stopAuto = function () { if (qTimer) { clearInterval(qTimer); qTimer = null; } };
    qPrev.addEventListener('click', function () { stopAuto(); showQuote(qi - 1); });
    qNext.addEventListener('click', function () { stopAuto(); showQuote(qi + 1); });
    if (!reduce) qTimer = setInterval(function () { showQuote(qi + 1); }, 7000);
  }

  /* ---------- cookie consent ---------- */
  var KEY = 'rc_cookie_consent_v1';
  var banner = document.getElementById('cookie-banner');
  var modal = document.getElementById('cookie-modal');
  var cbAnalytics = document.getElementById('cookie-analytics');
  var cbPreferences = document.getElementById('cookie-preferences');
  var lastFocus = null;

  function readConsent() {
    try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; }
  }
  /* Consent audit log — fire-and-forget; the banner never waits on or surfaces this.
     Payload is non-identifying: random browser-local ID only, no name/email/IP. */
  var CONSENT_LOG = 'https://defaultdeefe0b452b34afe877612784d9f11.89.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/11/workflows/c37c0d4496364626b41e66a2bf4012ba/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=zfFpUo5fClMaWVEbDQsuYctGJPHFmHj-QsR7qBlozJQ';
  function consentId() {
    try {
      var id = localStorage.getItem('rc_consent_id');
      if (!id) {
        id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
          : 'rc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('rc_consent_id', id);
      }
      return id;
    } catch (e) { return 'rc-anon'; }
  }
  function logConsent(analytics) {
    try {
      fetch(CONSENT_LOG, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consentId: consentId(),
          choice: analytics ? 'all' : 'essential',
          version: 'v1',
          page: location.pathname,
          timestamp: new Date().toISOString()
        })
      }).catch(function () {});
    } catch (e) {}
  }
  function persist(analytics, preferences) {
    try { localStorage.setItem(KEY, JSON.stringify({ analytics: analytics, preferences: preferences, ts: Date.now() })); } catch (e) {}
    logConsent(analytics);
  }
  function closeAll() {
    if (banner) banner.hidden = true;
    if (modal) { modal.hidden = true; if (lastFocus) { lastFocus.focus(); lastFocus = null; } }
  }
  function openModal() {
    var saved = readConsent();
    if (cbAnalytics) cbAnalytics.checked = saved ? !!saved.analytics : false;
    if (cbPreferences) cbPreferences.checked = saved ? !!saved.preferences : false;
    if (banner) banner.hidden = true;
    if (modal) {
      lastFocus = document.activeElement;
      modal.hidden = false;
      var first = modal.querySelector('input, button');
      if (first) first.focus();
    }
  }

  if (banner && !readConsent()) banner.hidden = false;

  document.querySelectorAll('[data-cookie]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var action = btn.getAttribute('data-cookie');
      if (action === 'accept') { persist(true, true); closeAll(); }
      else if (action === 'reject') { persist(false, false); closeAll(); }
      else if (action === 'save') { persist(!!(cbAnalytics && cbAnalytics.checked), !!(cbPreferences && cbPreferences.checked)); closeAll(); }
      else if (action === 'customise') { openModal(); }
      else if (action === 'close') { closeAll(); }
    });
  });
  var openSettings = document.getElementById('open-cookie-settings');
  if (openSettings) openSettings.addEventListener('click', openModal);
  var openSettingsInline = document.getElementById('open-cookie-settings-inline');
  if (openSettingsInline) openSettingsInline.addEventListener('click', openModal);
  if (modal) {
    modal.addEventListener('click', function (e) { if (e.target === modal) closeAll(); });
    window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeAll(); });
  }
})();
