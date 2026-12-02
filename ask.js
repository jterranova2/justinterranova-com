/* Ask Justin's data.
   Answers only from the record below, with a source for every line. */
(function () {
  "use strict";

  // The record. Every fact is copied from the site and the resume, nothing else.
  var RECORD = [
    { id: "pge", src: "Experience · PG&E", tags: "pge power bi dashboard kpi data model architect bi developer copilot ai layer current now today job role invoice reconciliation self serve weekly report construction utility purchase order",
      say: "At PG&E he is Project Manager IV, Lead BI Developer and Data Model Architect. He built the organization-wide KPI dashboard and the purchase-order tracking dashboard, designed the data model behind the reporting, and replaced manual weekly reports with self-serve dashboards." },
    { id: "pge-ai", src: "Resume · PG&E", tags: "ai copilot power bi model layer llm build",
      say: "He builds advanced Power BI models with AI data layers on top, using Microsoft Copilot as a build tool." },
    { id: "ceva", src: "Results · CEVA Logistics", tags: "ceva tesla inventory accuracy variance logistics warehouse automotive cost lead team associates kaizen line down",
      say: "On CEVA's Tesla Model 3 contract he took inventory accuracy from 75% to 99% and cut monthly variance from over $300k to under $5k, with no line-down events." },
    { id: "ceva-team", src: "Experience · CEVA Logistics", tags: "team lead led people associates reports manage management leadership kaizen",
      say: "At CEVA Logistics he led 16 direct reports and 250+ associates, with three regional Kaizen wins." },
    { id: "msc-load", src: "Results · MSC", tags: "msc shipping logistics vessel load list errors reconciliation automation savings cost million excel",
      say: "At MSC he built the reconciliation automation that cut load-list errors 88%, worth about $2.3M a year." },
    { id: "msc-fleet", src: "Results · MSC", tags: "msc fleet maintenance cost savings equipment logistics million national",
      say: "He cut MSC's fleet maintenance costs 16%, over $3M, across a national equipment operation." },
    { id: "stuart", src: "Results · Stuart Event Rentals", tags: "stuart events labor cost forecast planning calculator load list director operations",
      say: "As Director of Operations at Stuart Event Rentals he cut monthly labor cost 35%, with a weekly planning system, a labor forecast that flags short-staffed days weeks ahead, and a load-list calculator." },
    { id: "uss", src: "Results · United Site Services", tags: "united site services route compliance fleet branch vehicles staff safety logistics team lead",
      say: "He ran a United Site Services branch handling 10,000+ services a week with 80+ vehicles and 75+ staff, and took route compliance from 92% to 98%, and went seven months with zero safety incidents." },
    { id: "peaxy", src: "Results · Peaxy", tags: "peaxy software labor cost dashboards bi executive ceo program manager developers team erp revenue",
      say: "At Peaxy he built the BI dashboards behind a 15% labor cost cut, and earlier ran programs up to $8M a year with teams of up to 50 developers." },
    { id: "freight", src: "Experience · Dachser and Militzer & Münch", tags: "freight forwarding logistics germany frankfurt new york import air international",
      say: "He started in freight forwarding, at Dachser in New York and Militzer & Münch in Frankfurt." },
    { id: "soulflake", src: "Projects · Soulflake", tags: "soulflake app personal project ai llm claude built solo product voice 3d supabase vercel database security build code",
      say: "He designed and built Soulflake on his own, a personal AI project with an AI guide, voice, a 3D world, row-level security on every table and limits on every AI feature." },
    { id: "tinker", src: "Projects · Tinker", tags: "tinker robot iphone gimbal local ai voice vision face hardware swift python build claude code brain switch model skin skins faces",
      say: "He built Tinker, the top half of a home robot: an old iPhone as its face, with swappable face skins, a motorized gimbal as its neck, local speech, vision and voice models on his own PC, and a brain he switches by voice between a local model and any Claude model." },
    { id: "snowvalley", src: "Projects · Snow Valley", tags: "snow valley 3d world metaverse multiplayer vr webxr meta quest phone browser three.js realtime database supabase personal project soulflake",
      say: "He built Snow Valley, a shared 3D world you can enter from a phone, a browser or a Meta Quest. Every member's home and rooms are generated live from the database, connected people meet in real time, and each sees only what the other shares. It's part of Soulflake." },
    { id: "ewr", src: "Projects · EWR Miniature", tags: "ewr miniature newark airport ewr live map planes aircraft runway airtrain three.js typescript data personal project",
      say: "He created EWR Miniature, a personal project: a small paper model of Newark airport with real planes, the runways in use, the weather and the AirTrain." },
    { id: "skills", src: "Skills", tags: "skills power bi dax sql power query modeling dimensional semantic tableau excel automate vba tools stack data architect architecture",
      say: "His data toolkit: Power BI semantic models, DAX, SQL, Power Query and dimensional modeling, plus Tableau, Excel, Power Automate and VBA." },
    { id: "ai-skills", src: "Skills", tags: "ai agents claude code mcp copilot prompt llm",
      say: "On AI he works with Claude Code, MCP, Microsoft Copilot and prompt design, with LLM features running in production." },
    { id: "edu", src: "Skills · Education", tags: "education degree college school certification certificate course",
      say: "He has a Bachelor of Arts from Washington College, plus Power BI Desktop for Business Intelligence (Udemy, 2024), Dale Carnegie, OSHA 10 and Vistage." }
  ];

  // Questions people ask most, answered in a sentence that leads with the answer.
  var INTENTS = [
    { test: /(snow ?valley|soul ?globe|metaverse|webxr|\bquest\b|\bvr\b|virtual reality|3d world|virtual world|multiplayer|three\.?js)/, lead: "Yes. It's called Snow Valley.", ids: ["snowvalley"] },
    { test: /(newark|\bewr\b|airport|airplane|\bplanes?\b)/, lead: "Yes, a live model of Newark airport.", ids: ["ewr"] },
    { test: /(cost|sav|cut|money|\$|budget|expens)/, lead: "Yes, more than once, and by a lot.", ids: ["msc-load", "msc-fleet", "ceva", "stuart"] },
    { test: /(\bai\b|llm|claude|copilot|gpt|machine|agent|artificial)/, lead: "Yes, at work and in personal projects he builds himself.", ids: ["pge-ai", "soulflake", "tinker"] },
    { test: /(team|lead|led|manage|people|staff|report)/, lead: "Yes, from warehouse floors to developer teams.", ids: ["ceva-team", "uss", "peaxy"] },
    { test: /(power ?bi|dax|dashboard|bi\b|model|sql)/, lead: "It's his main tool.", ids: ["pge", "skills"] },
    { test: /(robot|tinker|hardware|iphone|gimbal)/, lead: "Yes. It's called Tinker.", ids: ["tinker"] },
    { test: /(soulflake|app|product|ship|built|build)/, lead: "Yes, end to end.", ids: ["soulflake", "tinker"] },
    { test: /(accura|quality|error|complian)/, lead: "That's where he usually starts.", ids: ["ceva", "msc-load", "uss"] }
  ];

  var STOP = "the a an and or of to in on at for with has have had he his him is was did does do what who how can could about any ever been be it its that this justin justin's tell me".split(" ");

  function words(s) {
    return s.toLowerCase().replace(/[^a-z0-9$&' ]+/g, " ").split(/\s+/).filter(function (w) { return w && STOP.indexOf(w) < 0; });
  }
  function byId(id) { for (var i = 0; i < RECORD.length; i++) if (RECORD[i].id === id) return RECORD[i]; return null; }

  function answer(q) {
    var t = q.toLowerCase();
    for (var i = 0; i < INTENTS.length; i++) {
      if (INTENTS[i].test.test(t)) {
        var picks = INTENTS[i].ids.map(byId).slice(0, 3);
        return { lead: INTENTS[i].lead, facts: picks };
      }
    }
    var w = words(q), scored = RECORD.map(function (f) {
      var s = 0; w.forEach(function (x) { if (x.length > 2 && (f.tags.indexOf(x) >= 0 || f.say.toLowerCase().indexOf(x) >= 0)) s++; });
      return { f: f, s: s };
    }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    if (!scored.length) return { lead: "That isn't in his record, and I only answer from it.", facts: [], miss: true };
    return { lead: "Here's what his record says.", facts: scored.slice(0, 2).map(function (o) { return o.f; }) };
  }

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  // Wire every .ask block on the page.
  function mount(root) {
    var form = root.querySelector("form"), input = root.querySelector("textarea, input"), out = root.querySelector(".ask-out");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var timer = null;

    function render(q) {
      var a = answer(q);
      clearInterval(timer);
      out.hidden = false;
      out.setAttribute("aria-busy", "true");
      var text = a.lead + " " + a.facts.map(function (f, i) { return f.say + " [" + (i + 1) + "]"; }).join(" ");
      if (a.miss) text += " Try asking about cost savings, teams, Power BI or what he's built with AI.";
      var src = a.facts.map(function (f, i) { return '<li><span class="ask-n">' + (i + 1) + "</span>" + esc(f.src) + "</li>"; }).join("");
      out.innerHTML = '<p class="ask-q">' + esc(q) + '</p><p class="ask-a"></p>' + (src ? '<ol class="ask-src" hidden>' + src + "</ol>" : "");
      var p = out.querySelector(".ask-a"), ol = out.querySelector(".ask-src");
      var tokens = text.split(" "), n = 0;
      function paint(k) {
        p.innerHTML = esc(tokens.slice(0, k).join(" ")).replace(/\[(\d)\]/g, '<sup class="ask-n">$1</sup>');
      }
      function done() { paint(tokens.length); if (ol) ol.hidden = false; out.removeAttribute("aria-busy"); }
      if (reduce) return done();
      timer = setInterval(function () { n += 2; paint(n); if (n >= tokens.length) { clearInterval(timer); done(); } }, 34);
    }

    // A one-row text area wraps long questions on narrow phones; grow it to fit.
    function fit() { if (input.tagName !== "TEXTAREA") return; input.style.height = "auto"; input.style.height = input.scrollHeight + "px"; }
    function ask(q) { input.value = q; fit(); render(q); }
    form.addEventListener("submit", function (e) { e.preventDefault(); var q = input.value.trim(); if (q) render(q); });
    input.addEventListener("input", fit);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true })); } });
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    root.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () { ask(b.getAttribute("data-q")); });
    });
    if (root.hasAttribute("data-autoplay")) ask(root.getAttribute("data-autoplay"));
  }

  document.querySelectorAll(".ask").forEach(mount);
  window.askJustin = answer;
})();
