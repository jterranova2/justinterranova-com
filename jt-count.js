/* Visit counter for justinterranova.com. Same anonymous, cookieless counter as Live Miniatures (liveminiatures.com/t.js),
   and the counts go to the same owner's view, readable only by the site's owner. A random ID ('lm-vid') is kept in the
   browser; no name or email is sent, and the IP address is never sent to or stored by this site. Sends 'view' when a page
   opens and 'leave' (seconds on screen) when it is hidden or closed. Place: once per tab session the browser asks GeoJS
   for the city and network owner of its connection; only those and a position rounded to about 10 km are kept.
   Skipped as in t.js: robots, Global Privacy Control, the owner's own browsers (?lm-count=off), no place lookup for
   Do Not Track or European time zones. /ewr/ is counted by liveminiatures.com/t.js, so it is skipped here.
   Tagged links: ?r=<tag> (letters, digits, - and _) is kept as the visit's campaign, with source 'tag', so a link made
   for one person shows as that tag in the owner's view. */
(function () {
  try { if (location.hash === '#creator' || localStorage.getItem('jt-cr') === '1') { var s = document.createElement('script'); s.src = '/creator/creator.js?v=4'; s.defer = true; document.head.appendChild(s); } } catch (e) {}
})();
(function () {
  var SB = 'https://bbrznvcfsrkdcppsphfi.supabase.co', KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  var GEO = 'https://get.geojs.io/v1/ip/geo.json';
  function get(k, s) { try { return (s || localStorage).getItem(k); } catch (e) { return null; } }
  function set(k, v, s) { try { (s || localStorage).setItem(k, v); } catch (e) {} }
  var host = location.hostname.replace(/^www\./, '');
  var site = host === 'justinterranova.com' ? host : '';
  if (!site) return;
  if (/^\/(ewr|names|captive|ufo|sjc)(\/|$)/.test(location.pathname)) return;
  try { var c = new URLSearchParams(location.search).get('lm-count'); if (c === 'off' || c === 'on') set('lm-count', c); } catch (e) {}
  if (navigator.webdriver || navigator.globalPrivacyControl === true) return;
  if (/bot|crawl|spider|slurp|preview|headless|lighthouse|facebookexternalhit|embedly|quora link|whatsapp|telegram/i.test(navigator.userAgent || '')) return;
  if (get('lm-count') === 'off') return;
  if (window.top !== window) return;

  var vid = get('lm-vid');
  if (!vid || !/^[a-z0-9]{12,32}$/.test(vid)) {
    vid = '';
    var a = new Uint8Array(16); (window.crypto || window.msCrypto).getRandomValues(a);
    for (var i = 0; i < a.length; i++) vid += 'abcdefghijklmnopqrstuvwxyz0123456789'.charAt(a[i] % 36);
    set('lm-vid', vid);
  }
  var q = new URLSearchParams(location.search);
  var ref = '';
  // Where the visitor came from (site name only). Moves inside this site aren't counted as a source.
  try {
    var r = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, '') : '';
    if (!/(^|\.)justinterranova\.com$/.test(r)) ref = r;
  } catch (e) {}
  var first = null;
  try { first = JSON.parse(get('lm-first') || 'null'); } catch (e) {}
  var tag = (q.get('r') || '').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 60);
  if (!first || tag) {
    first = tag ? { src: 'tag', med: 'link', camp: tag }
      : { src: (q.get('utm_source') || '').slice(0, 60) || null, med: (q.get('utm_medium') || '').slice(0, 60) || null,
          camp: (q.get('utm_campaign') || '').slice(0, 60) || null };
    set('lm-first', JSON.stringify(first));
  }
  var dev = innerWidth < 700 ? 'phone' : innerWidth < 1100 && matchMedia('(pointer: coarse)').matches ? 'tablet' : 'desktop';
  var path = ('/' + (location.pathname || '/').replace(/index\.html$/, '').replace(/[^A-Za-z0-9\/._~%-]/g, '').replace(/^\/+/, '')).slice(0, 120);
  function send(rows) {
    try {
      fetch(SB + '/rest/v1/lm_events', { method: 'POST', keepalive: true,
        headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify(rows) }).catch(function () {});
    } catch (e) {}
  }
  function row(name, props, g) {
    var o = { vid: vid, name: name, path: path, ref: ref.slice(0, 80) || null, src: first.src, med: first.med, camp: first.camp,
              dev: dev, props: props || null, site: site };
    if (g) for (var k in g) if (g[k] != null) o[k] = g[k];
    return o;
  }

  // Approximate place, looked up once per tab session. Only these fields are kept; the IP in GeoJS's answer is dropped.
  function str(v, n) { v = v == null ? '' : String(v).trim(); return v && v !== '0' ? v.slice(0, n) : null; }
  function deg(v, lim) { v = parseFloat(v); return isFinite(v) && Math.abs(v) <= lim ? Math.round(v * 10) / 10 : null; }
  function place(j) {
    var cc = str(j.country_code, 2);
    return { city: str(j.city, 80), region: str(j.region, 80), country: str(j.country, 60),
             cc: cc && /^[A-Z]{2}$/.test(cc) ? cc : null, org: str(j.organization_name, 100),
             asn: /^\d{1,10}$/.test(String(j.asn)) ? +j.asn : null, lat: deg(j.latitude, 90), lon: deg(j.longitude, 180) };
  }
  function lookup() {
    var cached = null;
    try { cached = JSON.parse(get('lm-geo', sessionStorage) || 'null'); } catch (e) {}
    if (cached) return Promise.resolve(cached);
    if (navigator.doNotTrack === '1' || window.doNotTrack === '1' || !window.fetch) return Promise.resolve(null);
    // No place lookup for browsers set to a European time zone (EU and UK rules ask for consent first); still counted.
    try { if (/^Europe\//.test(Intl.DateTimeFormat().resolvedOptions().timeZone || '')) return Promise.resolve(null); } catch (e) {}
    var ctl = window.AbortController ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, 2500);
    return fetch(GEO, { credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: ctl ? ctl.signal : undefined })
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (j) { clearTimeout(timer); if (!j) return null; var g = place(j); set('lm-geo', JSON.stringify(g), sessionStorage); return g; })
      .catch(function () { clearTimeout(timer); return null; });
  }

  // The view goes out once the place is known, or after 2.5 s without it, or at once if the page is closed first.
  var viewSent = false;
  function sendView(g) { if (viewSent) return; viewSent = true; send([row('view', null, g)]); }
  lookup().then(sendView);

  var shown = document.visibilityState === 'visible' ? Date.now() : 0, total = 0, sent = false;
  function flush() {
    sendView(null);
    if (shown) { total += Date.now() - shown; shown = 0; }
    if (sent || total < 1000) return;
    sent = true;
    send([row('leave', { s: Math.min(3600, Math.round(total / 1000)) })]);
  }
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'hidden') flush();
    else if (!shown && !sent) shown = Date.now();
  });
  addEventListener('pagehide', flush);
})();
