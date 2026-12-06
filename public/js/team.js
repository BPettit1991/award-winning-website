/* Meet the team — open a member's profile in a native <dialog>. */
(function () {
  'use strict';

  var cards = document.querySelectorAll('[data-member]');
  if (!cards.length) return;

  function open(id) {
    var dlg = document.getElementById('dlg-' + id);
    if (!dlg) return;
    if (typeof dlg.showModal === 'function') {
      dlg.showModal();
    } else {
      dlg.setAttribute('open', '');
    }
    document.body.style.overflow = 'hidden';
  }

  function close(dlg) {
    if (typeof dlg.close === 'function') {
      dlg.close();
    } else {
      dlg.removeAttribute('open');
    }
    document.body.style.overflow = '';
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      open(card.getAttribute('data-member'));
    });
  });

  document.querySelectorAll('.member-dialog').forEach(function (dlg) {
    /* close button */
    dlg.querySelectorAll('[data-close]').forEach(function (btn) {
      btn.addEventListener('click', function () { close(dlg); });
    });
    /* click on the backdrop (outside the inner card) closes */
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) close(dlg);
    });
    /* native dialog "cancel" (Escape) — restore scroll */
    dlg.addEventListener('cancel', function () {
      document.body.style.overflow = '';
    });
    dlg.addEventListener('close', function () {
      document.body.style.overflow = '';
    });
  });
})();
