# HANDOFF: justinterranova.com

Keep this file current. Anyone who changes the site updates it before they stop.

## What this is

Justin Terranova's portfolio: Data and AI Architect. Plain HTML, CSS and a little JS, no build step. GitHub Pages from `main`, custom domain `www.justinterranova.com` (see `CNAME`). Preview locally with `python -m http.server 8080` from the repo root. Page map and design notes are in `README.md`.

## Rules that hold for every change

- Facts only from the site, the resume and Justin's own words. Resume, LinkedIn and this site stay in sync.
- No confidential or internal data from any employer, including internal tool, report or system names. Work screens are recreations with made-up data and generic names.
- No "hire me" or services wording.
- Anything going public gets a fresh-context risk review first, and Justin's yes before it goes live.

## SEO (Dec 5, 2026)

- Home: meta description aimed at his name, data and AI architecture, Power BI and reconciliation tools. JSON-LD `@graph` with WebSite, ProfilePage and Person (`@id` `https://www.justinterranova.com/#person`, `sameAs` LinkedIn only) plus an ItemList of his builds.
- Work page (`projects/work/`): title "Reconciliation tools and data systems · Justin Terranova", CollectionPage JSON-LD, alt text that starts with each tool's generic name.
- Resume: ProfilePage JSON-LD. Project pages: CreativeWork JSON-LD with Justin as creator.
- Creative: canonical, Open Graph, share card `assets/share/creative.jpg`.
- `sjc/`: canonical and og:url point to `https://liveminiatures.com/sjc/` (Live Miniatures owns SJC). EWR stays canonical here at `/ewr/`.
- Sitemap: adds `/projects/work/`, drops `/sjc/`. Redirect stubs (`about.html`, `skills.html`, `portfolio.html`) canonical to `/`. `ufo/`, `ask/`, `names/`, `captive/` are noindex.

When you add a page: give it a title with "Justin Terranova", a description under 160 characters, a canonical, Open Graph tags, JSON-LD pointing at the Person `@id`, and add it to `sitemap.xml`.

## Work screens (Dec 5, 2026)

Tool and report names on the work page, resume and home are generic: Load List Recon, Fleet M&R system, job status lookup report, paving activity map. The crew analytics and trip calculator screens carry no company name, and the crew table uses Crew 01 to Crew 34. Keep it that way in any new screen.

## Waiting on Justin's accounts

1. Google Search Console: add a Domain property for justinterranova.com, verify with a DNS TXT record at his registrar, submit `https://www.justinterranova.com/sitemap.xml`, request indexing for `/`, `/projects/work/` and `/resume.html`.
2. Bing Webmaster Tools: import the site from Search Console.
3. LinkedIn: put `https://www.justinterranova.com/` in Contact info and Featured.

## Newark visit counter (Dec 5, 2026, branch `newark-counter`, not live)

- `ewr/index.html` gets one line: `<script src="https://liveminiatures.com/t.js" defer></script>`, the anonymous counter that feeds the creator menu at liveminiatures.com/admin/ (no cookies; city and network only, never the IP).
- Goes live on Justin's yes, after `lm_creator.sql` has run (see liveminiatures.com HANDOFF, "Creator menu").
- The Newark page is a build from the EWR source. Whoever copies a new build into `ewr/` keeps that line.
- Only `/ewr/` is counted on this site. t.js does nothing on other pages here.
