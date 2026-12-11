# css

`mike.css` — one file, twelve cascade positions, four engines: a general
design engine. `eventos.css` — EventOS's own recipes, loaded after it.
`mike-email.css` — the micro edition a mail inlines.
`AGENTS.md` — how to author on it (the same text ships as the `mike-css`
skill in a product). `docs/` holds the rest, starting with
[the ethos](docs/ethos.md).

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@v4.0.0/mike.css">
    <!-- EventOS only: -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@v4.0.0/eventos.css">

A product commits a copy and never edits it in place; a change is a
commit here, a tag, a copy there. The laws: zero specificity, no
`!important`, locality — a block's rule holds everything about the block.
`node tools/check.mjs mike.css eventos.css` checks them, and CI runs it.

## v4

v4.0.0 breaks v3 markup: EventOS's recipes moved to `eventos.css`, config
and internal properties were renamed (`--cfg-`, `--_`), and state now rides
ARIA attributes (`.active` and `data-ui-state="active"` are gone). A product
pinned to a v3 tag is unaffected. [docs/migrate-v4.md](docs/migrate-v4.md)
lists every change to make.

## The demo

`demo.html` — the app shell with every component on one page. `paper.html` — the
s-paper shell. Open them from a clone (they link `mike.css` relatively).
