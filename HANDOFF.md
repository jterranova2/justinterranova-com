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

## Painting photos (Dec 5, 2026, branch `painting-cleanup-preview`, not on main)

- The eight gallery photos in `creative/art/` (lg and sm) are cleaned up: denoise, even lighting and white balance, levels, light sharpening. No repainting; brushwork and composition are his. Same sizes and names; page refs carry `?v=2` to bust caches.
- Source was the site's own images. His full-size originals live in his Google Photos album and could not be downloaded from the cloud session, so no upscaling yet. A sharper pass needs those originals.
- `creative/art/scarf-options/` holds the self-portrait with the unfinished scarf filled in by code (cream, charcoal, rust). Not his brushwork, not linked from any page. If one goes on the site, its caption must say the scarf was finished digitally, and the original stays shown too.
- Before/after sheets: `/mnt/project-files/portfolio/paintings/`.
- To publish: Justin's yes in his own words plus a fresh-context risk review, then merge to `main`.

## Waiting on Justin's accounts

1. Google Search Console: add a Domain property for justinterranova.com, verify with a DNS TXT record at his registrar, submit `https://www.justinterranova.com/sitemap.xml`, request indexing for `/`, `/projects/work/` and `/resume.html`.
2. Bing Webmaster Tools: import the site from Search Console.
3. LinkedIn: put `https://www.justinterranova.com/` in Contact info and Featured.
