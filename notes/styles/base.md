# styles.css · @layer base

Every comment that was in `styles.css` inside `@layer base`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(html)`

Above `:where(html) { font-family: var(--cfg-font-ui); font-size: 100%; }`:

PIN the root: the scale drives everything BELOW html; html stays a
fixed 16px so `rem` never shifts and the scale applies ONCE.


## `:where(h1)`

Above `:where(h1) { --type: 3 } :where(h2) { --type: 2 } :where(h3) { --type: 1 }`:

THE ELEMENT'S STEP (v3.3.0, Mike 2026-11-12: "H1 should be type: 3,
H2 should be 2 and h3 = 1, (h4, h5 and h6 = 0), P = -1, small = -2
and super / sub = -3"): seven steps — −3 and +3 are the smallest
and the largest text an element takes by itself.


## (section)

- On `:where(h4, h5, h6) { --type: 0; font-weight: 600; }`: step 0 = body weight; nudged so each reads as a heading

## `:where(body)`

Above `:where(body) { --bg: -0.5; background-color: var(--_bg); --_surf: var(--_bg); --_surf-bg: var(--bg); min-block-size: 100svh; }`:

the document surface — a publisher


## (section)

- On `:where(svg) { color: currentColor; }`: the bridge: SVG ink = engine ink

## `:where(hr)`

Above `:where(hr) { border: 0; block-size: 0.5px; background: var(--border); margin-block: 0.5lh; }`:

half a CSS pixel: a constant hairline — one device
pixel on a dense screen, and never the full-then-faint flicker a
1px rule shows across DPRs


## (section)

- On `:where(hr) { border: 0; block-size: 0.5px; background: var(--border); margin-block: 0.5lh; }`: a line, not a spacer (v3.5.34): half a line, none inside a composition

## `:where(a:not([class]))`

links — engine-native: chromatic ink, hover = full chroma + hue turn.
The transition is why --fg / --hue-shift stay registered.


## `:where(code)`

inline <code> — a quiet recessed chip (consumer-painter: reads --lift)


## `:where(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select)`

native fields — themed surface + border; height locked to the shared
control height. The 16px glyph floor exists ONLY to dodge iOS focus-zoom,
which is a coarse-pointer behavior — so it now applies on coarse pointers
only. On fine pointers the floor made every field ignore its --type (body
inputs were already floored, so stepping a form to -1 changed nothing);
desktop controls now scale truly with their step, and touch keeps the
zoom dodge.


## `:where(input[type="file"])`

file input
The native control is two things in one box: a button and a filename.
Unstyled it reads as a foreign object — a grey OS button wedged inside a
themed field. The outer box already takes the field recipe above; this
gives the button half the button recipe by hand, because a pseudo-element
cannot take a class and so cannot inherit one.
Sized a touch shorter than the field it sits in, so it reads as nested
rather than as a second control butted against the first. All the nesting
geometry rides the lh rhythm (one 0.2lh inset ring around the button),
so the button scales with the same line-height control as every other
block measure.
The ring is realized as margin-block on the button, NOT by centering the
container: Blink lays the button + filename out as one inline line box
and ignores flex/align-content on the input's internals, and that line
box top-pins in the fixed-height field. An atomic inline's MARGIN box is
what sizes the line box, so a margin ring of (0.2lh − 1px border term —
the same constant --_control-h carries) grows the line box to exactly
the field's content height and the button self-centers in any engine.


## `:where(input[type="file"]) › &::file-selector-button`

- On `font: inherit; font-weight: 600; line-height: 1;`: v3.1.4: the words fit the button at every --type (a step down clipped them)

## `:where(label, fieldset):where(:has(> input[autocomplete="one-time-code"]))`

Above `:where(label, fieldset):where(:has(> input[autocomplete="one-time-code"])) { container-type: inline-size; }`:

the one-time code — ONE input drawn as six cells (Mike, 2026-09-24):
the attribute that is the semantics is the selector, so a phone's
autofill lands the whole code in one stroke. A monospace glyph is
1ch wide; letter-spacing makes each glyph own a cell plus a gap,
the start padding centres the first, the gradient paints six cells
of the field's own surface and no seventh. The engine's focus ring
rings the whole field — a single control, one ring.

Above `:where(label, fieldset):where(:has(> input[autocomplete="one-time-code"])) { container-type: inline-size; }`:

the code's host measures the room: six cells and
five gaps fit any width the field is given — a column-rung card was
clipping the sixth


## `:where(html, pre, textarea)`

scrollbars — SCOPED to the things that scroll (moved off `*`)


## `:where(html)`

smooth scrolling — the scroll containers, not just html: anchor jumps
scroll the page. Reduced-motion gets instant. (The regions' own are in
core.shell.)
