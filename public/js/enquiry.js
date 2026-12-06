/* Get Support enquiry form.
   Posts JSON to the Rainbow Connections intake flow (Power Automate → SharePoint).
   Contract: field names map 1:1 to the SharePoint backend; {"ok":true} → success,
   {"ok":false,"error":"..."} → failure with the flow's message shown inline.
   The flow answers CORS preflight and pins Access-Control-Allow-Origin to
   https://rainbowconnections.com.au, so local previews show the error state by design.
   No data is stored on this web server.
   Sending needs the consent box ticked; the consent record's reference travels in the message field,
   which the backend already stores, so no change to the flow is needed for it. */
(function () {
  'use strict';

  var ENDPOINT = 'https://defaultdeefe0b452b34afe877612784d9f11.89.environment.api.powerplatform.com/powerautomate/automations/direct/cu/07/workflows/2e4ad9b69c13430ea3560757b4999bd0/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=sMFttBMIqokeaUkHAQagn4gCuy3V7YnH5BMKsnlWn7w';

  var form = document.getElementById('enquiry-form');
  if (!form) return;

  var success = document.getElementById('enquiry-success');
  var successName = document.getElementById('enquiry-name');
  var errorEl = document.getElementById('enquiry-error');
  var submitBtn = document.getElementById('enquiry-submit');
  var resetBtn = document.getElementById('enquiry-reset');
  var fieldErrs = {
    name: document.getElementById('err-name'),
    email: document.getElementById('err-email'),
    consent: document.getElementById('err-consent')
  };

  function clearErrors() {
    errorEl.hidden = true;
    Object.keys(fieldErrs).forEach(function (k) {
      if (fieldErrs[k]) fieldErrs[k].hidden = true;
      if (form[k]) form[k].removeAttribute('aria-invalid');
    });
  }

  function fieldError(key, msg) {
    var input = form[key], el = fieldErrs[key];
    if (el) { el.textContent = msg; el.hidden = false; }
    if (input) input.setAttribute('aria-invalid', 'true');
    return input;
  }

  function panelError(msg) {
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();

    /* honeypot: bots fill it, humans never see it */
    if (form.website.value) {
      success.hidden = false;
      form.hidden = true;
      return;
    }

    var name = form.name.value.trim();
    var email = form.email.value.trim();
    var firstInvalid = null;
    if (!name) firstInvalid = fieldError('name', 'Please tell us your name so we know who we’re talking to.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      var bad = fieldError('email', 'Please enter a valid email address so we can reply.');
      if (!firstInvalid) firstInvalid = bad;
    }
    /* Consent is required before anything is sent. The box is never ticked for the visitor. */
    if (!form.consent || !form.consent.checked) {
      var noConsent = fieldError('consent', 'Please tick the box to let us use these details to reply to you.');
      if (!firstInvalid) firstInvalid = noConsent;
    }
    if (firstInvalid) { firstInvalid.focus(); return; }

    /* Write the consent record, then carry its reference inside the enquiry so the two can be matched. */
    var consentAt = new Date().toISOString();
    var consent = window.RCConsent ? window.RCConsent.record('enquiry-form', { agreed: true }) : null;
    var consentNote = '[Consent: agreed on the enquiry form at ' + consentAt +
      (consent ? ', wording ' + consent.version + ', reference ' + consent.consentId : '') + ']';
    var message = form.message.value.trim();

    var payload = {
      name: name,
      pronouns: form.pronouns.value.trim(),
      email: email,
      phone: form.phone.value.trim(),
      role: (form.querySelector('input[name="role"]:checked') || {}).value || 'participant',
      plan: form.plan.value,
      message: (message ? message + '\n\n' : '') + consentNote,
      website: ''
    };

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending…';

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      return r.json().catch(function () { return { ok: r.ok }; });
    }).then(function (result) {
      if (!result || result.ok !== true) {
        panelError(result && result.error
          ? result.error
          : 'Something went wrong sending your enquiry. Please email us at info@rainbowconnections.com.au or call 02 4313 1690.');
        return;
      }
      successName.textContent = name.split(' ')[0];
      form.hidden = true;
      success.hidden = false;
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (err) {}
    }).catch(function () {
      panelError('Something went wrong sending your enquiry. Please email us at info@rainbowconnections.com.au or call 02 4313 1690.');
    }).finally(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Send enquiry';
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      form.reset();
      clearErrors();
      form.hidden = false;
      success.hidden = true;
      form.name.focus();
    });
  }
})();
