/* Ask Justin's data.
   Answers only from the record below, with a source for every line. */
(function () {
  "use strict";

  // The record. Every fact is copied from the site and the resume, nothing else.
  var RECORD = [
    { id: "pge", src: "Experience · PG&E", tags: "pge power bi dashboard kpi data model architect bi developer copilot ai layer current now today job role invoice reconciliation self serve weekly report construction utility purchase order dataflow dataflows salesforce pipeline source insight global evergreen contract contractor consultant staffing paving restoration job status lookup centralized scope grew elevated organization-wide vendor scorecard forms data automated email emails",
      say: "At PG&E, on contract via Insight Global, he is Project Manager IV, Lead BI Developer and Data Model Architect. He built out most of the reporting for the whole construction services organization, after starting on the paving and restoration program, where he built the centralized paving data model. He built the organization-wide KPI dashboard and the purchase-order tracking dashboard, designed the data model behind the reporting, fed by Power BI dataflows from Salesforce and other source systems, replaced manual weekly reports with self-serve dashboards, and created the first job status lookup report. He also created the vendor scorecard and forms data, along with complex dataflows and automated email systems." },
    { id: "msc-roles", src: "Experience · MSC", tags: "msc mediterranean shipping roles role title titles job jobs national manager vessel reconciliation equipment operations new york promoted",
      say: "At MSC in New York he held two national roles: National Vessel Reconciliation Manager from 2008 to 2012, then National Equipment Operations Manager from 2012 to 2017." },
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
    { id: "soulflake", src: "Projects · Soulflake", tags: "soulflake app personal project ai llm built solo product voice 3d supabase vercel database security build code",
      say: "He designed and built Soulflake on his own, a personal AI project with an AI guide, voice, a 3D world, row-level security on every table and limits on every AI feature." },
    { id: "tinker", src: "Projects · Tinker", tags: "tinker robot iphone gimbal local ai voice vision face hardware build brain switch model skin skins faces",
      say: "He built Tinker, the top half of a home robot: an old iPhone as its face, with swappable face skins, a motorized gimbal as its neck, local speech, vision and voice models on his own PC, and a brain he switches by voice between a local model and a cloud model." },
    { id: "snowvalley", src: "Projects · Soulglobe", tags: "soulglobe soul globe snow globe snow valley 3d world metaverse multiplayer vr webxr meta quest pico vision pro headset phone computer browser no download nothing to install multi platform realtime database personal project soulflake",
      say: "He built Soulglobe, a shared 3D world that runs in the browser on a phone, a computer or a VR headset, with nothing to install. Every member's home and rooms are generated live from the database, connected people meet in real time, and each sees only what the other shares. It's part of Soulflake." },
    { id: "midway", src: "Projects · The Midway", tags: "midway world fair worlds 1893 chicago ferris wheel vr headset 3d history simulator personal project",
      say: "He built The Midway, a personal project: the 1893 Chicago World's Fair as a 3D world, on a desktop or in VR, with a Ferris Wheel you can ride." },
    { id: "sjc", src: "Projects · SJC Miniature", tags: "sjc san jose miniature airport map planes runway weather personal project",
      say: "He also created SJC Miniature, a small paper model of San Jos\u00e9 airport with the real planes moving on it, the runways in use and the weather, on the same engine as EWR Miniature." },
    { id: "ewr", src: "Projects · EWR Miniature", tags: "ewr miniature newark airport ewr live map planes aircraft runway airtrain data personal project",
      say: "He created EWR Miniature, a personal project: a small paper model of Newark airport with real planes, the runways in use, the weather and the AirTrain." },
    { id: "miniatures", src: "Projects · Live Miniatures", tags: "live miniatures liveminiatures collection miniature miniatures models 3d real places map maps san francisco city bay port newark elizabeth container ships simulated airport airports flights personal project",
      say: "He created Live Miniatures, a growing collection of small 3D models of real places: Newark and San Jos\u00e9 airports with their real flights moving live, San Francisco in today's light and weather, and Port Newark and Elizabeth with simulated ships." },
    { id: "skills", src: "Skills", tags: "skills power bi dax sql power query dataflow dataflows modeling relational dimensional semantic looker excel automate vba tools stack data architect architecture full stack",
      say: "His data toolkit: Power BI dataflows and semantic models, DAX, SQL, Power Query and relational and dimensional modeling, plus Looker Studio, Excel, Power Automate and VBA." },
    { id: "ai-skills", src: "Skills", tags: "ai agents coding mcp copilot prompt llm multi agent orchestration",
      say: "On AI he works with AI coding agents, including several running at once on one project, MCP tool integrations, Microsoft Copilot and prompt design, with LLM features running in production." },
    { id: "offer", src: "Summary · Home and resume", tags: "offer bring value hire company summary overview strengths best",
      say: "He builds the data foundation a business runs on, and the tools on top of it: the data model, dashboards people trust, automation that removes manual work, and AI that answers from the data. He has done it inside the operations he ran for twenty years, in logistics, manufacturing, events, software and construction services, and today he is Lead BI Developer and Data Model Architect at PG&E." },
    { id: "proof", src: "Results", tags: "results proof impact numbers savings achievements",
      say: "The results are measured: load-list errors down 88% at MSC, saving about $2.3M a year; inventory accuracy from 75% to 99% at CEVA; monthly labor cost down 35% at Stuart Event Rentals; fleet maintenance down 16%, over $3M; and route compliance from 92% to 98% at United Site Services." },
    { id: "edge", src: "Experience and projects", tags: "different unique stand out edge strengths why",
      say: "What sets him apart: he has run the operations himself, leading teams of up to 250+ people, so he builds for the people who use the numbers. He works across the whole path, from messy source data to the reports and AI on top, and on his own time he builds AI apps, 3D miniatures of real places and a shared 3D world." },
    { id: "fit", src: "Experience · titles held", tags: "roles fit job position title suited",
      say: "Roles that match his record: Data and AI Architect, lead BI developer and data model architect (his role at PG&E now), analytics and reporting lead, and operations or program leadership where data is the lever. He has held operations manager, director of operations and senior program manager roles." },
    { id: "edu", src: "Skills · Education", tags: "education degree college school certification certificate course",
      say: "He has a Bachelor of Arts from Washington College, plus Power BI Desktop for Business Intelligence (Udemy, 2024), Dale Carnegie, OSHA 10 and Vistage." }
  ];

  // Questions people ask most, answered in a sentence that leads with the answer.
  var TOPIC = /(snow ?globe|soul ?globe|\bsjc\b|san jos|miniature|san francisco|port newark|snow ?valley|metaverse|\bvr\b|newark|\bewr\b|airport|robot|tinker|soulflake|midway|world.?s fair|1893|power ?bi|\bdax\b|\bsql\b|dashboard|peaxy|stuart|\bmsc\b|ceva|united site|pg ?& ?e|\bpge\b|insight global|evergreen|budget|forecast|education|degree|college)/;
  var BROAD = [
    { test: /(\brole|\bposition|\btitle|job (fit|for)|\bfit\b|suited|kind of (job|work|role)|where (would|does|could) he fit|what (job|jobs))/, lead: "He fits roles where data has to drive the business.", ids: ["fit", "offer", "proof"] },
    { test: /(different|unique|stand ?out|special|sets? (him )?apart|edge|compared|than other|over other|vs\.? other|candidates?|why (justin|him))/, lead: "He has run operations and built the systems behind them, which is rare.", ids: ["edge", "proof", "offer"] },
    { test: /(weakness|weak spot|downside|gaps?\b)/, lead: "His record lists results, not weaknesses. Here is where he is strongest.", ids: ["edge", "offer", "proof"] },
    { test: /(strength|strong|best at|good at|great at|excel|superpower|skill ?set|skills|talent)/, lead: "His strengths are clear in the record.", ids: ["edge", "offer", "proof"] },
    { test: /(offer|bring|value|hire|hiring|recruit|why (should|would|him)|worth|impact|contribut|help (us|our|my|a|the)|asset|benefit|pitch|sell|summar|overview|who is|about (him|justin)|tell me about|background|qualif|profile|elevator|in a nutshell|in short|company|business|employer|organi[sz]ation|team need)/, lead: "Here's what he brings, in short.", ids: ["offer", "proof", "edge"] }
  ];

  var INTENTS = [
    { test: /(snow ?globe|snow ?valley|soul ?globe|metaverse|webxr|multiplayer)/, lead: "Yes. It's called Soulglobe.", ids: ["snowvalley"] },
    { test: /(\bquest\b|\bvr\b|virtual reality|headset|3d world|virtual world|three\.?js)/, lead: "Yes, two of them: Soulglobe and The Midway.", ids: ["snowvalley", "midway"] },
    { test: /(midway|world.?s fair|1893|ferris|historical sim)/, lead: "Yes. It's called The Midway.", ids: ["midway"] },
    { test: /(\b(sell|sells|selling|sale|buy|purchase|commission|commissions|custom|to order|price|pricing|license|licen[cs]ing)\b.*(miniature|model|map|\bport\b|airport|newark|san francisco|san jos|\bsjc\b)|(miniature|model|map|\bport\b|airport|newark|san francisco|san jos|\bsjc\b).*\b(sell|sells|selling|sale|buy|purchase|commission|commissions|custom|to order|price|pricing|license)\b|(miniature|\bmap\b|airport|\bport\b).*for (my|our) (company|business|client|team|firm)|for (my|our) (company|business|client|team|firm).*(miniature|\bmap\b|airport|\bport\b))/, lead: "No. Live Miniatures is a personal project, not something he sells or builds to order.", ids: ["miniatures"] },
    { test: /(\bport\b|\bships?\b|container).*(\blive\b|\breal\b|real.?time|simulat|fake|actual)|(\blive\b|\breal\b|real.?time|simulat|fake|actual).*(\bport\b|\bships?\b|container)/, lead: "Not live: the Port\u2019s ships are simulated. The airports and San Francisco run on live public data.", ids: ["miniatures"] },
    { test: /(\bsjc\b|san jos)/, lead: "Yes, a live model of San Jos\u00e9 airport.", ids: ["sjc", "miniatures"] },
    { test: /(live ?miniatures?|miniatures?|san francisco|port newark|container port)/, lead: "Yes, a collection of 3D models of real places called Live Miniatures.", ids: ["miniatures", "ewr"] },
    { test: /(newark|\bewr\b|airport|airplane|\bplanes?\b)/, lead: "Yes, a live model of Newark airport.", ids: ["ewr", "miniatures"] },
    { test: /(cost|sav|cut|money|\$|budget|expens)/, lead: "Yes, more than once, and by a lot.", ids: ["msc-load", "msc-fleet", "ceva", "stuart"] },
    { test: /(\bai\b|llm|copilot|gpt|machine|agent|artificial)/, lead: "Yes. He builds with AI at work and in his own projects.", ids: ["pge-ai", "soulflake", "tinker"] },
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

  var KEY = "offer bring value hire hiring company business strength strengths strong skills weakness different unique special role roles position fit suited impact worth recruit background qualified qualifications employer organization benefit summary overview contribute justin".split(" ");
  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 9;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; }
    for (j = 1; j <= b.length; j++) d[0][j] = j;
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] ? d[i - 2][j - 2] + 1 : 99);
    return d[a.length][b.length];
  }
  function tidy(q) {
    var t = q.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/\s+/g, " ").replace(/\s+([?.!,])/g, "$1").trim();
    return t.split(" ").map(function (w) {
      var core = w.replace(/[^a-z]/g, "");
      if (core.length < 5 || KEY.indexOf(core) >= 0) return w;
      for (var k = 0; k < KEY.length; k++) if (dist(core, KEY[k]) <= (core.length >= 8 ? 2 : 1)) return w.replace(core, KEY[k]);
      return w;
    }).join(" ");
  }
  // Anything about a person, work or hiring is about him; only clearly unrelated questions are turned away.
  var ABOUT = /(\bhe\b|\bhim\b|\bhis\b|justin|terranova|\byou\b|\byour\b|company|business|team|work|job|role|hire|skill|experience|career|resume|cv\b|offer|strength|employ|candidate|manager|data|ai\b|project|built|build)/;

  function answer(q) {
    var t = tidy(q);
    if (!TOPIC.test(t)) {
      for (var b = 0; b < BROAD.length; b++) {
        if (BROAD[b].test.test(t)) return { lead: BROAD[b].lead, facts: BROAD[b].ids.map(byId) };
      }
    }
    for (var i = 0; i < INTENTS.length; i++) {
      if (INTENTS[i].test.test(t)) {
        var picks = INTENTS[i].ids.map(byId).slice(0, 3), lead = INTENTS[i].lead;
        // "What has he built?" isn't a yes-or-no question, so drop the leading "Yes".
        if (/^(what|which|how|where|who|when|tell|show|list|name)\b/.test(t)) {
          lead = lead.replace(/^Yes[.,] /, "");
          lead = lead.charAt(0).toUpperCase() + lead.slice(1);
        }
        return { lead: lead, facts: picks };
      }
    }
    var w = words(t), scored = RECORD.map(function (f) {
      var s = 0; w.forEach(function (x) { if (x.length > 2 && (f.tags.indexOf(x) >= 0 || f.say.toLowerCase().indexOf(x) >= 0)) s++; });
      return { f: f, s: s };
    }).filter(function (o) { return o.s > 0; }).sort(function (a, b) { return b.s - a.s; });
    if (!scored.length) {
      if (ABOUT.test(t)) return { lead: "Here's what he brings, in short.", facts: ["offer", "proof", "edge"].map(byId) };
      return { lead: "That isn't in his record, and I only answer from it.", facts: [], miss: true };
    }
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
    function fit() { if (input.tagName !== "TEXTAREA") return; if (input.getAttribute("wrap") === "off") { input.style.height = ""; return; } input.style.height = "auto"; input.style.height = input.scrollHeight + "px"; }
    function ask(q) { input.value = q; fit(); render(q); }
    form.addEventListener("submit", function (e) { e.preventDefault(); var q = input.value.trim(); if (!q && showing()) { ask(showing()); return; } if (q) render(q); });
    input.addEventListener("input", fit);
    input.addEventListener("keydown", function (e) { if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit ? form.requestSubmit() : form.dispatchEvent(new Event("submit", { cancelable: true })); } });
    window.addEventListener("resize", fit);
    window.addEventListener("load", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    root.querySelectorAll("[data-q]").forEach(function (b) {
      b.addEventListener("click", function () { ask(b.getAttribute("data-q")); });
    });
    // Example questions type themselves into the empty box, one at a time, until the visitor
    // starts typing. Nothing is answered until someone asks; Ask on an empty box asks the one shown.
    // On phones the box is one line: short placeholder, short examples, and typed text stays on that line.
    function list(a) { return (root.getAttribute(a) || "").split("|").filter(Boolean); }
    var exLong = list("data-examples"), exShort = list("data-examples-short");
    var baseLong = input.getAttribute("placeholder") || "", baseShort = input.getAttribute("data-placeholder-short") || baseLong;
    var narrow = window.matchMedia ? window.matchMedia("(max-width: 560px)") : null;
    var ex = exLong, base = baseLong, ei = 0, ek = 0, dir = 1, tick = null, seen = !("IntersectionObserver" in window);
    function size() {
      var small = !!(narrow && narrow.matches);
      ex = small && exShort.length ? exShort : exLong;
      base = small ? baseShort : baseLong;
      if (input.tagName === "TEXTAREA") input.setAttribute("wrap", small ? "off" : "soft");
      ei = ei % (ex.length || 1); ek = 0; dir = 1;
      input.setAttribute("placeholder", reduce && ex.length ? ex[ei] : base);
      if (reduce && ex.length) ek = ex[ei].length;
      fit();
    }
    size();
    if (narrow) { if (narrow.addEventListener) narrow.addEventListener("change", size); else if (narrow.addListener) narrow.addListener(size); }
    function showing() { return ex.length && ek > 0 ? ex[ei] : ""; }
    function step() {
      var busy = document.activeElement === input || input.value || !seen;
      if (busy) { input.setAttribute("placeholder", base); ek = 0; dir = 1; tick = setTimeout(step, 900); return; }
      var q = ex[ei];
      if (dir > 0) {
        ek++; input.setAttribute("placeholder", q.slice(0, ek));
        if (ek >= q.length) { dir = -1; tick = setTimeout(step, 2800); return; }
        tick = setTimeout(step, 48 + Math.random() * 40);
      } else {
        ek = Math.max(0, ek - 2); input.setAttribute("placeholder", q.slice(0, ek) || base);
        if (ek === 0) { dir = 1; ei = (ei + 1) % ex.length; tick = setTimeout(step, 700); return; }
        tick = setTimeout(step, 18);
      }
    }
    if (ex.length && !reduce) {
      if (!seen) new IntersectionObserver(function (es) { seen = es[0].isIntersecting; }).observe(root);
      tick = setTimeout(step, 1200);
    }
  }

  document.querySelectorAll(".ask").forEach(mount);
  window.askJustin = answer;
})();
