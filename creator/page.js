/* Owner view pages: Tracking (/creator/) and Work photos (/creator/photos/). Shown only after the admin signs in. */
(function () {
  'use strict';
  var J = window.JTC, sb = J.sb, esc = J.esc, main = document.getElementById('jtp'), page = document.body.dataset.page;
  var BUCKET = 'jt-private';

  J.state.then(function (st) {
    if (st !== 'admin') {
      main.innerHTML = '<div class="jtp-gate">' + (st === 'other' ? '<p class="jtc-err">That account is not this site’s admin.</p>' : '') +
        '<button class="jtc-btn" type="button">Sign in with Google</button></div>';
      main.querySelector('button').onclick = function () { J.signIn(); };
      return;
    }
    var nav = document.querySelector('.jtp-nav'); nav.hidden = false;
    nav.querySelector('.jtp-out').onclick = function () { J.signOut().finally(function () { location.href = '/'; }); };
    (page === 'photos' ? photos() : traffic()).catch(function (e) { main.innerHTML = '<p class="jtc-err">' + esc(e.message || e) + '</p>'; });
  });

  // ---------- helpers ----------
  var CLOUD = /google llc|microsoft corp|amazon|ovh|cloudflare|digitalocean|linode|akamai|hetzner|oracle|alibaba|tencent|choopa|vultr|m247|datacamp|leaseweb|contabo/i;
  function when(t) { return new Date(t).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function clock(t) { return new Date(t).toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }); }
  function dur(s) { s = Math.round(+s || 0); if (s < 60) return s + ' s'; if (s < 3600) return Math.round(s / 60) + ' min'; return (s / 3600).toFixed(1) + ' h'; }
  function place(r) { return [r.city, r.region, r.country && r.country !== 'United States' ? r.country : ''].filter(Boolean).join(', ') || 'Place unknown'; }
  // You, data center, likely bot (never stayed long enough to send a time-on-page), or a person.
  function kind(v) {
    if (v.own) return ['you', 'You'];
    if (v.org && CLOUD.test(v.org)) return ['dc', 'Data center'];
    if (+v.leaves === 0 && +v.views <= 2) return ['bot', 'Likely bot'];
    return ['person', 'Person'];
  }

  // ---------- Tracking ----------
  var filter = 'person';
  function traffic() {
    return Promise.all([sb.rpc('jt_site_visitors', { p_days: 30 }), sb.rpc('jt_site_traffic', { p_days: 30 })]).then(function (r) {
      if (r[0].error) throw r[0].error; if (r[1].error) throw r[1].error;
      var vs = r[0].data.visitors, t = r[1].data;
      vs.forEach(function (v) { v.k = kind(v); });
      var count = function (k) { return vs.filter(function (v) { return v.k[0] === k; }).length; };
      var people = count('person');
      var work = vs.filter(function (v) { return v.k[0] === 'person' && v.pages.some(function (p) { return /^\/projects\/work/.test(p.path); }); });
      var max = Math.max.apply(null, t.days.map(function (x) { return x.views; }).concat([1]));
      var h = '<h1 class="jtp-h1">Tracking</h1><p class="jtc-muted">Last 30 days on justinterranova.com. Times are your local time.</p>';
      h += '<div class="jtp-stats">' +
        stat(people, 'people', 'unique visitors who look like a real person') +
        stat(t.days.reduce(function (a, d) { return a + d.views; }, 0), 'page views', 'everyone except you') +
        stat(work.length, 'people on /projects/work/', work.length ? 'latest ' + when(work[0].last) : 'none yet') +
        stat(count('dc') + count('bot'), 'bots and data centers', 'left out of the people count') + '</div>';
      h += '<div class="jtp-two"><section><h2 class="jtp-h2">Visits by day</h2><div class="jtc-bars jtp-bars">' + t.days.slice(-14).map(function (x) {
        return '<div class="jtc-bar" title="' + esc(x.day + ': ' + x.views + ' views, ' + x.visitors + ' visitors') + '"><i style="height:' + Math.max(4, Math.round(x.views / max * 100)) + '%"></i><span>' +
          esc(new Date(x.day + 'T12:00:00').toLocaleDateString('en-US', { month: 'numeric', day: 'numeric' })) + '</span><em>' + x.views + '/' + x.visitors + '</em></div>';
      }).join('') + '</div><p class="jtc-muted jtc-small">Views / visitors, everyone except you.</p></section>';
      h += '<section><h2 class="jtp-h2">Top pages</h2><table class="jtc-t"><tr><th>Page</th><th>Views</th><th>Visitors</th><th>Avg time</th></tr>' +
        t.pages.slice(0, 10).map(function (p) { return '<tr><td>' + esc(p.path) + '</td><td>' + p.views + '</td><td>' + p.visitors + '</td><td>' + dur(p.avg_secs) + '</td></tr>'; }).join('') + '</table></section></div>';
      h += '<section><h2 class="jtp-h2">Visitors</h2><div class="jtp-chips" role="group" aria-label="Show">' +
        [['person', 'People', people], ['dc', 'Data centers', count('dc')], ['bot', 'Likely bots', count('bot')], ['you', 'You', count('you')], ['all', 'All', vs.length]].map(function (c) {
          return '<button type="button" data-f="' + c[0] + '" aria-pressed="' + (filter === c[0]) + '">' + c[1] + ' <b>' + c[2] + '</b></button>';
        }).join('') + '</div><div class="jtp-vis"></div>' +
        '<p class="jtc-muted jtc-small">Likely bot: never stayed long enough to send a time on page. Data center: a cloud or hosting network, usually a bot, link preview or automated tool. Not counted at all: browsers with Global Privacy Control on, and known crawlers. Tip: send links with ?r=name to see that name here.</p></section>';
      main.innerHTML = h;
      var box = main.querySelector('.jtp-vis');
      function draw() {
        var list = vs.filter(function (v) { return filter === 'all' || v.k[0] === filter; });
        box.innerHTML = list.length ? list.map(row).join('') : '<p class="jtc-muted">Nobody in this group.</p>';
        [].forEach.call(box.querySelectorAll('[data-me]'), function (b) {
          b.onclick = function () {
            b.disabled = true;
            sb.from('jt_own_vids').upsert({ vid: b.dataset.me, label: 'Marked on the Tracking page' }, { onConflict: 'vid' }).then(function (x) {
              if (x.error) { b.textContent = x.error.message; return; } traffic();
            });
          };
        });
      }
      [].forEach.call(main.querySelectorAll('[data-f]'), function (b) {
        b.onclick = function () { filter = b.dataset.f; [].forEach.call(main.querySelectorAll('[data-f]'), function (x) { x.setAttribute('aria-pressed', String(x === b)); }); draw(); };
      });
      draw();
    });
  }
  function stat(n, label, sub) { return '<div class="jtp-stat"><b>' + esc(n) + '</b><span>' + esc(label) + '</span><small>' + esc(sub) + '</small></div>'; }
  function row(v) {
    return '<details class="jtp-v jtp-' + v.k[0] + '"><summary><span class="jtp-badge">' + esc(v.k[1]) + '</span>' +
      '<span class="jtp-when"><b>' + esc(when(v.last)) + '</b>' + (v.days > 1 || new Date(v.last) - new Date(v.first) > 3600e3 ? '<small>first ' + esc(when(v.first)) + '</small>' : '') + '</span>' +
      '<span class="jtp-from"><b>' + esc(place(v)) + '</b><small>' + esc(v.org || 'Network unknown') + '</small></span>' +
      '<span class="jtp-pages">' + v.pages.map(function (p) { return '<span>' + esc(p.path) + ' <small>' + p.views + '× · ' + dur(p.secs) + '</small></span>'; }).join('') + '</span>' +
      '<span class="jtp-tot"><b>' + dur(v.secs) + '</b><small>' + v.views + ' view' + (v.views > 1 ? 's' : '') + ' · ' + esc(v.dev || '') + '</small></span></summary>' +
      '<div class="jtp-more"><p class="jtc-muted jtc-small">Visitor ' + esc(v.vid) + (v.ref ? ' · came from ' + esc(v.ref) : ' · typed or direct') + (v.tag ? ' · link tag “' + esc(v.tag) + '”' : '') +
      ' · ' + esc(v.days) + ' day' + (v.days > 1 ? 's' : '') + '</p><ol class="jtp-trail">' + v.trail.map(function (s) { return '<li><b>' + esc(when(s.at)) + '</b> ' + esc(s.path) + '</li>'; }).join('') + '</ol>' +
      (v.own ? '' : '<button type="button" class="jtc-mini" data-me="' + esc(v.vid) + '">This is me</button>') + '</div></details>';
  }

  // ---------- Work photos ----------
  var cache = {};
  function signed(key) {
    if (!key) return Promise.resolve(null);
    if (cache[key] && cache[key].t > Date.now() - 8 * 60000) return Promise.resolve(cache[key].u);
    return sb.storage.from(BUCKET).createSignedUrl(key, 600).then(function (r) { if (r.error) return null; cache[key] = { u: r.data.signedUrl, t: Date.now() }; return r.data.signedUrl; });
  }
  function photos() {
    return sb.from('jt_work_photos').select('*').order('sort').then(function (r) {
      if (r.error) throw r.error;
      var rows = r.data, have = rows.filter(function (x) { return x.original_key; }).length;
      var STATUS = { live: 'On the site', waiting: 'Waiting on your yes', private: 'Private' };
      main.innerHTML = '<h1 class="jtp-h1">Work photos</h1><p class="jtc-muted">Each report as a pair: the original on the left, the blurred version on the right. ' +
        have + ' of ' + rows.length + ' originals saved. Both versions stay in the private bucket and open only by a 10-minute private link after sign-in. None of these reports are on the public site.</p>' +
        '<div class="jtp-cases">' + rows.map(function (x) {
          var pub = x.public_path ? '/' + x.public_path : null;
          return '<article class="jtp-case" data-slug="' + esc(x.slug) + '"><header><h2>' + esc(x.title) + '</h2><span class="jtp-badge">' + esc(STATUS[x.status] || x.status) + '</span></header>' +
            '<div class="jtp-pair">' +
            '<figure class="jtp-o"><figcaption>Original <small>private</small></figcaption><div class="jtp-frame">' + (x.original_key ? '<span class="jtc-muted">Loading…</span>' : '<span class="jtp-empty">Original not saved yet</span>') + '</div>' +
            '<label class="jtc-mini">' + (x.original_key ? 'Replace original' : 'Add original') + '<input type="file" accept="image/*,application/pdf" data-kind="original" hidden></label></figure>' +
            '<figure class="jtp-b"><figcaption>Blurred <small>' + (pub ? 'public' : 'not public') + '</small></figcaption><div class="jtp-frame">' +
            (pub ? '<a href="' + esc(pub) + '" target="_blank" rel="noopener"><img loading="lazy" alt="Blurred ' + esc(x.title) + '" src="' + esc(pub) + '"></a>' :
              x.blurred_key ? '<span class="jtc-muted">Loading…</span>' : '<span class="jtp-empty">Blurred version not saved yet</span>') + '</div>' +
            (pub ? '' : '<label class="jtc-mini">' + (x.blurred_key ? 'Replace blurred' : 'Add blurred') + '<input type="file" accept="image/*" data-kind="blurred" hidden></label>') + '</figure></div>' +
            (x.note ? '<p class="jtc-muted jtc-small">' + esc(x.note) + '</p>' : '') + '</article>';
        }).join('') + '</div>';
      rows.forEach(function (x) {
        var card = main.querySelector('[data-slug="' + CSS.escape(x.slug) + '"]');
        [['original_key', '.jtp-o'], ['blurred_key', '.jtp-b']].forEach(function (k) {
          var key = x[k[0]];
          if (!key || (k[0] === 'blurred_key' && x.public_path)) return;
          signed(key).then(function (u) {
            var f = card.querySelector(k[1] + ' .jtp-frame');
            if (!u) { f.innerHTML = '<span class="jtc-err">Could not open the private file.</span>'; return; }
            f.innerHTML = /\.pdf$/i.test(key) ? '<a href="' + esc(u) + '" target="_blank" rel="noopener">Open PDF</a>' :
              '<a href="' + esc(u) + '" target="_blank" rel="noopener"><img alt="' + esc(x.title) + '" src="' + esc(u) + '"></a>';
          });
        });
        [].forEach.call(card.querySelectorAll('input[type=file]'), function (inp) {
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
      var patch = { updated_at: new Date().toISOString() }; patch[kind === 'original' ? 'original_key' : 'blurred_key'] = key;
      return sb.from('jt_work_photos').update(patch).eq('slug', row.slug).then(function (r) { if (r.error) throw r.error; photos(); });
    }).catch(function (e) { lab.firstChild.textContent = 'Failed: ' + (e.message || e); });
  }
})();
