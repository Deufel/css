# css

`styles.css` — one file, twelve cascade positions, four engines: a general
design engine. `email.css` — the micro edition a mail inlines.
`AGENTS.md` — how to author on it. `docs/` holds the rest, starting with
[the ethos](docs/ethos.md).

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@<tag>/styles.css">

Pin a tag. v4.0.0 and earlier ship the file as `mike.css`, with the old
class names.

A product commits a copy and owns it from then on. The laws: zero
specificity, no `!important`, locality — a block's rule holds everything
about the block. `node tools/check.mjs styles.css` checks them, and CI runs it.

## The demo

`demo.html` — the app shell with every component on one page. `paper.html` — the
s-paper shell. Open them from a clone (they link `styles.css` relatively).
