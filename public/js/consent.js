/* Consent tracker for the whole site.

   Every time a visitor gives, changes or withdraws consent, one record is written:
     1. to a log on their own device, which they can read under Cookie settings, and
     2. to the Rainbow Connections consent log (Power Automate flow), with retries if the first send fails.

   What counts as a consent event here:
     - "cookies": a choice made in the cookie notice or Cookie settings (analytics and preferences, on or off)
     - "enquiry-form": ticking the consent box and sending the enquiry form on get-support.html

   A record never holds a name, email, phone number or IP address. It holds a random reference made in this
   browser, what was agreed to, the wording version, the page and the time. The enquiry itself carries the
   same reference, so staff can match an enquiry to its consent record.

   This file is not part of the old site's scripts. scripts/import-site.mjs leaves it alone. */
(function () {
  'use strict';

  var ENDPOINT = 'https://defaultdeefe0b452b34afe877612784d9f11.89.environment.api.powerplatform.com:443/powerautomate/automations/direct/cu/11/workflows/c37c0d4496364626b41e66a2bf4012ba/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=zfFpUo5fClMaWVEbDQsuYctGJPHFmHj-QsR7qBlozJQ';

  /* Bump this whenever the cookie notice or the form consent wording changes, so each record
     says which wording the person agreed to. */
  var VERSION = 'v2';

  var CHOICE_KEY = 'rc_cookie_consent_v1';
  var ID_KEY = 'rc_consent_id';
  var LOG_KEY = 'rc_consent_log_v1';
  var QUEUE_KEY = 'rc_consent_queue_v1';
  var LOG_MAX = 40;
  var QUEUE_MAX = 20;
  var TRIES_MAX = 6;

  function read(key, fallback) {
    try {
      var v = JSON.parse(localStorage.getItem(key) || 'null');
      return v === null ? fallback : v;
    } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; }
  }

  function id() {
    try {
      var v = localStorage.getItem(ID_KEY);
      if (!v) {
        v = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
          : 'rc-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem(ID_KEY, v);
      }
      return v;
    } catch (e) { return 'rc-anon'; }
  }

  function choices() { return read(CHOICE_KEY, null); }
  function has(category) {
    var c = choices();
    return !!(c && c[category]);
  }

  /* Remote log. Records wait in a queue on the device until the log confirms it has them. */
  var sending = false;
  function flush() {
    if (sending || !window.fetch) return;
    var queue = read(QUEUE_KEY, []);
    if (!queue.length) return;
    var item = queue[0];
    sending = true;
    var done = function (ok) {
      sending = false;
      var q = read(QUEUE_KEY, []);
      if (!q.length || q[0].recordId !== item.recordId) return;
      if (ok) { q.shift(); }
      else {
        q[0].tries = (q[0].tries || 0) + 1;
        if (q[0].tries >= TRIES_MAX) q.shift();
      }
      write(QUEUE_KEY, q);
      if (ok && q.length) flush();
    };
    try {
      fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(item.payload),
        keepalive: true
      }).then(function (r) { done(r.ok); }).catch(function () { done(false); });
    } catch (e) { done(false); }
  }

  /* record('cookies', { analytics: true, preferences: false, action: 'save' })
     record('enquiry-form', { agreed: true })
     Returns the record that was written. */
  function record(event, detail) {
    detail = detail || {};
    var now = new Date().toISOString();
    var entry = {
      recordId: id() + ':' + Date.now().toString(36),
      consentId: id(),
      event: event,
      detail: detail,
      version: VERSION,
      page: location.pathname,
      timestamp: now
    };

    var log = read(LOG_KEY, []);
    log.push(entry);
    if (log.length > LOG_MAX) log = log.slice(log.length - LOG_MAX);
    write(LOG_KEY, log);

    /* The log only accepts "all" or "essential" in "choice" and turns anything else away (tested
       against the live flow). So "choice" always carries the cookie setting in force: the one just
       made for a cookie event, the one already saved for any other event. What the record is about
       is in "event", and the exact switches are in "analytics" and "preferences". */
    var choice = (event === 'cookies' ? detail.analytics : has('analytics')) ? 'all' : 'essential';
    var queue = read(QUEUE_KEY, []);
    queue.push({
      recordId: entry.recordId,
      tries: 0,
      payload: {
        consentId: entry.consentId,
        choice: choice,
        version: VERSION,
        page: entry.page,
        timestamp: now,
        event: event,
        analytics: event === 'cookies' ? !!detail.analytics : null,
        preferences: event === 'cookies' ? !!detail.preferences : null,
        action: detail.action || '',
        recordId: entry.recordId
      }
    });
    if (queue.length > QUEUE_MAX) queue = queue.slice(queue.length - QUEUE_MAX);
    write(QUEUE_KEY, queue);
    flush();
    render();
    return entry;
  }

  /* The visitor's own view of the log, added to the Cookie settings window. */
  function describe(entry) {
    if (entry.event === 'cookies') {
      return 'Cookies: analytics ' + (entry.detail.analytics ? 'on' : 'off') +
        ', preferences ' + (entry.detail.preferences ? 'on' : 'off');
    }
    if (entry.event === 'enquiry-form') return 'Enquiry form: agreed to us using the details you sent';
    return entry.event;
  }
  function when(iso) {
    try {
      return new Date(iso).toLocaleString('en-AU', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });
    } catch (e) { return iso; }
  }
  var panel = null;
  function render() {
    if (!panel) return;
    var list = panel.querySelector('ol');
    var empty = panel.querySelector('.consent-record-empty');
    var ref = panel.querySelector('.consent-record-ref');
    var log = read(LOG_KEY, []).slice().reverse();
    list.textContent = '';
    log.forEach(function (entry) {
      var li = document.createElement('li');
      var t = document.createElement('time');
      t.dateTime = entry.timestamp;
      t.textContent = when(entry.timestamp);
      var s = document.createElement('span');
      s.textContent = describe(entry);
      li.appendChild(t);
      li.appendChild(s);
      list.appendChild(li);
    });
    list.hidden = !log.length;
    empty.hidden = !!log.length;
    ref.textContent = id();
  }
  function mount() {
    var modal = document.querySelector('.cookie-modal');
    var actions = modal && modal.querySelector('.cookie-actions');
    if (!modal || !actions || panel) return;
    panel = document.createElement('details');
    panel.className = 'consent-record';
    panel.innerHTML =
      '<summary>Your consent record</summary>' +
      '<p>Each time you make or change a choice here, or agree on our enquiry form, we note what you chose and when. ' +
      'This is the copy kept on this device. We keep a matching copy that has no name, email or IP address in it, only the reference below.</p>' +
      '<p class="consent-record-empty">Nothing recorded on this device yet.</p>' +
      '<ol hidden></ol>' +
      '<p>Your reference: <code class="consent-record-ref"></code></p>';
    modal.insertBefore(panel, actions);
    render();
  }

  window.RCConsent = { VERSION: VERSION, id: id, choices: choices, has: has, record: record, log: function () { return read(LOG_KEY, []); }, flush: flush };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  flush();
  window.addEventListener('online', flush);
})();
