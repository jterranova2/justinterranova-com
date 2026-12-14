## Dec 14 PT (9:10 AM) - Street permit watch, unlisted (live on main, owner: Claude)
- Justin (voice, Dec 14): a dashboard he can open anytime showing public SF permit info with control over it; unlisted page on this site, generic look, any company selectable (not just one utility); goal is to show he can zero in on the permits construction managers wait on, and that it could scale to other cities.
- Page: /permit-watch/ (single file permit-watch/index.html). noindex/nofollow, not in sitemap.xml, not linked from any page. Keep it that way unless Justin says otherwise.
- Data: read live in the viewer's browser from DataSF (data.sf.gov is CORS-open): Street-Use Permits b6tj-gt35 (agent, permit_type, approved_date, start/end, lat/lon, neighborhood) plus Utility Excavation Permits smdf-6c45 joined by permit_number for permit_reason / utility_type. Inspector and phone fields are never requested.
- Controls: city (SF only; CITIES config is where more cities plug in), company (from agents on digging permits in last 90 days; default All companies; choice remembered), window 30-180 days, digging vs all permit kinds, search, status, neighborhood, purpose, sort, map (Leaflet + OpenStreetMap tiles; CARTO tiles now need an API key, swapped Dec 14).
- Quick views: new since last visit (first seen <24h), work may start in 7 days, approved in last 3 days, not yet approved (applied/in review/on hold, start within last 180 days onward), not relayed yet.
- Tracking: "Mark relayed" (date, team-already-knew, note) in localStorage on that device; Export/Import JSON to move marks. Timeliness panel: typical city notice (approval to start), share approved 3 days or less before start, his relay lag, approvals per week.
- Risk review (fresh context): HOLD on default company, missing not-affiliated line, "waiting on the city" wording, OSM link; all fixed before push.
- Next: a second city once Justin picks one; optional cross-device sync for marks (Supabase) if he wants marks on phone and desktop together. Blocker: none.

## Dec 13 PT (12:45 AM) - Name picker: new lists start with no last name (live on main, owner: Claude)
- Justin (typed, Dec 13): new lists on /names should start blank instead of "Terranova"; his existing list keeps "Terranova" and its ratings. Friends are about to use it.
- `names/index.html`: only a list whose key the page has just made up starts with a blank last name, saved with the list so the partner's phone sees it too. Any list opened by an existing key (link or saved on the device) keeps the old default, so lists that never saved a last name still show "Terranova". Setup's last name box says "Your last name", and the welcome note asks for it while it's blank.
- Tested on a local copy against a stand-in database (never the live one): new list, partner link, a list like Justin's on a new device and with saved data, an old list with no saved setup, typing a last name, reload. Fresh risk review: SHIP.
- Side effect: each first visit to bare /names/ now saves a tiny setup record for its new list right away (before, nothing was saved until someone acted).
- /names/preview is unchanged.

## Dec 11 PT (9:00 AM) - Work page: Peaxy as two case studies (live on main, b241100, owner: Claude)
- Justin (voice, 8:55 AM): put up the best-matching visual for each project, remixed with made-up names and data where no real shot exists; he'll say which to redo.
- Peaxy group now uses the .cs case-study layout: 01 Program Log (dashboard main, logbook inset, hours per person below) and 02 Programs and leadership (VPP tracking -15%, budgeting and forecasting report, Figma pitch decks, LinkedIn outreach; program metrics shot). Gline says Peaxy screens are recreations.
- Images: the Dec 4 remixes already in assets/work (program-log-dashboard, program-logbook, hours-per-person, program-metrics), re-saved with a "Recreation · sample data" stamp; logbook name shortened to "Morgan E.", metrics "(-12.5%)" header renamed "BASE COST". Script: /mnt/project-files/.task-notes/cmsg_01P3gttvBHCTHkvD4Pf9B5muC68c1CZkk4LpKwuAszcLkD/fix.py.
- Risk review: HOLD on two items, both fixed (name, margin header). Kept "Peaxy still uses the Program Log today" (Justin's own words, Dec 2).
- No real Peaxy screenshots used. Real candidates if he wants them: Google Photos Mar 2022 "Hours Per User Per Week", May 2022 Data Studio 2021 dashboard photos, Jan 2022 board-deck slide email. Each needs censoring and his yes.
- Next: redo whichever shots Justin flags. Blocker: none.

## Dec 11 PT (9:20 AM) - Work page: "On my own time" grid consolidated (live on main, 3c307c9)
- Per Justin (voice, 9:11 AM): the EWR Miniature card is now one Live Miniatures card (links liveminiatures.com, liveminiatures.com/sf/, ../ewr/, ../../field-jobs/). The separate Field jobs map card is folded into it. No services or hire-me wording; card carries "Created by Justin Terranova" plus DataSF and OpenStreetMap credits.
- Visuals added to the grid (new `.own-img` rule in styles.css, v=54 on the work page): Live Miniatures = SF city with permitted construction (assets/thumbs/sf-construction.webp, a 16:10 crop of his sf-map-3d-926 shot with the credit pill kept) + newark-flights; The Midway = midway-still; Soulflake + Soulglobe = soulflake-over-soulglobe + soulglobe-still. Tinker has no image yet (none exists).
- Risk review: SHIP. Live shots: /mnt/project-files/screenshots/page-2026-12-11T17-19-27-130Z.png and page-2026-12-11T17-19-29-058Z.png.
- Next: a Tinker image if one is made; swap the SF shot for a fresh liveminiatures.com/sf/ capture if its construction layer gets its own view (remote browser has no WebGL).

## Dec 11 PT (9:15 AM) - Work page: USS case study visuals (live on main b30d13a, owner: Claude)
- Justin's ask: camera in trucks, Azuga-style tracking, Field Service Lightning-style route with an exclamation flag. Kept the sample fleet sheet (his call).
- Added in #cs-united: main = route-compliance (dispatch map, stop 5 flagged off route), inset = dash-cams-1049.webp (Wikimedia Commons File:Dashcams_P1210466.JPG, public domain by Fernost; car, not a USS truck, caption says so), then fleet sheet, then gps-tracking (narrow).
- Map recreations are PIL drawings with invented units, routes and streets, no vendor logos, "Recreation · sample data" badge in the image. Sources: /home/claude/uss-vis/{common,gps,route}.py (not saved in repo; redraw from scratch if needed).
- Stack line now names Azuga GPS and Field Service Lightning (his words). Fresh risk review: PASS; optional fixes applied (no 96% figure, stop numbers consistent).
- Open: he may ask to retry any of the three; swap to his real fleet sheet only on his word.

## Dec 11 PT (9:10 AM) - Work page: United Site Services case study (live on main, owner: Claude)
- Justin (voice, Dec 11 8:50-8:55 AM): keep filling the work page before his 10:30 interview; "find the best match for each of the projects. And put it up", remixed visuals with changed names and data are OK, he'll say which to redo.
- The United group (#tools-united) is now one `.cs` case study in the current-role format: route tracking reconciliation (98% fig), fleet management system, in-cab camera rollout, safety pull quote. Text reuses already-reviewed lines; group line now "10,000+ services a week, 80+ vehicles and 75+ staff across five departments" (resume facts).
- Visual: assets/work/united/fleet-sheet-1200/2000.webp, cropped from the sample-data rebuild work-visuals/U1-uss-fleet-management.png (app chrome cut, "USS" removed from the header bar). Captioned as rebuilt with invented data.
- Real source exists: Drive "USS Fleet Sheet" (Justin's own Google Sheet, 2023). A censored export of it could replace the rebuild, but it holds real drivers and plates and needs his yes.
- Risk review: PASS (optional fixes applied). Open: Justin to glance that no invented driver surname matches a real coworker.

## Dec 11 PT (9:00 AM) - Report shots, visit counter (owner: Claude)
- Live: Pareto (2022 panel) and Portfolio Health in Enterprise reporting; homepage "Work projects" thumbnail strip (full width); Data models line ends "...operating reviews and a centralized metric repository" (the acronym CMR was held by the risk review).
- Live on Justin's typed yes (a8d7c8c): censored Centralized Metrics Repository shot replaces the Data models placeholder; censored Paving Field Value Tracking shot sits under the Pareto in Enterprise reporting. Alt text says "split by work type" (the review held "gas main classification").
- Waiting on his own typed yes (censored, leak-checked, private previews in /mnt/project-files/screenshots/redo/ bundling-v1, tagstatus-v1, vendorscores-v1; full-size in work-visuals/current-job-private/censored/): Bundling Calculator and Tag Status for the paving section, Vendor Scores beside the blanket PO work. Never put them in the repo before that yes.
- Live on Justin's tapped yes (c5644bb): the data model view (data-model-1200/2000.webp) now leads Data models, with the CMR shot below it as cs-more. His call note added: the unified paving model is "the biggest of the data models I manage", powering seven reports including four operating reviews (one daily, two weekly, one monthly; internal report codes kept off the site), with the CMR connected to it, so CMR stays in Data models (his call words, Dec 11). Risk review PASS.
- Waiting on his typed yes (censored, leak check PASS, not in the repo): USA Removal 3rd party map (censored/usa-removal-full.png; dots removed and redrawn scattered, script _scripts/cmr/dots3.py) for the Maps story, and Quality Ratings field verification (censored/quality-ratings-full.png, spec-qr.py) beside Vendor Scores. Bundling, Tag Status and Vendor Scores also still wait. Originals: work-visuals/current-job-private/originals/ (dated names).
- Originals of all report photos stay in work-visuals/current-job-private/originals/ only. Censor scripts: censored/_scripts/cmr/ (warp.py, cens.py, spec-*.py).
- Visit counter (29c538d): jt-count.js counts the main pages into the same Supabase table as liveminiatures.com/t.js (site 'justinterranova.com'), so visits show in the creator menu at liveminiatures.com/admin/ with network name, city, pages, time on page and referrer. /ewr/ stays on t.js. Links tagged ?r=name show as campaign "name", source "tag". Footers now say "No cookies. How visits are counted." linking /privacy/ (risk review fixes applied). Justin's own browsers: open any page once with ?lm-count=off.
- Not built yet: the signed-in creator menu in this site's nav (work screenshots grid, visitor log with recruiter labels). It needs Google sign-in on this domain (Supabase redirect allowlist) and private storage for unapproved shots; the cloud session can't reach Supabase, so it belongs to the desktop session.
- Still to do elsewhere: the Drive resume and career master record need the "CEVA Logistics, Tesla contract" line.

## Dec 11 PT (4:45 PM) - Fixes live; work photos redone, waiting on Justin (owner: Claude)
- Live today: Midway tile and page now open with a plain summary (historical simulation of the 1893 Chicago World's Fair and the first Ferris Wheel); CEVA entries name the Tesla contract (work page heading, timeline, jump nav, results tile); landscape and geisha paintings moved to the end of the gallery (creative card now shows car, mother, apple); Soulglobe tile split between the night valley and the train on its trestle (assets/thumbs/soulflake-soulglobe-train.webp).
- Not done here: the Drive resume and the career master record need the same "CEVA Logistics, Tesla contract" line. resume.html already has it.
- Justin rejected the first three work photos (hazy, streaky). Branch pending-three-shots is obsolete; don't merge it.
- Redo, waiting on his yes (private previews in /mnt/project-files/screenshots/redo/): Pareto is now one clean 2022 savings panel (money labels and axis ticks removed); Portfolio Health keeps titles, headers, categories and counts, with the table smeared and the totals, gauge values and refresh date replaced by gray blocks. Both passed fresh leak checks. Scripts: work-visuals/current-job-private/censored/_scripts/redo/ (clean2.py, pareto22.py, bpo3.py).
- Data model photo can't reach the bar (moire, unreadable text). Needs a new square-on photo; placeholder stays.
- Live Miniatures tile: Justin wants A) the liveminiatures.com dome table alone or B) the dome table beside an angled Newark shot with a plane info card. Blocked in the cloud (no WebGL; Chrome shots can't be saved). Needs the jterranova-com desktop session. Current tile stays live until he picks.
- Work projects front door: three crude sketches (A thumbnail strip, B hover filmstrip, C split hero card) at screenshots/redo/front-door-sketches.png. Nothing changed live; waiting on his pick.

## Dec 11 PT (8:10 AM) - Work page: three more shots waiting on Justin's yes (owner: Claude)
- Live: Enterprise reporting title now reads "One view of Construction Services and Paving" (d08d6ea). Justin: he started in paving, so paving can't drop out.
- Waiting on his yes, committed on local branch pending-three-shots (not pushed), webps already in assets/work/current/:
  - Data models (cs-4): his photo of a model view, names blurred, background flattened (data-model-1200/2000.webp). Replaces the "photo coming" slot. Only some relationship lines survived the screen's moire; a direct screenshot would look better.
  - Enterprise reporting (cs-1): Portfolio Health front page as a second small inset at bottom left beside the Blanket PO details inset (portfolio-health-1200/1964.webp, class cs-inset-left, media class cs-media-two), and the paving Pareto report full width under it (paving-pareto-1200/2000.webp). Justin asked to keep category names readable on Portfolio Health; only numbers, dates, PO numbers and vendors are blurred.
- Fresh leak checks: all three PASS (Pareto after four edge slivers were widened). Private sources C11, C12, C13 in work-visuals/current-job-private/censored/, scripts in _scripts/thread-model, thread-pareto, thread-bpo.
- Next: on his yes, merge pending-three-shots, push, check the live page on desktop and mobile (the two-inset layout is untested in a browser). Blocker: his answer.

## Dec 11 PT (7:08 AM) - Work page: Salesforce pricing analysis (live on main, owner: Claude)
- Justin (voice, Dec 11): the tool is "SF pricing analysis": compares proposed vendor rates with existing vendors' rates across areas and work types, first time the comparison was automated for sourcing, so they no longer do it by hand (his correction, 7:05 AM).
- It is the same tool as the old "Vendor price comparison" item in the current role's Tools story, so that item was renamed "Salesforce pricing analysis" and rewritten. Text only; his photos of it wait on his yes.
- Risk review 5: PASS. Next: fine-tune wording with Justin. Blocker: none.


## Dec 11 PT (7:40 AM) - Work page: three new shots live (723af8e)

- Tools story (cs-3): Salesforce pricing analysis is the inset (pricing-analysis-1200/1948.webp); the invoice reconciliation split screen (accounting left, Salesforce right) sits full width under it (invoice-recon-1200/2000.webp). The "photo coming" placeholder is gone. Justin said yes to both on Dec 11.
- Maps story (cs-2): Justin's own screenshot of the SF map 3D city view, cropped to the skyline, Embarcadero, SoMa and the Bay Bridge with the "Created by Justin Terranova" credit (sf-map-3d-720/926.webp), placed under the paving map at 62% width.
- New layout piece: `.cs-col` wraps `.cs-media` plus a `.cs-more` figure (`.cs-narrow` = 62%), in styles.css after `.cs-inset figcaption`.
- Risk review: header field names on the invoice shot and two pricing headers were blurred after review (private sources C9v2 and C7v4 in work-visuals/current-job-private/censored/). Pricing alt text kept generic.
- Still open: the Data models "photo coming" slot.
- Dec 11 7:45 AM: Justin sent a closer paving map photo with a hover card. Censored copy (logo, refresh time, tag count, legend names, hover values blurred; leak check PASS) is private at work-visuals/current-job-private/censored/C10-paving-map-close-censored.png, script in _scripts/thread-paving2/. Justin said yes; live at fc9ff8b as paving-map-1200/2000.webp (1200x681), alt text and caption updated.

## Dec 11 PT (7:00 AM) - Work page: Justin's confirmed details added (live on main, owner: Claude)
- Justin confirmed the held-back details on Dec 11 ("it was about 800 people across 4 shifts in a 600k sq foot warehouse"; "everything you have is right").
- Added: CEVA header now gives the 600,000 sq ft warehouse and about 800 people across four shifts; new CEVA card "Attendance and budget tracker"; United header adds "the company's top safety branch in the country"; Stuart load-list adds trips back for missing parts down about 30%; MSC Fleet M&R adds repair depots across 21 ports. Also added United Site Services to the tools jump nav earlier today.
- Risk review 4: CEVA lines PASS; United ranking HOLD, fixed by making it the company's own ranking.
- Dec 11 7:01 AM: Justin said stop asking and take figures from what's already public. VPP card now adds "programs up to $8M in annual revenue" (same figure already on the public resume, Peaxy 2017-18). Still out: the $18M three-year VPP total (only in old records, never public) and outreach reach or leads (no figure exists anywhere).
- Next: fine-tune wording with Justin on the live page. Blocker: none.

## Dec 11 PT - Work page: missing projects for every role (live on main, owner: Claude)

- Pushed to main Dec 11 on Justin's yes (voice, 6:51 AM PT). He is fine-tuning from the live page.
- Text only, no new images. Added: PG&E (operational review reports, paving cost Pareto, process check report, vendor price comparison, vendor scorecard); new United Site Services group (route tracking reconciliation, fleet management system, in-cab camera rollout); Peaxy (VPP tracking system, budgeting and forecasting report, pitch decks, outreach campaign; 15% labor cut moved from Program Log to VPP per Justin Dec 11); Stuart (planner renamed Live operations board and planner, load-list go-backs line, crew analytics); CEVA (inventory reconciliation, warehouse camera system); MSC (Excel help desk).
- Risk review 3: HOLD, all must-fix and should-fix wording applied (pay-equity story cut to "Crew analytics", sourcing/procurement detail removed, United route wording neutral, camera wording softened). Review file: case-study-preview/review3/risk-review-3.md.
- Left out pending Justin: CEVA attendance tracker, CEVA warehouse size and headcount, United "top safety branch in the country", Stuart go-backs ~30% and labor-cut figure on the heatmap, Peaxy VPP dollar figures, MSC repair depots at 21 ports, outreach campaign reach.
- Next step: fine-tune wording with Justin on the live page; add any of the left-out details he confirms (each through risk review). Resume still credits the 15% labor cut to the 2021-23 dashboards; sync it if he wants. Blocker: none.

## Dec 11 PT - Work page "Current role" case studies (live on main, owner: Claude)

Replaced the Current role group on `projects/work/index.html` with four condensed case studies (`.cs-*` rules at the end of `styles.css`, page loads `styles.css?v=52`): 01 Enterprise reporting (KPI scorecard + blanket PO tracking), 02 Maps (paving activity map + San Francisco map, labeled personal project), 03 Tools (accrual, invoice reconciliation, job status lookup), 04 Data models. Max two visuals per story; click opens a lightbox. Images in `assets/work/current/` are censored photos of his real reports (figures and names blurred, internal labels relabeled) plus a shot of his own public SF map. Two fresh-context risk reviews: second one PASS on every image and the text. Empty slots left for an invoice tool shot and a data model view. Justin said yes on Dec 11 and it went live. **Next step:** swap in his photos for the two empty slots when he takes them (each new screen gets a risk review first). **Blocker:** none.

## Dec 11 PT - MSC "world's largest container shipping line" note (live on main, owner: Claude)

Justin asked for a line under MSC saying it's now the world's largest container shipping line. Commit `c3f2069` adds `<span class="org-note">Now the world's largest container shipping line.</span>` once, under the top MSC entry on `index.html` (Experience) and `resume.html`, and under the MSC group head on `projects/work/index.html`; new `.org-note` rule at the end of `styles.css`; those three pages now load `styles.css?v=51`. Fresh-context risk review: PASS (public fact since 2022, no overclaim). Verified live on /resume.html and /projects/work/. Matching resume: Drive Career > Resumes > `2026-12-11 Base v10 - Justin Terranova` (.docx and .pdf), v9 plus this one line. **Next step:** none. **Blocker:** none.

## Dec 11 PT - Round 4 SJC & EWR fast first paint and true glowing night posters (local branch `gemini/round4-dec11`, owner: Gemini)

Branched fresh from `origin/main` (`d199d89`) in worktree `C:\Users\jterr\Projects\jt-gemini-round4-dec11`. Verified at 1440×900 and 390×844 (cold-cache unthrottled & 4G `500 KB/s`, gzip, 0 console errors; screenshots kept outside repo):

- **`7234ba7` — (4.4, HTML/CSS + night WebP posters `sjc/index.html`, `sjc/poster-night.webp`, `sjc/poster-phone-night.webp`) SJC true night posters & preloads:** Replaced the dark `#dusk`-filtered daytime poster at night with pixel-matched glowing night WebP posters (`160 KB` desktop, `79 KB` phone), synchronous LA-timezone `<link rel="preload" as="image" fetchpriority="high">` for the single matching day/night poster, and `modulepreload` for the SJC bundle. Cold-cache first visible frame: `1436ms` / `574ms` unthrottled, `1478ms` / `884ms` 4G (down from `2672ms` on live `lm-sjc` 1440).
- **`0d2e29c` — (4.5, HTML/CSS + night WebP posters `ewr/index.html`, `ewr/poster-night.webp`, `ewr/poster-phone-night.webp`) EWR true night posters & preloads:** Replaced the murky `#dusk`-filtered daytime poster at night with Newark's glowing runway/apron night WebP posters (`182 KB` desktop, `75 KB` phone), synchronous NY-timezone high-priority poster preload, and `modulepreload` for `index-radio-dec11.js`. Cold-cache first visible frame: `669ms` / `610ms` unthrottled, `1563ms` / `925ms` 4G.
- **Next step:** Claude review and push. **Blocker:** None.

## Dec 10 PT - Round 3 EWR & SJC 390px Day/Night attribution scrims (local branch `gemini/round3-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`96feb44`) in worktree `C:\Users\jterr\Projects\jt-gemini-round3-dec10`. Added warm translucent daytime paper (`#fffaf0db` / `#3b332b`) and dark night navy (`#12162ad1` / `#e6dfd4`) scrim pills to `#osm` at `≤600px` and left-aligned the `.ewr-credit-more` `Credits` popover inside the 390px viewport (`e916d47` in `ewr/index.html` and `sjc/index.html`, CSS only). Verified at 390×844 (Night, Midday preview, Credits open) and 1440×900 with 0 console errors (screenshots kept outside repo). Cold-cache 4G first-visible baseline on both `/ewr/` (`1683ms` 1440 / `1473ms` 390) and `/sjc/` (`1517ms` 1440 / `1413ms` 390) already clears the <3s target cleanly via existing posters. **Next step:** Claude review and push. **Blocker:** None.

## Dec 10 PT - Round 2 Day/Night zoom-button parity on EWR & SJC (local branch `gemini/round2-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`af25a1a`) in worktree `C:\Users\jterr\Projects\jt-gemini-round2-dec10`. Added reactive `body.night .lm-zoom` / `body:not(.night) .lm-zoom` CSS rules (`5bf78d2` in `ewr/assets/ewr-details-858c9d999af5.css` and `sjc/assets/sjc-details-dec10.css`, CSS only) so `+`/`−` zoom buttons switch cleanly between warm daytime paper (`#fffaf0`) and dark night navy (`#1b2036`) whenever the user toggles Lighting between Day and Night. Verified at 1440×900 and 390×844 in both Night and Midday preview (screenshots kept outside repo). **Next step:** Claude review and push. **Blocker:** None.

## Dec 10 PT - Visual polish batch 3: EWR 390 open menu, EWR 1440 AirTrain spacing, SJC 390 Credits disclosure (local branch `gemini/polish-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`a604bc5`) in worktree `C:\Users\jterr\Projects\jt-gemini-polish-dec10`. Each fix is one small commit verified in Chrome at 1440×900 and 390×844 (screenshots kept outside the repo):

- **`cf4c276` — (1) EWR 390px open Menu unclipped (`ewr/assets/ewr-details-858c9d999af5.css`):** Applied SJC's compact `≤419px` treatment when Menu is open (visually hiding status text behind the live dot so full `"Map details"` fits cleanly without clipping to `"Map detail"` or `"L..."`).
- **`34ce804` — (7) EWR 1440px label crowding (`ewr/assets/index-radio-dec11.js`):** Added `.ewr-details-bar`, `#ewr-site-head`, and `.lm-zoom` to `Im()`'s obstacle rects and nudged colliding top-left labels (`AirTrain RailLink`) cleanly below the toolbar (`14px` gap) while increasing vertical label-vs-label padding (`AirTrain B` now sits `9px` above `B`).
- **`fe8240e` — (5) SJC 390px `Credits` disclosure (`sjc/index.html`):** Matched Newark's compact `≤600px` attribution bar with a `Credits` `<details>` disclosure anchored cleanly inside the 390px viewport.
- **Next step:** Claude review and push. **Blocker:** None.

## Dec 10 PT - SJC 1440px Landing 30L zoom-button avoidance (local branch `gemini/sjc-clip-dec10`, owner: Gemini)

Branched fresh from `origin/main` (`59045cf`) in worktree `C:\Users\jterr\Projects\jt-gemini-sjc-clip-dec10`. Included `.lm-zoom` and `.ewr-details-bar` (observing dynamic `.lm-zoom` mount and `style` repositioning) in `hv()`'s obstacle rects and nudged right-side runway flow pills (`Landing 30L`) cleanly left of `.lm-zoom` when they would otherwise clip behind `+`/`−` (`a83d62c` in `sjc/assets/sjc-cinematic-arrival-91a3b6c77d50.js`). Verified in Chrome at 1440×900 standalone, 1440×816 Gallery iframe height, and 390×844 phone with zero overlap and zero page errors (screenshots kept outside the repo). **Next step:** Claude review and Justin approval to publish. **Blocker:** None (local only).

## Dec 10 PT - San Jose single-row header (local branch `gemini/sjc-header-dec10`, owner: Gemini)

Replaced the legacy two-row `airport-horizontal` toolbar on `sjc/index.html` with Newark's single-row `.ewr-details-bar` dropdown + Search header (`sjc/assets/sjc-details-dec10.css`, `sjc/assets/sjc-details-dec10.js`). This fixes the 390px header overlap/clipping on both `justinterranova.com/sjc/` and the `liveminiatures.com/sjc/` iframe (where opening the phone Menu clipped `"SJC Miniature"` against duplicate `Menu`/`Close` buttons and expanded a 3-row 202px button grid). Verified locally in Chrome at 1440px, 390px (closed, Menu open, and `Planes` panel open), and 320px (Menu open) with zero overlap, zero horizontal overflow, zero page errors, and preserved engine panels/controls. **Next step:** Justin visual approval before merging/publishing (also carry into the SJC engine build if rebuilt from source). **Blocker:** None (awaiting Justin's explicit yes to publish).

## Dec 7 PT - Home and miniature arrows

Standalone Newark shows Home and the same wrap-around miniature arrows as its Gallery header. Its previous and next links open on Live Miniatures. This header remains hidden in the Gallery iframe so only one header appears.

## Dec 7 PT - Click outside Newark detail cards

Click or tap bare Newark map space to close the open detail card. A click on a different aircraft or landmark still opens its details. Map dragging leaves the card open. Uses the Newark source release-ewr-dismiss.cjs script; San Jose stays unchanged.

## Dec 7 PT - Newark dropdown and right-side panel

Newark now uses one Map details dropdown, with Search still directly available. Selection opens the real engine panel at the upper right below the compact toolbar. On narrow screens the card can use nearly the whole width, without moving the toolbar. The standalone header, camera framing, real flight feed, search and collection link are preserved. Source and regeneration checks are in the local Newark dropdown lane. Do not copy this page-level change to San Jose without testing its own layout.

## Dec 7 PT - Standalone Newark navigation

Opening Newark directly on this domain, including through the Gallery Full screen link, now shows the Live Miniatures header and an All Miniatures link. The local header is hidden inside an iframe to avoid duplicating the Gallery header. The existing map controls are offset below it on direct visits; map camera and Gallery wrapper are unchanged. Preserve the standalone stylesheet link, early frame detection and navigation markup when refreshing the deployed engine files.

## Dec 7 PT - Newark desktop runway framing

The desktop default now faces the three terminals from the runway side with the paired runways prominent. The compass reset returns to this start. Mobile starts exactly as before. Camera source recipe bf4751f in the Newark runway-opening source worktree. Desktop loading art matches the new view; mobile loading art and live data are unchanged.

## Dec 7 PT - Horizontal airport toolbar

The /ewr/ and /sjc/ airport routes share a compact toolbar modeled on San Francisco. Controls stay in one band at desktop widths of 880px or more; narrower layouts wrap the primary selectors to a second row instead of chopping labels. Existing runway, search, flight, lighting and detail panels remain in the engine. Update with scripts/release-airport-horizontal.mjs from either airport's matching local source branch, then verify both maps through their Live Miniatures frames. This candidate does not change the Gallery wrappers, notably not the existing fullscreen link or attribution.

# HANDOFF: justinterranova.com

Keep this file current. Anyone who changes the site updates it before they stop.

## What this is

Justin Terranova's portfolio: Data and AI Architect. Plain HTML, CSS and a little JS, no build step. GitHub Pages from `main`, custom domain `www.justinterranova.com` (see `CNAME`). Preview locally with `python -m http.server 8080` from the repo root. Page map and design notes are in `README.md`.

## Rules that hold for every change

- Facts only from the site, the resume and Justin's own words. Resume, LinkedIn and this site stay in sync.
- No confidential or internal data from any employer, including internal tool, report or system names. Work screens are recreations with made-up data and generic names.
- No "hire me" or services wording.
- Anything going public gets a fresh-context risk review first. Since Dec 5, 2026 (Justin's call), a change that passes that review goes live without a separate yes.

## SEO (Dec 5, 2026)

- Home: meta description aimed at his name, data and AI architecture, Power BI and reconciliation tools. JSON-LD `@graph` with WebSite, ProfilePage and Person (`@id` `https://www.justinterranova.com/#person`, `sameAs` LinkedIn only) plus an ItemList of his builds.
- Work page (`projects/work/`): title "Reconciliation tools and data systems · Justin Terranova", CollectionPage JSON-LD, alt text that starts with each tool's generic name.
- Resume: ProfilePage JSON-LD. Project pages: CreativeWork JSON-LD with Justin as creator.
- Creative: canonical, Open Graph, share card `assets/share/creative.jpg`.
- Creative is paintings only since Dec 6, 2026 (Justin: "Leave paintings only"). The music list, its nav link and music wording on the page and the homepage tile are gone. No audio files were ever in the repo (the players were SoundCloud embeds); the unused player code stays in `creative.js`.
- `sjc/`: canonical and og:url point to `https://liveminiatures.com/sjc/` (Live Miniatures owns SJC). EWR stays canonical here at `/ewr/`.
- Sitemap: adds `/projects/work/`, drops `/sjc/`. Redirect stubs (`about.html`, `skills.html`, `portfolio.html`) canonical to `/`. `ufo/`, `ask/`, `names/`, `captive/` are noindex.

When you add a page: give it a title with "Justin Terranova", a description under 160 characters, a canonical, Open Graph tags, JSON-LD pointing at the Person `@id`, and add it to `sitemap.xml`.

## Experience line (Dec 5, 2026)

Justin asked for his 20+ years across industries to come through, so visitors see someone who has run operations, not a beginner. His first role on the resume starts in 2006, so "over 20 years" holds. Where it shows:

- Home hero: "Over 20 years inside operations, from shipping to utilities. Now I build the data and AI systems they run on, designed with an artist's eye, so the numbers tell a story people can act on." The artist's-eye line is Justin's own wording; keep it.
- Home: meta description, Person description, results lede, and the Experience paragraph under the headshot ("Over 20 years in, I know how an operation actually runs before I touch its data, so what I build fixes the real problem").
- Resume summary: "In over 20 years across five industries, the pattern has always been the same" and "I've run operations myself, so I build for the problem the business actually has, not just the report it asked for."
- Work page: hero line, share description and timeline title.
- Ask Justin's data: a `years` record and an intent for "how many years", "how experienced", "is he senior" questions (not AI-only or employer-specific ones).

Write it as "over 20 years" in sentences and "20+ years" only where space is tight. Don't call it 20 years in AI or in BI.

## Selected results tiles (Dec 6, 2026)

Justin picked the tile grid sketch to condense "Selected results", mostly for phones. Sketches: `/mnt/project-files/portfolio/review/results-sketch-*.png`.

- Each result is a tile: big number, title, source. Tapping it opens the story in place (`<details name="results">`, one open at a time) and the open tile spans the full row. Text, figures and sources are word for word what the cards had; only the order changed (source above the story) plus one hint line under the lede.
- Grid: 3 columns above 640px (CEVA lead and route compliance span 2), 2 columns on phones (lead spans 2). `grid-auto-flow: dense` keeps the gap at the end of the grid when a tile opens, at the cost of a neighbor moving up while it's open. Removing `dense` leaves a hole mid-grid instead.
- Numbers count up when they scroll in (`data-count`, `data-from` in `script.js`). A figure is reset only just before it enters the screen, screen readers get a hidden copy of the real value, print settles every figure and opens every story, and reduced motion skips it. No JavaScript means static numbers and working tiles.
- The count-up runs on `setTimeout` (not `requestAnimationFrame`) and its observers are named `seenIO` and `nearIO`. Don't name new top-level vars in `script.js` `run`: the How I work block's `var run = function` shares the same function scope and once overwrote the observer, which left figures stuck at their start value.
- Passed a fresh risk review (`/mnt/project-files/portfolio/review/results-tiles-risk-review.md`); its count-up fix is applied. Before/after shots: `results-tiles-*` in the same folder.

## Work screens (Dec 5, 2026)

Tool and report names on the work page, resume and home are generic: Load List Recon, Fleet M&R system, job status lookup report, paving activity map. The crew analytics and trip calculator screens carry no company name, and the crew table uses Crew 01 to Crew 34. Keep it that way in any new screen.

## Current role samples (Dec 5, 2026)

The work page's first tools group, `#tools-now` ("Current role"), shows sample builds of the kinds of reports Justin makes at his current job, made from scratch with invented data, names and places. They are not copies of company reports, and the heading stays generic (no employer name). Live: ops scorecard, invoice check (Excel + VBA), accrual review, cost drivers, PO pace check, field activity map, field jobs model, accrual model (`assets/work/sample-*.webp`, plates 2400x1500, thumbs 1100 and 2200). Sources and generators are private in the project folder (`work-visuals/current-job-private/v3/`; the map, its model and the PO page are the v4 scripts, rebuilt after a first risk review held them). Keep crews as codes, never people's names. Any new sample needs a fresh risk review against the private v2 recreations before it goes live. The lightbox caption for this group comes from `data-lb` on the group.

## Field jobs map (Dec 5, 2026)

- `/field-jobs/`: a sample field-jobs map on the 3D San Francisco model from Live Miniatures. Six crews, one week of made-up construction jobs (IDs FJ-41xx to FJ-47xx), pins by status or crew, a route per crew, a detail card per job. "Created by Justin Terranova" and the OpenStreetMap credit are on the page.
- The board follows Pacific time; outside 6:30 AM to 5:30 PM on weekdays it shows a sample Wednesday at 10:30 AM. Only each crew's first unstarted job is "Up next", the rest are "Later". Crew colors stay clear of the status colors.
- Linked from the work page under "On my own time" as a personal project, never under "Current role". Sitemap and share card (`assets/share/field-jobs.jpg`) added.
- Passed a fresh design review against Newark and a fresh risk review before going live.
- Built from private source in the project folder (`portfolio/field-jobs/`); rebuild there and copy `out/field-jobs`. Don't edit the bundle by hand. Never load real work data into it.

## Painting photos (Dec 5, 2026)

- The eight gallery photos in `creative/art/` (lg and sm) are cleaned up: denoise, even lighting and white balance, levels, light sharpening. No repainting; brushwork and composition are his. Same sizes and names; page refs carry `?v=2` to bust caches.
- Source was the site's own images. His full-size originals live in his Google Photos album and could not be downloaded from the cloud session, so no upscaling yet. A sharper pass needs those originals.
- Self-portrait: the gallery shows `art/08-self-scarf-*.jpg`, where the unfinished scarf was filled in by code in charcoal gray (Justin's pick), following his pencil folds. Not his brushwork, so the caption and the lightbox note (`data-note`) say "Scarf finished digitally". Keep that label wherever this version appears. The original unfinished photo stays in the repo as `art/08-self-*.jpg`. Cream and rust options and before/after sheets are in `/mnt/project-files/portfolio/paintings/`.

## Waiting on Justin's accounts

1. Google Search Console: add a Domain property for justinterranova.com, verify with a DNS TXT record at his registrar, submit `https://www.justinterranova.com/sitemap.xml`, request indexing for `/`, `/projects/work/` and `/resume.html`.
2. Bing Webmaster Tools: import the site from Search Console.
3. LinkedIn: put `https://www.justinterranova.com/` in Contact info and Featured.

## Newark visit counter (Dec 5, 2026, LIVE)

- `ewr/index.html` gets one line: `<script src="https://liveminiatures.com/t.js" defer></script>`, the anonymous counter that feeds the creator menu at liveminiatures.com/admin/ (no cookies; city and network only, never the IP).
- Live since Dec 5 ~1:10 AM PT on Justin's yes (merge 2af9ff7), after `lm_creator.sql` ran. The footer also links "Privacy" to liveminiatures.com/about/#visits; keep both when the build is replaced.
- The Newark page is a build from the EWR source. Whoever copies a new build into `ewr/` keeps that line.
- Only `/ewr/` is counted on this site. t.js does nothing on other pages here.

## Newark live map SEO (Dec 6, 2026)
- Goal: the Newark map is easy to find in search and credits Justin.
- Main page for those searches: `https://www.justinterranova.com/ewr/` (canonical to itself). `liveminiatures.com/ewr/` still names itself canonical, so the two compete until the Live Miniatures repo points its `/ewr/` canonical here. That repo is not edited from this one.
- `ewr/index.html` head now has a marked SEO block: keyword title, description, og:site_name and image alt, JSON-LD (WebPage + WebApplication "EWR Miniature" about the Airport EWR/KEWR, creator `#person`). The card intro names the airport and says it's independent, the credit links to the homepage (`target="_top"`, it may sit in an iframe), and the noscript text links the case study.
- Whoever copies a new Newark build into `ewr/` keeps that SEO block, intro, credit link and noscript text, along with the visit counter line.
- Internal links: homepage Live Miniatures tile footer "Newark live map", case study button "Open the Newark live map", work page card.
- Wording rules: say independent, not for navigation and not affiliated with the Port Authority or any airline; never "official"; no keyword stuffing.

## Results tiles on phones (Dec 6, 2026)
- On top of the live tile grid: at 640px and below, the "92% → 98%" figure sizes to its own tile (container query units, `min(2.1rem, 16.5cqi)`, 1.3rem fallback), so it never touches the tile edge at 320px. Source lines keep clear of the + button; "reconciliation" carries a soft hyphen (`&shy;`) so it breaks as "reconcil-iation" on narrow phones.
- A separate local draft (branch `results-tiles`) showed every story inline; the live open-in-place tiles are shorter, so only the two phone fixes above came over. That branch is superseded; don't push it.

## Tinker card animation (Dec 6, 2026, waiting on Justin's pick)
- Goal: make clear the head is a camera on a gimbal, with the head visibly turning to look around. Three crude options were sketched (local only, not in the repo): A look around with a view cone, B follow a person with a viewfinder box, C name the parts (camera head, gimbal neck), then the head turns. Build only the one he picks, in `tinker.js` and the Tinker card.
- Open fact: the site says the head is his old iPhone on a motorized gimbal; Justin mentioned an Insta360. Confirm the device before any wording names it.

## Dec 11 PT - Past-role shots on the work page (Stuart, CEVA, MSC) (live on main, owner: Claude)

Justin (8:55 AM voice): "find the best match for each of the projects. And put it up, and then I'll tell you which ones to try again with." Commit `3ff7bc6` puts the 8 recreated shots (made-up data, already in `assets/work/`) back as one `figure.cs-shot.tw-shot` at the top of each card: Stuart planner, capacity forecaster, load list, inventory map, crew analytics; CEVA SLA scoreboard; MSC Load List Recon, Fleet M&R. Commit `e4963a9` changes the shared `tw-note` to say earlier-role screens are recreations. Fresh risk review: all 8 PASS. Verified live.
- Real shots found (censored, NOT live, waiting on Justin's yes): `/mnt/project-files/work-visuals/past-roles-real/censored/` CEVA "5K in 7 days" scoreboard (leak check PASS) and Stuart revenue/labor capacity forecaster (dates and "ASR" removed after leak check).
- Commit `a9a264c` (Justin 9:10 AM voice asked for generic ones): illustrations with made-up data on the CEVA attendance and budget tracker, inventory reconciliation and warehouse camera cards, and a spreadsheet-plus-phone icon on the MSC Excel help desk card (his idea). Files: `assets/work/ceva-attendance-budget.webp`, `ceva-inventory-recon.webp`, `ceva-camera-system.webp`, `msc-excel-help-desk.webp` (+ `thumbs/*-sm.webp`). Generators in the cloud session only (SVG via cairosvg). Fresh risk review: attendance fixed (headcount and budget numbers made consistent), the rest PASS.
- Real CEVA attendance shot: none reachable. Not in git, project files or Drive; the OneDrive "Attendance Report 2019" is a Stuart log with real names (not usable). The real photo is Google Photos IMG_2430; Justin would have to share it.
- No real MSC screenshots exist anywhere.
- **Next step:** Justin says which shots to redo and whether the two real ones go up. **Blocker:** none.
