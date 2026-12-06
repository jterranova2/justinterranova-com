// Creative work page: a larger view for each painting. (The music list was taken off the page on Dec 6, 2026 at Justin's ask; the player code below stays unused until tracks come back.)
(function () {
  var lb = document.getElementById("lb");
  if (lb && lb.showModal) {
    var big = lb.querySelector("img"), cap = lb.querySelector("figcaption");
    Array.prototype.forEach.call(document.querySelectorAll(".frame-w[data-full]"), function (btn) {
      btn.addEventListener("click", function () {
        var thumb = btn.querySelector("img"), title = btn.parentNode.querySelector(".cap b");
        big.src = btn.getAttribute("data-full");
        big.alt = thumb ? thumb.alt : "";
        var note = btn.getAttribute("data-note");
        cap.textContent = (title ? title.textContent : "") + (note ? " \u00b7 " + note : "");
        lb.showModal();
      });
    });
    lb.addEventListener("click", function () { lb.close(); });
    lb.addEventListener("close", function () { big.removeAttribute("src"); });
  }

  var list = document.getElementById("tracks");
  if (!list) return;
  Array.prototype.forEach.call(list.querySelectorAll(".track[data-sc]"), function (li) {
    var btn = li.querySelector(".t-play");
    btn.addEventListener("click", function () {
      if (li.classList.contains("is-loaded")) return;
      var f = document.createElement("iframe");
      f.className = "t-embed";
      f.title = li.querySelector(".t-title").textContent + " on SoundCloud";
      f.allow = "autoplay";
      f.src = "https://w.soundcloud.com/player/?url=https%3A//api.soundcloud.com/tracks/" + li.getAttribute("data-sc") +
        "&color=%238ff5cf&auto_play=true&hide_related=true&show_comments=false&show_user=false&show_reposts=false&show_teaser=false&visual=true";
      li.appendChild(f);
      li.classList.add("is-loaded");
      btn.setAttribute("aria-hidden", "true");
      btn.tabIndex = -1;
      f.focus();
    });
  });
})();
