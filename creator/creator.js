/* Owner-only menu. Loaded only in a browser that opened #creator or already signed in as the site's admin.
   Everything it shows comes from admin-only database functions, tables and a private bucket after sign-in. */
(function () {
  'use strict';
  var SB = 'https://bbrznvcfsrkdcppsphfi.supabase.co', KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var BUCKET = 'jt-private', FLAG = 'jt-cr', BASE = '/creator/';
  var asked = location.hash === '#creator';
  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function load(src, css) {
    return new Promise(function (ok, bad) {
      var e = document.createElement(css ? 'link' : 'script');
      if (css) { e.rel = 'stylesheet'; e.href = src; } else { e.src = src; }
      e.onload = ok; e.onerror = bad; document.head.appendChild(e);
    });
  }
  function clearHash() { if (location.hash === '#creator') history.replaceState(null, '', location.pathname + location.search); }
  function quit() { lsSet(FLAG, null); clearHash(); }

  var sb, root, panel, tab = 'traffic', cache = {};

  Promise.all([load(BASE + 'sb.js?v=1'), load(BASE + 'creator.css?v=1', true)]).then(start, quit);

  function start() {
    sb = window.supabase.createClient(SB, KEY, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce', storageKey: 'jt-creator-auth' }
    });
    sb.auth.getSession().then(function (r) {
      var s = r.data && r.data.session;
      if (!s) { if (asked) return signInCard(); return quit(); }
      return sb.rpc('am_i_admin').then(function (a) {
        if (a.data !== true) { sb.auth.signOut(); if (asked) return signInCard('That account is not this site’s admin.'); return quit(); }
        lsSet(FLAG, '1'); lsSet('lm-count', 'off'); clearHash();
        var vid = lsGet('lm-vid');
        if (vid && /^[a-z0-9]{12,32}$/.test(vid)) sb.from('jt_own_vids').upsert({ vid: vid, label: 'Signed-in browser' }, { onConflict: 'vid', ignoreDuplicates: true }).then(function () {});
        mount();
      });
    }, quit);
  }

  function signInCard(msg) {
    var c = el('div', 'jtc-card', '<p class="jtc-h">Creator</p>' + (msg ? '<p class="jtc-err">' + esc(msg) + '</p>' : '') +
      '<button class="jtc-btn" type="button">Sign in with Google</button><button class="jtc-x" type="button" aria-label="Close">×</button>');
    c.querySelector('.jtc-btn').onclick = function () {
      sb.auth.signInWithOAuth({ provider: 'google', options: { redirectTo: location.origin + location.pathname + '#creator' } });
    };
    c.querySelector('.jtc-x').onclick = function () { c.remove(); quit(); };
    document.body.appendChild(c);
  }

  function mount() {
    root = el('div', 'jtc');
    var b = el('button', 'jtc-dot', '<span></span>'); b.type = 'button'; b.setAttribute('aria-label', 'Creator menu'); b.setAttribute('aria-expanded', 'false');
    panel = el('div', 'jtc-panel'); panel.hidden = true;
    panel.innerHTML = '<div class="jtc-tabs" role="tablist"><button type="button" data-t="traffic">Tracking</button><button type="button" data-t="photos">Work photos</button>' +
      '<button type="button" class="jtc-out">Sign out</button></div><div class="jtc-body"></div>';
    b.onclick = function () { panel.hidden = !panel.hidden; b.setAttribute('aria-expanded', String(!panel.hidden)); if (!panel.hidden) show(tab); };
    panel.querySelector('.jtc-out').onclick = function () { sb.auth.signOut().finally(function () { lsSet(FLAG, null); root.remove(); }); };
    [].forEach.call(panel.querySelectorAll('[data-t]'), function (t) { t.onclick = function () { show(t.dataset.t); }; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !panel.hidden) { panel.hidden = true; b.setAttribute('aria-expanded', 'false'); } });
    root.appendChild(b); root.appendChild(panel); document.body.appendChild(root);
    if (asked) b.click();
  }

  function show(t) {
    tab = t;
    [].forEach.call(panel.querySelectorAll('[data-t]'), function (x) { x.setAttribute('aria-selected', String(x.dataset.t === t)); });
    var body = panel.querySelector('.jtc-body'); body.innerHTML = '<p class="jtc-muted">Loading…</p>';
    (t === 'traffic' ? traffic(body) : photos(body)).catch(function (e) { body.innerHTML = '<p class="jtc-err">' + esc(e.message || e) + '</p>'; });
  }

  // ---------- Tracking ----------
  var CLOUD = /google llc|microsoft corp|amazon|ovh|cloudflare|digitalocean|linode|akamai|hetzner|oracle|alibaba|tencent|choopa|vultr/i;
  function when(t) { return new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function dur(s) { s = Math.round(+s || 0); if (s < 60) return s + ' s'; if (s < 3600) return Math.round(s / 60) + ' min'; return (s / 3600).toFixed(1) + ' h'; }
  function place(r) { return [r.city, r.region].filter(Boolean).join(', ') || 'Place unknown'; }
  function net(r) { return r.org ? r.org + (CLOUD.test(r.org) ? ' (data center: likely a bot, preview or AI tool)' : '') : 'Network unknown'; }

  function traffic(body) {
    return sb.rpc('jt_site_traffic', { p_days: 30 }).then(function (r) {
      if (r.error) throw r.error;
      var d = r.data, h = '';
      var people = d.work.filter(function (w) { return !CLOUD.test(w.org || ''); });
      h += '<section class="jtc-q"><p class="jtc-h">Did anyone open /projects/work/?</p>';
      if (!d.work.length) h += '<p class="jtc-ans">No. Nobody but your own browsers has opened it in the last 30 days.</p>';
      else h += '<p class="jtc-ans">' + (people.length ? 'Yes: ' + people.length + ' visit' + (people.length > 1 ? 's' : '') + ' from a home or office network.' : 'Only from data-center networks so far, not a person’s home or office.') +
        ' Your signed-in browsers are left out.</p><ul class="jtc-list">' + d.work.map(function (w) {
          return '<li><b>' + esc(when(w.first)) + '</b> · ' + esc(place(w)) + '<br><span class="jtc-muted">' + esc(net(w)) + ' · ' + esc(w.dev || '') +
            ' · ' + w.views + ' view' + (w.views > 1 ? 's' : '') + ', ' + dur(w.secs) + ' on page' + (w.tag ? ' · link tag “' + esc(w.tag) + '”' : '') +
            (w.ref ? ' · from ' + esc(w.ref) : '') + '</span><button type="button" class="jtc-mini" data-me="' + esc(w.vid) + '">This is me</button></li>';
        }).join('') + '</ul>';
      h += '<p class="jtc-muted jtc-small">Counting on this page began ' + (d.work_start ? esc(when(d.work_start)) : 'recently') +
        '. Not counted: visits before then, browsers with Global Privacy Control on, and link-preview bots. Tip: send links as /projects/work/?r=name to see who opened them.</p></section>';

      var max = Math.max.apply(null, d.days.map(function (x) { return x.views; }).concat([1]));
      h += '<section><p class="jtc-h">Page views by day <span class="jtc-muted">(views / people)</span></p><div class="jtc-bars">' + d.days.slice(-14).map(function (x) {
        return '<div class="jtc-bar" title="' + esc(x.day + ': ' + x.views + ' views, ' + x.visitors + ' people') + '"><i style="height:' + Math.max(4, Math.round(x.views / max * 100)) + '%"></i><span>' +
          esc(new Date(x.day + 'T12:00:00').toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })) + '</span><em>' + x.views + '/' + x.visitors + '</em></div>';
      }).join('') + '</div></section>';

      h += '<section><p class="jtc-h">Page views by page <span class="jtc-muted">(30 days)</span></p><table class="jtc-t"><tr><th>Page</th><th>Views</th><th>People</th><th>Avg time</th></tr>' +
        d.pages.map(function (p) { return '<tr><td>' + esc(p.path) + '</td><td>' + p.views + '</td><td>' + p.visitors + '</td><td>' + dur(p.avg_secs) + '</td></tr>'; }).join('') + '</table></section>';

      h += '<section><p class="jtc-h">Latest views</p><ul class="jtc-list">' + d.recent.slice(0, 25).map(function (v) {
        return '<li><b>' + esc(when(v.at)) + '</b> ' + esc(v.path) + '<br><span class="jtc-muted">' + esc(place(v)) + ' · ' + esc(net(v)) + ' · ' + esc(v.dev || '') +
          (v.tag ? ' · tag “' + esc(v.tag) + '”' : '') + '</span></li>';
      }).join('') + '</ul></section>';
      body.innerHTML = h;
      [].forEach.call(body.querySelectorAll('[data-me]'), function (b) {
        b.onclick = function () {
          b.disabled = true;
          sb.from('jt_own_vids').upsert({ vid: b.dataset.me, label: 'Marked in the menu' }, { onConflict: 'vid' }).then(function (x) {
            if (x.error) { b.textContent = x.error.message; return; } show('traffic');
          });
        };
      });
    });
  }

  // ---------- Work photos ----------
  function signed(key) {
    if (!key) return Promise.resolve(null);
    if (cache[key] && cache[key].t > Date.now() - 8 * 60000) return Promise.resolve(cache[key].u);
    return sb.storage.from(BUCKET).createSignedUrl(key, 600).then(function (r) { if (r.error) return null; cache[key] = { u: r.data.signedUrl, t: Date.now() }; return r.data.signedUrl; });
  }
  function photos(body) {
    return sb.from('jt_work_photos').select('*').order('sort').then(function (r) {
      if (r.error) throw r.error;
      var rows = r.data, have = rows.filter(function (x) { return x.original_key; }).length;
      body.innerHTML = '<p class="jtc-h">Work photos</p><p class="jtc-muted jtc-small">' + have + ' of ' + rows.length + ' originals saved. Originals stay in the private bucket and open by a 10-minute signed link; only the blurred versions are on the site.</p>' +
        '<ul class="jtc-photos">' + rows.map(function (x) {
          return '<li data-slug="' + esc(x.slug) + '"><p><b>' + esc(x.title) + '</b> <span class="jtc-tag">' + esc(x.status === 'live' ? 'on the site' : x.status === 'waiting' ? 'waiting on your yes' : 'private') + '</span></p>' +
            '<div class="jtc-pair"><figure><figcaption>Original</figcaption><div class="jtc-o">' + (x.original_key ? '' : '<span class="jtc-muted">Not saved yet</span>') + '</div>' +
            '<label class="jtc-mini">' + (x.original_key ? 'Replace' : 'Add original') + '<input type="file" accept="image/*,application/pdf" data-kind="original" hidden></label></figure>' +
            '<figure><figcaption>Blurred</figcaption><div class="jtc-b">' + (x.public_path ? '<a href="/' + esc(x.public_path) + '" target="_blank" rel="noopener"><img loading="lazy" alt="" src="/' + esc(x.public_path) + '"></a>' :
              x.blurred_key ? '' : '<span class="jtc-muted">Not saved yet</span>') + '</div>' +
            (x.public_path ? '' : '<label class="jtc-mini">' + (x.blurred_key ? 'Replace' : 'Add blurred') + '<input type="file" accept="image/*" data-kind="blurred" hidden></label>') + '</figure></div>' +
            (x.note ? '<p class="jtc-muted jtc-small">' + esc(x.note) + '</p>' : '') + '</li>';
        }).join('') + '</ul>';
      rows.forEach(function (x) {
        var li = body.querySelector('[data-slug="' + x.slug + '"]');
        [['original_key', '.jtc-o'], ['blurred_key', '.jtc-b']].forEach(function (k) {
          if (!x[k[0]] || (k[0] === 'blurred_key' && x.public_path)) return;
          signed(x[k[0]]).then(function (u) {
            if (!u) return;
            var box = li.querySelector(k[1]);
            box.innerHTML = /\.pdf$/i.test(x[k[0]]) ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">Open PDF</a>' :
              '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img loading="lazy" alt="" src="' + esc(u) + '"></a>';
          });
        });
        [].forEach.call(li.querySelectorAll('input[type=file]'), function (inp) {
          inp.onchange = function () { if (inp.files[0]) upload(x, inp.dataset.kind, inp.files[0], inp); };
        });
      });
    });
  }
  function upload(row, kind, file, inp) {
    var lab = inp.parentNode, ext = (file.name.match(/\.([a-z0-9]{2,5})$/i) || [, 'bin'])[1].toLowerCase();
    var key = (kind === 'original' ? 'work-originals/' : 'work-blurred/') + row.slug + '-' + Date.now() + '.' + ext;
    lab.firstChild.textContent = 'Saving…';
    sb.storage.from(BUCKET).upload(key, file, { contentType: file.type || undefined, upsert: false }).then(function (u) {
      if (u.error) throw u.error;
      var patch = {}; patch[kind === 'original' ? 'original_key' : 'blurred_key'] = key; patch.updated_at = new Date().toISOString();
      return sb.from('jt_work_photos').update(patch).eq('slug', row.slug).then(function (r) { if (r.error) throw r.error; show('photos'); });
    }).catch(function (e) { lab.firstChild.textContent = 'Failed: ' + (e.message || e); });
  }
})();
