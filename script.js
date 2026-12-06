(function () {
  "use strict";

  var y = document.querySelectorAll(".year");
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());

  var p = document.querySelector("[data-print]");
  if (p) p.addEventListener("click", function () { window.print(); });

  // Home page results: tiles open in place (the open one spans the row) and count up once seen.
  var res = document.querySelector(".results");
  if (res) {
    var tiles = res.querySelectorAll("details");
    var sync = function (d) { d.parentNode.classList.toggle("is-open", d.open); };
    for (var t = 0; t < tiles.length; t++) {
      tiles[t].addEventListener("toggle", function (e) { for (var k = 0; k < tiles.length; k++) sync(tiles[k]); });
    }
    // Printing shows every story.
    var wasOpen = [];
    window.addEventListener("beforeprint", function () {
      wasOpen = [];
      for (var k = 0; k < tiles.length; k++) { wasOpen.push(tiles[k].open); tiles[k].removeAttribute("name"); tiles[k].open = true; }
    });
    window.addEventListener("afterprint", function () {
      for (var k = 0; k < tiles.length; k++) { tiles[k].open = wasOpen[k] || false; tiles[k].setAttribute("name", "results"); }
    });
    // Count-up: a figure is set back to its start only just before it scrolls into view, so print,
    // readers and crawlers otherwise see the real number. Readers always get the real one.
    var nums = res.querySelectorAll("[data-count]");
    var calm = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var settle = function (el) { el.setAttribute("data-done", "1"); el.textContent = el.getAttribute("data-count"); };
    window.addEventListener("beforeprint", function () { for (var k = 0; k < nums.length; k++) settle(nums[k]); });
    if (nums.length && !calm && "IntersectionObserver" in window) {
      // Timers, not animation frames: some renderers never run frames, and a figure must never stick at its start.
      var count = function (el, delay) {
        var to = +el.getAttribute("data-count"), from = +(el.getAttribute("data-from") || 0), dur = 1100, t0 = Date.now() + delay;
        var tick = function () {
          if (el.getAttribute("data-done")) return;
          var p = Math.min(1, Math.max(0, (Date.now() - t0) / dur)), e = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(from + (to - from) * e));
          if (p < 1) setTimeout(tick, 30); else settle(el);
        };
        tick();
      };
      var seenIO = new IntersectionObserver(function (es) {
        var n = 0;
        for (var k = 0; k < es.length; k++) {
          if (!es[k].isIntersecting) continue;
          seenIO.unobserve(es[k].target);
          if (es[k].target.getAttribute("data-primed")) count(es[k].target, 90 * n++);
        }
      }, { threshold: 0.6 });
      var nearIO = new IntersectionObserver(function (es) {
        for (var k = 0; k < es.length; k++) {
          var el = es[k].target;
          if (!es[k].isIntersecting) continue;
          nearIO.unobserve(el);
          // Only figures still below the screen get reset; anything already in view or above stays as it is.
          if (es[k].boundingClientRect.top > window.innerHeight && !el.getAttribute("data-done")) {
            var sr = document.createElement("span");
            sr.className = "sr"; sr.textContent = el.getAttribute("data-count");
            el.parentNode.insertBefore(sr, el);
            el.setAttribute("aria-hidden", "true");
            el.setAttribute("data-primed", "1");
            el.textContent = el.getAttribute("data-from") || "0";
          }
          seenIO.observe(el);
        }
      }, { rootMargin: "0px 0px 400px 0px" });
      for (var k = 0; k < nums.length; k++) nearIO.observe(nums[k]);
    }
  }

  // Home page: a messy export of his results cleans itself into one sourced board.
  // Add ?hold=mess, ?hold=fix or ?hold=clean to the address to freeze a state.
  var con = document.getElementById("con");
  if (con) {
    var msg = con.querySelector("[data-con-msg]"), timers = [];
    var MSG = { mess: "8 rows, 3 errors, 1 duplicate", fix: "Matching, deduplicating, fixing types", clean: "6 results, each with a source" };
    var hold = (location.search.match(/[?&]hold=(mess|fix|clean)/) || [])[1];
    var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var set = function (s) { con.setAttribute("data-s", s); msg.textContent = MSG[s]; };
    var run = function () {
      timers.forEach(clearTimeout); timers = [];
      if (hold) return set(hold);
      if (still) return set("clean");
      set("mess");
      timers.push(setTimeout(function () { set("fix"); }, 1900));
      timers.push(setTimeout(function () { set("clean"); }, 3300));
    };
    var replay = con.querySelector(".con-replay");
    if (replay) replay.addEventListener("click", function () { hold = null; still = false; run(); });
    // It sits under "How I work", so play it once it scrolls into view.
    if (hold || still || !("IntersectionObserver" in window)) run();
    else {
      set("mess");
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); run(); }
      }, { threshold: 0.55 });
      io.observe(con);
    }
  }
})();
