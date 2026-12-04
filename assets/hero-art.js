/* Hero art: a night port drawn in light. Three bundles of power lines sweep
   in from the right as fine silk strands, with light running along them,
   over two crane silhouettes standing in the haze and their reflection.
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
  let W = 0, H = 0, u = 1, y0 = 0, dpr = 1, phone = false;
  let bundles = [], comets = [], cranes = [], running = false, seen = true, raf = 0, lastDraw = 0;
  let lite = false, cost = 0, frames = 0, ready = false; // lite: fewer strands, no bloom, for slow devices

  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`;
  const lerp = (a, b, t) => a + (b - a) * t;
  const mix = (c1, c2, t) => [lerp(c1[0], c2[0], t), lerp(c1[1], c2[1], t), lerp(c1[2], c2[2], t)];
  // seeded random so every visit draws the same composition
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

  function layout() {
    const r = host.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, lite ? 1 : 1.5);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    phone = W < 761;
    u = phone ? Math.min(H / 330, W / 700) : Math.min(H / 600, W / 1200);
    y0 = phone ? H - 46 * u : H - 92 * u;
    seed = 7;

    // Cranes, right-anchored: x of the front (water-side) leg, and whether the boom is raised.
    const R = W - 40 * u;
    cranes = [
      { x: R - 420 * u, s: 0.86, raised: false },
      { x: R - 170 * u, s: 1, raised: true },
    ];

    // Three power-line bundles: they enter high on the right and sag toward the left.
    const n = lite ? 8 : phone ? 12 : 22;
    bundles = [0, 1, 2].map(k => {
      const strands = [];
      for (let i = 0; i < n; i++) {
        const t = n === 1 ? 0 : i / (n - 1) - 0.5;
        strands.push({
          t,
          a0: (rnd() - 0.5) * 3 * u,            // tight where the lines leave the tower
          a1: t * (120 + k * 26) * u + (rnd() - 0.5) * 14 * u, // fanned wide where they fade
          ph: rnd() * Math.PI * 2,
          sp: 0.18 + rnd() * 0.22,
          al: 0.11 + rnd() * 0.17,
        });
      }
      return {
        k,
        x0: W + 30 * u, y0: y0 - (phone ? 300 : 352) * u + k * 22 * u,
        x1: W - (phone ? W / u + 60 : 1000) * u, y1: y0 - (phone ? 170 : 210) * u + (1 - k) * 40 * u,
        sag: (86 + k * 14) * u,
        col: k === 0 ? MINT : k === 1 ? TEAL : VIOLET,
        strands,
      };
    });
    comets = [];
    for (let i = 0; i < (phone ? 3 : 5); i++) comets.push(newComet(rnd() * 6));
  }

  function newComet(delay) {
    const b = bundles[Math.floor(rnd() * 3)];
    return { b, s: b.strands[Math.floor(rnd() * b.strands.length)], p: -delay * 0.18, v: 0.10 + rnd() * 0.07 };
  }

  // cubic bezier for one strand at time `time`
  function strandPts(b, s, time) {
    const w1 = Math.sin(time * s.sp + s.ph) * 16 * u;
    const w2 = Math.cos(time * s.sp * 0.8 + s.ph * 1.3) * 22 * u;
    const ax = b.x0, ay = b.y0 + s.a0;
    const bx = b.x1, by = b.y1 + s.a1;
    const sag = b.sag + s.t * 40 * u;
    return [ax, ay,
      lerp(ax, bx, 0.33), lerp(ay, by, 0.33) + sag + w1,
      lerp(ax, bx, 0.70), lerp(ay, by, 0.70) + sag * 0.9 + w2,
      bx, by];
  }
  function bez(p, t) {
    const m = 1 - t;
    return [
      m * m * m * p[0] + 3 * m * m * t * p[2] + 3 * m * t * t * p[4] + t * t * t * p[6],
      m * m * m * p[1] + 3 * m * m * t * p[3] + 3 * m * t * t * p[5] + t * t * t * p[7],
    ];
  }

  // ---- cranes: solid silhouettes with a faint rim of light ----
  function cranePath(c, mirror) {
    const s = c.s * u, X = c.x, Y = y0;
    const sy = v => mirror ? Y + (Y - v) * 0.92 : v;
    const legH = 150 * s, span = 62 * s, boomY = Y - 186 * s, apexY = Y - 268 * s;
    const ax = X + span * 0.45;
    const shapes = [];
    // legs and portal
    const leg = (x) => shapes.push(['poly', [[x - 4.6 * s, Y], [x + 4.6 * s, Y], [x + 3.4 * s, Y - legH], [x - 3.4 * s, Y - legH]]]);
    leg(X); leg(X + span);
    shapes.push(['poly', [[X - 8 * s, Y - legH], [X + span + 8 * s, Y - legH], [X + span + 8 * s, Y - legH - 8 * s], [X - 8 * s, Y - legH - 8 * s]]]);
    shapes.push(['line', [[X, Y - 46 * s], [X + span, Y - 46 * s]], 2.2 * s]);
    shapes.push(['line', [[X, Y - legH - 8 * s], [X + 6 * s, boomY]], 4 * s]);
    shapes.push(['line', [[X + span, Y - legH - 8 * s], [X + span - 6 * s, boomY]], 4 * s]);
    // back reach and machinery house
    shapes.push(['poly', [[X - 4 * s, boomY], [X + span + 120 * s, boomY + 1 * s], [X + span + 120 * s, boomY - 8 * s], [X - 4 * s, boomY - 11 * s]]]);
    shapes.push(['poly', [[X + span + 6 * s, boomY - 8 * s], [X + span + 64 * s, boomY - 8 * s], [X + span + 64 * s, boomY - 30 * s], [X + span + 6 * s, boomY - 30 * s]]]);
    // apex A-frame
    shapes.push(['line', [[X + 4 * s, boomY - 10 * s], [ax, apexY]], 4.6 * s]);
    shapes.push(['line', [[X + span - 4 * s, boomY - 10 * s], [ax, apexY]], 4.6 * s]);
    shapes.push(['line', [[ax, apexY], [X + span + 118 * s, boomY - 6 * s]], 1.3 * s]);
    if (c.raised) {
      // boom folded up at rest: a long slender girder pointing at the sky
      const lean = 0.27; // radians off vertical, leaning out over the water
      const L = (phone ? 170 : 236) * s, hx = X - 2 * s, hy = boomY - 6 * s;
      const tip = [hx - Math.sin(lean) * L, hy - Math.cos(lean) * L];
      shapes.push(['poly', [[hx + 5 * s, hy + 4 * s], [hx - 6 * s, hy - 4 * s], [tip[0] - 2.4 * s, tip[1]], [tip[0] + 2.4 * s, tip[1] + 1 * s]]]);
      shapes.push(['line', [[ax, apexY], [lerp(hx, tip[0], 0.62), lerp(hy, tip[1], 0.62)]], 1.3 * s]);
      const zig = [], nx = Math.cos(lean) * 3.2 * s, ny = -Math.sin(lean) * 3.2 * s;
      for (let i = 1; i < 20; i++) { const f = i / 20, o = i % 2 ? 1 : -1; zig.push([lerp(hx, tip[0], f) + nx * o, lerp(hy, tip[1], f) + ny * o]); }
      shapes.push(['lat', zig, 0.8 * s]);
      c.tip = tip;
    } else {
      // boom out over the water, with the trolley and spreader hanging from it
      const tipX = X - 236 * s;
      shapes.push(['poly', [[X + 2 * s, boomY], [tipX, boomY - 2 * s], [tipX, boomY - 8 * s], [X + 2 * s, boomY - 11 * s]]]);
      shapes.push(['line', [[ax, apexY], [X - 120 * s, boomY - 9 * s]], 1.3 * s]);
      shapes.push(['line', [[ax, apexY], [tipX + 6 * s, boomY - 7 * s]], 1.3 * s]);
      const zig = [];
      for (let x = X - 4 * s, i = 0; x > tipX + 4 * s; x -= 11 * s, i++) zig.push([x, boomY - (i % 2 ? 9 : 2) * s]);
      shapes.push(['lat', zig, 0.8 * s]);
      c.tip = [tipX, boomY - 5 * s];
      c.trolley = { x: X - 150 * s, y: boomY, s };
    }
    c.beacon = [ax, apexY - 3 * s];
    return shapes.map(([k, pts, w]) => [k, pts.map(([x, y]) => [x, sy(y)]), w]);
  }

  function drawShapes(shapes, fill, rim) {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (const [k, pts, w] of shapes) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
      if (k === 'lat') { ctx.strokeStyle = 'rgba(143,245,207,0.13)'; ctx.lineWidth = w; ctx.stroke(); continue; }
      if (k === 'poly') { ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = 1; ctx.stroke(); } }
      else {
        if (rim) { ctx.strokeStyle = rim; ctx.lineWidth = w + 1.4; ctx.stroke(); }
        ctx.strokeStyle = fill; ctx.lineWidth = w; ctx.stroke();
      }
    }
  }

  function drawCranes(time) {
    for (const c of cranes) {
      const fore = cranePath(c, false);
      // trolley drifts slowly along the boom
      if (c.trolley) {
        const tr = c.trolley, s = tr.s, x = tr.x + Math.sin(time * 0.11) * 46 * s;
        fore.push(['poly', [[x - 9 * s, tr.y], [x + 9 * s, tr.y], [x + 9 * s, tr.y + 8 * s], [x - 9 * s, tr.y + 8 * s]]]);
        const drop = 64 * s + Math.sin(time * 0.17 + 1) * 18 * s;
        fore.push(['line', [[x - 4 * s, tr.y + 8 * s], [x - 7 * s, tr.y + 8 * s + drop]], 0.8 * s]);
        fore.push(['line', [[x + 4 * s, tr.y + 8 * s], [x + 7 * s, tr.y + 8 * s + drop]], 0.8 * s]);
        fore.push(['poly', [[x - 16 * s, tr.y + 8 * s + drop], [x + 16 * s, tr.y + 8 * s + drop], [x + 16 * s, tr.y + 13 * s + drop], [x - 16 * s, tr.y + 13 * s + drop]]]);
      }
      // haze behind each crane so the silhouette reads
      const g = ctx.createRadialGradient(c.x + 40 * u, y0 - 170 * u * c.s, 10 * u, c.x + 40 * u, y0 - 150 * u * c.s, 260 * u * c.s);
      g.addColorStop(0, 'rgba(143,245,207,0.055)'); g.addColorStop(1, 'rgba(143,245,207,0)');
      ctx.fillStyle = g; ctx.fillRect(c.x - 300 * u, y0 - 420 * u, 600 * u, 440 * u);
      drawShapes(fore, 'rgba(5,7,8,0.94)', 'rgba(143,245,207,0.16)');
    }
  }

  // a container ship moored under the working crane: one dark mass, a few warm windows
  function drawShip() {
    if (phone) return;
    const c = cranes[0], s = c.s * u, X = c.x;
    const bow = X - 330 * s, stern = X + 30 * s, deck = y0 - 20 * s;
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(bow, deck - 4 * s);
    ctx.lineTo(bow + 26 * s, y0 + 1);
    ctx.lineTo(stern - 6 * s, y0 + 1);
    ctx.lineTo(stern, deck);
    // container skyline, uneven like a real load
    const bays = [16, 22, 22, 16, 22, 28, 22, 22, 16, 22];
    let x = stern - 18 * s;
    ctx.lineTo(x, deck);
    const bw = 25 * s;
    bays.forEach((h, i) => {
      if (i === 7) { // bridge block toward the stern
        ctx.lineTo(x, deck - 62 * s); ctx.lineTo(x - 22 * s, deck - 62 * s); ctx.lineTo(x - 22 * s, deck - 18 * s); x -= 22 * s;
        return;
      }
      ctx.lineTo(x, deck - h * s); ctx.lineTo(x - bw, deck - h * s); x -= bw + 2 * s;
      ctx.lineTo(x, deck - h * s);
    });
    ctx.lineTo(x, deck); ctx.lineTo(bow + 12 * s, deck); ctx.lineTo(bow, deck - 4 * s);
    ctx.closePath();
    ctx.fillStyle = 'rgba(5,7,8,0.95)'; ctx.fill();
    ctx.strokeStyle = 'rgba(143,245,207,0.10)'; ctx.lineWidth = 1; ctx.stroke();
    // warm bridge windows
    const bx = stern - 18 * s - 7 * (bw + 2 * s);
    ctx.globalCompositeOperation = 'lighter';
    for (let r = 0; r < 3; r++) for (let w = 0; w < 3; w++) {
      if ((r + w) % 3 === 1) continue;
      ctx.fillStyle = 'rgba(242,198,109,0.55)';
      ctx.fillRect(bx - 18 * s + w * 6 * s, deck - 56 * s + r * 9 * s, 3 * s, 3 * s);
    }
    ctx.restore();
  }

  function drawReflection(time) {
    ctx.save();
    ctx.beginPath(); ctx.rect(0, y0, W, H - y0); ctx.clip();
    ctx.globalAlpha = 0.5;
    for (const c of cranes) drawShapes(cranePath(c, true), 'rgba(4,6,7,0.7)', 'rgba(143,245,207,0.06)');
    ctx.globalAlpha = 1;
    // fade the reflection into the water, then lay moving shimmer lines over it
    const f = ctx.createLinearGradient(0, y0, 0, H);
    f.addColorStop(0, 'rgba(10,12,13,0.15)'); f.addColorStop(0.7, 'rgba(10,12,13,0.92)'); f.addColorStop(1, 'rgba(10,12,13,1)');
    ctx.fillStyle = f; ctx.fillRect(0, y0, W, H - y0);
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 14; i++) {
      const yy = y0 + 4 * u + i * i * 0.55 * u;
      if (yy > H) break;
      const off = Math.sin(time * 0.35 + i * 1.7) * 30 * u;
      const xs = W - (560 - (i % 4) * 60) * u + off, len = (90 + (i * 37) % 120) * u;
      const lg = ctx.createLinearGradient(xs, 0, xs + len, 0);
      const a = 0.10 * (1 - i / 14);
      lg.addColorStop(0, rgba(MINT, 0)); lg.addColorStop(0.5, rgba(MINT, a)); lg.addColorStop(1, rgba(MINT, 0));
      ctx.strokeStyle = lg; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(xs, yy); ctx.lineTo(xs + len, yy); ctx.stroke();
    }
    ctx.restore();
  }

  function drawHorizon() {
    const g = ctx.createLinearGradient(W * 0.3, 0, W, 0);
    g.addColorStop(0, rgba(MINT, 0)); g.addColorStop(0.55, rgba(MINT, 0.22)); g.addColorStop(1, rgba(TEAL, 0.06));
    ctx.strokeStyle = g; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(W * 0.3, y0 + 0.5); ctx.lineTo(W, y0 + 0.5); ctx.stroke();
    const h = ctx.createLinearGradient(0, y0 - 60 * u, 0, y0 + 10 * u);
    h.addColorStop(0, rgba(MINT, 0)); h.addColorStop(1, rgba(MINT, 0.035));
    ctx.fillStyle = h; ctx.fillRect(W * 0.35, y0 - 60 * u, W * 0.65, 70 * u);
  }

  function drawLines(time) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    ctx.lineCap = 'round';
    for (const b of bundles) {
      const g = ctx.createLinearGradient(b.x1, 0, b.x0, 0);
      g.addColorStop(0, rgba(b.col, 0));
      g.addColorStop(0.35, rgba(b.col, 0.55));
      g.addColorStop(0.8, rgba(mix(b.col, [255, 255, 255], 0.25), 0.9));
      g.addColorStop(1, rgba(b.col, 0.6));
      ctx.strokeStyle = g;
      for (const s of b.strands) {
        const p = strandPts(b, s, time);
        ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.bezierCurveTo(p[2], p[3], p[4], p[5], p[6], p[7]);
        if (!lite) { ctx.globalAlpha = s.al * 0.16; ctx.lineWidth = 5 * u; ctx.stroke(); } // soft bloom
        ctx.globalAlpha = s.al; ctx.lineWidth = Math.max(0.7, 0.95 * u); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    // light running along the wires, from the tower toward the city
    for (let i = 0; i < comets.length; i++) {
      const c = comets[i];
      if (c.p < 0 || c.p > 1.1) continue;
      const p = strandPts(c.b, c.s, time);
      const head = Math.min(c.p, 1), tail = Math.max(0, c.p - 0.14);
      const steps = 14;
      let prev = bez(p, tail);
      for (let j = 1; j <= steps; j++) {
        const t = lerp(tail, head, j / steps), q = bez(p, t);
        const fade = Math.min(1, (1 - t) * 4) * (j / steps);
        ctx.strokeStyle = rgba(mix(c.b.col, [255, 255, 255], 0.5), 0.75 * fade);
        ctx.lineWidth = 1.4 * u;
        ctx.beginPath(); ctx.moveTo(prev[0], prev[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
        prev = q;
      }
      const hd = bez(p, head), fade = Math.min(1, (1 - head) * 4);
      const rg = ctx.createRadialGradient(hd[0], hd[1], 0, hd[0], hd[1], 9 * u);
      rg.addColorStop(0, rgba([235, 255, 248], 0.8 * fade)); rg.addColorStop(1, rgba(c.b.col, 0));
      ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(hd[0], hd[1], 9 * u, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawBeacons(time) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    cranes.forEach((c, i) => {
      const pts = [c.beacon, c.tip];
      pts.forEach((pt, j) => {
        if (!pt) return;
        const a = 0.35 + 0.55 * Math.max(0, Math.sin(time * 1.7 + i * 2.1 + j * 1.3));
        const g = ctx.createRadialGradient(pt[0], pt[1], 0, pt[0], pt[1], 7 * u);
        g.addColorStop(0, `rgba(255,120,104,${a})`); g.addColorStop(1, 'rgba(255,107,94,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(pt[0], pt[1], 7 * u, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = `rgba(255,150,135,${Math.min(1, a + 0.2)})`;
        ctx.beginPath(); ctx.arc(pt[0], pt[1], 1.3 * u, 0, Math.PI * 2); ctx.fill();
      });
    });
    ctx.restore();
  }

  function frame(time) {
    ctx.clearRect(0, 0, W, H);
    drawHorizon();
    drawLines(time);
    drawReflection(time);
    drawShip();
    drawCranes(time);
    drawBeacons(time);
  }

  function tick(ms) {
    raf = 0;
    if (!running) return;
    const t = ms / 1000;
    if (ms - lastDraw > 32) { // about 30 frames a second is plenty for slow light
      const dt = lastDraw ? Math.min(0.1, (ms - lastDraw) / 1000) : 0;
      lastDraw = ms;
      for (let i = 0; i < comets.length; i++) {
        comets[i].p += comets[i].v * dt;
        if (comets[i].p > 1.15) comets[i] = newComet(1 + Math.random() * 4);
      }
      const t0 = performance.now();
      frame(t);
      // if drawing is slow on this device, thin the art out, then hold it still
      cost = cost * 0.9 + (performance.now() - t0) * 0.1; frames++;
      if (frames > 24 && cost > 14) {
        if (!lite) { lite = true; frames = 0; cost = 0; layout(); }
        else { stop(); frame(t); return; }
      }
    }
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (still.matches) { running = false; comets.forEach((c, i) => { c.p = [0.35, 0.62, 0.8, 0.5, 0.2][i] || 0.5; }); frame(12); return; }
    if (running || !ready || !seen || document.hidden) return;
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
