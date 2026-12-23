/* Home page motion: moving water in the harbor photo, containers set down in place, and the light on the career line.
   Everything here is optional. Without it the page shows the still photo and every fact. */
(function () {
  "use strict";
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Results: set down once, only if they are still below the screen.
  var res = document.querySelector(".results");
  if (res && !calm && "IntersectionObserver" in window && res.getBoundingClientRect().top > innerHeight) {
    var lis = res.children, order = [6, 5, 4, 3, 2, 1, 0];
    for (var i = 0; i < lis.length; i++) lis[i].style.setProperty("--n", order[i] || 0);
    res.classList.add("hoist");
    var land = function () { res.classList.add("set"); setTimeout(function () { res.classList.remove("hoist", "set"); }, 1700); };
    var io = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { io.disconnect(); land(); } }, { threshold: 0.12 });
    io.observe(res);
    addEventListener("beforeprint", function () { res.classList.remove("hoist", "set"); });
  }

  // Career line follows the reader.
  var jobs = document.querySelector(".home .jobs"), due = false;
  function sail() {
    due = false;
    var b = jobs.getBoundingClientRect(), p = (innerHeight * 0.55 - b.top) / b.height;
    jobs.style.setProperty("--sail", Math.max(0, Math.min(1, p)).toFixed(4));
  }
  if (jobs && !calm) {
    var ask = function () { if (!due) { due = true; requestAnimationFrame(sail); } };
    addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); sail();
  }

  // Water: the lower third of the photo, bent by small waves that grow toward the viewer.
  var img = document.querySelector(".harbor-frame img"), hero = document.getElementById("top");
  if (calm || !img || !hero || (navigator.connection && navigator.connection.saveData)) return;
  var cv = document.createElement("canvas"); cv.className = "hero-water";
  var gl = cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;
  var VS = "attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}";
  var FS = "precision highp float;varying vec2 u;uniform sampler2D s;uniform float t;uniform vec4 w[6];" +
    "float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}" +
    "float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}" +
    "void main(){float y=u.y,z=1./(y+.09);vec2 q=vec2((u.x-.5)*z*2.6,z*5.);" +
    "float a=n(vec2(q.x*2.2+t*.22,q.y*2.+t*.75))-.5,b=n(vec2(q.x*5.-t*.35,q.y*4.6+t*1.25))-.5;" +
    "float d=a+b*.6;float g=smoothstep(0.,.22,y);" +
    "for(int i=0;i<6;i++){float k=w[i].z;if(k>0.){vec2 e=vec2((u.x-w[i].x)*6.,(u.y-w[i].y)*3.4/(.35+w[i].y));float r=length(e),c=k*.34;" +
    "d+=sin((r-c)*42.)*exp(-pow((r-c)*7.,2.))*exp(-k*1.5)*1.5*w[i].w;}}" +
    "vec2 o=vec2(d*.0035,d*.034*(.25+y))*g;vec2 v=vec2(u.x+o.x,.667+.333*clamp(y+o.y*3.,0.004,.996));" +
    "vec3 c=texture2D(s,v).rgb;float warm=smoothstep(.45,1.,u.x);" +
    "float l=smoothstep(.34,.72,d)*g;c+=l*mix(vec3(.10,.15,.22),vec3(.42,.25,.15),warm)*(1.-y*.45);" +
    "gl_FragColor=vec4(c,1.);}";
  function sh(type, src) { var x = gl.createShader(type); gl.shaderSource(x, src); gl.compileShader(x); return x; }
  var pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS)); gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(pr, "p"), 2, gl.FLOAT, false, 0, 0);
  var uT = gl.getUniformLocation(pr, "t"), uW = gl.getUniformLocation(pr, "w"), rip = [], last = 0, seen = true, dead = false, running = false, t0 = performance.now();

  function size() {
    var W = Math.min(1774, Math.round(cv.clientWidth * Math.min(devicePixelRatio || 1, 1.5))), H = Math.round(W * cv.clientHeight / Math.max(1, cv.clientWidth));
    if (W && (cv.width !== W || cv.height !== H)) { cv.width = W; cv.height = H; gl.viewport(0, 0, W, H); }
  }
  function frame(now) {
    if (dead || !seen || document.hidden) { running = false; return; }
    requestAnimationFrame(frame);
    if (now - last < 30) return;   // about 30 a second is plenty for slow water
    last = now;
    var a = new Float32Array(24);
    rip = rip.filter(function (r) { return now - r.t < 3600; });
    rip.forEach(function (r, i) { a[i * 4] = r.x; a[i * 4 + 1] = r.y; a[i * 4 + 2] = Math.max(0.001, (now - r.t) / 1000); a[i * 4 + 3] = r.f; });
    gl.uniform1f(uT, (now - t0) / 1000); gl.uniform4fv(uW, a); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!cv.classList.contains("on")) cv.classList.add("on");
  }
  function go() { if (!dead && !running && seen && !document.hidden) { running = true; requestAnimationFrame(frame); } }
  function touch(e, f) {
    var b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
    if (x < 0 || x > 1 || y < 0.03 || y > 1) return;
    var p = rip[rip.length - 1], now = performance.now();
    if (f < 1 && p && (now - p.t < 260 || Math.abs(p.x - x) + Math.abs(p.y - y) < 0.02)) return;
    rip.push({ x: x, y: y, t: now, f: f }); if (rip.length > 6) rip.shift();
  }
  function start() {
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img); } catch (e) { return; }
    [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]].forEach(function (p) { gl.texParameteri(gl.TEXTURE_2D, p[0], p[1]); });
    img.insertAdjacentElement("afterend", cv); size();
    addEventListener("resize", size);
    cv.addEventListener("webglcontextlost", function () { dead = true; cv.remove(); });
    hero.addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") touch(e, 0.55); }, { passive: true });
    hero.addEventListener("pointerdown", function (e) { touch(e, 1); }, { passive: true });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (e) { seen = e[0].isIntersecting; go(); }).observe(hero);
    document.addEventListener("visibilitychange", go);
    go();
  }
  if (img.complete && img.naturalWidth) start(); else img.addEventListener("load", start, { once: true });
})();
