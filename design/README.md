# Design directions (preview only)

These pages are mockups for picking a look. Nothing here is linked from the live site, and `main` is untouched.

- `index.html`: the chooser, with links to all three.
- `a.html`: A · Annual report. White and ink, one vermilion accent, results drawn as bars to scale.
- `b.html`: B · Night shift. Dark, mint accent that matches Tinker's face. The hero acts out the pitch: a messy results spreadsheet cleans itself into six sourced tiles. Add `?hold=mess`, `?hold=fix` or `?hold=clean` to freeze it.
- `c.html`: C · Studio. Light bento tiles, cobalt accent, a timeline of six wins placed within each job's years.

Each page has the hero, the "Ask Justin's data" box, the project cards, and the top of the Tinker project page.

`shared/` holds what all three use: `ask.js` (the Ask box), `tinker.js` and `tinker.css` (the live Tinker figure with its moods, the gimbal neck and the dashed wheeled base), and `mock.css` (the switcher strip).

## The Ask box today: a preview engine

`shared/ask.js` answers from a fixed list of facts taken from the record on the site. It matches the question to those facts, streams a short answer and numbers each source. It needs no server and no key, so the preview works anywhere. It can only say what is in that list, which is also its safety: it can't make anything up.

## The Ask box live: what you'd set up

A real model would answer more naturally, still only from the record. It needs a small proxy so no key ever sits in the page.

1. **Anthropic API key.** In the Claude Console, create a key for this site alone, and set a monthly spend limit on it (for example $5).
2. **Cloudflare Worker (free plan).** One small Worker receives the question, adds the record as the system prompt, calls Claude Haiku 5.5 and streams the answer back. The key is stored as a Worker secret, never in the repo.
3. **Limits in the Worker.** Allow only requests from justinterranova.com, cap each visitor at a few questions a minute, cap question length, and cap the answer at about 300 tokens.
4. **Switch the site over.** Point `ask.js` at the Worker's address. If the Worker is down or the limit is hit, the box falls back to the preview engine above, so it never shows an error.

### Expected monthly cost

- **Model:** Claude Haiku 5.5 is $0.10 per million input tokens and $0.50 per million output tokens (Anthropic's price list as of November 2026). One question sends the record (about 4,000 tokens) and gets back about 400 tokens, so it costs about $0.0006.
  - 1,000 questions a month: about $0.60.
  - 10,000 questions a month: about $6.
- **Cloudflare:** $0. The free Workers plan allows 100,000 requests a day.
- **Total:** realistically under $1 a month for a portfolio site, and never above the spend limit you set.

Nothing above has been created. No account, key or service exists yet.
