# styles.css · @layer core.color

Every comment that was in `styles.css` inside `@layer core.color`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(*)`

Above `--_anchor-neg: color-mix(…)`:

THE POLES, DERIVED HERE (2026-12-11): the live anchors, flip and
st-neut are mixed from the light (--cfg-lt-*) and dark (--cfg-dk-*)
banks by --cfg-dark, on every element. A theme, a skin, .u-dark or an
inline style only moves cfg values; nothing in the theme layer resolves
an anchor, so a pole moved on any element re-derives every surface and
ink below it.

Above `--_a-neg: oklch(from var(--_anchor-neg) l calc(c * var(--chroma)) var(--_h));`:

anchors, re-hued live; --chroma is the mono multiplier

Above `--_rel: calc(var(--_surf-bg) + var(--lift));`:

position — absolute --bg, or --lift above the host's published
position. --lift unset → --_rel guaranteed-invalid → fall back.

Above `--_sp: clamp(0, var(--_pos), 1);`:

state modulation in position space (v1 math, unchanged)

Above `--_p: clamp(0, var(--_bgs), 1);`:

THE SURFACE: a linear walk through the three anchors

Above `--_ink-n: oklch(from var(--_surf)`:

INK POLES — lightness derived from the host colour (--_surf).
Inside oklch(from …), l is the host's own lightness 0–1; the clamp
is a step function on the flip: light host → the -d pole (dark
ink), dark host → the -l pole (light ink).

Above `--_fgs: calc( var(--fg) * (1 + var(--state) * var(--cfg-st-fg-gain)) );`:

THE INK: the same walk, from the host out to a pole

Above `--border: color-mix(in oklch, var(--_surf), var(--_ink-n) var(--cfg-border-mix));`:

derived tokens — one more application of the idea each. The border
mixes toward the ink pole, so it flips lighter-in-dark for free.


## `:where(.u-bg)`

Above `:where(.u-bg) { background-color: var(--_bg); --_surf: var(--_bg); --_surf-bg: var(--bg); }`:

the painter contract as a class — publish a surface on ad-hoc markup


## `:where([data-ui-theme], .u-light, .u-dark)`

Above `:where([data-ui-theme], .u-light, .u-dark) { background-color: var(--_bg); --_surf: var(--_bg); --_surf-bg: var(--bg); }`:

a themed element establishes its own surface, so its subtree re-themes


## `:where([disabled], [aria-disabled="true"])`

Above `:where([disabled], [aria-disabled="true"]) { --fg: -0.3; --chroma: 0.15; }`:

(interactive elements' pointer state lives in @layer state)

Above `:where([disabled], [aria-disabled="true"]) { --fg: -0.3; --chroma: 0.15; }`:

disabled — drain ink toward the surface + wash the chroma
