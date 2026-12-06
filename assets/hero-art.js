/* Hero art: one thread through twenty years. A bundle of fine light strands
   runs left to right through the places the work happened, in order: a ship,
   a warehouse, an event tent, a truck, a power tower, and ends on the top of
   a rising chart. The strands gather at each stop and fan out between them,
   with light running along them toward the chart.
   Canvas only; draws one still frame for reduced motion. */
(() => {
  const host = document.querySelector('.hz-art');
  if (!host) return;
  const cv = document.createElement('canvas');
  host.appendChild(cv);
  const ctx = cv.getContext('2d');
  if (!ctx) return;

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const MINT = [143, 245, 207], TEAL = [94, 214, 230], VIOLET = [178, 156, 255];
  const FILL = 'rgba(5,7,8,0.94)', RIM = 'rgba(143,245,207,0.18)';
  let W = 0, H = 0, u = 1, k = 1, y0 = 0, dpr = 1, phone = false;
  let stops = {}, knots = [], strands = [], comets = [], running = false, seen = true, raf = 0, lastDraw = 0;
  let lite = false, gaveUp = false, cost = 0, frames = 0, ready = false, glow = 0;

  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (c1, c2, t) => [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  // widths of each stop in scene units, left to right, in career order
  const WID = { ship: 200, wh: 130, tent: 120, truck: 110, tower: 70, chart: 96 };
  const ORDER = ['ship', 'wh', 'tent', 'truck', 'tower', 'chart'];
  let GAP = 46, LEAD = 70, TAIL = 34;

  // scene coordinates: x from the stop's left edge, y as height above the ground
  const P = (name, x, y) => [stops[name] + x * k, y0 - y * k];

  function layout() {
    const r = host.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    phone = W < 761;
    u = phone ? Math.min(H / 330, W / 700) : Math.min(H / 600, W / 1200);
    y0 = phone ? H - 30 * u : H - 92 * u;
    GAP = phone ? 24 : 46; LEAD = phone ? 26 : 70; TAIL = phone ? 14 : 34;
    // start right of the buttons: mid widths have the copy and buttons further across
    const x0 = phone ? 10 : W * (W < 1180 ? 0.5 : 0.34), x1 = phone ? W - 8 : W - 48 * u;
    const total = LEAD + ORDER.reduce((s, n) => s + WID[n], 0) + GAP * (ORDER.length - 1) + TAIL;
    k = Math.min((x1 - x0) / total, (y0 - (phone ? 12 : 40 * u)) / 250, phone ? 0.6 : 1.15);
    let x = x1 - (total - LEAD) * k; // right-anchored so the chart sits near the edge
    for (const n of ORDER) { stops[n] = x; x += (WID[n] + GAP) * k; }

    // where the thread gathers: just over each stop, along the tower's arm, onto the last bar
    knots = [
      [stops.ship - LEAD * k, y0 - 120 * k],
      P('ship', 104, 96),
      P('wh', 65, 116),
      P('tent', 60, 96),
      P('truck', 54, 78),
      P('tower', 96, 170),
      P('chart', 86, 176),
    ];

    seed = 11;
    const n = lite ? 8 : phone ? 11 : 18;
    strands = [];
    for (let i = 0; i < n; i++) {
      strands.push({
        t: n === 1 ? 0 : i / (n - 1) - 0.5,
        ph: rnd() * Math.PI * 2,
        sp: 0.2 + rnd() * 0.25,
        al: 0.12 + rnd() * 0.18,
        jit: (rnd() - 0.5) * 2,
      });
    }
    comets = [];
    for (let i = 0; i < (phone ? 2 : 4); i++) comets.push(newComet(rnd() * 5));
  }

  function newComet(delay) {
    return { s: strands[Math.floor(rnd() * strands.length)], p: -delay * 0.6, v: 0.55 + rnd() * 0.3 };
  }

  // Catmull-Rom through the knots; p runs 0..knots.length-1
  function spine(p) {
    const n = knots.length - 1, i = Math.max(0, Math.min(n - 1, Math.floor(p))), t = p - i;
    const a = knots[Math.max(0, i - 1)], b = knots[i], c = knots[i + 1], d = knots[Math.min(n, i + 2)];
    const t2 = t * t, t3 = t2 * t;
    const f = (A, B, C, D) => 0.5 * (2 * B + (-A + C) * t + (2 * A - 5 * B + 4 * C - D) * t2 + (-A + 3 * B - 3 * C + D) * t3);
    return [f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])];
  }
  // one strand: gathered at every knot, fanned between, breathing slowly
  function strandAt(s, p, time) {
    const [x, y] = spine(p);
    const local = p - Math.floor(p), seg = Math.floor(p);
    const fan = Math.sin(Math.PI * local);
    const width = (seg === 0 ? 30 : seg === knots.length - 2 ? 16 : 26) * k;
    const wob = Math.sin(time * s.sp + s.ph + p * 1.7) * 7 * k;
    return [x, y + fan * (s.t * width + wob + s.jit * 3 * k)];
  }

  // ---- the stops: dark silhouettes with a faint mint rim ----
  function poly(pts, fill = FILL, rim = RIM) {
    ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath(); ctx.fillStyle = fill; ctx.fill();
    if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = 1; ctx.stroke(); }
  }
  function rect(name, x, y, w, h, fill, rim) { poly([P(name, x, y), P(name, x + w, y), P(name, x + w, y + h), P(name, x, y + h)], fill, rim); }
  function line(name, pts, w, col = RIM) {
    ctx.beginPath(); const a = P(name, pts[0][0], pts[0][1]); ctx.moveTo(a[0], a[1]);
    for (let i = 1; i < pts.length; i++) { const b = P(name, pts[i][0], pts[i][1]); ctx.lineTo(b[0], b[1]); }
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke();
  }
  function lamp(pt, col, r = 1.4) {
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = col; ctx.beginPath(); ctx.arc(pt[0], pt[1], Math.max(0.9, r * k), 0, Math.PI * 2); ctx.fill(); ctx.restore();
  }

  function drawShip() {
    poly([P('ship', 0, 22), P('ship', 10, 0), P('ship', 188, 0), P('ship', 200, 24), P('ship', 200, 20)].concat([P('ship', 0, 18)]));
    const hs = [16, 24, 30, 24, 18, 26, 22];
    hs.forEach((h, i) => rect('ship', 18 + i * 20, 20, 18, h));
    rect('ship', 160, 20, 22, 46);
    rect('ship', 166, 66, 8, 8);
    for (let r = 0; r < 2; r++) for (let w = 0; w < 3; w++) if ((r + w) % 3 !== 1) lamp(P('ship', 164 + w * 6, 58 - r * 8), 'rgba(242,198,109,0.7)', 1.2);
  }
  function drawWarehouse() {
    poly([P('wh', 0, 0), P('wh', 0, 62), P('wh', 65, 88), P('wh', 130, 62), P('wh', 130, 0)]);
    for (let d = 0; d < 3; d++) {
      const x = 14 + d * 38;
      line('wh', [[x, 0], [x, 26], [x + 26, 26], [x + 26, 0]], 1, 'rgba(143,245,207,0.12)');
    }
    lamp(P('wh', 65, 70), 'rgba(242,198,109,0.75)', 1.6);
  }
  function drawTent() {
    poly([P('tent', 0, 0), P('tent', 6, 26), P('tent', 30, 64), P('tent', 60, 44), P('tent', 90, 64), P('tent', 114, 26), P('tent', 120, 0)]);
    line('tent', [[30, 64], [30, 76]], 1.2 * k + 0.4);
    line('tent', [[90, 64], [90, 76]], 1.2 * k + 0.4);
    // scalloped valance along the eave and a doorway, so it reads as a tent
    const sc = [];
    for (let i = 0; i <= 12; i++) sc.push([6 + i * 9, i % 2 ? 22 : 26]);
    line('tent', sc, 1, 'rgba(143,245,207,0.28)');
    line('tent', [[48, 0], [60, 20], [72, 0]], 1, 'rgba(143,245,207,0.22)');
    for (const px of [30, 90]) poly([P('tent', px, 76), P('tent', px + 9, 73), P('tent', px, 70)], 'rgba(143,245,207,0.45)', null);
  }
  function drawTruck() {
    poly([P('truck', 0, 8), P('truck', 0, 54), P('truck', 74, 54), P('truck', 74, 8)]);
    poly([P('truck', 77, 8), P('truck', 77, 38), P('truck', 96, 38), P('truck', 108, 22), P('truck', 110, 8)]);
    for (const wx of [16, 58, 96]) {
      const c = P('truck', wx, 7);
      ctx.beginPath(); ctx.arc(c[0], c[1], 7 * k, 0, Math.PI * 2); ctx.fillStyle = FILL; ctx.fill();
      ctx.strokeStyle = RIM; ctx.lineWidth = 1; ctx.stroke();
    }
    lamp(P('truck', 108, 18), 'rgba(242,220,170,0.8)', 1.5);
  }
  function drawTower(time) {
    const w = Math.max(1.2, 3.2 * k);
    line('tower', [[2, 0], [31, 204]], w, FILL); line('tower', [[68, 0], [39, 204]], w, FILL);
    const TR = phone ? 'rgba(143,245,207,0.42)' : 'rgba(143,245,207,0.26)';
    line('tower', [[2, 0], [31, 204]], phone ? 1.2 : 1, TR); line('tower', [[68, 0], [39, 204]], phone ? 1.2 : 1, TR);
    line('tower', [[31, 204], [35, 236], [39, 204]], Math.max(1, 2 * k), FILL);
    // lattice between the legs
    const zig = [];
    for (let i = 0; i <= 12; i++) {
      const f = i / 12, y = f * 204, xl = lerp(2, 31, f), xr = lerp(68, 39, f);
      zig.push(i % 2 ? [xl, y] : [xr, y]);
    }
    line('tower', zig, phone ? 1 : 0.8, phone ? 'rgba(143,245,207,0.3)' : 'rgba(143,245,207,0.16)');
    // cross arms, with insulators hanging at the tips
    line('tower', [[-26, 170], [96, 170]], Math.max(1.2, 2.6 * k), FILL);
    line('tower', [[-26, 170], [96, 170]], phone ? 1.1 : 0.8, TR);
    line('tower', [[-10, 200], [80, 200]], Math.max(1, 2 * k), FILL);
    line('tower', [[-10, 200], [80, 200]], phone ? 1.1 : 0.8, TR);
    for (const ix of [-24, 94]) line('tower', [[ix, 170], [ix, 160]], Math.max(1, 1.6 * k), 'rgba(143,245,207,0.3)');
    // red beacon on top
    const a = 0.35 + 0.55 * Math.max(0, Math.sin(time * 1.7));
    const pt = P('tower', 35, 238);
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], 7 * u);
    g.addColorStop(0, `rgba(255,120,104,${a})`); g.addColorStop(1, 'rgba(255,107,94,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pt[0], pt[1], 7 * u, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    lamp(pt, `rgba(255,150,135,${Math.min(1, a + 0.2)})`, 1.2);
  }
  function drawChart() {
    const hs = [46, 78, 118, 168];
    hs.forEach((h, i) => {
      const last = i === hs.length - 1;
      const top = rgba(MINT, last ? 0.30 + glow * 0.25 : 0.08 + i * 0.04);
      rect('chart', i * 26, 0, 16, h, top, rgba(MINT, last ? 0.75 : 0.32));
    });
    line('chart', [[-8, 0], [104, 0]], 1, 'rgba(143,245,207,0.25)');
  }

  function drawGround() {
    const g = ctx.createLinearGradient(knots[0][0], 0, W, 0);
    g.addColorStop(0, rgba(MINT, 0)); g.addColorStop(0.35, rgba(MINT, 0.2)); g.addColorStop(1, rgba(TEAL, 0.08));
    ctx.strokeStyle = g; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(knots[0][0], y0 + 0.5); ctx.lineTo(W, y0 + 0.5); ctx.stroke();
    const h = ctx.createLinearGradient(0, y0 - 70 * k, 0, y0 + 6 * k);
    h.addColorStop(0, rgba(MINT, 0)); h.addColorStop(1, rgba(MINT, 0.04));
    ctx.fillStyle = h; ctx.fillRect(knots[0][0], y0 - 70 * k, W - knots[0][0], 76 * k);
    // a soft haze behind the tower and chart, where the thread ends
    const c = P('tower', 60, 150);
    const r = ctx.createRadialGradient(c[0], c[1], 10 * k, c[0], c[1], 320 * k);
    r.addColorStop(0, 'rgba(143,245,207,0.06)'); r.addColorStop(1, 'rgba(143,245,207,0)');
    ctx.fillStyle = r; ctx.fillRect(c[0] - 340 * k, c[1] - 340 * k, 680 * k, 680 * k);
  }

  function drawThread(time) {
    const N = knots.length - 1, steps = (lite ? 22 : phone ? 26 : 34) * N;
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const g = ctx.createLinearGradient(knots[0][0], 0, knots[N][0], 0);
    g.addColorStop(0, rgba(VIOLET, 0));
    g.addColorStop(0.18, rgba(VIOLET, 0.55));
    g.addColorStop(0.5, rgba(TEAL, 0.75));
    g.addColorStop(1, rgba(mix(MINT, [255, 255, 255], 0.25), 0.95));
    ctx.strokeStyle = g;
    for (const s of strands) {
      ctx.beginPath();
      for (let j = 0; j <= steps; j++) {
        const q = strandAt(s, (j / steps) * N, time);
        j ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
      }
      if (!lite) { ctx.globalAlpha = s.al * 0.18; ctx.lineWidth = 5 * Math.max(k, 0.5); ctx.stroke(); }
      ctx.globalAlpha = s.al; ctx.lineWidth = Math.max(0.7, 0.95 * Math.max(k, 0.7)); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    // light running along the strands toward the chart
    for (const c of comets) {
      if (c.p < 0 || c.p > N) continue;
      const head = c.p, tail = Math.max(0, c.p - 0.6), seg = 16;
      let prev = strandAt(c.s, tail, time);
      for (let j = 1; j <= seg; j++) {
        const t = lerp(tail, head, j / seg), q = strandAt(c.s, t, time);
        ctx.strokeStyle = rgba(mix(MINT, [255, 255, 255], 0.5), 0.75 * (j / seg));
        ctx.lineWidth = 1.4 * Math.max(k, 0.7);
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
        prev = q;
      }
      const hd = strandAt(c.s, head, time), R = 9 * Math.max(k, 0.6);
      const rg = ctx.createRadialGradient(hd[0], hd[1], 0, hd[0], hd[1], R);
      rg.addColorStop(0, 'rgba(235,255,248,0.85)'); rg.addColorStop(1, rgba(MINT, 0));
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(hd[0], hd[1], R, 0, Math.PI * 2); ctx.fill();
    }
    // the end point on the chart, brighter when light arrives
    const e = knots[N], R = (14 + glow * 8) * Math.max(k, 0.6);
    const eg = ctx.createRadialGradient(e[0], e[1], 0, e[0], e[1], R);
    eg.addColorStop(0, `rgba(235,255,248,${0.7 + glow * 0.3})`); eg.addColorStop(1, rgba(MINT, 0));
    ctx.fillStyle = eg; ctx.beginPath(); ctx.arc(e[0], e[1], R, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function frame(time) {
    ctx.clearRect(0, 0, W, H);
    drawGround();
    drawChart();
    drawShip(); drawWarehouse(); drawTent(); drawTruck(); drawTower(time);
    drawThread(time);
  }

  function tick(ms) {
    raf = 0;
    if (!running) return;
    const t = ms / 1000;
    if (ms - lastDraw > 32) {
      const dt = lastDraw ? Math.min(0.1, (ms - lastDraw) / 1000) : 0;
      lastDraw = ms;
      const N = knots.length - 1;
      glow = Math.max(0, glow - dt * 0.8);
      for (let i = 0; i < comets.length; i++) {
        comets[i].p += comets[i].v * dt;
        if (comets[i].p > N) { glow = 1; comets[i] = newComet(1 + Math.random() * 4); }
      }
      const t0 = performance.now();
      frame(t);
      cost = cost * 0.9 + (performance.now() - t0) * 0.1; frames++;
      if (frames > 24 && cost > 14) {
        if (!lite) { lite = true; frames = 0; cost = 0; layout(); }
        else { gaveUp = true; stop(); frame(t); return; }
      }
    }
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (still.matches) { running = false; comets.forEach((c, i) => { c.p = [1.6, 3.4, 4.6, 2.5][i] || 2; }); glow = 0.5; frame(12); return; }
    if (running || gaveUp || !ready || !seen || document.hidden) return;
    running = true; lastDraw = 0;
    raf = requestAnimationFrame(tick);
  }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

  layout(); frame(0);
  setTimeout(() => { ready = true; start(); }, 1400);
  let rz = 0;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { layout(); frame(performance.now() / 1000); if (!running) start(); }, 120); });
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : start(); });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; seen ? start() : stop(); }).observe(host);
  }
  (still.addEventListener ? still.addEventListener('change', () => { stop(); start(); }) : 0);
})();
