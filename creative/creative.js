// One player for the whole listening room. A track with no data-src stays disabled.
(function () {
  var list = document.getElementById("tracks");
  if (!list) return;
  var audio = new Audio();
  audio.preload = "none";
  var current = null;
  function fmt(s) { if (!isFinite(s)) return "0:00"; var m = Math.floor(s / 60), r = Math.floor(s % 60); return m + ":" + (r < 10 ? "0" : "") + r; }
  function setState(li, playing) {
    li.classList.toggle("is-playing", playing);
    var b = li.querySelector(".t-play");
    var name = li.querySelector(".t-title").textContent;
    b.setAttribute("aria-label", (playing ? "Pause " : "Play ") + name);
  }
  Array.prototype.forEach.call(list.querySelectorAll(".track"), function (li) {
    var src = li.getAttribute("data-src");
    var btn = li.querySelector(".t-play");
    if (!src) return;
    btn.disabled = false;
    btn.addEventListener("click", function () {
      if (current === li) {
        if (audio.paused) { audio.play(); setState(li, true); } else { audio.pause(); setState(li, false); }
        return;
      }
      if (current) { setState(current, false); current.querySelector(".t-bar i").style.width = "0"; }
      current = li;
      audio.src = src;
      audio.play();
      setState(li, true);
    });
  });
  audio.addEventListener("timeupdate", function () {
    if (!current) return;
    current.querySelector(".t-bar i").style.width = (audio.duration ? audio.currentTime / audio.duration * 100 : 0) + "%";
    current.querySelector(".t-time").textContent = fmt(audio.currentTime);
  });
  audio.addEventListener("ended", function () { if (current) setState(current, false); });
})();
