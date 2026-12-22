// airports/sjc/airport.ts
var e = (e) => {
	let t = 0, n = 0;
	for (let r = 0; r < e.length; r += 2) t += e[r], n += e[r + 1];
	return [t / (e.length / 2), n / (e.length / 2)];
}, t = (t) => {
	let n = t.buildings.filter((t) => t.h > 40 && e(t.p[0])[0] > 1800 && e(t.p[0])[1] < -1e3).map((t) => e(t.p[0]));
	return n.length ? [n.reduce((e, t) => e + t[0], 0) / n.length, n.reduce((e, t) => e + t[1], 0) / n.length] : null;
};
function n(e) {
	let t = [];
	for (let n of e.buildings) if (n.k === "terminal") for (let e = 0; e < n.p[0].length; e += 2) t.push([n.p[0][e], n.p[0][e + 1]]);
	for (let n of e.gates) t.push([n.x, n.y]);
	let n = t.reduce((e, t) => e + t[0], 0) / t.length, r = t.reduce((e, t) => e + t[1], 0) / t.length;
	for (let i of e.runways) {
		let [e, a] = i.ends, o = Math.hypot(a.x - e.x, a.y - e.y), s = (a.x - e.x) / o, c = (a.y - e.y) / o, l = (n - e.x) * s + (r - e.y) * c;
		for (let n of [-700, 700]) t.push([e.x + s * (l + n), e.y + c * (l + n)]);
	}
	return t;
}
var r = {
	id: "sjc",
	iata: "SJC",
	icao: "KSJC",
	faa: "SJC",
	name: "San José Mineta International Airport",
	short: "San José Mineta International",
	city: "San José",
	title: "SJC Miniature",
	intro: "A small paper model of San José Mineta International. Drag, pinch or scroll to explore.",
	description: "A live miniature of San José Mineta International Airport.",
	zone: "America/Los_Angeles",
	zoneName: "Pacific",
	keys: {
		store: "sjc-miniature",
		guard: "sjc"
	},
	origin: {
		lat: 37.3625,
		lon: -121.9292
	},
	fetch: {
		box: [
			37.333,
			-121.966,
			37.392,
			-121.892
		],
		core: [
			37.34,
			-121.958,
			37.385,
			-121.9
		]
	},
	bake: {
		box: [
			37.3345,
			-121.964,
			37.3905,
			-121.8945
		],
		core: [
			-2200,
			-2200,
			2200,
			2200
		],
		small: {
			core: 300,
			edge: 400
		},
		rename: { "International Terminal": "Terminal A" }
	},
	feed: {
		lat: 37.3625,
		lon: -121.9292,
		nm: 8,
		geoidFt: 105
	},
	runways: {
		ends: [
			"12L",
			"12R",
			"30L",
			"30R"
		],
		axis: 319,
		flows: [{
			arrivals: ["30L", "30R"],
			departures: ["30L", "30R"]
		}, {
			arrivals: ["12L", "12R"],
			departures: ["12L", "12R"]
		}],
		note: "11/29 is closed"
	},
	facts: [
		["Codes", "SJC, KSJC"],
		["Location", "San José, California"],
		["Elevation", "62.3 ft"],
		["Land", "1,050 acres"]
	],
	radio: [
		["Tower", "124.0"],
		["Ground", "121.7"],
		["Clearance", "118.0"],
		["ATIS", "126.95"]
	],
	factsSource: "FAA NASR; gates from OpenStreetMap.",
	notAffiliated: "Not affiliated with or endorsed by the City of San José, the airport or any airline.",
	scenery: "houses, cars, trees and ramp vehicles",
	terminals: [{
		letter: "A",
		text: "Opened in 1990, at the north end of the terminal area. The international arrivals hall stands between it and Terminal B.",
		paper: [0xeee3cf, 5214126],
		roof: "lantern",
		tv: "Gates 1 to 16"
	}, {
		letter: "B",
		text: "Opened in 2010 in place of the old Terminal C. Southwest, the airport’s busiest airline, flies from here.",
		paper: [0xf8f6f0, 3835568],
		roof: "barrel",
		tv: "Southwest’s home at SJC"
	}],
	terminalOf: (e) => {
		let t = parseInt(e, 10);
		return Number.isFinite(t) ? t <= 16 ? "A" : "B" : null;
	},
	wingOf: (t) => e(t.p[0])[1] > 520 ? "A" : "B",
	tower: { text: "Where controllers watch the runways and taxiways. About 30 m (98 ft) tall in OpenStreetMap; our paper one is stretched like every building here." },
	buildings: [{
		id: "park:a",
		title: "Terminal A garage",
		sub: "Short term parking",
		group: "Parking",
		near: [31, 831],
		kinds: ["parking"],
		radius: 120,
		span: 420,
		text: "Short term parking across the road from Terminal A, and the place to meet international arrivals."
	}, {
		id: "park:rac",
		title: "Rental car center",
		sub: "Across from Terminal B",
		group: "Parking",
		near: [555, 300],
		kinds: ["parking"],
		radius: 120,
		span: 460,
		text: "The rental car companies share this garage across the road from Terminal B."
	}],
	areas: [{
		id: "downtown",
		title: "Downtown San José",
		sub: "Under the approach",
		group: "Around the airport",
		at: t,
		alt: 60,
		span: 760,
		pol: .95,
		reach: 160,
		label: !0,
		text: "Planes landing on 30L and 30R pass low over downtown, so its towers are kept shorter than in most big-city downtowns. The buildings come from OpenStreetMap; the cars and trees are scenery."
	}],
	labels: [[
		"Santa Clara",
		-2300,
		-900,
		0,
		"area"
	]],
	tour: [
		{
			kind: "overview",
			title: "San José Mineta International",
			x: 120,
			y: 0,
			zoom: .95,
			az: -12
		},
		{
			kind: "plane",
			want: "air"
		},
		{
			kind: "terminal",
			letter: "B",
			zoom: 2.8,
			az: 25
		},
		{
			kind: "plane",
			want: "ground"
		},
		{
			kind: "terminal",
			letter: "A",
			zoom: 2.8,
			az: -35
		},
		{
			kind: "plane",
			want: "air"
		},
		{
			kind: "area",
			id: "downtown",
			zoom: 1.4,
			az: 140,
			pol: 52,
			text: "Under the final approach to 30L and 30R"
		},
		{
			kind: "plane",
			want: "ground"
		}
	],
	view: {
		home: 60,
		phone: 350,
		pol: 52,
		wide: {
			zoom: .9,
			x: 0,
			y: 0
		},
		phoneZoom: 1,
		focus: n
	},
	standIns: {
		share: {
			A: .6,
			B: .72
		},
		wide: ["B788", "A332"],
		narrow: [
			"B737",
			"B38M",
			"B738",
			"B739",
			"A20N",
			"A320",
			"A321",
			"A21N"
		],
		small: ["E75L"],
		length: {
			B788: 57,
			A332: 59,
			B737: 34,
			B38M: 40,
			B738: 40,
			B739: 42,
			A20N: 38,
			A320: 38,
			A321: 45,
			A21N: 45,
			E75L: 32
		},
		room: {
			wide: [60, 80],
			narrow: [34, 34]
		}
	},
	eggs: { catOn: "B" },
	check: { fieldFt: 62 },
	relay: { region: "sfo1" }
}, i = {
	lat: 0,
	lon: 0
}, a = 0, o = 0;
function s(e) {
	i = {
		lat: e.lat,
		lon: e.lon
	};
	let t = i.lat * Math.PI / 180;
	a = 111132.954 - 559.822 * Math.cos(2 * t) + 1.175 * Math.cos(4 * t), o = 111412.84 * Math.cos(t) - 93.5 * Math.cos(3 * t) + .118 * Math.cos(5 * t);
}
var c = (e, t) => [(t - i.lon) * o, (e - i.lat) * a], l = (e, t) => ({
	lat: i.lat + t / a,
	lon: i.lon + e / o
}), u = `${r.keys.store}-data-check`;
function d() {
	let e = !1;
	try {
		let t = new URLSearchParams(location.search).get("data-check");
		t === "1" ? localStorage.setItem(u, "1") : t === "0" && localStorage.removeItem(u), e ||= localStorage.getItem(u) === "1";
	} catch {}
	return e;
}
var f = (e) => e ? `${e.lat},${e.lon} ${e.ground ? "ground" : `${e.alt} ft`} ${e.gs} kt hdg ${e.hdg ?? "-"}` : "not used", p = (e) => `${e.who} [${e.kind}${e.count > 1 ? ` x${e.count}` : ""}] ${e.why}\n    reported ${f(e.raw)}\n    used     ${f(e.fixed)}`;
function m(e) {
	if (typeof window > "u" || !d()) return;
	let t = document.createElement("pre");
	t.setAttribute("aria-hidden", "true"), t.style.cssText = "position:fixed;left:6px;bottom:6px;z-index:99999;margin:0;max-width:min(560px,92vw);max-height:30vh;overflow:hidden;padding:6px 8px;font:11px/1.35 ui-monospace,Consolas,monospace;color:#ffe9a8;background:rgba(20,16,10,.82);border-radius:6px;pointer-events:none;white-space:pre-wrap;display:none", document.body.appendChild(t);
	let n = () => {
		let n = e.notes.slice(-4);
		t.style.display = n.length ? "block" : "none", t.textContent = `data check: ${e.summary()}\n${n.map(p).join("\n")}`;
	}, r = 0;
	e.listen = (e, t) => {
		t && console.warn("[data-check]", p(e)), r ||= window.setTimeout(() => {
			r = 0, n();
		}, 400);
	};
	let i = {
		notes: e.notes,
		counts: e.counts,
		summary: () => e.summary(),
		table: () => console.table(e.notes.map((e) => ({
			who: e.who,
			kind: e.kind,
			n: e.count,
			why: e.why,
			reported: f(e.raw),
			used: f(e.fixed)
		})))
	};
	window.dataCheck = i, setInterval(() => {
		e.notes.length && console.info("[data-check]", e.summary());
	}, 6e4), console.info("[data-check] on. dataCheck.summary() and dataCheck.table() show what was corrected.");
}
// src/scatter.ts
function h(e, t, n) {
	let r = !1;
	for (let i = 0, a = n.length - 2; i < n.length; a = i, i += 2) n[i + 1] > t != n[a + 1] > t && e < (n[a] - n[i]) * (t - n[i + 1]) / (n[a + 1] - n[i + 1]) + n[i] && (r = !r);
	return r;
}
var g = (e, t, n) => h(e, t, n[0]) && !n.slice(1).some((n) => h(e, t, n));
function _(e, t, n, r = !1) {
	let i = 1e400, a = 0, o = 0, s = 0, c = n.length;
	for (let l = 0; l < (r ? c : c - 2); l += 2) {
		let r = (l + 2) % c, u = n[r] - n[l], d = n[r + 1] - n[l + 1], f = Math.max(0, Math.min(1, ((e - n[l]) * u + (t - n[l + 1]) * d) / (u * u + d * d || 1))), p = e - n[l] - u * f, m = t - n[l + 1] - d * f, h = p * p + m * m;
		h < i && (i = h, a = l, o = n[l] + u * f, s = n[l + 1] + d * f);
	}
	let l = (a + 2) % c;
	return {
		d: Math.sqrt(i),
		i: a,
		a: Math.atan2(n[l + 1] - n[a + 1], n[l] - n[a]),
		x: o,
		y: s
	};
}
var v = (e, t, n) => Math.min(...n.map((n) => _(e, t, n, !0).d)), y = .514444, b = {
	groundKt: 200,
	taxiKt: 60,
	airKt: 650,
	vsFpm: 8e3,
	edgeM: 40,
	jumpM: 300,
	jumpGroundKt: 250,
	jumpAirKt: 750,
	fieldFt: 0,
	lowFt: 400,
	laneM: 350,
	reachM: 5e3,
	lineDeg: 30,
	slowKt: 45
}, x = (e) => ((e + 180) % 360 + 360) % 360 - 180, S = (e) => e.cat === "A7" || /^(EC\d|AS\d|H\d\d|R22|R44|R66|B06|B407|B412|B429|S76|S92|A109|A139|MD\d\d)/.test(e.type), C = class {
	map;
	clock;
	notes = [];
	counts = {};
	listen = null;
	lanes = [];
	seen = /* @__PURE__ */ new Map();
	last = /* @__PURE__ */ new Map();
	lim;
	known;
	constructor(e, t = {}, n = Date.now) {
		this.map = e, this.clock = n, this.lim = {
			...b,
			...t
		};
		for (let t of e.runways ?? []) {
			let [e, n] = t.ends, r = Math.hypot(n.x - e.x, n.y - e.y), i = (n.x - e.x) / r, a = (n.y - e.y) / r;
			this.lanes.push({
				id: t.id,
				ax: e.x,
				ay: e.y,
				ux: i,
				uy: a,
				L: r,
				half: t.widthM / 2,
				hdg: (Math.atan2(i, a) * 180 / Math.PI + 360) % 360
			});
		}
		this.known = this.lanes.length > 0 || (e.airfield?.length ?? 0) > 0;
	}
	frame(e, t, n) {
		let r = t - e.ax, i = n - e.ay;
		return {
			t: r * e.ux + i * e.uy,
			s: r * e.uy - i * e.ux
		};
	}
	runwayAt(e, t) {
		for (let n of this.lanes) {
			let { t: r, s: i } = this.frame(n, e, t);
			if (r >= -60 && r <= n.L + 60 && Math.abs(i) <= n.half + 8) return n;
		}
		return null;
	}
	laneAt(e, t) {
		for (let n of this.lanes) {
			let { t: r, s: i } = this.frame(n, e, t);
			if (r >= -this.lim.reachM && r <= n.L + this.lim.reachM && Math.abs(i) <= this.lim.laneM) return n;
		}
		return null;
	}
	surface(e, t) {
		if (!this.known) return "field";
		if (this.runwayAt(e, t)) return "runway";
		let { airfield: n = [], apron: r = [], taxi: i = [] } = this.map;
		return n.some((n) => g(e, t, n)) || r.some((n) => g(e, t, n)) || n.length === 0 && i.some((n) => _(e, t, n).d < 30) ? "field" : n.some((n) => v(e, t, n) <= this.lim.edgeM) ? "edge" : "off";
	}
	ok(e, t) {
		return this.surface(e, t) !== "off";
	}
	spot(e, t, n) {
		let [r, i] = t === void 0 || n === void 0 ? c(e.lat, e.lon) : [t, n], a = t === void 0 ? {
			lat: e.lat,
			lon: e.lon
		} : l(r, i);
		return {
			lat: +a.lat.toFixed(6),
			lon: +a.lon.toFixed(6),
			x: Math.round(r),
			y: Math.round(i),
			gs: Math.round(e.gs),
			hdg: e.hdg === null ? null : Math.round(e.hdg),
			alt: Math.round(e.alt),
			ground: e.ground
		};
	}
	note(e, t, n, r, i) {
		let a = this.clock(), o = `${e.id}|${t}`, s = this.last.get(o);
		if (this.counts[t] = (this.counts[t] ?? 0) + 1, s && a - s.at < 3e4) {
			s.count++, s.at = a, this.listen?.(s, !1);
			return;
		}
		let c = {
			at: a,
			id: e.id,
			who: e.flight || e.tail || e.id,
			kind: t,
			why: n,
			raw: r,
			fixed: i,
			count: 1
		};
		this.last.set(o, c), this.notes.push(c), this.notes.length > 300 && this.notes.splice(0, this.notes.length - 300), this.listen?.(c, !0);
	}
	summary() {
		let e = Object.entries(this.counts).map(([e, t]) => `${e} ${t}`).join(", ");
		return e ? `${this.notes.length} correction${this.notes.length === 1 ? "" : "s"} logged (${e})` : "no corrections: every report was believable";
	}
	fix(e, t) {
		let n = this.lim;
		if (![
			e.lat,
			e.lon,
			e.gs,
			e.alt,
			e.age
		].every(Number.isFinite) || Math.abs(e.lat) > 90 || Math.abs(e.lon) > 180) return this.note(e, "bad-data", "position, speed or height is not a number", this.spot({
			...e,
			lat: 0,
			lon: 0,
			gs: 0,
			alt: 0
		}), null), null;
		let [r, i] = c(e.lat, e.lon), a = t - e.age, o = this.seen.get(e.id);
		o && a - o.t > 90 && (this.seen.delete(e.id), o = void 0);
		let s = this.spot(e, r, i), u = e, d = (e) => {
			u = {
				...u,
				...e
			};
		}, f = () => {
			let [e, t] = c(u.lat, u.lon);
			return this.spot(u, e, t);
		};
		if (o && a > o.t) {
			let t = Math.max(.5, a - o.t), c = Math.hypot(r - o.x, i - o.y), l = c / t;
			if (c > n.jumpM && l > (e.ground && o.ground ? n.jumpGroundKt : n.jumpAirKt) * y) {
				if (++o.rejects < 3) return this.note(e, "jump", `moved ${Math.round(c)} m in ${t.toFixed(1)} s (${Math.round(l / y)} kt): kept at its last place`, s, null), null;
				this.note(e, "jump", `moved ${Math.round(c)} m in ${t.toFixed(1)} s, reported ${o.rejects} times running: believed`, s, s);
			}
		}
		let p = (e) => {
			if (!o) return 0;
			let t = a - o.t;
			return t >= 1 && t <= 60 ? Math.min(e, Math.hypot(r - o.x, i - o.y) / t / y) : 0;
		}, m = this.runwayAt(r, i);
		if (u.ground) {
			let t = m ? n.groundKt : n.taxiKt;
			if (u.gs > t) {
				let t = Math.round(p(n.taxiKt));
				d({ gs: t }), this.note(e, "speed", `${Math.round(e.gs)} kt on the ground ${m ? "" : "off a runway "}is not believable; used ${t} kt from its own movement`, s, f());
			}
		} else if (u.gs > n.airKt) {
			let t = Math.round(p(n.airKt));
			if (t < 20) return this.note(e, "speed", `${Math.round(e.gs)} kt in the air is not believable and it has no earlier report to go by: left out`, s, null), null;
			d({ gs: t }), this.note(e, "speed", `${Math.round(e.gs)} kt in the air is not believable; used ${t} kt from its own movement`, s, f());
		}
		Math.abs(u.vs) > n.vsFpm && (d({ vs: Math.sign(u.vs) * n.vsFpm }), this.note(e, "vertical", `${Math.round(e.vs)} ft/min is not believable; limited to ${n.vsFpm}`, s, f()));
		let h = u.alt - n.fieldFt;
		if (!u.ground && !S(u) && u.gs < n.slowKt && h < 100 && this.ok(r, i) && (d({
			ground: !0,
			alt: 0,
			vs: 0
		}), this.note(e, "ground-air", `reported flying at ${Math.round(h)} ft and ${Math.round(e.gs)} kt over the field: treated as on the ground`, s, f())), u.ground) {
			if (!this.ok(r, i)) return this.note(e, "off-field", "on the ground but not on the airfield or beside it: not drawn", s, null), null;
			let t = m;
			if (t && u.gs >= 40) {
				let { t: a, s: o } = this.frame(t, r, i);
				if (u.hdg !== null) {
					let r = x(u.hdg - t.hdg), i = Math.min(Math.abs(r), 180 - Math.abs(r));
					i > n.lineDeg && (d({ hdg: Math.abs(r) <= 90 ? t.hdg : (t.hdg + 180) % 360 }), this.note(e, "runway-line", `rolling at ${Math.round(e.gs)} kt on ${t.id} but heading ${Math.round(i)}° across it: turned to run along the runway`, s, f()));
				}
				if (Math.abs(o) > 1.5 && Math.abs(o) <= t.half) {
					let n = l(t.ax + t.ux * a, t.ay + t.uy * a);
					d({
						lat: n.lat,
						lon: n.lon
					}), Math.abs(o) > 12 && this.note(e, "runway-line", `rolling ${Math.round(Math.abs(o))} m off the centreline of ${t.id}: put on it`, s, f());
				}
			}
		} else if (!S(u) && h < n.lowFt && u.gs >= n.slowKt) {
			let t = this.laneAt(r, i);
			if (t && u.hdg !== null) {
				let r = x(u.hdg - t.hdg), i = Math.min(Math.abs(r), 180 - Math.abs(r));
				i > n.lineDeg && (d({ hdg: Math.abs(r) <= 90 ? t.hdg : (t.hdg + 180) % 360 }), this.note(e, "low-sideways", `${Math.round(h)} ft up near ${t.id} but heading ${Math.round(i)}° across its line: turned to follow it`, s, f()));
			} else if (!t && u.cat !== "A1" && this.surface(r, i) === "off") return this.note(e, "low-lost", `${Math.round(h)} ft up and ${Math.round(e.gs)} kt, away from every runway line and the field: not drawn`, s, null), null;
		}
		if ((!o || a >= o.t) && this.seen.set(e.id, {
			x: r,
			y: i,
			t: a,
			ground: e.ground,
			rejects: 0
		}), this.seen.size > 600) for (let [e, t] of this.seen) a - t.t > 300 && this.seen.delete(e);
		return u;
	}
	hold(e, t, n, r) {
		let i = this.spot(e, t.x, t.y);
		if (!n || r - n.t > 20) return this.note(e, "ran-off", "drawn off the airfield with no good place to hold it: hidden", i, null), {
			...t,
			fade: 0
		};
		let a = 0, o = 1;
		for (let e = 0; e < 12; e++) {
			let e = (a + o) / 2;
			this.ok(n.x + (t.x - n.x) * e, n.y + (t.y - n.y) * e) ? a = e : o = e;
		}
		let s = n.x + (t.x - n.x) * a, c = n.y + (t.y - n.y) * a;
		return this.note(e, "ran-off", `motion carried it ${Math.round(Math.hypot(t.x - s, t.y - c))} m off the airfield: held at the edge`, i, this.spot(e, s, c)), {
			...t,
			x: s,
			y: c
		};
	}
};
// src/plane-guard.ts
function w(e) {
	s(e.meta.origin);
	let t = new C(e, r.check);
	return m(t), t;
}
export { w as createGuard };
