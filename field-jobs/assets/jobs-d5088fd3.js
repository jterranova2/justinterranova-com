// Field jobs layer for the San Francisco model. Every job, crew, time and ID here is made up.
const JOBS = [{"id":"FJ-4113","day":0,"crew":"01","type":"Backfill and compaction","start":7.5,"hrs":2.5,"area":"Financial District","at":[37.79201,-122.40984],"note":"Traffic control needed","order":0},{"id":"FJ-4121","day":0,"crew":"01","type":"Site survey","start":10.5,"hrs":1.5,"area":"Financial District","at":[37.78627,-122.40418],"note":"Materials delivered","order":1},{"id":"FJ-4125","day":0,"crew":"02","type":"Street tree planting","start":7.0,"hrs":3,"area":"SoMa","at":[37.78338,-122.39954],"note":"Parking restriction posted","order":0},{"id":"FJ-4141","day":0,"crew":"02","type":"Site survey","start":10.5,"hrs":1.5,"area":"SoMa","at":[37.77796,-122.41384],"note":"Parking restriction posted","order":1},{"id":"FJ-4153","day":0,"crew":"02","type":"Paving restoration","start":12.5,"hrs":3,"area":"SoMa","at":[37.77371,-122.40093],"note":"Materials delivered","order":2},{"id":"FJ-4162","day":0,"crew":"03","type":"Final inspection","start":7.0,"hrs":1,"area":"Mission","at":[37.76499,-122.41238],"note":"Night noise limits apply","order":0},{"id":"FJ-4173","day":0,"crew":"03","type":"Backfill and compaction","start":8.5,"hrs":2.5,"area":"Mission","at":[37.75991,-122.42375],"note":"Materials delivered","order":1},{"id":"FJ-4181","day":0,"crew":"03","type":"Traffic control setup","start":11.5,"hrs":1,"area":"Mission","at":[37.75425,-122.41407],"note":"Parking restriction posted","order":2,"hold":"Access blocked"},{"id":"FJ-4194","day":0,"crew":"04","type":"Paving restoration","start":8.0,"hrs":3,"area":"Western Addition","at":[37.78806,-122.43294],"note":"","order":0},{"id":"FJ-4206","day":0,"crew":"04","type":"Traffic control setup","start":11.5,"hrs":1,"area":"Western Addition","at":[37.77507,-122.43121],"note":"Materials delivered","order":1},{"id":"FJ-4218","day":0,"crew":"05","type":"Paving restoration","start":7.0,"hrs":3,"area":"Marina","at":[37.79716,-122.44298],"note":"Steel plates on site","order":0},{"id":"FJ-4232","day":0,"crew":"05","type":"Street tree planting","start":10.5,"hrs":3,"area":"Marina","at":[37.79637,-122.43106],"note":"Traffic control needed","order":1},{"id":"FJ-4237","day":0,"crew":"06","type":"Final inspection","start":7.0,"hrs":1,"area":"Inner Richmond","at":[37.78632,-122.46539],"note":"","order":0},{"id":"FJ-4246","day":0,"crew":"06","type":"Site survey","start":8.5,"hrs":1.5,"area":"Inner Richmond","at":[37.77418,-122.46644],"note":"Steel plates on site","order":1},{"id":"FJ-4258","day":1,"crew":"01","type":"Curb ramp","start":7.5,"hrs":4,"area":"North Beach","at":[37.79599,-122.41379],"note":"Traffic control needed","order":0},{"id":"FJ-4265","day":1,"crew":"01","type":"Traffic control setup","start":12.0,"hrs":1,"area":"North Beach","at":[37.79543,-122.40387],"note":"Parking restriction posted","order":1},{"id":"FJ-4272","day":1,"crew":"02","type":"Sidewalk restoration","start":8.0,"hrs":3,"area":"Mission Bay","at":[37.77479,-122.39994],"note":"Steel plates on site","order":0},{"id":"FJ-4275","day":1,"crew":"02","type":"Traffic control setup","start":11.5,"hrs":1,"area":"Mission Bay","at":[37.76509,-122.39685],"note":"Photos required at close","order":1,"hold":"Waiting on permit"},{"id":"FJ-4290","day":1,"crew":"03","type":"Excavation","start":7.5,"hrs":3.5,"area":"Castro","at":[37.76813,-122.43428],"note":"Sidewalk closure signed","order":0},{"id":"FJ-4299","day":1,"crew":"03","type":"Paving restoration","start":11.5,"hrs":3,"area":"Castro","at":[37.75495,-122.43355],"note":"Photos required at close","order":1},{"id":"FJ-4316","day":1,"crew":"04","type":"Site survey","start":7.5,"hrs":1.5,"area":"Hayes Valley","at":[37.78243,-122.42279],"note":"Night noise limits apply","order":0},{"id":"FJ-4330","day":1,"crew":"04","type":"Sidewalk restoration","start":9.5,"hrs":3,"area":"Hayes Valley","at":[37.77024,-122.42452],"note":"Sidewalk closure signed","order":1},{"id":"FJ-4335","day":1,"crew":"05","type":"Backfill and compaction","start":7.0,"hrs":2.5,"area":"Cow Hollow","at":[37.79391,-122.44044],"note":"Parking restriction posted","order":0},{"id":"FJ-4345","day":1,"crew":"05","type":"Street tree planting","start":10.0,"hrs":3,"area":"Cow Hollow","at":[37.79453,-122.42776],"note":"Night noise limits apply","order":1},{"id":"FJ-4356","day":1,"crew":"06","type":"Backfill and compaction","start":7.0,"hrs":2.5,"area":"Outer Richmond","at":[37.78555,-122.48896],"note":"Photos required at close","order":0},{"id":"FJ-4370","day":1,"crew":"06","type":"Site survey","start":10.0,"hrs":1.5,"area":"Outer Richmond","at":[37.77164,-122.48783],"note":"Parking restriction posted","order":1},{"id":"FJ-4379","day":2,"crew":"01","type":"Final inspection","start":7.5,"hrs":1,"area":"Russian Hill","at":[37.79635,-122.42385],"note":"Sidewalk closure signed","order":0},{"id":"FJ-4382","day":2,"crew":"01","type":"Site survey","start":9.0,"hrs":1.5,"area":"Russian Hill","at":[37.79389,-122.41322],"note":"","order":1},{"id":"FJ-4383","day":2,"crew":"01","type":"Sidewalk restoration","start":11.0,"hrs":3,"area":"Russian Hill","at":[37.7995,-122.4175],"note":"Materials delivered","order":2},{"id":"FJ-4385","day":2,"crew":"02","type":"Street tree planting","start":7.0,"hrs":3,"area":"Dogpatch","at":[37.76542,-122.39182],"note":"Traffic control needed","order":0},{"id":"FJ-4393","day":2,"crew":"02","type":"Curb ramp","start":10.5,"hrs":4,"area":"Dogpatch","at":[37.75889,-122.3959],"note":"Materials delivered","order":1},{"id":"FJ-4405","day":2,"crew":"02","type":"Sidewalk restoration","start":15.0,"hrs":3,"area":"Dogpatch","at":[37.7536,-122.39384],"note":"Steel plates on site","order":2},{"id":"FJ-4409","day":2,"crew":"03","type":"Curb ramp","start":8.0,"hrs":4,"area":"Noe Valley","at":[37.75993,-122.42856],"note":"","order":0},{"id":"FJ-4419","day":2,"crew":"03","type":"Traffic control setup","start":12.5,"hrs":1,"area":"Noe Valley","at":[37.75284,-122.43856],"note":"Photos required at close","order":1},{"id":"FJ-4433","day":2,"crew":"03","type":"Excavation","start":14.0,"hrs":3.5,"area":"Noe Valley","at":[37.74753,-122.42866],"note":"Photos required at close","order":2},{"id":"FJ-4444","day":2,"crew":"04","type":"Excavation","start":8.0,"hrs":3.5,"area":"Lower Haight","at":[37.77864,-122.43121],"note":"Parking restriction posted","order":0},{"id":"FJ-4459","day":2,"crew":"04","type":"Paving restoration","start":12.0,"hrs":3,"area":"Lower Haight","at":[37.76425,-122.43167],"note":"Traffic control needed","order":1},{"id":"FJ-4476","day":2,"crew":"05","type":"Sidewalk restoration","start":8.0,"hrs":3,"area":"Pacific Heights","at":[37.79876,-122.43304],"note":"Steel plates on site","order":0},{"id":"FJ-4489","day":2,"crew":"05","type":"Curb ramp","start":11.5,"hrs":4,"area":"Pacific Heights","at":[37.78472,-122.43573],"note":"Materials delivered","order":1,"hold":"Waiting on permit"},{"id":"FJ-4495","day":2,"crew":"06","type":"Site survey","start":7.0,"hrs":1.5,"area":"Inner Sunset","at":[37.76825,-122.46687],"note":"Parking restriction posted","order":0},{"id":"FJ-4498","day":2,"crew":"06","type":"Paving restoration","start":9.0,"hrs":3,"area":"Inner Sunset","at":[37.75593,-122.46566],"note":"Materials delivered","order":1},{"id":"FJ-4513","day":3,"crew":"01","type":"Curb ramp","start":8.0,"hrs":4,"area":"Nob Hill","at":[37.79959,-122.41725],"note":"Steel plates on site","order":0},{"id":"FJ-4517","day":3,"crew":"01","type":"Traffic control setup","start":12.5,"hrs":1,"area":"Nob Hill","at":[37.78651,-122.4162],"note":"Materials delivered","order":1,"hold":"Waiting on permit"},{"id":"FJ-4529","day":3,"crew":"02","type":"Paving restoration","start":7.5,"hrs":3,"area":"Potrero Hill","at":[37.76697,-122.4032],"note":"Parking restriction posted","order":0},{"id":"FJ-4539","day":3,"crew":"02","type":"Traffic control setup","start":11.0,"hrs":1,"area":"Potrero Hill","at":[37.7546,-122.39967],"note":"Photos required at close","order":1},{"id":"FJ-4554","day":3,"crew":"03","type":"Street tree planting","start":8.0,"hrs":3,"area":"Mission","at":[37.76645,-122.41755],"note":"Photos required at close","order":0},{"id":"FJ-4563","day":3,"crew":"03","type":"Site survey","start":11.5,"hrs":1.5,"area":"Mission","at":[37.75486,-122.41572],"note":"Sidewalk closure signed","order":1},{"id":"FJ-4577","day":3,"crew":"04","type":"Site survey","start":7.5,"hrs":1.5,"area":"Haight-Ashbury","at":[37.77717,-122.44489],"note":"Parking restriction posted","order":0},{"id":"FJ-4582","day":3,"crew":"04","type":"Street tree planting","start":9.5,"hrs":3,"area":"Haight-Ashbury","at":[37.76339,-122.44614],"note":"Photos required at close","order":1},{"id":"FJ-4587","day":3,"crew":"05","type":"Traffic control setup","start":8.0,"hrs":1,"area":"Marina","at":[37.79721,-122.44155],"note":"Parking restriction posted","order":0},{"id":"FJ-4602","day":3,"crew":"05","type":"Curb ramp","start":9.5,"hrs":4,"area":"Marina","at":[37.79767,-122.4296],"note":"Photos required at close","order":1},{"id":"FJ-4605","day":3,"crew":"06","type":"Paving restoration","start":7.5,"hrs":3,"area":"Outer Sunset","at":[37.76436,-122.48859],"note":"Materials delivered","order":0},{"id":"FJ-4620","day":3,"crew":"06","type":"Final inspection","start":11.0,"hrs":1,"area":"Outer Sunset","at":[37.75268,-122.48919],"note":"Sidewalk closure signed","order":1},{"id":"FJ-4637","day":4,"crew":"01","type":"Excavation","start":7.0,"hrs":3.5,"area":"Tenderloin","at":[37.7906,-122.41403],"note":"Sidewalk closure signed","order":0},{"id":"FJ-4653","day":4,"crew":"01","type":"Curb ramp","start":11.0,"hrs":4,"area":"Tenderloin","at":[37.77774,-122.41254],"note":"Photos required at close","order":1},{"id":"FJ-4663","day":4,"crew":"02","type":"Final inspection","start":8.0,"hrs":1,"area":"SoMa","at":[37.78437,-122.40137],"note":"Photos required at close","order":0},{"id":"FJ-4668","day":4,"crew":"02","type":"Excavation","start":9.5,"hrs":3.5,"area":"SoMa","at":[37.77939,-122.41272],"note":"Traffic control needed","order":1},{"id":"FJ-4679","day":4,"crew":"02","type":"Site survey","start":13.5,"hrs":1.5,"area":"SoMa","at":[37.77168,-122.40194],"note":"","order":2},{"id":"FJ-4685","day":4,"crew":"03","type":"Final inspection","start":7.0,"hrs":1,"area":"Castro","at":[37.76688,-122.42997],"note":"","order":0},{"id":"FJ-4696","day":4,"crew":"03","type":"Excavation","start":8.5,"hrs":3.5,"area":"Castro","at":[37.76292,-122.44413],"note":"Traffic control needed","order":1,"hold":"Waiting on permit"},{"id":"FJ-4706","day":4,"crew":"03","type":"Street tree planting","start":12.5,"hrs":3,"area":"Castro","at":[37.75437,-122.43122],"note":"Materials delivered","order":2},{"id":"FJ-4717","day":4,"crew":"04","type":"Sidewalk restoration","start":8.0,"hrs":3,"area":"Hayes Valley","at":[37.78265,-122.42433],"note":"Materials delivered","order":0},{"id":"FJ-4731","day":4,"crew":"04","type":"Traffic control setup","start":11.5,"hrs":1,"area":"Hayes Valley","at":[37.769,-122.4241],"note":"Night noise limits apply","order":1},{"id":"FJ-4736","day":4,"crew":"05","type":"Paving restoration","start":8.0,"hrs":3,"area":"Pacific Heights","at":[37.79794,-122.43418],"note":"Steel plates on site","order":0},{"id":"FJ-4740","day":4,"crew":"05","type":"Traffic control setup","start":11.5,"hrs":1,"area":"Pacific Heights","at":[37.78559,-122.43384],"note":"Materials delivered","order":1},{"id":"FJ-4757","day":4,"crew":"06","type":"Sidewalk restoration","start":8.0,"hrs":3,"area":"Inner Richmond","at":[37.78818,-122.46579],"note":"Steel plates on site","order":0},{"id":"FJ-4762","day":4,"crew":"06","type":"Street tree planting","start":11.5,"hrs":3,"area":"Inner Richmond","at":[37.77531,-122.46535],"note":"","order":1}];
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const DAYN = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
// Crew colors stay clear of the status colors (gray, green, violet, slate, red) and only color pins in Crew mode.
const CREWC = { '01': '#1593c2', '02': '#e3870f', '03': '#b53d8a', '04': '#2d4f91', '05': '#8a5a2e', '06': '#e77fb3' };
const STC = { done: '#8a9590', live: '#2f9e6b', next: '#8a7bd8', later: '#64748b', sched: '#64748b', hold: '#d1503b' };
const STN = { done: 'Done', live: 'In progress', next: 'Up next', later: 'Later', sched: 'Scheduled', hold: 'On hold' };
const $ = (s, r = document) => r.querySelector(s);
const qs = new URLSearchParams(location.search);
const ptDay = () => DAYS.indexOf(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short' }).format(new Date()));
// The board follows the clock: the map's ?time, else Pacific time now. Outside a work day it shows a sample Wednesday at 10:30 AM.
const ptNow = () => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', hourCycle: 'h23', hour: 'numeric', minute: 'numeric' }).formatToParts(new Date()).map(x => [x.type, +x.value || 0])); return p.hour + p.minute / 60; };
const QT = /^(\d{1,2})(\d{2})$/.exec(qs.get('time') || '');
const WORKDAY = ptDay() >= 0 && ptNow() >= 6.5 && ptNow() < 17.5;
const SAMPLE = !QT && !WORKDAY;
const NOW = () => QT ? +QT[1] + +QT[2] / 60 : SAMPLE ? 10.5 : ptNow();
const TODAY = qs.has('today') ? Math.max(0, Math.min(4, +qs.get('today') || 0)) : SAMPLE || ptDay() < 0 ? 2 : ptDay();
const hm = h => { const H = Math.floor(h), M = Math.round((h - H) * 60); return `${H % 12 || 12}:${String(M).padStart(2, '0')} ${H < 12 ? 'AM' : 'PM'}`; };
const span = j => `${hm(j.start)} to ${hm(j.start + j.hrs)}`;
function status(j) {
  if (j.hold && j.day >= TODAY) return 'hold';
  if (j.day < TODAY) return 'done';
  if (j.day > TODAY) return 'sched';
  const t = NOW();
  return j.start + j.hrs <= t ? 'done' : j.start <= t ? 'live' : nextSet().has(j.id) ? 'next' : 'later';
}
// Only each crew's first job that hasn't started today is "Up next"; the rest are "Later".
let nextKey = '', nextIds = new Set();
function nextSet() {
  const t = NOW(), key = Math.floor(t * 60);
  if (key !== nextKey) {
    nextKey = key; nextIds = new Set(); const first = {};
    for (const j of JOBS) if (j.day === TODAY && !j.hold && j.start > t && (!first[j.crew] || j.start < first[j.crew].start)) first[j.crew] = j;
    for (const c in first) nextIds.add(first[c].id);
  }
  return nextIds;
}
const S = { day: TODAY, crew: null, mode: 'status', sel: null, open: false };
const phone = () => innerWidth <= 640;
const color = j => S.mode === 'crew' ? CREWC[j.crew] : STC[status(j)];

// ---------- panel ----------
const P = document.createElement('aside');
P.id = 'fj'; P.className = 'fj lm-avoid'; P.setAttribute('aria-label', 'Field jobs');
P.innerHTML = `
  <div class="fj-head">
    <div><h2>Field jobs</h2><p class="fj-sub">Six crews, one week. All jobs are made up.</p><p class="fj-now"></p></div>
    <button class="fj-tog" type="button" aria-expanded="false" title="Show or hide the job list"><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M4 10l4-4 4 4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  </div>
  <div class="fj-days" role="tablist" aria-label="Day">${DAYS.map((d, i) => `<button type="button" role="tab" data-day="${i}">${d}${i === TODAY ? '<i>Today</i>' : ''}</button>`).join('')}</div>
  <div class="fj-kpis" aria-live="polite"></div>
  <div class="fj-body">
    <div class="fj-row"><span class="fj-lab">Crew</span><div class="fj-crews"></div></div>
    <div class="fj-row"><span class="fj-lab">Color</span><div class="fj-seg" role="group" aria-label="Color pins by"><button type="button" data-mode="status">Status</button><button type="button" data-mode="crew">Crew</button></div></div>
    <ol class="fj-list"></ol>
    <div class="fj-legend"></div>
  </div>`;
document.body.appendChild(P);
const pinLayer = document.createElement('div'); pinLayer.id = 'fj-pins'; document.body.appendChild(pinLayer);
const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.id = 'fj-routes'; pinLayer.appendChild(svg);
const card = document.createElement('div'); card.id = 'fj-card'; card.className = 'lm-avoid'; card.hidden = true; document.body.appendChild(card);

P.querySelector('.fj-days').addEventListener('click', e => { const b = e.target.closest('[data-day]'); if (b) { S.day = +b.dataset.day; S.sel = null; render(); if (S.crew) fitCrew(); } });
P.querySelector('.fj-seg').addEventListener('click', e => { const b = e.target.closest('[data-mode]'); if (b) { S.mode = b.dataset.mode; render(); } });
P.querySelector('.fj-crews').addEventListener('click', e => { const b = e.target.closest('[data-crew]'); if (b) { S.crew = b.dataset.crew === 'all' ? null : b.dataset.crew; S.sel = null; render(); fitCrew(); } });
P.querySelector('.fj-list').addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) select(b.dataset.id, true); });
P.querySelector('.fj-tog').addEventListener('click', () => { S.open = !S.open; render(); });
pinLayer.addEventListener('click', e => { const b = e.target.closest('[data-id]'); if (b) select(b.dataset.id, false); });
card.addEventListener('click', e => { if (e.target.closest('.fj-x')) { S.sel = null; render(); } });
addEventListener('keydown', e => { if (e.key === 'Escape' && S.sel) { S.sel = null; render(); } });

const dayJobs = () => JOBS.filter(j => j.day === S.day).sort((a, b) => a.crew.localeCompare(b.crew) || a.order - b.order);
const shown = () => dayJobs().filter(j => !S.crew || j.crew === S.crew);

function render() {
  const all = shown(), list = all, cnt = k => all.filter(j => status(j) === k).length;
  P.classList.toggle('open', S.open); P.classList.toggle('bycrew', S.mode === 'crew');
  P.querySelector('.fj-tog').setAttribute('aria-expanded', String(S.open));
  P.querySelectorAll('[data-day]').forEach(b => b.setAttribute('aria-selected', String(+b.dataset.day === S.day)));
  P.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === S.mode)));
  const k = S.day < TODAY ? [['Jobs', all.length], ['Done', cnt('done')], ['Crews', 6]]
    : S.day > TODAY ? [['Jobs', all.length], ['Booked hours', all.reduce((s, j) => s + j.hrs, 0)], ['On hold', cnt('hold')]]
    : [['Done', cnt('done')], ['In progress', cnt('live')], ['To do', cnt('next') + cnt('later')], ['On hold', cnt('hold')]];
  P.querySelector('.fj-now').textContent = `${S.crew ? 'Crew ' + S.crew : 'All crews'} · ${DAYS[S.day]} · ${list.length} jobs`;
  P.querySelector('.fj-kpis').innerHTML = `<p class="fj-day">${DAYN[S.day]}${S.crew ? ' · crew ' + S.crew : ''}${S.day === TODAY ? ` · ${all.length} jobs` : ''}${S.day === TODAY ? ` · as of ${hm(NOW())}${SAMPLE ? ' (sample day)' : ''}` : ''}</p>` + k.map(([l, v]) => `<div><b>${v}</b><span>${l}</span></div>`).join('');
  const crews = Object.keys(CREWC);
  P.querySelector('.fj-crews').innerHTML = `<button type="button" data-crew="all" aria-pressed="${!S.crew}">All</button>` +
    crews.map(c => `<button type="button" data-crew="${c}" aria-pressed="${S.crew === c}" style="--c:${CREWC[c]}" title="Crew ${c}"><i></i>${c}</button>`).join('');
  let gh = '';
  P.querySelector('.fj-list').innerHTML = list.map(j => { const s = status(j); const head = !S.crew && j.crew !== gh ? `<li class="fj-gh"><i style="--c:${CREWC[j.crew]}"></i>Crew ${gh = j.crew} · ${j.area}</li>` : ''; return `${head}<li><button type="button" data-id="${j.id}" aria-current="${S.sel === j.id}">
      <span class="fj-t">${hm(j.start)}</span>
      <span class="fj-w"><b>${j.type}</b><small>${S.crew ? j.area : j.id}</small></span>
      <span class="fj-s" style="--c:${STC[s]}">${STN[s]}</span></button></li>`; }).join('');
  P.querySelector('.fj-legend').innerHTML = S.mode === 'crew'
    ? crews.map(c => `<span style="--c:${CREWC[c]}"><i></i>Crew ${c}</span>`).join('')
    : (S.day === TODAY ? ['done', 'live', 'next', 'later', 'hold'] : S.day < TODAY ? ['done'] : ['sched', 'hold']).map(s => `<span style="--c:${STC[s]}"><i></i>${STN[s]}</span>`).join('');
  pins();
  window.__fj?.dirty();
}

// ---------- pins ----------
let tmp = null;
function pins() {
  const list = shown(), ids = new Set(list.map(j => j.id));
  pinLayer.querySelectorAll('.fj-pin').forEach(el => { if (!ids.has(el.dataset.id)) el.remove(); });
  for (const j of list) {
    let el = pinLayer.querySelector(`[data-id="${j.id}"]`);
    if (!el) { el = document.createElement('button'); el.type = 'button'; el.className = 'fj-pin'; el.dataset.id = j.id; pinLayer.appendChild(el); }
    const s = status(j);
    el.style.setProperty('--c', color(j));
    el.classList.toggle('sel', S.sel === j.id);
    el.classList.toggle('hold', s === 'hold');
    el.classList.toggle('done', s === 'done' && S.mode === 'status');
    el.innerHTML = `<span>${+j.crew}</span>`;
    el.setAttribute('aria-label', `${j.type}, ${j.area}, crew ${j.crew}, ${hm(j.start)}, ${STN[s]}`);
  }
  draw();
}
function screen(v) { tmp.copy(v).project(window.__fj.camera); return [(tmp.x + 1) / 2 * innerWidth, (1 - tmp.y) / 2 * innerHeight, tmp.z]; }
function draw() {
  if (!window.__fj || !window.__lmGround) return;
  if (!tmp) for (const j of JOBS) { j.v = window.__lmGround(j.at); j.v.y += 0.05; tmp = tmp || j.v.clone(); }
  const list = shown(), pos = {};
  for (const j of list) {
    const el = pinLayer.querySelector(`[data-id="${j.id}"]`); if (!el) continue;
    const [x, y, z] = screen(j.v); pos[j.id] = [x, y];
    const off = z > 1 || x < -40 || y < -40 || x > innerWidth + 40 || y > innerHeight + 40;
    el.style.display = off ? 'none' : '';
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
  }
  // route for a picked crew, in job order
  let d = '';
  if (S.crew) { const pts = list.map(j => pos[j.id]).filter(Boolean); if (pts.length > 1) d = 'M' + pts.map(p => p.map(n => n.toFixed(1)).join(' ')).join(' L'); }
  svg.innerHTML = d ? `<path class="cas" d="${d}" /><path d="${d}" stroke="#26323b" />` : '';
  // detail card next to the selected pin
  const j = S.sel && JOBS.find(x => x.id === S.sel);
  if (j && pos[j.id]) {
    const s = status(j);
    if (card.dataset.id !== j.id || card.dataset.s !== s) {
      card.dataset.id = j.id; card.dataset.s = s;
      card.innerHTML = `<button class="fj-x" type="button" aria-label="Close">×</button>
        <p class="fj-ct"><span style="--c:${STC[s]}">${STN[s]}</span>${j.id}</p>
        <h3>${j.type}</h3>
        <p>${DAYN[j.day]} · ${span(j)}</p>
        <p>Crew ${j.crew} · ${j.area}</p>
        ${j.hold ? `<p class="fj-hold">${j.hold}</p>` : j.note ? `<p class="fj-note">${j.note}</p>` : ''}`;
    }
    card.hidden = false;
    const [x, y] = pos[j.id], w = card.offsetWidth, h = card.offsetHeight;
    const R = phone() ? innerWidth - 8 : P.getBoundingClientRect().left - 12, B = phone() ? P.getBoundingClientRect().top - 8 : innerHeight - 8;
    const cl = ([L, T]) => [Math.max(8, Math.min(R - w, L)), Math.max(8, Math.min(B - h, T))];
    // try above, below, right, left; take the first spot that covers no other pin of this view
    const others = Object.entries(pos).filter(([id]) => id !== j.id).map(([, p]) => p);
    const hit = ([L, T]) => others.some(([px, py]) => px + 14 > L && px - 14 < L + w && py > T && py - 34 < T + h) || (x + 14 > L && x - 14 < L + w && y > T && y - 34 < T + h);
    const spots = [[x - w / 2, y - h - 46], [x - w / 2, y + 14], [x + 22, y - h / 2 - 16], [x - w - 22, y - h / 2 - 16]].map(cl);
    const [L, T] = spots.find(q => !hit(q)) || spots[0];
    card.style.transform = `translate(${L.toFixed(0)}px,${T.toFixed(0)}px)`;
  } else card.hidden = true;
  // hide a map label that sits under the selected pin, so the pin never cuts a place name in half
  const se = S.sel && pinLayer.querySelector('.fj-pin.sel'), pr = se && se.style.display !== 'none' ? se.getBoundingClientRect() : null;
  document.querySelectorAll('.labels .tag').forEach(t => {
    let u = false;
    if (pr) { const r = t.getBoundingClientRect(); u = r.width > 0 && r.right > pr.left - 4 && r.left < pr.right + 4 && r.bottom > pr.top - 2 && r.top < pr.bottom + 2; }
    if (t.classList.contains('fj-under') !== u) t.classList.toggle('fj-under', u);
  });
}

// ---------- select and pan ----------
let anim = 0;
function select(id, pan) {
  S.sel = S.sel === id && !pan ? null : id;
  if (phone()) S.open = false;
  render();
  const j = JOBS.find(x => x.id === id); if (!j || !S.sel || !window.__fj) return;
  const r = P.getBoundingClientRect();
  const goal = phone() ? [innerWidth / 2, Math.max(150, (r.top - 0) * 0.62)] : [(innerWidth - (innerWidth - r.left)) / 2 + 20, innerHeight * 0.56];
  const [sx, sy] = screen(j.v);
  const inView = sx > 60 && sx < (phone() ? innerWidth - 60 : r.left - 120) && sy > 140 && sy < (phone() ? r.top - 60 : innerHeight - 80);
  if (!pan && inView) return;
  const a = j.v.clone(); a.x += 1; const b = j.v.clone(); b.z += 1;
  const [ax, ay] = screen(a), [bx, by] = screen(b);
  const ux = ax - sx, uy = ay - sy, vx = bx - sx, vy = by - sy, Dx = goal[0] - sx, Dy = goal[1] - sy, det = ux * vy - uy * vx;
  if (Math.abs(det) < 1e-6) return;
  const wx = -(Dx * vy - Dy * vx) / det, wz = -(ux * Dy - uy * Dx) / det;
  const { controls: c, camera: cam } = window.__fj, t0 = performance.now(), T0 = c.target.clone(), C0 = cam.position.clone();
  cancelAnimationFrame(anim);
  const ease = q => q < .5 ? 2 * q * q : 1 - (-2 * q + 2) ** 2 / 2;
  const step = t => {
    const q = Math.min(1, (t - t0) / 650), e = ease(q);
    c.target.set(T0.x + wx * e, T0.y, T0.z + wz * e); cam.position.set(C0.x + wx * e, C0.y, C0.z + wz * e);
    cam.updateMatrixWorld(); window.__fj.dirty();
    if (q < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}

// ---------- fit every job of the week into the space the panels leave free ----------
function freeRect() {
  const r = P.getBoundingClientRect(), c = document.getElementById('caption').getBoundingClientRect();
  if (phone()) return [14, c.bottom + 44, innerWidth - 14, r.top - 14];
  return [24, 58, r.left - 64, innerHeight - 40];
}
let fitAnim = 0, fitted = false;
function fit(sub) {
  const full = !sub; sub = sub || JOBS;
  const F = window.__fj; if (!F || !window.__lmGround) return;
  if (!tmp) draw();
  F.camera.updateMatrixWorld(); fitted = true;
  const cam = F.camera, c = F.controls, W = innerWidth, H = innerHeight, cx = W / 2, cy = H / 2;
  const pts = sub.map(j => screen(j.v));
  const bx0 = Math.min(...pts.map(p => p[0])), bx1 = Math.max(...pts.map(p => p[0]));
  const by0 = Math.min(...pts.map(p => p[1])), by1 = Math.max(...pts.map(p => p[1]));
  const [fx0, fy0, fx1, fy1] = freeRect();
  const s = Math.min(full ? 1.25 : 2, (fx1 - fx0) / Math.max(1, bx1 - bx0), (fy1 - fy0) / Math.max(1, by1 - by0));
  // after zooming by s about the screen centre, move the box centre to the free centre
  const mx = cx + ((bx0 + bx1) / 2 - cx) * s, my = cy + ((by0 + by1) / 2 - cy) * s;
  const Dx = (fx0 + fx1) / 2 - mx, Dy = (fy0 + fy1) / 2 - my;
  const o = sub[0].v, [sx, sy] = screen(o), a = o.clone(), b = o.clone(); a.x += 1; b.z += 1;
  const [ax, ay] = screen(a), [bx, by] = screen(b);
  const ux = (ax - sx) * s, uy = (ay - sy) * s, vx = (bx - sx) * s, vy = (by - sy) * s, det = ux * vy - uy * vx;
  if (Math.abs(det) < 1e-6) return;
  const wx = -(Dx * vy - Dy * vx) / det, wz = -(ux * Dy - uy * Dx) / det;
  const z0 = cam.zoom, z1 = z0 * s;
  if (full) window.__fjFloor = Math.min(.99, s * .97);
  const T0 = c.target.clone(), C0 = cam.position.clone(), t0 = performance.now(), dur = qs.has('time') ? 1 : 900;
  cancelAnimationFrame(fitAnim);
  const ease = q => 1 - (1 - q) ** 3;
  const step = t => {
    const q = Math.min(1, (t - t0) / dur), e = ease(q);
    cam.zoom = z0 * (z1 / z0) ** e; cam.updateProjectionMatrix();
    c.target.set(T0.x + wx * e, T0.y, T0.z + wz * e); cam.position.set(C0.x + wx * e, C0.y, C0.z + wz * e);
    cam.updateMatrixWorld(); F.dirty();
    if (q < 1) fitAnim = requestAnimationFrame(step);
  };
  fitAnim = requestAnimationFrame(step);
}
function fitCrew() { if (!window.__fj) return; const l = S.crew ? shown() : null; if (l && !l.length) return; fit(l); }
window.__fjFit = () => { if (window.__fj) fit(); else addEventListener('fj-ready', () => fit(), { once: true }); };

window.__fjDraw = draw;
addEventListener('resize', () => { render(); });
const boot = () => { tmp = null; render(); setTimeout(() => { if (!fitted) fit(); }, 400); };
if (window.__fj) boot(); else addEventListener('fj-ready', boot, { once: true });
render();
