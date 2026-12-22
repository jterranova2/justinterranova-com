/* Sample delivery report. The data is generated here from a fixed seed: every name and figure is made up. */
(function () {
  'use strict';
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  var DAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  var DEPOT = ['Alder', 'Birch', 'Cedar', 'Maple'], SERVICE = ['Standard', 'Priority', 'Bulk'];
  var REASON = ['Loaded late', 'Traffic', 'Address problem', 'Truck repair', 'Item missing', 'Weather'];
  var COST_TARGET = 27;

  // ---- made-up data
  var seed = 20250117;
  function rnd() { seed = (seed + 0x6D2B79F5) | 0; var t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }
  function pick(w) { var s = 0, i; for (i = 0; i < w.length; i++) s += w[i]; var r = rnd() * s; for (i = 0; i < w.length; i++) { r -= w[i]; if (r < 0) return i; } return w.length - 1; }
  var ROWS = [];
  (function () {
    var share = [32, 24, 26, 18], base = [.055, .075, .07, .13];
    for (var m = 0; m < 12; m++) {
      var n = Math.round(380 + 50 * Math.sin((m - 2) / 12 * 6.283) + (m > 9 ? 70 : 0) + rnd() * 24);
      for (var k = 0; k < n; k++) {
        var d = pick(share), s = pick([60, 25, 15]), slip = d === 2 && m > 6 ? .045 * (m - 6) : 0, fix = d === 3 ? -.006 * m : 0;
        var p = Math.max(.02, base[d] + slip + fix + (s === 2 ? .035 : s === 1 ? -.015 : 0) + (m < 2 || m === 11 ? .015 : 0));
        var late = rnd() < p, r = -1;
        if (late) r = rnd() < slip / p ? 0 : pick([22, 24, 18, 14, 13, m < 2 || m === 11 ? 22 : 5]);
        var cost = [23, 31, 37][s] * (.82 + rnd() * .3) + (late ? 6 + rnd() * 12 : 0);
        ROWS.push({ id: 0, m: m, day: 1 + Math.floor(rnd() * DAYS[m]), d: d, s: s, r: r, over: late ? 1 + pick([62, 25, 13]) : 0, cost: Math.round(cost * 100) / 100 });
      }
    }
    ROWS.sort(function (a, b) { return a.m - b.m || a.day - b.day; });
    ROWS.forEach(function (x, i) { x.id = 10001 + i; });
  })();

  // ---- state and measures
  var S = { period: 'all', depot: -1, service: -1, reason: -1, target: 92 };
  function inPeriod(m, p) { return p === 'all' || (p.charAt(0) === 'm' ? m === +p.slice(1) : m >= 12 - +p.slice(1)); }
  function slice(skip) {
    return ROWS.filter(function (x) {
      return (skip === 'period' || inPeriod(x.m, S.period)) && (skip === 'depot' || S.depot < 0 || x.d === S.depot) && (S.service < 0 || x.s === S.service);
    });
  }
  function sum(rows) {
    var o = { n: rows.length, late: 0, why: 0, cost: 0, by: REASON.map(function () { return 0; }) };
    rows.forEach(function (x) { o.cost += x.cost; if (x.r >= 0) { o.late++; o.by[x.r]++; if (x.r === S.reason) o.why++; } });
    o.ontime = o.n ? 100 * (o.n - o.late) / o.n : null;
    o.whyRate = o.n ? 100 * o.why / o.n : null;
    o.avg = o.n ? o.cost / o.n : null;
    return o;
  }
  function group(rows, key, len) { var g = []; for (var i = 0; i < len; i++) g.push([]); rows.forEach(function (x) { if (x[key] >= 0) g[x[key]].push(x); }); return g.map(sum); }
  function r1(v) { return Math.round(v * 10) / 10; }
  function pct(v) { return v === null ? '–' : r1(v).toFixed(1) + '%'; }
  function num(v) { return v.toLocaleString('en-US'); }
  function usd(v) { return v === null ? '–' : '$' + v.toFixed(2); }
  function status(v) { v = r1(v); return v >= S.target ? ['good', '✓', 'On target'] : v >= S.target - 3 ? ['near', '!', 'Close'] : ['bad', '×', 'Off target']; }

  // ---- small helpers
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; }
  function svg(tag, at, text) { var e = document.createElementNS('http://www.w3.org/2000/svg', tag); for (var k in at) e.setAttribute(k, at[k]); if (text !== undefined) e.textContent = text; return e; }
  function chip(st) { var s = el('span', 'st st-' + st[0]), i = el('i', '', st[1]); i.setAttribute('aria-hidden', 'true'); s.appendChild(i); s.appendChild(document.createTextNode(st[2])); return s; }
  var tip = $('tip');
  function showTip(node, head, lines) {
    tip.textContent = ''; tip.appendChild(el('b', '', head)); lines.forEach(function (t) { tip.appendChild(el('div', '', t)); });
    tip.hidden = false;
    var b = node.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight, x = Math.min(innerWidth - w - 8, Math.max(8, b.left + b.width / 2 - w / 2));
    var y = b.top - h - 8; if (y < 64) y = Math.min(innerHeight - h - 8, b.bottom + 8);
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
  }
  function hideTip() { tip.hidden = true; }
  function tipped(node, head, lines) {
    node.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') showTip(node, head, lines); });
    node.addEventListener('pointerleave', hideTip); node.addEventListener('blur', hideTip);
    node.addEventListener('focus', function () { if (node.matches(':focus-visible')) showTip(node, head, lines); });
  }
  addEventListener('scroll', hideTip, { passive: true });
  function set(patch) { for (var k in patch) S[k] = patch[k]; hideTip(); draw(); }
  function toggle(key, v, off) { var p = {}; p[key] = S[key] === v ? off : v; set(p); }

  function periodName(p) { return p === 'all' ? 'all year' : p.charAt(0) === 'm' ? FULL[+p.slice(1)] : 'the last ' + p.slice(1) + ' months'; }

  // ---- drawing
  function drawFilters() {
    [['f-period', S.period, 'all'], ['f-depot', S.depot, -1], ['f-service', S.service, -1]].forEach(function (f) { var n = $(f[0]); n.value = String(f[1]); n.classList.toggle('is-on', f[1] !== f[2]); });
    $('f-clear').disabled = S.period === 'all' && S.depot < 0 && S.service < 0 && S.reason < 0;
    $('t-val').textContent = S.target + '%'; $('t-down').setAttribute('aria-disabled', S.target <= 80); $('t-up').setAttribute('aria-disabled', S.target >= 99);
    $('scope').textContent = 'Showing ' + (S.depot < 0 ? 'every depot' : S.depot >= 0 ? DEPOT[S.depot] : '') + ', ' + (S.service < 0 ? 'every service' : SERVICE[S.service].toLowerCase() + ' service') + ', ' + periodName(S.period) + (S.reason >= 0 ? '. Late reason: ' + REASON[S.reason].toLowerCase() : '') + '.';
  }
  function drawCards(t) {
    var box = $('cards'); box.textContent = '';
    function card(label, val, foot) { var c = el('div', 'rp-kpi'); c.appendChild(el('p', '', label)); c.appendChild(el('p', 'v', val)); if (typeof foot === 'string') c.appendChild(el('p', '', foot)); else if (foot) c.appendChild(foot); box.appendChild(c); }
    card('On time', pct(t.ontime), t.n ? chip(status(t.ontime)) : '');
    card('Deliveries', num(t.n), 'in this selection');
    if (S.reason >= 0) card('Late: ' + REASON[S.reason].toLowerCase(), num(t.why), t.late ? Math.round(100 * t.why / t.late) + '% of ' + num(t.late) + ' late' : 'none late');
    else card('Late', num(t.late), t.n ? pct(100 * t.late / t.n) + ' of deliveries' : '');
    var ok = t.avg !== null && Math.round(t.avg * 100) <= COST_TARGET * 100;
    card('Cost per delivery', usd(t.avg), t.n ? chip([ok ? 'good' : 'near', ok ? '✓' : '!', (ok ? 'Within' : 'Over') + ' $' + COST_TARGET]) : '');
  }
  var lineData = null;
  function drawLine() {
    var g = lineData, why = S.reason >= 0, box = $('line'), had = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.m : null;
    $('c1').textContent = why ? 'Late from “' + REASON[S.reason].toLowerCase() + '” by month, % of deliveries' : 'On time by month';
    $('key').hidden = why; $('key').textContent = 'Target ' + S.target + '%';
    box.textContent = '';
    var W = box.clientWidth, H = box.clientHeight, L = 40, R = 10, T = 22, B = 26; if (!W) return;
    var vals = g.map(function (o) { return why ? o.whyRate : o.ontime; }), real = vals.filter(function (v) { return v !== null; });
    if (!real.length) { box.appendChild(el('p', 'rp-hint', 'No deliveries match.')); return; }
    var lo, hi, step;
    if (why) { lo = 0; hi = Math.max.apply(null, real); step = hi > 24 ? 10 : hi > 10 ? 5 : hi > 4 ? 2 : 1; hi = Math.max(step, Math.ceil(hi / step) * step); }
    else { hi = 100; lo = Math.floor((Math.min(S.target, Math.min.apply(null, real)) - 1) / 5) * 5; step = hi - lo > 30 ? 10 : 5; if (step === 10) lo = Math.floor(lo / 10) * 10; }
    var bw = (W - L - R) / 12;
    function X(i) { return L + bw * (i + .5); } function Y(v) { return T + (H - T - B) * (hi - v) / (hi - lo); }
    var s = svg('svg', { 'aria-hidden': 'true' });
    for (var v = lo; v <= hi + 1e-9; v += step) { s.appendChild(svg('line', { x1: L, x2: W - R, y1: Y(v), y2: Y(v), stroke: '#1f2629' })); s.appendChild(svg('text', { x: L - 8, y: Y(v) + 4, 'text-anchor': 'end' }, v + '%')); }
    MON.forEach(function (m, i) { s.appendChild(svg('text', { x: X(i), y: H - 6, 'text-anchor': 'middle' }, W < 420 ? m.charAt(0) : m)); });
    if (!why) { s.appendChild(svg('line', { x1: L, x2: W - R, y1: Y(S.target), y2: Y(S.target), stroke: '#b6c0bd', 'stroke-width': 1.5, 'stroke-dasharray': '6 4' })); }
    var path = ''; vals.forEach(function (v, i) { if (v !== null) path += (path && vals[i - 1] !== null ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1); });
    s.appendChild(svg('path', { d: path, fill: 'none', stroke: '#4aa3df', 'stroke-width': 2, 'stroke-linejoin': 'round', 'stroke-linecap': 'round' }));
    var ext = why ? Math.max.apply(null, real) : Math.min.apply(null, real), exti = vals.indexOf(ext);
    vals.forEach(function (v, i) { if (v === null) return; s.appendChild(svg('circle', { cx: X(i), cy: Y(v), r: 4.5, fill: '#4aa3df', stroke: '#131819', 'stroke-width': 2, opacity: inPeriod(i, S.period) ? 1 : .4 })); });
    s.appendChild(svg('text', { x: Math.min(W - R - 18, Math.max(L + 18, X(exti))), y: why ? Y(ext) - 10 : Math.min(H - B - 4, Y(ext) + 20), 'text-anchor': 'middle', 'class': 'lab' }, pct(ext)));
    box.appendChild(s);
    g.forEach(function (o, i) {
      var b = el('button'); b.type = 'button'; b.dataset.m = i; b.style.left = (L + bw * i) + 'px'; b.style.width = bw + 'px';
      var on = S.period === 'm' + i, txt = why ? pct(o.whyRate) + ' of deliveries late for this reason' : pct(o.ontime) + ' on time';
      b.setAttribute('aria-pressed', on); b.setAttribute('aria-label', FULL[i] + ': ' + txt);
      tipped(b, FULL[i], [txt].concat(why ? [] : ['Target ' + S.target + '%']).concat([num(o.n) + ' deliveries, ' + num(o.late) + ' late']));
      b.addEventListener('click', function () { toggle('period', 'm' + i, 'all'); });
      box.appendChild(b); if (had === String(i)) b.focus({ preventScroll: true });
    });
  }
  function bars(id, items, key, max, target) {
    var box = $(id), had = document.activeElement && box.contains(document.activeElement) ? document.activeElement.dataset.k : null; box.textContent = '';
    items.forEach(function (it) {
      var b = el('button', 'rp-row' + (it.st ? ' has-st' : '') + (S[key] >= 0 && S[key] !== it.k ? ' is-dim' : '')); b.type = 'button'; b.dataset.k = it.k; b.setAttribute('aria-pressed', S[key] === it.k);
      b.appendChild(el('span', '', it.name));
      var t = el('span', 'rp-track'), f = el('b'); f.style.width = (it.v === null || !max ? 0 : 100 * it.v / max) + '%'; t.appendChild(f);
      if (target) { var u = el('u'); u.style.left = target + '%'; t.appendChild(u); }
      b.appendChild(t); b.appendChild(el('span', 'n', it.text)); if (it.st) b.appendChild(chip(it.st));
      tipped(b, it.name, it.tip); b.addEventListener('click', function () { toggle(key, it.k, -1); });
      box.appendChild(b); if (had === String(it.k)) b.focus({ preventScroll: true });
    });
  }
  function finds(all, t, byD, byR) {
    var out = [];
    if (!t.n) return [[['No deliveries match this selection.']]];
    if (S.depot < 0 && S.reason >= 0) {
      var h = byD.map(function (o, i) { return { i: i, v: o.whyRate, c: o.why }; }).sort(function (a, b) { return b.v - a.v; })[0];
      if (h.c) out.push([[DEPOT[h.i], 1], [' is hit hardest: ' + pct(h.v) + ' of its deliveries ran late for this reason, against ' + pct(t.whyRate) + ' overall.'], { depot: h.i }]);
    } else if (S.depot < 0) {
      var w = byD.map(function (o, i) { return { i: i, v: o.ontime }; }).filter(function (o) { return o.v !== null; }).sort(function (a, b) { return a.v - b.v; })[0];
      var gap = r1(S.target - r1(w.v));
      out.push([[DEPOT[w.i], 1], [gap > 0 ? ' has the lowest on-time rate, ' + pct(w.v) + '. That is ' + gap.toFixed(1) + ' points under target.' : ' has the lowest on-time rate, ' + pct(w.v) + ', and still meets the target.'], { depot: w.i }]);
    }
    if (t.late) {
      var top = byR.slice().sort(function (a, b) { return b.v - a.v; })[0];
      var tie = byR.filter(function (x) { return x.v === top.v; }).length > 1;
      if (S.reason < 0) out.push([['“' + REASON[top.k] + '”', 1], [(tie ? ' is tied for the biggest reason: ' : ' is the biggest reason: ') + num(top.v) + ' of ' + num(t.late) + ' late deliveries, or ' + Math.round(100 * top.v / t.late) + '%.'], { reason: top.k }]);
      var k = S.reason >= 0 ? S.reason : top.k, c = t.by[k];
      if (c > 1) out.push([['Cut “' + REASON[k].toLowerCase() + '” in half', 1], [' and on time goes from ' + pct(t.ontime) + ' to ' + pct(100 * (t.n - t.late + Math.floor(c / 2)) / t.n) + '.'], S.reason >= 0 ? null : { reason: k }]);
    }
    if (S.period === 'all' || S.period === 'l6') {
      var a = sum(all.filter(function (x) { return x.m >= 9; })), b = sum(all.filter(function (x) { return x.m >= 6 && x.m < 9; }));
      if (a.n && b.n) { var ch = r1(r1(a.ontime) - r1(b.ontime)); out.push([[ch < 0 ? 'Slipping' : ch > 0 ? 'Improving' : 'Steady', 1], [': on time was ' + pct(a.ontime) + ' in the last 3 months, ' + (ch ? (ch < 0 ? 'down ' : 'up ') + Math.abs(ch).toFixed(1) + ' points from' : 'the same as') + ' the 3 before.'], { period: 'l3' }]); }
    } else if (S.period.charAt(0) === 'm') {
      var rest = sum(slice('period').filter(function (x) { return x.m !== +S.period.slice(1); }));
      if (rest.n) out.push([[FULL[+S.period.slice(1)], 1], [' was ' + pct(t.ontime) + ' on time. The other 11 months were ' + pct(rest.ontime) + '.'], null]);
    }
    return out.length ? out : [[['Nothing stands out in this selection.']]];
  }
  var findH = 0;
  function drawFinds(list) {
    var u = $('finds'); u.textContent = '';
    list.forEach(function (f) {
      var li = el('li'), act = f[2], n = el(act ? 'button' : 'p'); if (act) { n.type = 'button'; n.addEventListener('click', function () { set(act); $('scope').focus({ preventScroll: true }); $('scope').scrollIntoView({ block: 'center' }); }); }
      f.forEach(function (p) { if (Array.isArray(p)) n.appendChild(p[1] ? el('b', '', p[0]) : document.createTextNode(p[0])); });
      li.appendChild(n); u.appendChild(li);
    });
    // Hold the tallest height seen, so the charts below don't move under the pointer.
    findH = Math.max(findH, u.offsetHeight); u.style.minHeight = findH + 'px';
  }
  function drawTable(rows) {
    var by = $('t-by').value, t = $('table'), note = ''; t.textContent = '';
    function line(cells, head) { var tr = el('tr'); cells.forEach(function (c, i) { var n = el(head || i === 0 ? 'th' : 'td', c && c.l !== undefined || i === 0 ? 'l' : ''); if (head) n.scope = 'col'; else if (i === 0) n.scope = 'row'; if (c && c.node) n.appendChild(c.node); else n.textContent = c && c.l !== undefined ? c.l : c; tr.appendChild(n); }); return tr; }
    var th = el('thead'), tb = el('tbody');
    if (by === 'rows') {
      var late = rows.filter(function (x) { return x.r >= 0 && (S.reason < 0 || x.r === S.reason); }).reverse();
      th.appendChild(line(['Delivery', { l: 'Date' }, { l: 'Depot' }, { l: 'Service' }, { l: 'Reason' }, 'Days late', 'Cost'], 1));
      late.slice(0, 12).forEach(function (x) { tb.appendChild(line(['D-' + x.id, { l: MON[x.m] + ' ' + x.day }, { l: DEPOT[x.d] }, { l: SERVICE[x.s] }, { l: REASON[x.r] }, String(x.over), usd(x.cost)])); });
      note = late.length > 12 ? 'The latest 12 of ' + num(late.length) + '. Filter the report to narrow it down.' : num(late.length) + ' in this selection.';
    } else if (by === 'reason') {
      var o = sum(rows), run = 0;
      th.appendChild(line(['Reason', 'Late', 'Share', 'Running total'], 1));
      o.by.map(function (v, k) { return { k: k, v: v }; }).sort(function (a, b) { return b.v - a.v || a.k - b.k; }).forEach(function (x) { run += x.v; tb.appendChild(line([REASON[x.k], num(x.v), pct(o.late ? 100 * x.v / o.late : null), pct(o.late ? 100 * run / o.late : null)])); });
      note = 'Every reason in this selection.';
    } else {
      var names = by === 'depot' ? DEPOT : FULL;
      th.appendChild(line([by === 'depot' ? 'Depot' : 'Month', 'Deliveries', 'Late', 'On time', { l: 'Status' }, 'Cost per delivery'], 1));
      group(rows, by === 'depot' ? 'd' : 'm', names.length).forEach(function (g, i) { if (g.n) tb.appendChild(line([names[i], num(g.n), num(g.late), pct(g.ontime), { l: '', node: chip(status(g.ontime)) }, usd(g.avg)])); });
    }
    t.appendChild(th); t.appendChild(tb); $('t-note').textContent = note;
  }
  function draw() {
    var rows = slice(), t = sum(rows), byD = group(slice('depot'), 'd', 4), why = S.reason >= 0;
    lineData = group(slice('period'), 'm', 12);
    drawFilters(); drawCards(t); drawLine();
    $('c2').textContent = why ? 'Late from “' + REASON[S.reason].toLowerCase() + '” by depot, % of deliveries' : 'On time by depot';
    var top = Math.max.apply(null, byD.map(function (o) { return o.whyRate || 0; }));
    bars('depots', byD.map(function (o, i) { return { k: i, name: DEPOT[i], v: why ? o.whyRate : o.ontime, text: pct(why ? o.whyRate : o.ontime), st: why || !o.n ? null : status(o.ontime), tip: [pct(o.ontime) + ' on time, target ' + S.target + '%', num(o.n) + ' deliveries, ' + num(o.late) + ' late'].concat(why ? [num(o.why) + ' for this reason'] : []) }; }), 'depot', why ? top : 100, why ? 0 : S.target);
    var byR = t.by.map(function (v, k) { return { k: k, v: v }; }).sort(function (a, b) { return b.v - a.v || a.k - b.k; });
    bars('reasons', byR.map(function (x) { return { k: x.k, name: REASON[x.k], v: x.v, text: num(x.v), tip: [num(x.v) + ' late deliveries', t.late ? Math.round(100 * x.v / t.late) + '% of all late ones here' : ''] }; }), 'reason', byR[0].v, 0);
    drawFinds(finds(rows, t, byD, byR)); drawTable(rows);
  }

  // ---- data model page
  function drawModel() {
    var box = $('model'); box.textContent = '';
    var E = [['Calendar', '365 rows', ['Date', 'Month']], ['Depot', '4 rows', ['Depot name']], ['Deliveries', num(ROWS.length) + ' rows', ['Delivery number', 'Date', 'Depot', 'Service', 'Late reason', 'Days late', 'Cost'], 1], ['Service', '3 rows', ['Service name']], ['Late reason', '6 rows', ['Reason name']]];
    var lines = svg('svg', { 'aria-hidden': 'true' }); box.appendChild(lines);
    var n = E.map(function (e) { var d = el('div', 'rp-ent' + (e[3] ? ' rp-fact' : '')), h = el('h4', '', e[0]), u = el('ul'); h.appendChild(el('span', '', e[1])); d.appendChild(h); e[2].forEach(function (c) { u.appendChild(el('li', '', c)); }); d.appendChild(u); return d; });
    [0, 2, 1, 3, 4].forEach(function (i) { box.appendChild(n[i]); });
    if (innerWidth > 620) { [[0, 1, 1], [1, 3, 1], [3, 1, 2], [4, 3, 2]].forEach(function (p) { n[p[0]].style.gridColumn = p[1]; n[p[0]].style.gridRow = p[2]; }); }
    var o = box.getBoundingClientRect(), f = n[2].getBoundingClientRect();
    [0, 1, 3, 4].forEach(function (i) { var b = n[i].getBoundingClientRect(), left = b.left < f.left, y = b.top + b.height / 2 - o.top, x1 = (left ? b.right : b.left) - o.left, x2 = (left ? f.left : f.right) - o.left;
      lines.appendChild(svg('line', { x1: x1, y1: y, x2: x2, y2: y, stroke: '#4aa3df', 'stroke-width': 1.5 })); });
  }
  function tab(which, focus) {
    ['report', 'model'].forEach(function (k) { var on = k === which, b = $('tab-' + k); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1; $('pane-' + k).hidden = !on; if (on && focus) b.focus(); });
    hideTip(); if (which === 'model') drawModel(); else drawLine();
  }

  // ---- wiring
  function opts(id, list) { list.forEach(function (o) { var e = el('option', '', o[1]); e.value = o[0]; $(id).appendChild(e); }); }
  opts('f-period', [['all', 'All year'], ['l6', 'Last 6 months'], ['l3', 'Last 3 months']].concat(FULL.map(function (m, i) { return ['m' + i, m]; })));
  opts('f-depot', [['-1', 'All depots']].concat(DEPOT.map(function (d, i) { return [i, d]; })));
  opts('f-service', [['-1', 'All services']].concat(SERVICE.map(function (d, i) { return [i, d]; })));
  $('f-period').addEventListener('change', function () { set({ period: this.value }); });
  $('f-depot').addEventListener('change', function () { set({ depot: +this.value }); });
  $('f-service').addEventListener('change', function () { set({ service: +this.value }); });
  $('t-down').addEventListener('click', function () { if (S.target > 80) set({ target: S.target - 1 }); });
  $('t-up').addEventListener('click', function () { if (S.target < 99) set({ target: S.target + 1 }); });
  $('f-clear').addEventListener('click', function () { set({ period: 'all', depot: -1, service: -1, reason: -1 }); $('f-period').focus({ preventScroll: true }); });
  $('t-by').addEventListener('change', function () { drawTable(slice()); });
  ['report', 'model'].forEach(function (k, i, a) { var b = $('tab-' + k); b.addEventListener('click', function () { tab(k); }); b.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); tab(a[1 - i], true); } }); });
  var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { findH = 0; $('finds').style.minHeight = ''; if ($('pane-model').hidden) drawLine(); else drawModel(); }, 120); });
  draw();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawLine);
})();
