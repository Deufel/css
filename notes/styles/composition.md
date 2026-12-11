# styles.css · @layer composition

Every comment that was in `styles.css` inside `@layer composition`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

- On `@layer composition {`: composition primitives — zero specificity, pure geometry.
Gap = 0.25lh: spacing derives from line-height (Type owns rhythm).
[cleanup: calc(0.25 * 1lh) → 0.25lh — identical value, less noise]

## `:where(.l-column)`

Above `:where(.l-column) { display: flex; flex-direction: column; gap: var(--gap, 0.25lh); row-rule: var(--rule); }`:

every composition reads --gap (registered non-inheriting): rhythm is a
published knob, not an inline gap declaration. Unset → the default.

THE RHYTHM LADDER (per Mike: "keep the css up to date and
prevent drift" — 419 inline gaps across 23 values had crept in).
--gap takes ONLY these steps; a usage site picks a rung, never a
number:
  block rhythm (lh)  0 · 0.25lh (default) · 0.5lh (breathing) · 1lh (section)
  inline rows  (em)  0.25em (chips, buttons) · 0.5em · 1em
view/ratchet_test.go counts off-ladder values per .templ; the
count may only go down.

Above `:where(.l-column) { display: flex; flex-direction: column; gap: var(--gap, 0.25lh); row-rule: var(--rule); }`:

SEPARATORS ARE THE GAP'S (gap decorations, 2026-12-10): a toolbar, a
stat row, a nav list that wants a line between its items sets --rule
(a column-rule value, e.g. `1px solid var(--border)`) on the
composition; the line is drawn in the gap, centred, never dangling on a
wrap — no border on an item, no ::before. Where a browser has no gap
decorations there is simply no line.


## `:where(.l-frame)`

Above `:where(.l-frame) { aspect-ratio: var(--ratio, 16 / 9); overflow: hidden; & > * { inline-size: 100%; block-size: 100%; object-fit: cover } }`:

.l-frame — a box at a ratio its one child fills; --ratio is the knob
(16 / 9 by default)


## `:where(.l-cell)`

Above `:where(.l-cell) { container-type: size; min-inline-size: 0; min-block-size: 0; overflow: hidden; }`:

THE CELL (v3.2.0, the shape layer retired): a size
container the page may query — `@container (width < 96ch)` on a block's
parent to stack a summary on a phone — never a shape. A block fills it.
(v3.2.15, 2026-11-11, the old .block alias — a
size container whose body turned from a column in portrait to a row
in landscape — is purged with its `@container block` rule; no
template wore it, and a block that rearranges by its cell's shape is
what v3.2.0 retired.)


## `:where(.l-areas)`

.l-areas — THE PAGE'S ARRANGER (v3.4.0; Mike
2026-11-12: "everything should be built with the goal of fitting on
a single page and areas will scroll themselves", the phone "is NOT
EXEMPT"; "we also have container gates and that is … what we are
using for reflowing the s-main grid areas"). A grid of named areas
that FILLS its cell and never scrolls: what runs long scrolls inside
its own area. Before it every page wrote this grid as a block of its
own; it is one word now.
  --areas-wide        the MAP: one grid-template — the areas, each row's
  --areas-desktop     lines, the columns — stated where the frame is
  --areas-tablet      written, one for each CONTAINER gate (.v-c-desktop
  --areas-mobile      from 768px, .v-c-tablet from 576, .v-c-mobile under)
                  and one for a WIDE cell, from 1280px (v3.5.5): the frame's cell is asked, so a
                  rail narrows the map and the viewport does not. A
                  narrower map falls back to the wider one, and the
                  wide map to the desk's, so a page that states none
                  is as it was. 1280px is the design screen's width
                  (core.type): two thirds of a cell that wide, split
                  three ways, is about 260px a part — a drawing near
                  its drawn size — beside a third still a desk
                  column. The wide map has no gate word: .v-c-desktop
                  holds from 768px up, the wide cell included, and a
                  part that changes there asks its card, which a
                  wide map makes wide. Registered, non-inheriting: a
                  frame inside a card has its own.
  --areas-short       the map for a short-wide cell (v3.5.10, below).
  --area          a child names its area (registered, non-inheriting).
  --gap           the rhythm between areas (0.25lh, the engine's
                  normal gap; v3.4.4 — it was 0.5lh 1.5ch).
  --dock          what a touch phone's dock covers (3.4lh): the frame
                  stops short of it — the one viewport fact here.
Most rows are a BUDGET (minmax(0, 6lh)); the row that fills is
minmax(0, 1fr). The frame is itself a size container NAMED areas:
its cards are containers too, so a card's parts could not otherwise
ask which map is on. Its size is its cell's (size containment
collapses it under an auto-height parent, as a .l-cell).


## `@container (width >= 1280px) and (height < 576px)`

Above `@container (width >= 1280px) and (height < 576px) { :where(.l-areas) { grid-template: var(--areas-short, var(--areas-wide, var(--areas-desktop))); } }`:

THE SHORT MAP (v3.5.10): the four maps above choose
by the cell's WIDTH and budget their rows in lines; a cell that is
wide and SHORT — the shell's own condition asked of the frame's cell,
576px across and more, under 576px tall — has the columns and not
the rows. A page may state --areas-short for it: the same cards, more
columns, rows that share the height (fr) with a budget only where a
card is a few fixed lines; what runs long scrolls in its card, as
ever. It falls back to the width's own map, each band restating its
chain, so a page that states none is exactly as it was. The cell is
asked, not the viewport: a phone on its side, and a small tablet or
a short window whose shell keeps its rows. A phone upright never
takes it (its cell is under 576px wide: the small map).


## `:where(.l-grid > .l-row-wide)`

Above `:where(.l-grid > .l-row-wide) { grid-column: 1 / -1; }`:

.l-grid > .l-row-wide — the HERO cell: one child takes the
whole row at every column count (1 / -1, never a span, so a
one-column phone grid never grows an implicit column).


## `:where(.l-columns)`

.l-columns — TEXT IN COLUMNS (2026-12-11): the children flow down one
column and into the next, the way a journal sets a page. --columns is
a count (2) or a width (18em: as many as fit); the gap is --gap (1lh)
and --rule draws the column rule, the same two knobs every composition
reads. Columns are balanced. A header, an h1 or h2, and an .l-row-wide
child cross every column (the title block, a section, a figure*); an
h3 stays in its column and keeps to the paragraph after it, and a
figure, table or list item is never split between columns.


## `:where(.l-bento)`

Above `:where(.l-bento) { display: grid; gap: var(--gap, 0.5lh); grid-template-columns: repeat(auto-fill, minmax(min(100%, var(--cell, 18rem)), 1fr)); grid-auto-flow: dense; container-type: inline-size; }`:

bento — THE BIG-PAGE GRID (Mike 2026-10-07): cells
of --cell fill the width and flow dense; a child spans two with
.l-span-2 or takes the row with .l-row-wide; under two cells' width the
span falls, so a phone is one column. Nothing else.


## `:where(.l-rise)`

Above `:where(.l-rise) { min-block-size: calc(var(--rise, 50) * 1svb); flex-shrink: 0; }`:

.l-rise — an EXPLICIT viewport share (2026-08-31, per Mike: explicit
dynamic units, never flex negotiation, no magic lengths): the block
takes --rise hundredths of the small viewport as a MINIMUM, so
content taller than its share (a phone) pushes past it and the
canvas scrolls — the honest degradation. One number, one meaning.


## `:where(.l-track)`

Above `:where(.l-track) { display: grid; grid-auto-flow: column; grid-auto-columns: minmax(var(--track-min, 6rem), max-content); gap: var(--gap, 0.25lh); overflow-x: auto; }`:

flex-shrink 0 (2026-09-01): in a flex column a .l-rise row could be
SHRUNK below its own content when the page ran long (the stacked
phone split painted its second card over the list) — the share is a
floor, and content taller than it means the canvas scrolls.


## (section)

- On `@layer composition {`: moved here from block and utility (C5: one prefix, one layer)

## `:where(.l-row, .l-spread) > :where(form, [role="form"])`

A form composed INTO a flow row is inline machinery — a verb
carrier, not a panel; the row's host owns the frame (a button's
native form sat in a .l-row grew a padded box when it missed the
child-only stand-down above).


## `:where(.l-row, .l-column, .l-spread, .l-spread-column, .l-lcr) > :where(hr)`

Above `:where(.l-row, .l-column, .l-spread, .l-spread-column, .l-lcr) > :where(hr) { margin-block: 0; }`:

an hr inside a composition is a LINE, not a spacer — the gap owns
the rhythm. Kills the app-wide `style="margin: 0"` hr pattern.
