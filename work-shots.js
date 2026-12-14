/* Work page images follow the owner's switches (Work photos page): each report shows nothing, its blurred copy, or its made-up reenactment. */
(function () {
  'use strict';
  var boxes = document.querySelectorAll('.cs-media[data-story]');
  if (!boxes.length || !window.fetch) return;
  var KEY = 'sb_publishable_VcvK39pFfjGDswffVIMQEw_xuq4jHgh';
  function el(tag, cls) { var e = document.createElement(tag); if (cls) e.className = cls; return e; }
  function shot(r) {
    var f = el('figure', 'cs-shot'), img = el('img');
    img.loading = 'lazy'; img.decoding = 'async'; img.src = r.src;
    if (r.kind === 'reenactment') {
      img.width = 1100; img.height = 688;
      img.alt = 'Sample build with made-up data, reenacting the ' + r.title.toLowerCase().replace(/ \(.*\)$/, '') + '.';
      var a = el('a'); a.href = r.full_src; a.setAttribute('data-cap', 'Sample build: every name, place and figure is made up.');
      a.appendChild(img); f.appendChild(a);
    } else {
      img.alt = r.title.replace(/ \(.*\)$/, '') + ', blurred.';
      var s = el('span', 'cs-still'); s.appendChild(img); f.appendChild(s);
    }
    return f;
  }
  fetch('https://bbrznvcfsrkdcppsphfi.supabase.co/rest/v1/rpc/jt_work_public', {
    method: 'POST', headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json' }, body: '{}'
  }).then(function (r) { return r.ok ? r.json() : []; }).catch(function () { return []; }).then(function (rows) {
    [].forEach.call(boxes, function (box) {
      var mine = rows.filter(function (r) { return r.story === box.dataset.story && r.src; });
      var col = box.parentNode;
      var all = mine.map(shot).concat([].slice.call(box.querySelectorAll(':scope > figure')));
      var extra = [].slice.call(col.querySelectorAll(':scope > figure'));
      if (!all.length && extra.length) all.push(extra.shift());
      all.forEach(function (f, i) {
        f.classList.remove('cs-main', 'cs-inset', 'cs-more', 'cs-narrow');
        if (i === 0) { f.classList.add('cs-main'); box.appendChild(f); }
        else if (i === 1) { f.classList.add('cs-inset'); box.appendChild(f); }
        else { f.classList.add('cs-more', 'cs-narrow'); col.insertBefore(f, extra[0] || null); }
      });
      box.classList.toggle('cs-solo', all.length === 1);
      box.hidden = !all.length;
      col.hidden = !col.querySelector('figure');
      if (col.hidden) col.closest('.cs').classList.add('cs-noshot');
    });
  });
})();
