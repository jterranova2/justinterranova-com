# justinterranova.com

Personal site of Justin Terranova, Data and AI Architect for operations-heavy businesses. Plain HTML, CSS and a few lines of JS. No build step, no tracking.

## Pages

| File | What it is |
|------|------------|
| `index.html` | Single-page home: hero console, Ask Justin's data, results, things I've built, how I work, experience, skills, contact |
| `projects/tinker/`, `projects/soulflake/`, `projects/work/` | Project pages |
| `resume.html` | Printable resume (Print or save as PDF button; print styles in `styles.css`) |
| `about.html`, `skills.html`, `portfolio.html` | Redirects to the matching home page section, so old links keep working |
| `styles.css` | All styles, including the drawn Tinker figure and print styles |
| `script.js` | Home hero console, print button, footer year |
| `ask.js` | The Ask Justin's data box (preview engine, see below) |
| `tinker.js` | Draws Tinker on its gimbal into every `[data-rig]`, with moods (`data-moods`) and the dashed wheeled base (`data-ghost`) |
| `names/index.html` | Boy name picker for two. Not linked from the site and kept out of search. Picks sync through a free Firebase Realtime Database (`SITE_DB` near the top of the script); each shared list is a private link with its own key |

## Design: Night shift

Near-black graphite, white ink and one mint light, the same mint as Tinker's face. Geist for words, Geist Mono for data, labels and the Ask prompt. Dark only; the resume prints in black on white.

The home hero acts out the pitch: a messy spreadsheet of his own results cleans itself into six sourced tiles. Add `?hold=mess`, `?hold=fix` or `?hold=clean` to the address to freeze it.

## Ask Justin's data

Today `ask.js` answers from a fixed list of facts taken from the record on this site. It matches the question to those facts, streams a short answer and numbers each source. It needs no server and no key, and it can't make anything up.

To make it live with a real model (nothing below has been created):

1. **Anthropic API key.** In the Claude Console, create a key for this site alone, with a monthly spend limit (for example $5).
2. **Cloudflare Worker, free plan.** One small Worker receives the question, adds the record as the system prompt, calls Claude Haiku 5.5 and streams the answer back. The key is a Worker secret, never in the repo.
3. **Limits in the Worker.** Only requests from justinterranova.com, a few questions a minute per visitor, a cap on question length, answers capped at about 300 tokens.
4. **Switch over.** Point `ask.js` at the Worker. If the Worker is down or the limit is hit, the box falls back to the preview engine.

Expected cost: Claude Haiku 5.5 is $0.10 per million input tokens and $0.50 per million output tokens (Anthropic's price list, November 2026), so a question with the record (about 4,000 tokens in, 400 out) costs about $0.0006: about $0.60 for 1,000 questions a month. Cloudflare's free plan allows 100,000 requests a day. Realistically under $1 a month, and never above the spend limit.

## Local preview

```bash
python -m http.server 8080
```

## Deploy

GitHub Pages from `main`. CNAME: `www.justinterranova.com`.
