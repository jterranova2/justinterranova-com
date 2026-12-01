(function () {
  "use strict";

  var y = document.querySelectorAll(".year");
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());

  var p = document.querySelector("[data-print]");
  if (p) p.addEventListener("click", function () { window.print(); });

  // Home hero: a messy export of his results cleans itself into one sourced board.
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
    run();
  }
})();
