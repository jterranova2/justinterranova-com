/* Owner view: the nav dot. Loaded only in a browser that opened #creator or is already signed in. */
(function () {
  'use strict';
  var BASE = '/creator/', asked = location.hash === '#creator';
  function load(src, css) {
    return new Promise(function (ok, bad) {
      var e = document.createElement(css ? 'link' : 'script');
      if (css) { e.rel = 'stylesheet'; e.href = src; } else { e.src = src; }
      e.onload = ok; e.onerror = bad; document.head.appendChild(e);
    });
  }
  function clearHash() { if (location.hash === '#creator') history.replaceState(null, '', location.pathname + location.search); }
  function quit() { try { localStorage.removeItem('jt-cr'); } catch (e) {} clearHash(); }

  Promise.all([load(BASE + 'sb.js?v=1'), load(BASE + 'creator.css?v=8', true)])
    .then(function () { return load(BASE + 'core.js?v=1'); })
    .then(function () { return window.JTC.state; })
    .then(function (st) {
      if (st === 'admin') { clearHash(); return mount(); }
      if (asked) return card(st === 'other' ? 'That account is not this site’s admin.' : '');
      quit();
    }, quit);

  function card(msg) {
    var esc = window.JTC.esc, c = document.createElement('div'); c.className = 'jtc-card';
    c.innerHTML = '<p class="jtc-h">Creator</p>' + (msg ? '<p class="jtc-err">' + esc(msg) + '</p>' : '') +
      '<button class="jtc-btn" type="button">Sign in with Google</button><button class="jtc-x" type="button" aria-label="Close">×</button>';
    c.querySelector('.jtc-btn').onclick = function () { window.JTC.signIn(location.origin + location.pathname); };
    c.querySelector('.jtc-x').onclick = function () { c.remove(); quit(); };
    document.body.appendChild(c);
  }

  function mount() {
    var nav = document.querySelector('.top-nav');
    var wrap = document.createElement('span'); wrap.className = 'jtc-navitem' + (nav ? '' : ' jtc-float');
    wrap.innerHTML = '<button type="button" class="jtc-dot" aria-label="Creator menu" aria-expanded="false" aria-haspopup="true"><span></span></button>' +
      '<span class="jtc-drop" hidden><a href="/creator/">Tracking</a><a href="/creator/photos/">Work photos</a><a href="/permit-watch/">Permit watch</a><button type="button">Sign out</button></span>';
    if (nav) nav.after(wrap); else document.body.appendChild(wrap);
    var b = wrap.querySelector('.jtc-dot'), drop = wrap.querySelector('.jtc-drop');
    function set(open) { drop.hidden = !open; b.setAttribute('aria-expanded', String(open)); }
    b.onclick = function (e) { e.stopPropagation(); set(drop.hidden); };
    document.addEventListener('click', function (e) { if (!wrap.contains(e.target)) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    drop.querySelector('button').onclick = function () { window.JTC.signOut().finally(function () { wrap.remove(); }); };
    if (asked) set(true);
  }
})();
