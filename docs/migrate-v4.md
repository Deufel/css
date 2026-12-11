# Moving to v4

v4.0.0 is the first release of the framework work. It breaks things for
EventOS (and anything else that loads `mike.css`), so read this before you
bump the pin. A product pinned to a v3 tag (for example `@v3.5.55`) keeps
working as it is. Anything that loads master directly picks up v4 at once.

## 1. Load eventos.css after mike.css

EventOS's own recipes moved out of `mike.css` into `eventos.css`: the
roster, the maps (county, erd, gmap), the `il-*` and `wh-mark` pieces,
`.ant`, `.is-event`/`.is-activation`, the command palette (⌘K) and the
calendar. Load it right after `mike.css`:

    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@v4.0.0/mike.css">
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@v4.0.0/eventos.css">

## 2. Rename the custom properties you set

Public knobs stay as they were (`--hue --bg --fg --lift --type`). Internals
now start with `--_` and config with `--cfg-`. If your own sheet sets any of
these, rename them:

| was | now |
|---|---|
| `--font-ui` `--font-mono` `--font-display` `--font-latex` | `--cfg-font-*` |
| `--hue-suc` `--hue-inf` `--hue-wrn` `--hue-dgr` `--hue-ant` | `--cfg-hue-*` |
| `--lt-*` `--dk-*` | `--cfg-lt-*` `--cfg-dk-*` |
| `--fg-ink-d/-l` `--fg-chr-d/-l` `--fg-chroma` `--st-hover` `--st-fg-gain` `--border-mix` `--focus-boost` | `--cfg-` in front |
| `--content-1` … `--content-4` | `--cfg-content-1` … |
| `--rail-w-icon` | `--cfg-rail-w-icon` |
| `--surf` `--surf-bg` `--flip` `--st-neut` `--anchor-*` `--content` `--crumb-sep` | `--_` in front (internal; don't set them) |

The full table is in [audit.md](audit.md#naming-the-approved-rule-applied).

## 3. Change the state markup

State now rides native pseudo-classes and ARIA attributes, painted in one
`@layer state`. Four spellings change ([conflicts.md, C13](conflicts.md#c13-the-state-layer-changes-some-markup-a-product-already-wears)):

| was | now |
|---|---|
| `data-ui-state="active"` | `aria-pressed="true"` |
| `.active` | `role="option"` + `aria-selected="true"` |
| `.page[data-ui-state="focus"]` | `.page[data-ui-mode="focus"]` |
| `form[data-ui-state="locked"]` | removed |

`aria-pressed="true"` now has the full-blast look the old "active" had.
`data-ui-state="on"`/`"off"` still work.

## 4. Things that look a little different

- Hover only applies on devices that hover, and nothing moves on hover any
  more (the nav tile's and the fab's 2px lift are gone).
- Almost every selector now has zero specificity (`:where()`). A rule in
  your own sheet that used to lose on weight may now win, and the other
  way round. The open judgment calls are in [conflicts.md](conflicts.md).

## What did not change

The file is still `mike.css`, and class names are the same apart from the
state ones above. The class rename (`.c-`, `.v-`, `.u-` and so on) and the
move to `styles.css` come in a later major.
