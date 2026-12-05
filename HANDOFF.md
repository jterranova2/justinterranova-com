# HANDOFF: justinterranova.com

Keep this file current. Anyone who changes the site updates it before they stop.

## What this is

Justin Terranova's portfolio: Data and AI Architect. Plain HTML, CSS and a little JS, no build step. GitHub Pages from `main`, custom domain `www.justinterranova.com` (see `CNAME`). Preview locally with `python -m http.server 8080` from the repo root. Page map and design notes are in `README.md`.

## Rules that hold for every change

- Facts only from the site, the resume and Justin's own words. Resume, LinkedIn and this site stay in sync.
- No confidential or internal data from any employer (PG&E, Peaxy, MSC and the rest). Work screens are recreations with made-up data.
- No "hire me" or services wording. Careful with the current job.
- Anything going public gets a fresh-context risk review first, and Justin's yes before it goes live.

## SEO (Dec 5, 2026), branch `seo`, not live yet

What the branch adds on top of `main`:

- Home: shorter meta description (157 chars) aimed at name, data and AI architecture, Power BI and reconciliation tools. JSON-LD `@graph` with WebSite, ProfilePage and Person (`@id` `https://www.justinterranova.com/#person`, jobTitle "Data and AI Architect", headshot, Los Gatos, Washington College, `knowsAbout` from the Skills list, `sameAs` LinkedIn only) plus an ItemList of his builds.
- Work page (`projects/work/`): title "Reconciliation tools and data systems · Justin Terranova", new description, CollectionPage JSON-LD listing the tools without employer names, and alt text that starts with each tool's generic name. MSClean and SAMMY are not used in any new text.
- Resume: title "Justin Terranova Resume · Data and AI Architect", ProfilePage JSON-LD.
- Project pages: `<title>` now matches their existing og:title; CreativeWork JSON-LD with Justin as creator.
- Creative: canonical, Open Graph, new share card `assets/share/creative.jpg` (Apple and Santa Cruz Mountains, no people).
- `sjc/`: canonical and og:url point to `https://liveminiatures.com/sjc/`, so Live Miniatures owns SJC. EWR stays canonical here at `/ewr/` (it's the only copy).
- Sitemap: adds `/projects/work/`, drops `/sjc/`.
- Redirect stubs (`about.html`, `skills.html`, `portfolio.html`) canonical to `/`. `ufo/` gets noindex. Internal links go to `/` and `../../` instead of `index.html`.

Deliberately left alone: `ask/` stays noindex (a thin JS page that repeats the home Ask box). `names/` and `captive/` stay noindex.

When you add a page: give it a title with "Justin Terranova", a description under 160 characters, a canonical, Open Graph tags, JSON-LD pointing at the Person `@id`, and add it to `sitemap.xml`.

Search research (US monthly, seodata.dev, Dec 5): data architect 6,600; ai architect 2,900; artificial intelligence architect 2,400; invoice reconciliation 720; agent orchestration 320; multi agent orchestration 210. "Justin Terranova" returned no result for this site, so the name is the first win.

## Waiting on Justin's accounts

1. Google Search Console: add a Domain property for justinterranova.com, verify with a DNS TXT record at his registrar, submit `https://www.justinterranova.com/sitemap.xml`, request indexing for `/`, `/projects/work/` and `/resume.html`.
2. Bing Webmaster Tools: import the site from Search Console.
3. LinkedIn: put `https://www.justinterranova.com/` in Contact info and Featured, so the two profiles point at each other.

## Open risks flagged by the Dec 5 review (already live on main, not from SEO)

- PG&E internal names on index, resume and work pages: "Tag Lookup report", "Salesforce paving tag", "Bing Maps", "(Evergreen division)".
- MSC tool names on the work page: "MSClean", "SAMMY" (also in aria-labels).
- Contact line "a role, a project, or just what's slowing your team down" next to the "For: Utilities and power" strip can read as asking for project work.

Justin decides on these. Full review: `/mnt/project-files/justinterranova/seo/risk-review.md`.
