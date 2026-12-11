# css

`styles.css` — one file, twelve cascade positions, four engines: a general
design engine. `email.css` — the micro edition a mail inlines.
`highlight.js` — syntax highlighting coloured by the engine's knobs (see
[Colour](docs/color.html#code)).
`AGENTS.md` — how to author on it. `docs/` holds the rest, starting with
[the ethos](docs/ethos.md).

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@<tag>/styles.css">

Pin a tag. v5.0.0 is the first to ship `styles.css` with every class
prefixed by its layer (`docs/names.md` maps the old names); v4.0.0 and
earlier ship the file as `mike.css`, with the old class names.

A product commits a copy and owns it from then on. The laws: zero
specificity, no `!important`, locality — a block's rule holds everything
about the block. `node tools/check.mjs styles.css` checks them, and CI runs it.

## The docs

`index.html` is the home page (an s-marketing page) and `docs/*.html` the
documentation (an s-document site), every example in it live. Open them
from a clone; they link `styles.css` relatively. The pages are built from
`docs/src/` by `node tools/docs.mjs` (no dependencies), which writes each
example's markup once and shows it both live and as a listing. Edit the
source, then rebuild; CI fails if a built page is out of date.

The full-page examples: `demo.html` (the app shell with every component),
`paper.html` (s-paper) and `marketing.html` (s-marketing for a made-up
product).
