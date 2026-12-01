# justinterranova.com

Personal site of Justin Terranova, Data and AI Architect for operations-heavy businesses. Plain HTML, CSS and a few lines of JS. No build step, no tracking.

## Pages

| File | What it is |
|------|------------|
| `index.html` | Single-page home: hero console, Ask Justin's data, results, things I've built, how I work, experience, skills, contact |
| `projects/ewr/`, `projects/tinker/`, `projects/soulflake/`, `projects/work/` | Project pages |
| `resume.html` | Printable resume (Print or save as PDF button; print styles in `styles.css`) |
| `about.html`, `skills.html`, `portfolio.html` | Redirects to the matching home page section, so old links keep working |
| `styles.css` | All styles, including the drawn Tinker figure and print styles |
| `script.js` | Home hero console, print button, footer year |
| `ask.js` | The Ask Justin's data box (see below) |
| `tinker.js` | Draws Tinker on its gimbal into every `[data-rig]`, with moods (`data-moods`) and the dashed wheeled base (`data-ghost`) |
| `names/index.html` | Boy name picker for two. Not linked from the site and kept out of search. Picks sync through a Firebase Realtime Database (`SITE_DB` near the top of the script); each shared list is a private link with its own key |

## Design: Night shift

Near-black graphite, white ink and one mint light, the same mint as Tinker's face. Geist for words, Geist Mono for data, labels and the Ask prompt. Dark only; the resume prints in black on white.

The home hero acts out the pitch: a messy spreadsheet of his own results cleans itself into six sourced tiles. Add `?hold=mess`, `?hold=fix` or `?hold=clean` to the address to freeze it.

## Ask Justin's data

`ask.js` answers from a fixed list of facts taken from the record on this site. It matches the question to those facts, streams a short answer and numbers each source. It needs no server and no key, and it can't make anything up.

## Local preview

```bash
python -m http.server 8080
```

## Deploy

GitHub Pages from `main`. CNAME: `www.justinterranova.com`.
