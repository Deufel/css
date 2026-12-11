# css

`styles.css`: one file, a general design engine. `email.css`: the micro
edition a mail inlines. `highlight.js`: syntax highlighting coloured by the
engine's knobs.

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@<tag>/styles.css">

Pin a tag. v5.0.0 is the first to ship `styles.css` with every class
prefixed by its layer ([notes/names.md](notes/names.md) maps the old names);
v4.0.0 and earlier ship the file as `mike.css`, with the old class names.
A product commits a copy and owns it from then on.

## Where things are

- `docs/` is the website, served as it is (GitHub Pages from `/docs`): the
  home page, the documentation, the full-page examples (`demo.html`,
  `paper.html`, `marketing.html`) and `llms.txt`. Start at
  [docs/index.html](docs/index.html).
- `notes/` is the reasoning behind the code: history, decisions, gotchas
  and measurements, kept as plain markdown for agents and for anyone who
  wants the why. See [notes/README.md](notes/README.md).
- `AGENTS.md` is how to author on the stylesheet.
- `tools/` holds the checks and the docs build. None has dependencies.

The stylesheets carry no comments. People read the docs, agents read the
notes, and grep finds a class in both.

## Checks

    node tools/check.mjs styles.css docs/marketing.css docs/docs.css   # the laws
    node tools/docs.mjs --check                                         # pages, class index, llms.txt
    node tools/sync.mjs                                                 # no comments, notes, links

CI runs all three. The docs pages are built from `docs/src/`: edit there,
then run `node tools/docs.mjs`, which also copies `styles.css` and
`highlight.js` into `docs/` so the site can load them.
