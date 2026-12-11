// src/api.ts
/**
* Planes and FAA delays need a small server, because those sources refuse browser calls.
* Development has one at /api. A static build has none unless VITE_API_BASE is set at build time.
*/
const API = false ? "/api" : String("" ?? "").replace(/\/$/, "");
const hasServer = API !== "";
// src/dom.ts
function h(tag, cls = "", text = "") {
	const el = document.createElement(tag);
	if (cls) el.className = cls;
	if (text) el.textContent = text;
	return el;
}
function link(text, href) {
	const a = document.createElement("a");
	a.textContent = text;
	a.href = href;
	a.target = "_blank";
	a.rel = "noopener";
	return a;
}
// src/atc.ts
const publicApi = String("https://tiny-ewr-relay-test.vercel.app/api" ?? "").replace(/\/$/, "");
const publicTermsTag = "2026-12-11";
const TOKEN_STORAGE_KEY = "ewr_atc_private_token";
const CALLSIGN_RE = /^[A-Z0-9]{2,8}$/;
/**
* Private gate: never active in a public build unless explicitly enabled by URL query (?atc=mock or ?atc=live / ?atc=1).
* In local dev (`npm run dev`), defaults to mock audio (0 credits) unless `?atc=live` is in the URL.
*/
function atcUiMode(search = typeof location !== "undefined" ? location.search : "") {
	if (!hasServer) return null;
	const raw = new URLSearchParams(search).get("atc")?.trim().toLowerCase();
	if (raw === "0" || raw === "off" || raw === "false") return null;
	if (raw === "mock") return "mock";
	if (raw === "live" || raw === "1") return "live";
	if (false) return "mock";
	return "1" === "1" ? "public" : null;
}
function readPrivateToken() {
	try {
		return sessionStorage.getItem(TOKEN_STORAGE_KEY) ?? "";
	} catch {
		return "";
	}
}
function savePrivateToken(tok) {
	try {
		if (tok) sessionStorage.setItem(TOKEN_STORAGE_KEY, tok);
		else sessionStorage.removeItem(TOKEN_STORAGE_KEY);
	} catch {}
}
function ageLabel(iso) {
	const ms = Date.now() - Date.parse(iso);
	if (!Number.isFinite(ms) || ms < 0) return "just now";
	const s = Math.round(ms / 1e3);
	if (s < 45) return `${Math.max(1, s)}s ago`;
	const m = Math.round(s / 60);
	if (m < 60) return `${m}m ago`;
	return `${Math.round(m / 60)}h ago`;
}
function createAtcListenControl(rawCallsign, mode) {
	const callsign = rawCallsign.trim().toUpperCase().replace(/\s+/g, "");
	if (!CALLSIGN_RE.test(callsign)) return null;
	const box = h("section", "part atc-box");
	const head = h("div", "atc-head");
	const title = h("h3", "", mode === "mock" ? "Radio · Mock test" : mode === "public" ? "Pilot & tower radio" : "Radio · Private");
	const btn = h("button", "atc-btn", "Listen");
	btn.type = "button";
	btn.setAttribute("aria-label", `Listen for recent tower or pilot radio matching ${callsign}`);
	head.append(title, btn);
	const statusLine = h("p", "note atc-status", mode === "mock" ? "Tap Listen to test callsign-matched mock audio (0 credits)." : "Tap Listen for a recent pilot or tower clip matching this callsign.");
	const clipArea = h("div", "atc-clip");
	clipArea.hidden = true;
	const authArea = h("div", "atc-auth");
	authArea.hidden = true;
	const limitCard = h("div", "atc-clip");
	limitCard.setAttribute("role", "status");
	limitCard.hidden = true;
	let accepted = false;
	if (mode === "public") {
		try {
			accepted = sessionStorage.getItem("ewr_radio_terms") === publicTermsTag;
		} catch {}
		const rules = h("p", "note atc-rules", "For listening only. Never use this for navigation or safety decisions. By listening, you agree not to redistribute, scrape, download in bulk, or use the clips to train AI.");
		const sponsor = link("Enhanced Radar attribution", "https://enhancedradar.com/attribution");
		const logo = h("img", "atc-provider-logo");
		logo.src = new URL("./enhanced-radar-white.svg", import.meta.url).href;
		logo.alt = "Data provided by Enhanced Radar";
		logo.width = 120;
		sponsor.replaceChildren(logo);
		box.append(head, statusLine, clipArea, authArea, limitCard, rules, sponsor);
	} else box.append(head, statusLine, clipArea, authArea, limitCard);
	let busy = false;
	let audio = null;
	let cached = null;
	let playing = false;
	const stopAudio = () => {
		if (audio) {
			audio.pause();
			audio.currentTime = 0;
			audio.src = "";
			audio = null;
		}
		playing = false;
		updateButton();
	};
	const isCachedValid = () => {
		if (!cached) return false;
		const exp = Date.parse(cached.expiresAt);
		return !Number.isFinite(exp) || Date.now() < exp - 5e3;
	};
	const updateButton = () => {
		if (busy) {
			btn.disabled = true;
			btn.textContent = "Checking…";
			btn.setAttribute("aria-pressed", "false");
		} else if (playing) {
			btn.disabled = false;
			btn.textContent = "Stop";
			btn.setAttribute("aria-pressed", "true");
		} else if (isCachedValid()) {
			btn.disabled = false;
			btn.textContent = "Replay";
			btn.setAttribute("aria-pressed", "false");
		} else {
			btn.disabled = false;
			btn.textContent = mode === "public" && !accepted ? "Agree & Listen" : "Listen";
			btn.setAttribute("aria-pressed", "false");
		}
	};
	const playClip = (res) => {
		stopAudio();
		const a = new Audio(res.audioUrl);
		a.preload = "auto";
		audio = a;
		playing = true;
		updateButton();
		a.addEventListener("ended", () => {
			if (audio !== a) return;
			playing = false;
			updateButton();
		});
		a.addEventListener("error", () => {
			if (audio !== a) return;
			playing = false;
			statusLine.textContent = "Clip matched, but this browser could not decode the audio.";
			updateButton();
		});
		a.play().catch(() => {
			if (audio !== a) return;
			playing = false;
			statusLine.textContent = "Audio ready — tap Replay to play.";
			updateButton();
		});
	};
	const renderClip = (res) => {
		clipArea.hidden = false;
		const meta = h("div", "atc-meta");
		const role = h("span", `atc-role ${res.speaker}`, res.speaker === "tower" ? "Tower" : "Pilot");
		const when = h("span", "atc-when", `${ageLabel(res.receivedAt)}${res.durationSeconds ? ` · ${res.durationSeconds.toFixed(1)}s` : ""}`);
		const matchTag = h("span", "atc-match", res.callsign);
		meta.append(role, matchTag, when);
		const quote = h("p", "atc-quote", res.transcript ? `“${res.transcript}”` : "Matched transmission audio.");
		const foot = h("p", "note atc-foot", res.mode === "mock" ? "Mock audio · 0 credits used" : mode === "public" ? "Radio audio: Enhanced Radar" : res.budget ? `Private test · ${res.budget.spentUsd.toFixed(2)} of ${res.budget.capUsd.toFixed(2)} cap` : "Private test");
		if (mode === "public") clipArea.replaceChildren(meta);
		else clipArea.replaceChildren(meta, quote, foot);
	};
	const showAuthPrompt = () => {
		authArea.hidden = false;
		const input = h("input", "atc-pass");
		input.type = "password";
		input.placeholder = "Private test passphrase";
		input.autocomplete = "off";
		const saveBtn = h("button", "atc-save", "Unlock");
		saveBtn.type = "button";
		const submit = () => {
			const v = input.value.trim();
			if (!v) return;
			savePrivateToken(v);
			authArea.hidden = true;
			requestListen();
		};
		saveBtn.addEventListener("click", submit);
		input.addEventListener("keydown", (e) => {
			if (e.key === "Enter") submit();
		});
		authArea.replaceChildren(input, saveBtn);
		input.focus();
	};
	const requestListen = async () => {
		if (busy) return;
		busy = true;
		authArea.hidden = true;
		limitCard.hidden = true;
		statusLine.textContent = mode === "mock" ? `Checking mock radio for ${callsign}…` : `Checking recent radio for ${callsign}…`;
		updateButton();
		try {
			const headers = { "content-type": "application/json" };
			const tok = readPrivateToken();
			if (tok && mode === "live") headers["x-atc-token"] = tok;
			const data = await (await fetch(`${mode === "public" ? publicApi : API}/atc`, {
				method: "POST",
				headers,
				body: JSON.stringify({
					callsign,
					mode,
					...mode === "public" ? { terms: publicTermsTag } : {}
				})
			})).json();
			if (!box.isConnected) return;
			if (data.status === "ok") {
				cached = data;
				statusLine.textContent = data.speaker === "tower" ? `Tower clip matched ${data.callsign}.` : `Pilot clip matched ${data.callsign}.`;
				renderClip(data);
				busy = false;
				playClip(data);
				return;
			}
			if (data.status === "no_match") {
				cached = null;
				clipArea.hidden = true;
				statusLine.textContent = data.message || `No recent pilot or tower clip matched ${callsign}.`;
			} else {
				cached = null;
				clipArea.hidden = true;
				statusLine.textContent = data.message || "Audio unavailable right now.";
				if (data.code === "daily_limit") {
					statusLine.textContent = "";
					limitCard.replaceChildren(h("strong", "", "Daily radio limit reached"), h("p", "note", data.message));
					limitCard.hidden = false;
				}
				if (data.code === "unauthorized" && mode === "live") {
					savePrivateToken("");
					showAuthPrompt();
				}
			}
		} catch {
			if (!box.isConnected) return;
			statusLine.textContent = "Could not reach the audio service. No retry sent.";
		} finally {
			busy = false;
			updateButton();
		}
	};
	btn.addEventListener("click", () => {
		if (busy) return;
		if (playing) {
			stopAudio();
			return;
		}
		if (cached && isCachedValid()) {
			playClip(cached);
			return;
		}
		if (mode === "public" && !accepted) {
			accepted = true;
			try {
				sessionStorage.setItem("ewr_radio_terms", publicTermsTag);
			} catch {}
		}
		requestListen();
	});
	updateButton();
	return {
		el: box,
		stop: stopAudio
	};
}
export { atcUiMode, createAtcListenControl };
