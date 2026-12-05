/* Homepage build tiles, gently moving.
   Live Miniatures: the collection, one model at a time. Newark comes first, where a jet rolls down
   runway 4L and lifts off, then San Francisco, San José and the Port.
   Soulglobe: the train eases off across the trestle while snow falls and the engine steams.
   The Midway: the camera drifts in as the wheel turns, then settles (a short video that plays once).
   Everything runs only while its tile is on screen; reduced motion keeps the stills. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const tiles = [];
  let raf = 0;

  const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : 0.5 - 0.5 * Math.cos(Math.PI * t));
  const load = (src) => new Promise((ok, no) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = no; i.src = src; });

  function addCanvas(host) {
    const cv = document.createElement('canvas');
    cv.className = 'tm-layer';
    cv.setAttribute('aria-hidden', 'true');
    const after = host.querySelector('.media-live, .media-credit, .frame');
    host.insertBefore(cv, after || null);
    return cv;
  }

  function fit(t) {
    const r = t.host.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    t.W = Math.max(1, r.width); t.H = Math.max(1, r.height); t.dpr = dpr;
    t.cv.width = Math.round(t.W * dpr); t.cv.height = Math.round(t.H * dpr);
    if (t.resize) t.resize();
    if (t.ready) t.draw(t.time || 0);
  }

  /* ---------- Newark: a departure on 4L ---------- */
  // Map pixels of assets/thumbs/miniatures.webp (1120 x 700). Runway 4L centre line runs up and to the right.
  const RW = { x0: 426, y0: 760, dx: 0.524, dy: -0.852 };
  const LIFT = 520, CYCLE = 11, V0 = 50, ACC = 40, LEN = 42;
  const HALF = [[.5, 0], [.46, .03], [.38, .05], [.1, .055], [-.1, .46], [-.17, .47], [-.07, .06], [-.3, .05], [-.37, .045], [-.45, .19], [-.5, .19], [-.47, .035], [-.52, 0]];
  function planePath(ctx) {
    ctx.beginPath();
    HALF.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
    for (let i = HALF.length - 2; i > 0; i--) ctx.lineTo(HALF[i][0], -HALF[i][1]);
    ctx.closePath();
  }
  function plane(host) {
    const t = { host, cv: addCanvas(host), ready: true, stillTime: 1.75, step: 0 };
    const ctx = t.cv.getContext('2d');
    const ang = Math.atan2(RW.dy, RW.dx);
    t.draw = (time) => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, t.cv.width, t.cv.height);
      const tc = (time + 0.6) % CYCLE;
      const s = V0 * tc + 0.5 * ACC * tc * tc;
      if (s > 1150) return;
      const h = Math.max(0, s - LIFT) * 0.13;
      const x = RW.x0 + RW.dx * s, y = RW.y0 + RW.dy * s;
      const k = t.W / 1120 * t.dpr;
      const sc = LEN * (1 + h / 420);
      // shadow on the ground, sliding away as the jet climbs
      ctx.setTransform(k, 0, 0, k, 0, 0);
      ctx.save();
      ctx.translate(x + 2 + h * 0.5, y + 3 + h * 0.75);
      ctx.rotate(ang); ctx.scale(LEN, LEN);
      planePath(ctx);
      ctx.fillStyle = `rgba(28, 40, 30, ${Math.max(0.1, 0.3 - h / 400)})`;
      ctx.fill();
      ctx.restore();
      // the jet
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(ang); ctx.scale(sc, sc);
      planePath(ctx);
      ctx.fillStyle = '#fbf8f1';
      ctx.fill();
      ctx.lineWidth = 0.025;
      ctx.strokeStyle = 'rgba(60, 64, 60, .55)';
      ctx.stroke();
      ctx.beginPath(); // tail fin
      ctx.moveTo(-.5, 0); ctx.lineTo(-.32, 0);
      ctx.lineWidth = 0.05; ctx.strokeStyle = 'rgba(38, 70, 120, .85)';
      ctx.stroke();
      ctx.restore();
    };
    return t;
  }

  /* ---------- Live Miniatures: the collection, one model at a time ---------- */
  // Newark holds long enough for the jet to start its roll; the other models come from data-tour.
  // Later pictures sit above earlier ones, so each fades in over the last and Newark shows again when the top one fades out.
  const HOLD0 = 4.5, HOLD = 3.2;
  function tour(host) {
    const t = plane(host);
    const jet = t.draw;
    const ctx = t.cv.getContext('2d');
    const clear = () => { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, t.cv.width, t.cv.height); };
    const badge = host.querySelector('.media-live');
    const dots = host.querySelectorAll('.tour-dots i');
    let list = [];
    try { list = JSON.parse(host.dataset.tour || '[]'); } catch (e) { list = []; }
    const slides = [{ el: null, label: badge ? badge.textContent : '', sim: false, ok: true }]
      .concat(list.map((x) => ({ el: null, src: x.src, label: x.label, sim: !!x.sim, ok: false })));
    const cyc = HOLD0 + HOLD * (slides.length - 1);
    let cur = 0, tid = 0;
    t.init = () => {
      if (still.matches) return;
      slides.forEach((x) => {
        if (!x.src) return;
        const el = new Image();
        el.className = 'tm-layer tm-fade tour-slide';
        el.alt = '';
        el.setAttribute('aria-hidden', 'true');
        el.decoding = 'async';
        el.onload = () => { x.ok = true; };
        el.src = x.src;
        host.insertBefore(el, t.cv);
        x.el = el;
      });
    };
    const show = (i) => {
      if (i === cur) return;
      cur = i;
      clearTimeout(tid);
      if (i === 0) slides.forEach((x) => x.el && x.el.classList.remove('on'));
      else {
        slides[i].el.classList.add('on');
        tid = setTimeout(() => slides.forEach((x, k) => { if (x.el && k !== i) x.el.classList.remove('on'); }), 800);
      }
      if (badge) { badge.textContent = slides[i].label; badge.classList.toggle('sim', slides[i].sim); }
      dots.forEach((d, k) => d.classList.toggle('on', k === i));
    };
    t.draw = (time) => {
      const T = time % cyc;
      let i = 0;
      if (T >= HOLD0) i = Math.min(slides.length - 1, 1 + Math.floor((T - HOLD0) / HOLD));
      if (!slides[i].ok) i = 0;
      show(i);
      if (i === 0 && T < HOLD0) jet(T); else clear();
    };
    return t;
  }

  /* ---------- Soulglobe: the train eases off in falling snow ---------- */
  // View pixels of assets/thumbs/soulglobe-still.webp (1344 x 840).
  const VP = [1373, 482], STACK = [691, 294], K_END = 0.94, ROLL_START = 1.2, ROLL = 9;
  function train(host, img) {
    const t = { host, cv: addCanvas(host), stillTime: 0, step: 28 };
    t.cv.classList.add('tm-fade');
    const ctx = t.cv.getContext('2d');
    let base, patch, body, flakes = [], puffs = [], nextPuff = 0, prev = 0;
    const R = (a, b) => a + Math.random() * (b - a);
    t.resize = () => {
      const n = Math.round(t.W * t.H / 850);
      flakes = Array.from({ length: n }, () => {
        const r = Math.random() < 0.15 ? R(1.6, 2.6) : R(0.5, 1.4);
        return { x: R(0, t.W), y: R(0, t.H), r, v: 8 + r * 11, d: R(2, 9), ph: R(0, 6.3), f: R(0.4, 1.1), a: R(0.6, 0.95) };
      });
    };
    t.kAt = (time) => 1 - (1 - K_END) * ease((time - ROLL_START) / ROLL);
    t.draw = (time) => {
      const dt = Math.min(0.1, Math.max(0, time - prev)); prev = time;
      const s = t.W / 1344;
      const k = t.kAt(time);
      ctx.setTransform(s * t.dpr, 0, 0, s * t.dpr, 0, 0);
      ctx.drawImage(base, 0, 0, 1344, 840);
      if (k < 1) ctx.drawImage(patch, 0, 88);
      ctx.save();
      ctx.translate(VP[0], VP[1]); ctx.scale(k, k); ctx.translate(-VP[0], -VP[1]);
      ctx.drawImage(body, -96, 88);
      ctx.restore();
      // steam from the stack, left behind as the engine moves on
      const ex = VP[0] + (STACK[0] - VP[0]) * k, ey = VP[1] + (STACK[1] - VP[1]) * k;
      if (t.moving && time >= nextPuff) {
        puffs.push({ x: ex + R(-3, 3), y: ey, age: 0, life: R(2.6, 3.6), vx: R(-30, -16), vy: R(-36, -24), r0: R(6, 9), g: R(26, 40) });
        nextPuff = time + R(0.22, 0.38);
      }
      for (const p of puffs) {
        p.age += dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy *= 0.995;
        const u = p.age / p.life;
        if (u >= 1) continue;
        const r = p.r0 + p.g * Math.sqrt(u);
        const a = 0.5 * Math.min(1, p.age * 5) * Math.pow(1 - u, 1.4);
        const gr = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
        gr.addColorStop(0, `rgba(255,255,255,${a})`);
        gr.addColorStop(0.55, `rgba(246,248,252,${a * 0.6})`);
        gr.addColorStop(1, 'rgba(240,244,250,0)');
        ctx.fillStyle = gr;
        ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
      }
      puffs = puffs.filter((p) => p.age < p.life);
      // snow, in screen pixels so it keeps its size on every tile
      ctx.setTransform(t.dpr, 0, 0, t.dpr, 0, 0);
      for (const f of flakes) {
        if (t.moving) {
          f.y += f.v * dt;
          f.x += (f.d + Math.sin(time * f.f + f.ph) * 6) * dt;
          if (f.y > t.H + 4) { f.y = -4; f.x = R(-10, t.W); }
          if (f.x > t.W + 4) f.x = -4;
        }
        if (f.r > 1.5) {
          const gr = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r * 1.6);
          gr.addColorStop(0, `rgba(255,255,255,${f.a})`);
          gr.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = gr;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r * 1.6, 0, 6.2832); ctx.fill();
        } else {
          ctx.fillStyle = `rgba(255,255,255,${f.a})`;
          ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, 6.2832); ctx.fill();
        }
      }
    };
    const dir = img.getAttribute('src').replace(/[^/]*$/, '');
    t.init = () => {
      Promise.all([load(img.currentSrc || img.src), load(dir + 'soulglobe-plate.webp?v=1'), load(dir + 'soulglobe-train.webp?v=1')])
        .then(([a, b, c]) => {
          base = a; patch = b; body = c; t.ready = true; fit(t);
          if (still.matches) stillFrame(t);
          t.cv.classList.add('on'); kick();
        })
        .catch(() => t.cv.remove());
    };
    return t;
  }

  /* ---------- The Midway: the wheel at dusk ---------- */
  function wheel(host, img, src) {
    const t = { host, video: true };
    let v = null;
    // Plays once, forward, easing to a stop, then holds its last frame.
    // It rewinds only while off screen, so the next visit starts from the still.
    t.show = (on, away) => {
      if (on && !v) {
        v = document.createElement('video');
        v.className = 'tm-layer tm-fade';
        v.muted = true; v.loop = false; v.playsInline = true;
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
        v.preload = 'auto';
        v.poster = img.currentSrc || img.src;
        v.addEventListener('playing', () => v.classList.add('on'), { once: true });
        // Small screens at 1x get a smaller file: the fine spokes shimmer when a big video is shrunk a lot.
        const small = host.dataset.srcSmall;
        v.src = small && host.clientWidth * (window.devicePixelRatio || 1) <= 600 ? small : src;
        host.insertBefore(v, img.nextSibling);
      }
      if (!v) return;
      if (on) {
        if (v.ended) return;
        const p = v.play(); if (p && p.catch) p.catch(() => {});
      } else {
        v.pause();
        if (away && v.currentTime > 0) v.currentTime = 0;
      }
    };
    return t;
  }

  /* ---------- running only what is on screen ---------- */
  function frame(ts) {
    raf = 0;
    if (document.hidden) return;
    const live = tiles.filter((t) => t.seen && t.ready && t.draw);
    if (!live.length) return;
    raf = requestAnimationFrame(frame);
    for (const t of live) {
      if (t.step && t.last != null && ts - t.last < t.step) continue;
      t.last = ts;
      if (t.t0 == null) t.t0 = ts;
      t.time = (ts - t.t0) / 1000;
      t.moving = true;
      t.draw(t.time);
    }
  }
  function kick() { if (!raf && !still.matches) raf = requestAnimationFrame(frame); }

  function stillFrame(t) {
    if (!t.ready || !t.draw) return;
    t.moving = false;
    t.draw(t.stillTime || 0);
  }

  const hosts = document.querySelectorAll('.build-media[data-motion]');
  if (!hosts.length) return;
  hosts.forEach((host) => {
    const kind = host.dataset.motion;
    const img = host.querySelector('img');
    if (!img) return;
    let t = null;
    if (kind === 'plane') t = plane(host);
    else if (kind === 'tour') t = tour(host);
    else if (kind === 'train') t = train(host, img);
    else if (kind === 'video' && host.dataset.src) t = wheel(host, img, host.dataset.src);
    if (!t) return;
    t.kind = kind;
    tiles.push(t);
    if (t.cv) fit(t);
  });

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const t = tiles.find((x) => x.host === e.target);
      if (!t) continue;
      t.seen = e.isIntersecting;
      if (t.seen && t.init) { t.init(); t.init = null; }
      if (t.video) { t.show(t.seen && !still.matches && !document.hidden, !t.seen); continue; }
      if (still.matches) stillFrame(t);
      else if (t.seen && t.t0 != null && t.time != null) t.t0 = performance.now() - t.time * 1000; // resume where it left off
    }
    kick();
  }, { rootMargin: '80px 0px' });
  tiles.forEach((t) => io.observe(t.host));

  if ('ResizeObserver' in window) {
    const ro = new ResizeObserver(() => tiles.forEach((t) => { if (t.cv) { fit(t); if (still.matches) stillFrame(t); } }));
    tiles.forEach((t) => t.cv && ro.observe(t.host));
  }
  document.addEventListener('visibilitychange', () => {
    tiles.forEach((t) => { if (t.video) t.show(!document.hidden && t.seen && !still.matches); });
    if (!document.hidden) { tiles.forEach((t) => { if (t.t0 != null && t.time != null) t.t0 = performance.now() - t.time * 1000; }); kick(); }
  });
  const onMotionPref = () => {
    tiles.forEach((t) => { if (t.video) t.show(t.seen && !still.matches); else if (still.matches) stillFrame(t); });
    kick();
  };
  if (still.addEventListener) still.addEventListener('change', onMotionPref);
})();
