/* Draws Tinker on its gimbal into every [data-rig] and cycles its moods.
   data-ghost: also draw a wheeled base, dashed.
   data-moods: add buttons to pick a mood. */
(function () {
  "use strict";
  var MOODS = [["talk", "Talking"], ["curious", "Curious"], ["listen", "Listening"], ["surprised", "Surprised"], ["grumpy", "Grumpy"], ["rest", "Resting"]];
  var bars = [30, 52, 74, 90, 100, 90, 74, 52, 30].map(function (h, i) { return '<i style="--h:' + h + ';--d:' + Math.abs(4 - i) + '"></i>'; }).join("");
  var FACE = '<div class="tk-phone"><div class="tk-screen m-talk"><i class="tk-brow l"></i><i class="tk-brow r"></i>' +
    '<i class="tk-eye l"><b></b></i><i class="tk-eye r"><b></b></i><span class="tk-mouth">' + bars + "</span></div></div>";

  // data-look: a lens and a dashed view cone ride on the head, so the turn reads as a camera looking around.
  var CONE = '<svg class="rig-cone" viewBox="0 0 200 64" aria-hidden="true" focusable="false"><path class="fan" d="M100 64 L22 4 Q100 -8 178 4 Z"/><path class="edge" d="M100 64 L22 4 M100 64 L178 4"/></svg><i class="rig-lens" aria-hidden="true"></i>';

  function body(ghost) {
    var h = ghost ? 372 : 284;
    return '<svg class="rig-body" viewBox="0 0 400 ' + h + '" aria-hidden="true" focusable="false">' +
      '<ellipse class="shadow" cx="200" cy="270" rx="96" ry="8"/>' +
      '<path class="leg" d="M200 204 L126 264 M200 204 L200 270 M200 204 L274 264"/>' +
      '<path class="arm" d="M200 -6 L238 30"/>' +
      '<path class="arm" d="M238 30 Q240 72 206 88"/>' +
      '<circle class="b" cx="238" cy="30" r="19"/><circle class="hi" cx="238" cy="30" r="11"/><circle class="lo" cx="238" cy="30" r="5"/>' +
      '<rect class="hi" x="170" y="80" width="60" height="22" rx="11"/>' +
      '<rect class="b" x="177" y="96" width="46" height="112" rx="20"/>' +
      '<rect class="hi" x="181" y="100" width="7" height="100" rx="3.5" opacity=".55"/>' +
      '<circle class="lo" cx="200" cy="134" r="9"/><circle class="hi" cx="200" cy="134" r="4"/>' +
      (ghost ? '<rect class="ghost" x="92" y="286" width="216" height="52" rx="22"/><circle class="ghost" cx="134" cy="344" r="21"/><circle class="ghost" cx="266" cy="344" r="21"/><path class="ghost" d="M200 270 L200 286"/>' : "") +
      "</svg>";
  }

  document.querySelectorAll("[data-rig]").forEach(function (el, k) {
    var ghost = el.hasAttribute("data-ghost"), pick = el.hasAttribute("data-moods"), look = el.hasAttribute("data-look");
    el.classList.add("rig");
    if (look) el.classList.add("rig-look");
    el.setAttribute("role", "img");
    el.setAttribute("aria-label", "Tinker, drawn in the browser: an iPhone showing its bold-brows face with mint pill eyes and a bouncing bar mouth, held by a motorized gimbal on a small tripod" + (ghost ? ", with a dashed outline of a wheeled base" : "") + (look ? ". Its camera head turns on the gimbal to look left and right, with a dashed cone showing what it sees" : ""));
    el.innerHTML = '<div class="rig-head">' + (look ? CONE : "") + FACE + "</div>" + body(ghost) +
      (pick ? '<ul class="rig-moods" aria-label="Pick a mood">' + MOODS.map(function (m) { return '<li><button type="button" data-m="' + m[0] + '" aria-pressed="false">' + m[1] + "</button></li>"; }).join("") + "</ul>" : "");
    var screen = el.querySelector(".tk-screen"), i = k % MOODS.length, auto = true, timer;
    var label = el.parentNode.querySelector("[data-mood-label]");
    function set(m) {
      screen.className = "tk-screen m-" + m;
      el.querySelectorAll("[data-m]").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-m") === m)); });
      if (label) MOODS.forEach(function (x) { if (x[0] === m) label.textContent = x[1]; });
    }
    set(MOODS[i][0]);
    if (!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
      timer = setInterval(function () { if (!auto) return; i = (i + 1) % MOODS.length; set(MOODS[i][0]); }, 2600);
    }
    el.querySelectorAll("[data-m]").forEach(function (b) {
      b.addEventListener("click", function () { auto = false; set(b.getAttribute("data-m")); });
    });
  });
})();
