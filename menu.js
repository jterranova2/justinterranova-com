/* Phone menu: the header button opens the same links as a panel under the bar. */
(function () {
  var top = document.querySelector('header.top'); if (!top) return;
  var btn = top.querySelector('.menu-btn'), nav = top.querySelector('.top-nav'); if (!btn || !nav) return;
  function set(open, focusBtn) {
    top.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
    if (!open && focusBtn) btn.focus();
  }
  btn.addEventListener('click', function () { set(!top.classList.contains('menu-open')); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
  document.addEventListener('click', function (e) { if (!top.contains(e.target)) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && top.classList.contains('menu-open')) set(false, true); });
  matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) set(false); });
})();
