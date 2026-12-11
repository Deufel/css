# styles.css · @layer block

Every comment that was in `styles.css` inside `@layer block`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

- On `@layer block {`: moved here from reset, core.shell and base (C5: one prefix, one layer)

## `:where(.c-btn)`

Above `:where(.c-btn) { cursor: pointer; &:where(:disabled, [aria-disabled="true"]) { cursor: not-allowed; } }`:

a .c-btn is clickable whatever element wears it (the elements' own pointer is in reset)


## `:where(.c-hud)`

.c-hud — full-viewport overlay; click-through container, interactive
children. Slot classes: t/c/b row × l/c/r column. Pure positioning —
no paint — which is why it lives in layout, unlike drawer/modal/menu.

Above `position: fixed; inset: 0 var(--cfg-dock-side) var(--cfg-dock-inset) env(safe-area-inset-left, 0px); display: grid; grid-template-areas: "hud";`:

(v3.5.10) it ends on the dock's column too, and inside the device's
leading inset: both nothing but on a short-wide screen

Above `:where(.s-app:has(> .s-banner)) ~ & { inset-block-start: 1.5lh; }`:

a hud CLEARS THE BANNER (2026-10-05): the s-banner
is the page's top track — one line and its padding — and a fixed
hud over a page that shows one starts beneath it, or the mark and
the doors would paint over the words

slot ALIGNMENT lives in @layer utility below: slot classes must beat
component defaults (e.g. the fab recipe's place-self) — a slot is a
geometry utility, and utilities cascade after components.


## `:where(.c-focus-fab)`

.c-focus-fab — the expand/collapse control docked bottom-right of s-main.
Shows the expand icon normally; when focus mode is active (page has the
checked toggle) it swaps to the collapse icon. Quiet until hover.


## `:where(.c-search)`

.c-search — icon + input + optional kbd as ONE bordered control at
control height. The label is the control; the input inside is stripped
(borderless, transparent) so the box's own surface and border show.


## `:where(button, .c-btn)`

button — bare <button> is the component; .c-btn = same recipe on
any element (an <a href> keeps real link semantics). Default carries
ONLY a relative --lift; emphasis is the .x-pri/.x-sec family (skin).
Consumer-painter: publishes --_surf, never --_surf-bg.


## `:where(button:not(.x-sec), .c-btn:not(.x-sec))`

Above `:where(button:not(.x-sec), .c-btn:not(.x-sec)) { background-color: var(--_bg); --_surf: var(--_bg); }`:

paint at ZERO specificity so later 0-spec recipes (tabs-underline,
.c-menu rows) can neutralize it; .x-sec repaints itself in skin, which
outranks this layer regardless.


## `:where(.c-field)`

.c-field — wear the native field's BOX on any element: a popover-trigger
<button>, a Rocket component's trigger, any custom control. Same surface,
border, control-height, and left-aligned text as an <input>, so a trigger
reads as a field, not a button. Inside a form it inherits the recessed
tint like real fields (see the form rules). Layout (full-width in a label)
comes from the form label-grid, which now counts .c-field as a control.


## `:where(date-picker, day-picker, multi-select, single-select):where(:has(.c-field))`

Above `:where(date-picker, day-picker, multi-select, single-select):where(:has(.c-field)) { display: block; inline-size: 100%; }`:

custom-element hosts (Rocket) are inline by default — let them fill the
field row when their trigger is a .c-field.


## `:where(combo-box, combo-select, group-pick)`

Above `:where(combo-box, combo-select, group-pick) { display: block; inline-size: 100%; }`:

the combobox pair: host is the control slot; its input or
committed .c-field chip-box fills it.


## `:where(hold-confirm)`

Above `:where(hold-confirm) { display: inline-flex; position: relative; }`:

hold-confirm's host box belongs HERE, not in its rocket's injected
sheet (FOUC ledger: client-state hosts get their display
rule in the engine so the pre-upgrade frame is already right).


## (section)

- On `:where(element-pick) { display: inline-flex; }`: the feedback HUD's picker host
- On `:where(bug-report) { display: contents; }`: wraps the HUD form, adds no box

## `:where(combo-box, combo-select, group-pick) > :where(.c-field) > :where(.c-tag)`

Above `:where(combo-box, combo-select, group-pick) > :where(.c-field) > :where(.c-tag) { min-inline-size: 0; overflow: hidden; flex: 0 1 auto; }`:

the committed chip truncates inside its field: a COLA
brand name can run to eighty characters, and a chip that will not
shrink hands the whole dialog a horizontal scrollbar.


## `:where(combo-box, combo-select, group-pick) > :where(.c-field)`

Above `:where(combo-box, combo-select, group-pick) > :where(.c-field) { padding-inline: 0.25em; gap: 0.25em; }`:

the chip carries its own inset (v3.2.12): the field
around a committed pick keeps a hairline of room, not an input's
padding beside the tag's — the chip's words start where typed ones do


## `:where(date-picker, day-picker) > :where(div) > :where(.c-field)`

Above `:where(date-picker, day-picker) > :where(div) > :where(.c-field) { padding-inline: 0.25em; gap: 0.25em; }`:

a date field is the same family: a trigger and its clear inside one field (v3.5.32)


## `:where(combo-box, combo-select) > :where(.c-field) > :where(button)`

Above `:where(combo-box, combo-select) > :where(.c-field) > :where(button) { margin-inline-start: auto; --type: -2; --fg: -0.5; }`:

the clear × sits at the END of the field, small — a search bar's
clear; the chip's glyph is a declared box


## (section)

- On `:where(combo-box, combo-select) > :where(.c-field) > :where(button) { margin-inline-start: auto; --type: -2; --fg: -0.5; }`: the chip's clear, by its place — no marker of ours (v3.5.31)

## `:where(mini-calc)`

Above `:where(mini-calc) { display: block; }`:

the calculator host paints its own card; it just needs to be a block


## `:where(.c-link)`

icon-only: an EXPLICIT class — the old aria-label-inferred
recipe made styling ride an accessibility attribute, and buttons
started dropping their labels to dodge the geometry. .c-icon declares
the shape; aria-label goes back to meaning accessibility.

.c-link — the LINK recipe on any element (per Mike): a
command that READS as navigation (the jump cells) keeps its honest
<button> and wears link voice. Mirrors the bare-link rules in base;
placed after the button recipe so the flat geometry wins by order.


## `:where(button, .c-btn):where(.c-icon)`

Above `align-self: center;`:

a SQUARE control must never stretch: in a stretching column the
cross-axis fill + aspect-ratio ballooned the whole button.


## `:where(button.c-btn-lock, .c-btn.c-btn-lock) > :where(svg) > :where(path:last-child)`

Above `:where(button.c-btn-lock, .c-btn.c-btn-lock) > :where(svg) > :where(path:last-child) { transition: d var(--_dur-slow) ease; }`:

lock — THE LOCK: an icon button whose shackle
swings open as it is pressed; aria-pressed is the state, the path's
d transitions where the browser can (Chromium, Firefox), the motion
is --cfg-motion's. The glyph is lucide's lock, the open form its
lock-open shackle.


## `:where(.c-card)`

card / surface — publishers


## `:where(.c-veil)`

.c-veil — a glass card laid over its .l-stack sibling (Mike, 2026-10-02:
the lab's "column glass card" veil as one word): the card's edge, the
frosted surface, its content centred both ways. What it covers stays
in place underneath; lift it by removing it (data-show, or the server
leaving it out).


## `:where(.c-surface)`

.c-surface — a lift step with no drawn line; consumer-painter (does NOT
republish --_surf-bg — the cycle rule), so nested surfaces step off
the nearest absolute surface, not off each other.


## `:where(button):where(.c-tag, .c-pill)`

Above `:where(button):where(.c-tag, .c-pill) { min-block-size: 0; padding: 0.1em 0.4em; }`:

tag · pill

Above `:where(button):where(.c-tag, .c-pill) { min-block-size: 0; padding: 0.1em 0.4em; }`:

a TAG or a PILL that is a BUTTON (the lens pills) keeps its geometry —
the control-height floor made every pill a full button tall


## `:where(.c-pill)`

.c-pill (v3.5.55) — a HELD VALUE: its word, the value
strong, a trailing glyph (the remove ×) on one line, the ends fully
round; the tag's ink and size. A link or a button where it removes
what it holds, one surface and weight on either (the button recipe's
lift and weight stand down) — the pointer's state and the ring are the
engine's, the ring round its ends. The trailing glyph's box has its
own air.


## `:where(.c-nav-item, .c-nav-icon)`

nav items — two shapes, consumer-painters, state rides ARIA.
[2026-08-12 trim] margin:0 / background:none / text-decoration:none
dropped — the reset already provides all three. color:inherit
dropped for cause: components outranks core.color, so that declared
color was DEFEATING the element's own --fg ink — the knobs below are
real now. border:0 and font:inherit are NOT belts and stay: they
neutralize the button recipe (1px border, weight 500) so a
<button class="nav-item"> renders like an <a class="nav-item">.

Above `& > svg { flex: 0 0 auto; max-inline-size: none; }`:

the glyph is a DECLARED box: flex-frozen AND exempt from
the reset's fluid max-inline-size cap — a scrollbar or any other
inline squeeze must never shrink it (the reset's cap is for
content images, not anatomy glyphs).


## `:where(.c-nav-item)`

THE CONTROL-HEIGHT DOCTRINE, applied: block-size comes from
--_control-h and content centres, so the line box never enters the
box math — a labeled item and an icon-only item are the SAME
height at every size step (padding-block would re-admit the line
box; it stays 0). justify-content joins the button-recipe
neutralizations: the button recipe centres, anchors don't — left
is the rail's alignment in both densities, so the glyph never
moves when the label yields. Labels ellipsize inside the declared
rail width.


## `:where(.c-nav-icon)`

Above `&:where(:has(> small)) {`:

a tile with a word is one size, the touch square tall and half again as
wide (a word needs the width), every one the same: the word
never sizes the tile (with aspect-ratio 1 a longer word made a bigger
square and moved the glyph); a word too long for it ends in an ellipsis


## `:where(.c-nav-item, .c-nav-icon):where([aria-current]:not([aria-current="false"]), [aria-pressed="true"])`

active: the full-blast pole pill — lift overdrives past any host
(clamped at the pole), max neutral ink flips against it. NO
font-weight: the pill is the signal, and a weight change re-flows
the label (active-jiggle) — worse here than most places, because
the nav column is content-sized and a bolder longest-label would
change the NAV'S OWN WIDTH per page.

any truthy aria-current activates — same vocabulary the .c-tabs recipe
speaks (a stepped dialog's rail is .nav-items wearing
aria-current="step"; the rail idiom is ONE grammar everywhere).


## `:where(form, [role="form"])`

NO density display rules (the attribute itself retired
for the stamped --rail-w). What shows at a width is declared by the
markup with the component tiers — .v-small / .v-medium / .v-large — the
system's one responsive idiom. The old attribute-driven span/tag
hiding was a second mechanism doing the gates' job, and every
exception it needed (the badge dot, the search trigger) was a
symptom of that duplication.

form + field — the recessed panel; controls raised & borderless


## `:where(form, [role="form"]) › & :where(input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, select, .c-field)`

- On `border-color: transparent;`: the raised surface defines it; the line returns for states

## `:where(.c-card, .c-modal, .c-menu, .c-veil) :where(form, [role="form"])`

ONE FRAME PER SURFACE: a form ANYWHERE inside a card, modal, or
menu composes INTO that surface — the host owns the frame, the
recessed-panel recipe stands down (no border, no fill, no
padding). Kills the frame-in-frame stutter (card > form > fields)
without touching any page's markup. Fields keep their raised
recipe from the form rule above. (.c-menu joined — a config
popover's inner form painted a second border inside the menu's
own. Descendant now: the direct-child scoping missed a
form one wrapper deep in a dialog — the third recurrence of this
wound; the law was always about the FRAME OWNER, not the DOM
distance. The recessed panel survives where it earns its keep:
standalone page forms outside framed hosts.)

Above `--_surf: inherit; --_surf-bg: inherit; --_form-host: var(--_surf-bg);`:

it paints nothing, so it publishes nothing: what it holds stands on
the host's surface, and a field rises a step above THAT (a field at
the form's own 0.1 vanished on a 0.1 modal and a 0.12 menu)


## `:where(form, [role="form"]) > :where(fieldset, .l-spread, .c-tabs, details):where(:not(:last-child))`

Above `:where(form, [role="form"]) > :where(fieldset, .l-spread, .c-tabs, details):where(:not(:last-child)) { margin-block-end: 0.35lh; }`:

THE FORM'S ROWS BREATHE (per Mike): a row breathes a little
after itself — the row's internal 0.25lh gap stays tight, the seam
between rows reads. A FORM'S ROWS (v3.2.15, 2026-11-11) are its fieldsets, its head and its action row (.l-spread),
a .c-tabs groove and a details tail: the seam was the fieldset's alone,
so a head sat flush on the groove under it and a details on the Save
under it. In a bare form the margins collapse with a neighbour's own
(an hr's 1lh, a legended groove's 1lh stay as they were); a composed
form (.l-column) adds the seam to its gap, as it always did after a
fieldset.


## `:where(form) > :where(.l-spread:last-child)`

(the LOCKED form, data-ui-state="locked", is retired: no new form wore it since v3.2.15)

the row clips ITSELF in both states (a glide must never leak overflow
into a scroll container — the scrollbar flash); the clip margin keeps
the buttons' focus rings visible when open.


## `:where(form, [role="form"]) :where(label:has(> input, > select, > textarea, > .c-field, > date-picker, > day-picker, > multi-select, > single-select, > combo-box, > combo-select, > group-pick):not(.c-search):not(:has(> input:is([type="checkbox"], [type="radio"]))))`

(the frame-in-frame table rule moved to UTILITY, it lived
here for months as a DEAD rule: the table recipe sits later in this
layer and out-ordered it at equal zero specificity, which is exactly
the "weird borders" a card-hosted table showed. Third instance of
the ordering law; overrides of late-file recipes belong in utility.)

:not(.c-search) — a search-box IS a label around its input (the box
is the control), and this recipe was capturing it inside forms:
display:grid dropped the input onto the grid's second row, under the
box (the lab caught it live on a search box). The recipe
is for labeled FIELDS; a search-box labels nothing.

Above `&:where(:has([aria-invalid="true"])) {`:

STATE RIDES THE OUTLINE, NOT THE SURFACE (per Mike):
the locked hue colors the border via --focus, and the field's
background is re-hued BACK to ambient (same l/c, the theme's
hue) — a stated field keeps the neutral raised surface; only
the rim and the small say what's wrong.


## `:where(form, [role="form"]) :where(label:has(> input, > select, > textarea, > .c-field, > date-picker, > day-picker, > multi-select, > single-select, > combo-box, > combo-select, > group-pick):not(.c-search):not(:has(> input:is([type="checkbox"], [type="radio"])))) › &:where(:has([aria-invalid="true"]))`

Above `& > :where([aria-invalid="true"]),`:

the invalid CONTROL wears the rim — directly, or nested inside a
combobox host: same treatment either way, and ONLY the
control — the lock sits on the element itself, so the host's
menu and siblings inherit nothing.


## `:where(.c-badge)`

badge — corner count/dot; the parent anchors it automatically

- On `border-radius: 999px; font-weight: 600; font-style: normal;`: an <i>, not italics

## `:where(.c-avatar)`

avatar — monogram / icon / image chip, sized by the control height

- On `padding: 0;`: a button.c-avatar must stay square: kill the button padding

## (section)

- On `:where(.c-avatar:has(> img)) { overflow: hidden; }`: clip only when cropping — a corner badge must straddle

## `:where(.c-app-icon)`

app-icon — THE HOME TILE (Mike 2026-09-23: a
SANCTIONED new class, the third after .s-wash and the landing's
@scope): the native shape (rev 8) — the GLYPH alone in a squircle,
the word floating beneath it, the badge on the squircle's corner.
The home page's grid of sections — what the nav rail is on a wider
screen. The squircle is the glyph's own box: the .x-sec fill and rim
on the host's surface, glass behind, corner-shape where the engine
draws one. A tile has its OWN size (5em, type-scaled) and sits
centred in a .l-grid's equal columns (--grid-min: 5em, --gap: 0.5lh
— FOUR across a phone, Mike 2026-09-23), like icons on a phone. Distinct from .c-nav-icon, the rail's flat tile.

- On `justify-self: center;`: a .l-grid of equal columns, each tile centred in its cell
- On `--lift: initial; --bg: 0.4; --fg: -0.9;`: the word beneath stays neutral; the box carries the fab's ink
Above `min-block-size: 0; padding: 0; border: 0; background-color: transparent; font-weight: inherit;`:

a <button class="app-icon"> (the dock) renders like the <a>: the
button recipe's box, border, fill and weight stand down here

Above `& > :where(:is(svg, .c-avatar)) {`:

the squircle is the glyph — or an .c-avatar (rev 11: the dock's
Profile tile), the initials at the glyph's weight

Above `& > :where(:is(svg, .c-avatar)) {`:

:is, not :where — the button recipe's nested `& > svg` is a TYPE
selector (0,0,1) and would out-rank a zero-specificity box here


## `:where(.c-app-icon) › & > :where(:is(svg, .c-avatar))`

Above `inline-size: 5em; block-size: auto; aspect-ratio: 1; padding: 1.4em;`:

the tile's own 5em, restated: a percentage does not resolve for
an svg inside a <button> (the dock's tiles)

Above `overflow: visible;`:

the UA sheet clips a non-root svg (overflow: hidden) and Safari
clips its SHADOW with it (Mike, iOS, light mode) — the box paints out

Above `background-color: oklch(from var(--_bg) l c h / clamp(0.24, calc(0.32 + var(--state) * 0.5), 0.62));`:

the squircle is a .c-fab-2 (rev 15, Mike): the glass float's fill,
rim, shadow and blur — hover lifts it 2px, it never reads pressed


## `:where(.c-app-icon)`

Above `& > :where(small) { --type: -2; font-weight: 600; line-height: 1; text-align: center; }`:

nothing moves on hover (2026-12-10): the hover is the paint the state rules give

Above `& > :where(.c-badge) { inset-block-start: 0; inset-inline-end: 0; }`:

the badge rides the squircle's corner: the tile is the anchor, the
squircle its full-width top

Above `& > :where(.c-avatar) { --type: 2; font-weight: 600; inline-size: 100%; block-size: auto; min-inline-size: 0; padding: 0; }`:

the avatar's initials at the glyph's weight: its own em is bigger,
so its box is the HOST's width (not 5 of its own em) and its padding stands down; ranked with the box rule above


## `:where(.c-nav-item) > :where(.c-avatar)`

an avatar riding a .c-nav-item is a GLYPH: it takes the item
svg's own footprint (1.15em at the step), so the rail has ONE glyph
column — org mark, monogram and icons land on the same axis in both
densities, and the icon-anatomy rail width fits a mark exactly (the
control-height avatar overshot it and clipped). The monogram is set
at 0.62 of the step and the box keeps the step: both read
--_font-size, the size the element's step resolves to before a
component sets its own font (v3.2.16, this retired
--scale, a zoom the box had to divide back out). The recipe's
aspect-ratio squares the box; a logo svg scales by its 70% rule.
Placed AFTER the avatar recipe — same layer, zero specificity,
source order decides.


## `:where(.c-mark)`

Above `:where(.c-mark) { display: inline-flex; align-items: center; }`:

.c-mark — an inline logo lock-up: the raw brand SVG rides the
text line instead of dropping to a block (the img/svg reset).


## `:where(.c-nav-item) > :where(.c-mark)`

a LOGO riding a .c-nav-item is the same glyph WITHOUT the avatar:
the avatar's box, no border, no surface; the svg
fills the square and keeps its own aspect (it comes after the general
.c-mark rule above, so it wins on source order).


## `:where(.c-list-item)`

.c-list-item — a quiet row surface for one list entry (a notification,
a checklist step, a request row): ends spread apart, soft raise, radius.
An <a> list-item is its own affordance (no underline); a link INSIDE one
is the entry's title (weight, no underline). Add .u-start when the body
runs multi-line beside a leading glyph.

Above `& > :where(*) { min-inline-size: 0; }`:

the words shrink before they push a neighbour out (v3.1.13); a control at the row's end keeps its size (v3.1.14), and
so does a holder of one control alone — a two-tap delete stands in
the span that posts its confirm (v3.5.54)


## `:where(.c-kicker)`

.c-kicker — a tiny uppercase group label above a run of items


## `:where(.c-guide)`

.c-guide — the standard section-index synopsis page: a reading
measure, generous block rhythm. Parts are .c-guide-part rows: a leading
glyph nudged to the first text line, then block-flow text.

- On `inline-size: 100%; max-inline-size: calc(40ch + (var(--measure, 2) - 1) * 30ch); margin-inline: auto;`: the reading rung of the measure ladder

## `:where(.c-guide-part)`

Above `& > :where(:not(svg)) { min-inline-size: 0; overflow-wrap: anywhere; }`:

the words shrink and break, never push the row's verbs out (v3.1.12)


## `:where(.c-alert)`

alert — a standing message with a semantic hue


## `:where(blockquote)`

blockquote — quoted content: tinted surface, inline accent marks


## `:where(table)`

table — booktabs: quiet frame, two vibrant rules, rhythm not lines

Above `&:where(:is(.u-scroll-x, .u-scroll-y) > *) { border: 0; border-radius: 0; background-color: transparent; }`:

in a .u-scroll-x / .u-scroll-y the scroller is the frame (above): the
table drops its own border and surface

Above `& :where(input[type="checkbox"]) { vertical-align: middle; }`:

the baseline rule above puts a bare checkbox's BOTTOM on the text
baseline — it read top-shifted in header and rows. Form controls
center on the line box instead.


## `:where(table) › & :where(thead th)`

Above `position: sticky; inset-block-start: 0; z-index: 2;`:

the head sticks and paints with the FRAME's surface (a bare table's own --_bg let the rows show through)


## `:where(table)`

Above `& :where(th.u-num) > :where(.l-row) { justify-content: flex-end; }`:

a header whose content is a flex cluster (label · sort · funnel)
ignores text-align — the cluster must justify to the th's own
alignment, or a sparse numeric column shows its header far left of
its right-aligned data.


## `:where(table.c-num-table) :where(td, th)`

.c-num-table — a table whose figures line up without tagging every cell.
All body cells get tabular numerals (so digits align in a column), and
any cell/header still opts into right-alignment with .u-num. Use for money
and metric tables; the per-cell .u-num rule above governs which columns
right-align.


## `@media (hover: hover)`

THE COLUMN UNDER THE POINTER (v3.5.51, Mike: "column
hover — add to system css canon … a --lift on the column"). In a
.c-num-table, a table read down its columns, the column of the cell a
mouse is over wears a quiet lift, its head too. A roster's row hover
comes later and wins where the two cross; a selected row carries the
column a step over its own tone (a lift is relative). A cell is
matched by its index, so the rule reaches only where the index is the
column: a cell that spans, and every cell after one in its row,
neither lights nor is lit, and a table with a rowspan or a table
inside it has none. One selector an index, 32: the widest real table
(a database browse of 31 columns and
the select box). PAST 20 BODY ROWS IT STANDS DOWN: a :has() holding a
:hover restyles the whole table, cells and what they hold, at every
crossing (Chromium: about 3 ms for 10 rows of 8, 7 ms for 20 of 14,
over a second for a 1,400-row roster), so a longer table, a roster to
search rather than a sheet to read across, fails the guard written
first and its pointer costs what it did before.


## `:where(.c-table-scroll)`

- On `overflow: auto; overscroll-behavior: none;`: it scrolls both axes: it stops at its edge on both, the scroll primitives' rule (v3.2.17)

## `:where(table.c-table-tufte)`

.c-table-tufte — A TABLE AS TUFTE AND BOOKTABS SET IT (2026-12-11):
no frame, no surface, no vertical lines, no zebra. Three rules in the
ink: a heavier one over the head and under the body, a hairline under
the head. A head cell that spans columns (colspan) is underlined across
them, trimmed at both ends, as \cmidrule(lr) does. Figures line up:
every cell is tabular, and .u-num right-aligns a column, head too.
Rules are in em, so a table on an .s-sheet scales with the sheet.


## `:where(svg.c-spark)`

.c-spark — A SPARKLINE: a word-sized line drawn in the ink, Tufte's
"data-intense, design-simple, word-sized graphic". An svg with a
viewBox, as tall as a line of text (--spark-h, 1em) and as wide as its
viewBox's shape. Its parts are plain svg: a polyline is the data, a
line is a reference (drawn faint), a circle marks a point (in the
accent ink), a rect is a normal range (a pale band). Colour is the
engine's: currentColor and --fg, nothing else.


## `:where(.c-truncate-reveal)`

Above `:where(.c-truncate-reveal) { display: block; max-inline-size: var(--clip-at, 100%); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`:

.c-truncate-reveal — ONE LINE, THE WHOLE ON HOVER (v3.2.10, Mike: "everything is forced to one line but on hover that cell
will reveal its content"). The text is clipped at one line with the
font's own ellipsis at the clip point; hovered or focused within, the
box lets go and shows every character IN PLACE — the row grows,
nothing floats or overlaps (in a table.c-table-reveal cell it lies over the
rows instead, v3.2.15 below). table.c-table-reveal wears it on every cell: a
roster that stays one line a row (table-layout: fixed, so a long
cell can never widen its column) until the eye lands on a cell. A
cell that holds controls reads them as its content: they never
clip, they wrap when the cell lets them (white-space: normal).
--clip-at (v3.2.12) is where the one line ends — a
memo at 20ch beside its neighbours; the box's own width by default.


## `:where(table.c-table-reveal) :where(td:has(> .c-truncate-reveal))`

Above `:where(table.c-table-reveal) :where(td:has(> .c-truncate-reveal)) { position: relative; }`:

THE REVEAL LIES OVER (v3.2.15, 2026-11-11, Mike: "overflow
its block but not cause layout shift on the other table rows"). A row
is as tall as its tallest cell's in-flow content and bare text is
always in flow (size containment has no effect on a table cell), so a
cell of bare text can only grow its row, as above. A cell whose text
is ONE .c-truncate-reveal box reveals that box instead: hovered or
focused within, the box leaves the flow and lies over the rows after
it — nothing moves. It starts where its text sat (the cell's own
padding), takes the cell's width, a lift above the table, under the
sticky head; the cell keeps its line by a zero-width strut, so a row
whose other cells are empty does not fold under the pointer.


## `:where(table.c-table-reveal) :where(td:has(> .c-truncate-reveal):focus-within)::before`

Above `:where(table.c-table-reveal) :where(td:has(> .c-truncate-reveal):focus-within)::before { content: "\200b"; }`:

focus reveals everywhere; hover only where the device hovers


## `:where([data-ui-state="guide"])`

the GUIDE state: the one control the set-up walk wants
clicked next wears a pulsing outline + glow — outline, so nothing
shifts; the pulse rides --cfg-motion (0 = a still ring).


## `@keyframes guide-pulse`

a STILL ring; only the glow breathes, slowly and softly (2026-09-10,
per Mike: the first cut flickered)


## `:where(.c-crumbs)`

crumbs — breadcrumb trail; masked-SVG separators painted --border.
Minimal by decree: a crumb <a> is a BARE LINK
— ink, underline, transition and hover are base's link defaults (the
recipe restating --fg from this later layer pinned the ink under
hover: fighting itself); the current crumb (any truthy aria-current) wears the nav's active ink at rest, no weight change,
and hovers like its siblings.

Above `& :where(.c-badge) { position: static; translate: none; }`:

the root crumb's aggregate count rides inline — the
corner badge would sit on the label's tail at the trail's -3 step


## `:where(.c-tree)`

tree — a hierarchy of links (the Settings map in one
glance). Nested lists indent under a hairline; a row is a link with
its glyph, no underline (a nav, not prose).


## `:where(details)`

(the TITLE BLOCK recipe — .title-block, .title-sub — was CUT 2026-09-24,
the one-row header it dressed is retired; the stacked
header's rows are the engine's .l-spread cells)

disclosure — bare <details>: card frame, CSS chevron, animated body

Above `@supports not (interpolate-size: allow-keywords) {`:

WHERE auto CANNOT BE INTERPOLATED (v3.5.18, Safari) the
fold has no height to glide, so its content fades and settles in over
the same --cfg-motion time; with motion off it is instant, as above.


## `:where(.c-card) :where(details)`

A DISCLOSURE IN A CARD (v3.5.50, no border in a
border): the card is the frame, so its disclosures draw no line — each a
lift step off the card, as .c-surface is, its open summary no rule under it.


## `:where(.c-otable)`

Above `:where(.c-otable) { display: grid; grid-template-columns: minmax(0, 1fr) repeat(var(--cols, 3), max-content); column-gap: 1em; align-items: center; }`:

.c-otable — THE OUTLINE TABLE: one grid for a tree with
columns. The name column takes the room, the fact columns size to
content (--cols is the count); the head, every row and every
details node (and its content box) lay onto the SAME subgrid, so
a cell can never wrap under a name however narrow the page. Depth
is indentation on the name cell (--depth per row). A node's fold
is a bare details — no card, no summary band, no CSS chevron (the
row carries its own fold glyph, turned when open). A column that
is out of band (its .c-* gate) leaves an empty track behind.
Class specificity on purpose: the bare-details card recipe above
shares the layer at zero specificity.


## `:where(.c-otable) > :where(.c-otable-head)`

Above `:where(.c-otable) > :where(.c-otable-head) { position: sticky; inset-block-start: 0; z-index: 2; background-color: var(--_surf); }`:

STICKY CONTEXT: inside a scrolling frame the head
and every top-level node's row hold their place — a house stays in
view while its brands scroll under it. Painted with the frame's own
surface so nothing shows through.


## `:where(.c-otable-row) > :where(.c-otable-name) > *, :where(.c-otable-row) > :where(.c-otable-cell) > *`

Above `:where(.c-otable-row) > :where(.c-otable-name) > *, :where(.c-otable-row) > :where(.c-otable-cell) > * { --type: calc(1 - var(--depth, 0)); }`:

THE TYPE LADDER BY DEPTH (feedback 2026-09-21): the parent a step
up, the child at body, the grandchild a step down — --type is a
number, so depth computes it. It is set on the cells' CONTENT, not
the row: the name cell's indent is measured in the row's em, and a
custom property's em resolves where it is used, so a typed row would
also creep left.


## `:where(.c-otable-row) > :where(.c-otable-cell) > :where(.c-tag)`

Above `:where(.c-otable-row) > :where(.c-otable-cell) > :where(.c-tag) { --type: calc(-1 - var(--depth, 0)); }`:

a tag in a cell keeps a tag's step below its row's text (the ladder
above would otherwise lift it to the row's own size)


## `:where(.c-otable-text)`

Above `:where(.c-otable-text) { display: inline-flex; align-items: center; gap: 0.3em; padding: 0.05em 0.2em; border: 0; background: none; box-shadow: none; min-block-size: 0; --lift: initial; --bg: initial;`:

a fact as TEXT with the affordance on hover: a dotted underline
that appears under the pointer (or focus), nothing else on the row


## `:where(form, [role="form"]) :where(label:has(> input:is([type="checkbox"], [type="radio"])):not(.c-tabs *))`

checkbox / radio field — horizontal, same no-shift feedback slot

Above `& > :where(small) {`:

the slot RESERVES a line under the word (v3.2.15, 2026-11-11): a message longer than its column takes the lines it needs.
A fixed 1lh box centred its overflow, so a wrapped message printed
over the word above it and the row below (three radios on one row).


## `@scope (fieldset)`

field group — <fieldset> lays child fields on one row (--row-width)

Above `:where(:scope) > :where(button) { flex: 0 0 auto; align-self: end; }`:

EVERYTHING FILLS THE WIDTH (per Mike — canon change,
mirror upstream): labels flex by --row-width in EVERY fieldset,
legended or not. The old legended special case (flex: 0 0 auto,
content-sized labels) was why "full-width field under a legend"
had no knob — retired. Buttons hug in EVERY fieldset:
a submit is not a field — which is exactly what makes the
SINGLE-ROW form work: bare controls share the row, the button
takes only its own width.

- On `:where(:scope) > :where(button) { flex: 0 0 auto; align-self: end; }`: on the controls' line, under the labels' row
Above `:where(:scope) > :where(legend) {`:

zero specificity (v3.2.7): a bare :scope and a bare
small carried (0,1,1)

Above `:where(:scope:is(.u-suc, .u-inf, .u-wrn, .u-dgr), :scope:has([aria-invalid="true"])) > :where(legend) > :where(small) { --fg: 1; }`:

THE LEGEND'S STATE SLOT lights for a tone on the fieldset or an
invalid field in it — inside the scope, after the slot's rest rule:
a scoped rule beats an unscoped one of equal specificity by
proximity, so the same two lines outside never won (v3.2.7). The
danger hue is the LEGEND's alone (per Mike): locking the
whole fieldset bled the hue into every sibling field.


## `:where(.c-tabs)`

segmented radio (.c-tabs) — real radios in a recessed groove.
A DIV role=group, NOT fieldset (its anonymous box breaks tile stretch).


## `:where(.c-tabs) › & > :where(label)`

Above `flex: 1; align-self: stretch;`:

EVEN SPLIT (per Mike): the chips share the groove
equally — no slack at the end. Be prudent: don't wear the
groove where the longest option can't fit its share.

Above `& > :where(input:is([type="radio"], [type="checkbox"])) { position: absolute; inline-size: 1px; block-size: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; margin: 0; outline: none;`:

THE DOT IS HIDDEN (v3.1.17): the radio is the state
and the keyboard's target, the chip is the label — the engine
hides it, no .u-vh needed


## `:where(.c-tabs) › & > :where(label) › &:where(:has(:checked))`

Above `--bg: 1;`:

the checked chip wears THE ACTIVE STATE (per Mike —
same paint as [aria-pressed="true"]): full-blast accent,
inverted ink.


## `@supports (anchor-scope: --tab-on)`

.c-tabs.c-tabs-slide — THE CHIP SLIDES (v3.5.18, "a sliding
animation for the tab state changes that would run through the config
motion"): the checked label names itself an anchor and one pseudo
wears the active paint over it, gliding to the next on --cfg-motion.
Opt-in while it is tried in the lab; without anchor positioning the
chip paints itself as ever.


## `:where(.c-tabs-underline)`

underline tabs — sit ON a line; the active tab rides it in --focus

underline tabs — the GitHub treatment: a quiet strip on a line.
Labels are calm ink; hover tints a soft rounded pad; the ACTIVE tab
is full ink + weight with a 2px --focus underline riding the 1px
border (margin-block-end: -1px makes them continuous). Children are
bare: every button-recipe default is explicitly neutralized here,
and the button paint above is 0-specificity so this actually wins.

Above `& > :where(:first-child) { margin-inline-start: -0.8em; }`:

optical: first label aligns flush with the content edge


## `:where(.c-tabs-underline) › & > :where(a, button, [role="tab"])`

Above `flex: none; white-space: nowrap;`:

ONE LINE, ITS OWN WIDTH (v3.2.11): a narrow strip
scrolls (.u-scroll-x); a tab never shrinks into two lines


## `:where(.c-tabs-underline)`

Above `&:where(.u-scroll-x) {`:

THE SCROLLING STRIP (v3.2.13): a strip that
scrolls sideways never scrolls down and never shrinks — the tabs'
1px overlap onto the rule made a scroll container of 1px (a
vertical scrollbar), and a scroll container in a flex column gives
up height (one strip a line short). The rule is painted, not
bordered, so nothing overflows; the tabs sit on it.

Above `:where(.u-scroll-x) > & { min-inline-size: max-content; }`:

A STRIP IN A SCROLLER is as wide as its tabs, so its rule runs under
every one; a wider box it fills (v3.5.54: the one-child grid the fade
made of its scroller is gone)


## `:where(.c-tabs-underline) > :where(a, button):where(:not(:has(> span:not([hidden]))))`

icon-only tabs-underline (labels gated away): the item collapses to its
icon; center it and let the row distribute evenly. The underline still
rides the item, so it sits under the icon.


## `:where(.s-main-footer) > :where(.c-tabs-underline)`

tabs-underline as the MOBILE bottom bar: when it is the tier-2 nav docked
into s-main-footer, spread items across the width and drop the top line
onto the bar edge. One component, two placements — the header strip and
this bar are the same tabs-underline.


## `:where(.c-toolbar)`

toolbar — groups of controls whose separators are the GAP'S (gap
decorations, 2026-12-11): a line between groups on one line, a dashed
line between wrapped lines, never one dangling at a line's end when it
wraps. flex-wrap: balance evens the lines out. role="toolbar" on the
bar, role="group" on each group. --rule is the line between groups,
--toolbar-row-rule the line between lines. Where a browser has no gap
decorations there is just the gap; where it can't balance, it wraps.


## `:where(.c-button-group)`

button group — connected toggles; pressed = full-blast + committed ink

Members are :where(button, .c-btn) — a views-control member is an ANCHOR
(real navigation, middle-click works) wearing .c-btn, the engine's own
"button recipe on any element"; without it a bare <a> member has no
button padding/height and the segments collapse.

Above `& > :where(label.c-btn) { position: relative;`:

A MEMBER IS A BUTTON OR A RADIO (v3.1.17): the
segmented radio's recipe — `<label class="btn"><input type="radio">
word</label>`, the dot hidden, the checked member pressed — so a
group can be a form control or a signal's switch alike


## `:where(.c-field.c-button-group)`

A FIELD OF BUTTONS (v3.2.13): a stepper — a button, a
reading, a button — is a .c-field wearing .c-button-group; the buttons
sit flush on the field's edge, no field padding around them.


## `:where(button:has(> svg):has(> small), .c-btn:has(> svg):has(> small)):where(:not(.c-app-icon, .c-nav-item))`

dock button — svg + <small>: icon over a tiny caption, capped box
(an .c-app-icon shares the anatomy and keeps its own box; a
.c-nav-item that is a button is its rail's item, v3.5.46)


## `:where(progress, meter)`

track + fill family — REWORKED onto the engine (was the rogue
formula: oklch(50%+fill·20% … var(--hue)), blind to hue-lock/shift
and the chroma knob). Fill is now an anchor mix — it re-hues with
--_h, obeys --chroma, and a .u-suc/.u-dgr lock recolours it. The knob is
--fill (0–100%, how far the fill sits from zero toward the pole).


## `:where(progress:indeterminate)`

indeterminate: ONE solid segment sweeping the track (per Mike: "a new more simple effect") — no gradient fade, no glow;
a third of the track, one sweep every 1.4s, eased so it reads as
motion rather than a marquee. background-position runs in track
minus segment units: −43% parks it off the left edge, 143% off the
right (0.3 / 0.7).


## `:where(meter.c-meter-smart)`

.c-meter-smart — the meter's own bands drive the hue: the ENGINE pole re-hued
per semantic (was three hardcoded L/C literals)


## `:where(input[type="range"])`

Above `border-radius: var(--cfg-radius);`:

the focus ring follows the theme's radius, as every control's does:
the generic outline traces the border-radius


## `:where(.c-range)`

.c-range (v3.2.6): TWO THUMBS ON ONE TRACK — a low
and a high range stacked, both tracks transparent, the band between the
thumbs painted by the host from --range-lo and --range-hi (percents the page
stamps); only the thumbs take the pointer, so the one under never
blocks the one over. The page keeps the low below the high.
THE PAIR PARTS AT EITHER END (v3.2.17, the pair made a
standard): the high thumb lay over the low, so two thumbs met at the
top of the track were stuck — the high may not pass below the low, and
the low was under it. Past the middle the low rises over the high
(both stack at 0, the high over by source order; the low's level is
--range-lo over 100, rounded — 0 below the middle, 1 above), so whichever end
they meet at, the thumb that can move is the one on top. A disabled
member drains the band with its thumbs.


## `@supports (appearance: base-select)`

select (customizable, base-select) — engine picker + options.
The old --surf-l-on-pseudo wart is GONE: unregistered engine values
inherit onto ::picker naturally, so options ink against the select's
real surface with no workaround.


## `@supports (appearance: base-select) › :where(select)`

Above `min-inline-size: 0; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`:

the chosen option is ONE line (2026-10-05): a
base-select lays its selected content out as flex text and a long
option wrapped the control to two lines; the control keeps its row
and the words clip, the picker shows them whole


## `@supports (appearance: base-select)`

- On `:where(select):where(:open)::picker(select) { transition: opacity var(--_dur) ease-out, translate var(--_dur) ease-out; }`: in, then gone at once: an anchored box that can flip closes where it stood (v3.5.51, the menu's rule)

## `:where(.c-fab-1, .c-fab-2, .c-fab-3)`

floating action buttons — glass; channel formulas → RCS off the
engine's own resolved values. Shadows stay literal black (sanctioned:
shadows are achromatic by design); the fab-3 glow is the POLE.

Above `border-radius: calc(var(--cfg-radius) * 1.25); font-weight: 650;`:

THE PILL'S CORNER follows the corners' knob (v3.5.28, "this tray should also follow a scaled radius based on the --cfg-radius … generalise to the dock"): 1.25 of it — square at 0, a full round at the roundest (22px → 27.5px, half a pill's height) — a fab's, a header group's and a dock pill's alike

Above `margin: 1.1lh;`:

NO self-positioning: the hud slot classes (.c-hud-tl … .c-hud-br) own placement;
the hud default centers a slotless child.

- On `&::before { content: ""; position: absolute; inset: -4px; }`: static hit-pad
the lift and its press are a mouse's (v3.5.23, on touch a press took translate from none to 0 0 — a transition, a promoted layer, the pill's neighbours re-rastered a fraction of a pixel off)

nothing moves on hover (2026-12-10): no lift, no press offset


## `:where(.c-fab-1, .c-fab-2, .c-fab-3):where([aria-current]:not([aria-current="false"]))`

THE CURRENT PAGE (v3.4.7; v3.5.8, Mike: "a
better looking active state with a --bg: 1; and fg: -1 … fill out the
left dock area"): a fab that is the page shown — any truthy
aria-current, the nav item's grammar — IS its fill: the whole fab at
the pole, its glyph in the pole's ink, as a current app tile is. In a
dock's pill that is the touch square's circle, the pill's own padding
an even ring round it; nothing moves and nothing grows. After the
three variants: same layer, zero specificity, source order decides.
(v3.4.7's small disc on the glyph's box and v3.5.6's gradient disc
are retired: Safari clipped the first, the second read as a clipped
square.)


## `:where(a:has(> :where(.c-fab-1, .c-fab-2, .c-fab-3)))`

Above `:where(a:has(> :where(.c-fab-1, .c-fab-2, .c-fab-3))) { display: inline-block; border-radius: calc(var(--cfg-radius) * 1.25); }`:

A LINK WRAPPING A FAB wears the pill's own shape (v3.2.2):
the focus ring is the anchor's, and a square anchor drew a square ring
around a round button — the anchor is a pill, so its ring curves too


## `:where(.c-hud) :where(.c-fab-1, .c-fab-2, .c-fab-3)`

Above `:where(.c-hud) :where(.c-fab-1, .c-fab-2, .c-fab-3) { inline-size: var(--cfg-touch); block-size: var(--cfg-touch); margin: 0; }`:

inside the hud, fabs are uniform circles; the corner-slot padding owns
the viewport offset, so the fab's own free-floating margin dies.


## `:where(.s-nav) :where(.c-fab-1, .c-fab-2, .c-fab-3)`

Above `:where(.s-nav) :where(.c-fab-1, .c-fab-2, .c-fab-3) { margin: 0; }`:

inside the navigation rail the same: the rail's own rows space the
controls — the fab's free-floating 1.1lh margin overflowed the
narrow rail and opened a gap above the theme row


## `:where(.s-main-header) :where(.c-fab-1, .c-fab-2, .c-fab-3)`

Above `:where(.s-main-header) :where(.c-fab-1, .c-fab-2, .c-fab-3) { margin: 0; }`:

in the page header (v3.5.25): a fab is a dock
control standing alone — no free-floating margin, the dock pill's ring
its edge


## `:where(.c-hud-pop)`

THE HEADER'S TRAY IS RETIRED (v3.5.45, "remove tray"): a
group of controls in the header stands loose in its row, each its own.

.c-hud-pop — a bare anchored surface rising from a hud corner fab: the
popover box is a transparent positioning frame (the card inside paints).
anchor-name / position-anchor ride inline (per-instance identity).


## `:where(.c-drawer)`

overlays — components, not layout (they paint + animate)

- On `&:where(.c-drawer-left, .c-drawer-right):where(.c-drawer-wide) { inline-size: min(92vw, 40rem); }`: v3.5.15: a side drawer that holds forms
Above `&:where(.c-drawer-left) { padding-inline-start: max(1em, env(safe-area-inset-left, 0px)); padding-block-end: max(0.75lh, env(safe-area-inset-bottom, 0px)); }`:

A DRAWER STANDS INSIDE THE DEVICE'S INSETS (v3.5.10): on the edge it hangs from it runs under the inset — a
phone on its side has its notch on a short side and its home
indicator on the long one — so its padding there is the inset
where the inset is more; nothing where a device has none (a phone
upright has no side inset, and its bottom drawer's foot is above).
A drawer's heights hold at a phone's height on its side: the side
drawers are the viewport's, the top and bottom ones at most 85% of
it (.c-drawer-grow 80%), what is long scrolling inside.


## `:where(.c-drawer:where(.c-drawer-left, .c-drawer-right)) > :where(nav)`

THE NAVIGATION IN A DRAWER (v3.5.9, Mike: "the nav
bar basically be the same as the dashboard nav bar but put in a
drawer"): a <nav> that is a side drawer's child is the navigation
rail's three parts in the drawer's box — written as the rail is,
<header> · a div · <footer>: it fills the drawer, the head and the
foot never scroll, the one child between them takes what is left and
scrolls. A side drawer's width is DECLARED, as a rail's is, so the
nav is a query container and what it holds gates on the tiers
(.v-small .v-medium .v-large) exactly as it does in the rail: one markup,
two places. A fab in it takes the rail's rule — the rows space the
controls, never the fab's free-floating margin.


## `:where(.c-modal)`

THE DIALOG, TOP-PINNED: its width is a rung of THE CONTENT
LADDER — reading (.u-content-2) by default, .u-content-1 the focused
confirm, .u-content-3 the workbench (the import wizard); the utility
classes set --_content, the geometry is the same three declarations.
Top-pinning means a growing dialog only grows downward, and a phone
keeps its lower half free for the soft keyboard.

Above `position: fixed; inset: 0 var(--cfg-dock-side) var(--cfg-dock-inset) env(safe-area-inset-left, 0px); margin: 4vh auto auto;`:

(v3.4.2) the box ends on a permanent dock: its fit-content height
stops there; the backdrop is the whole viewport's. (v3.5.10) On a
short-wide screen the dock is a column: the box ends on that, and
stands inside the device's leading inset — both nothing elsewhere.
At a phone's height on its side (375px) the box is the viewport
less its two margins, about 345px, and scrolls.


## `:where(.c-modal.c-modal-anchored)`

.c-modal.c-modal-anchored — the small dialog PINNED TO ITS SUBJECT (per Mike): a modal edit that opens beside the thing it edits. THE
LAYOUT-SHIFT DOCTRINE: whenever possible, editing must not reflow
the page — the top layer gives zero shift, the platform gives the
focus trap + an inert page (so exactly ONE edit can be open), and
Escape/light-dismiss give cancel for free. The subject wears
anchor-name, the dialog wears position-anchor (the sanctioned
inline pair — Chrome gives DIALOGS no implicit invoker anchor,
verified live: the trigger wears anchor-name and the click
stamps position-anchor before commandfor opens). Opens below the
anchor growing toward inline-START (edit triggers live at row
ends, where inline-end has no room), flipping when cramped;
min-inline-size keeps auto width from silently SHRINKING to the
cramped region instead of overflowing it — fallbacks only fire on
overflow. Without a resolvable anchor it degrades to the normal
top-pinned modal.

- On `&:where(:not(:is([open], :popover-open))) { transition: none; }`: it closes where it stood (v3.5.51): the menu's rule, below

## `:where(dialog.c-drawer, dialog.c-modal)`

backdrops — literal black scrim: SANCTIONED (scrims/shadows are
achromatic by design, like the fab shadows)


## `:where(dialog.u-glass)::backdrop`

glass dialogs: the FROST lives on ::backdrop — backdrop-filter on a
top-layer panel does not reliably sample the page beneath it, but on
::backdrop it does. The panel keeps .u-glass's translucent engine
surface; the backdrop supplies the blur and a lighter scrim.

Above `background: oklch(0% 0 0 / 0.35);`:

NO page blur (a blurred background reads as the app breaking,
not as modality). A plain light scrim separates; the PANEL keeps its
own frost (that blur samples only what's directly behind the panel).


## `:where(.c-menu)`

- On `position-visibility: always;`: an open menu never follows its anchor into hiding
- On `& > :where(li) { display: contents; }`: a <menu> written with <li>s: the item adds no box, its control is the row
Above `&:where(:has(select)) { --menu-min: 36ch; }`:

A MENU HOLDS ITS WIDTH (v3.5.54): --menu-min is its
floor, the knob a page sets for a menu that needs more; a select
is as wide as its choice (base-select), so a menu of selects starts
wider and does not breathe with every pick

Above `&:where(:popover-open) { transition: opacity var(--_dur) ease-out, translate var(--_dur) ease-out; }`:

AN ANCHORED BOX CLOSES WHERE IT STOOD (v3.5.51, an
iPhone: the More menu at the screen's right edge opened in place and
closed hanging off that edge). It rises in and is gone at once: the
transition is the open state's alone. Open near an edge, the box
stands in a fallback (flip-inline here). Nothing about its position
changes on close, but the exit holds a display: none box on screen
for its frames and the fallback must be found again for them:
Chromium keeps it (measured at 402px), WebKit's resolver answers an
animation frame without trying fallbacks (as its source reads, not
run), and on iOS the exit stood at the unflipped place. With no exit
there is no frame to misplace. The same holds for every anchored box
that can flip (.c-modal.c-modal-anchored, the select's picker); a .c-pocket
never flips and keeps its slide.

Above `&:where(:not(:popover-open)) { display: none; }`:

display: none is LOAD-BEARING: the unconditional flex above
out-ranks the UA's closed-popover display:none, and opacity alone
leaves the hidden menu's buttons in the TAB ORDER.


## `@supports (top: anchor(bottom))`

A MENU OPENS DOWN, TOWARD THE MIDDLE (v3.5.54): below
its opener, from the opener's start edge onward — or, where the other
side has more room, back from its end edge; so an opener in the right
half of the page opens leftward and one in the left half rightward. It
goes up only where there is no room below.


## `:where(.c-pocket)`

.c-pocket (v3.5.41; a word of the engine since v3.5.43) — a popover that slides
out of its opener's edge whole: translate and clip-path are both read
off one animated number, --_slide, so the cut stays on the opener's
edge on every frame and nothing inside resizes (v3.5.49, two transitions, one composited and one painted, drifted apart on a
phone and the pocket's foot left its opener). The
side is declared (the opener's foot, or .c-pocket-top .c-pocket-left .c-pocket-right) and never
flips: a fallback can move the box but not turn its slide. It is at
least the opener's width (its height, out of a side).

- On `position: fixed; inset: auto; margin: 0.2lh; padding: 0; list-style: none;`: a slot of its own, a step off the opener: a straight cut never meets the opener's corners (v3.5.42)
Above `& > :where(li) { display: contents; }`:

a pocket of tiles (v3.5.43): a .c-nav-icon in a pocket is a touch square tall and the pocket's width, its word one line under its glyph — the dock's tile with its name shown (v3.5.44)

Above `& > :where(li) { display: contents; }`:

a <menu class="pocket"> written with <li>s: the item adds no box


## `:where(.c-toast)`

toast — THE NOTIFICATION CARD, ONE SHAPE (the toast contract, 2026-10-05).
The markup is the whole vocabulary and this rule lays it out by
nesting:
  <div class="toast card glass {tone}" data-ui-state="unread|read|leaving">
    <header> glyph · <strong>title · <menu>verbs </header>   one line at rest
    <progress>                                                 optional, the row's bar
    <section> the words · the verb · the age </section>       the fold
  </div>
The header's [aria-expanded] (a button in the menu, the SERVER's
word) opens the fold; the host's ONE state word, stamped by the
server, paints the dot (unread), quiets (read) or plays the exit
(leaving). No other class, no other hook. The preview is small: one
type step down, 20rem. The choreography stands: IN — the
box grows, then the slide; OUT — the slide, then the collapse, then
display none (allow-discrete); the server renders a put-away card
as leaving for a grace window so the morph never cuts the exit.

- On `--glass-alpha: 0.75;`: a toast shows what is behind it, a little (Mike 2026-10-05: 0.88 read opaque over a dark map; 0.65 too thin)
- On `& + :where(.c-toast) { margin-block-start: 0.25lh; }`: the pile's spacing rides the cards, so a leaving card's whole footprint collapses
Above `& > :where(section) {`:

THE FOLD: closed it is not a flex item; open it grows from 0


## `:where(.c-toast) › &:where(:has(> header [aria-expanded="true"]))`

- On `& > :where(header) > :where(strong) { white-space: normal; overflow: visible; }`: an opened card shows its whole title

## `:where(.c-toast)`

Above `&:where([data-ui-state="unread"]) > :where(header)::after {`:

THE UNREAD DOT: a pseudo of the header, the state word its only switch

- On `&:where([data-ui-state="read"]) { --fg: -0.6; }`: quiet ink; never opacity on glass
Above `&:where([data-ui-state="leaving"]) {`:

OUT: the slide first, the collapse second, then gone


## `:where(.c-prelines)`

Above `:where(.c-prelines) { white-space: pre-line; overflow-wrap: anywhere; }`:

.c-prelines — multi-line producer text (the pipeline's per-table
lines) keeps its newlines wherever it renders (drawer, toast).


## (section)

- On `:where(.c-prelines) { white-space: pre-line; overflow-wrap: anywhere; }`: a person's text: a long token wraps instead of widening its card

## `:where(copy-button) :where(span:not([hidden]))`

Above `:where(copy-button) :where(span:not([hidden])) { display: contents; }`:

copy-button: the glyph wrappers dissolve into the icon
button's own layout; the [hidden] one stays gone (UA default).


## `:where(.c-modal:has(> .l-column > .u-grow.u-scroll-y))`

Above `:where(.c-modal:has(> .l-column > .u-grow.u-scroll-y)) { flex-direction: column; overflow: hidden; }`:

THE SCROLLING MODAL (v3.2.9): a modal whose column
holds a .u-grow.u-scroll-y is a column FRAME — whatever stands before the
scroller (the head, a site line) and after it (the foot's verbs) stays
put, and the scroller alone scrolls. The tabbed modal (2026-09-24) is the first case: its panel wears .u-grow.u-scroll-y. The
sticky-foot-over-a-glass-surface recipe this replaces let rows show
through the verbs.

Above `:where(.c-modal:has(> .l-column > .u-grow.u-scroll-y)) { flex-direction: column; overflow: hidden; }`:

the frame holds while it CLOSES too: display
is held by the discrete transition after [open] drops, so only
display may depend on [open] — a direction that dropped with it
flipped the fading dialog to a row and its content went skinny
mid-fade


## `:where(dialog[aria-busy="true"])`

Above `:where(dialog[aria-busy="true"]) { cursor: wait; }`:

THE BUSY DIALOG: while a dialog's work runs on the server
(aria-busy stamped from the record), its form sleeps under the wait
cursor and the stacked <progress> speaks; the close stays live.
State rides ARIA, never a class.


## `:where(.c-hud) > :where(.c-hud-br.c-toasts)`

Above `:where(.c-hud) > :where(.c-hud-br.c-toasts) { --gap: 0; max-block-size: 100%; overflow: hidden auto; scrollbar-gutter: stable; }`:

THE TOAST STACK's clearance is shell composition: the bottom-right
corner also hosts the fab cluster, so the toast column floats above
it. Gap is zeroed because spacing rides the toasts' own sibling
margins (the engine collapses a leaving card's whole footprint, so
the stack glides shut). scrollbar-gutter stable: the pile's
scrollbar appearing or leaving must not shift the cards' width.
(overflow-x hidden, not auto: a card sliding past the edge is
scrollable overflow, and a scroll container with overflow-y alone
grows a horizontal scrollbar for the slide.) The pile's bottom
clearance lives in the utility layer beside the slot padding it
must out-rank.


## `:where(.c-hud) > :where(.c-hud-br.c-toasts) > :where(.l-row)`

Above `:where(.c-hud) > :where(.c-hud-br.c-toasts) > :where(.l-row) { margin-block-end: 0.25lh; }`:

the Dismiss-all row heads the pile at the toasts' own spacing


## `:where(.c-menu, .c-menu > li) > :where(.l-row)`

Above `:where(.c-menu, .c-menu > li) > :where(.l-row) { min-block-size: 1.7lh; padding: 0 0.8em; align-items: center; }`:

a menu's COMPOSED rows: direct button/a rows already carry the
engine's .c-menu recipe; these cover the rows it doesn't know — a
stepper, a cluster of toggles, a list of saved items.


## `:where(.c-menu, .c-menu > li) > :where(fieldset)`

Above `:where(.c-menu, .c-menu > li) > :where(fieldset) { margin: 0.15lh 0.8em; max-inline-size: 20rem; }`:

the menu's SECTIONS are fieldsets: the engine's own field-group
recipe gives each a quiet full-width legend; they just need the
menu's side rhythm.


## `:where(.c-chart)`

Above `:where(.c-chart) { position: relative; }`:

chart chrome: title top-left, the legend as a column top-right —
both overlaid in margin space the SVG reserves. (The color plane
needs NO rules here — pure engine composition, deliberately.)


## `:where(.c-tabs-underline) :where(.c-tabs-underline-toggles)`

Above `:where(.c-tabs-underline) :where(.c-tabs-underline-toggles) { margin-inline-start: auto; align-self: center; }`:

composable scopes sit right in the tab row, centered on
the underline band


## `:where(.c-rail-head)`

Above `:where(.c-rail-head) { --type: -2; --fg: -0.55; text-transform: uppercase; letter-spacing: 0.08em; padding: 0.4lh 0.5em 0.1lh; }`:

rail mini section header: small caps, recessed ink, breathing room
above — groups a folded rail section without competing with its
links.


## `:where(.c-stub-slot)`

Above `:where(.c-stub-slot) { min-block-size: 9lh; border: 1px dashed var(--border); border-radius: var(--cfg-radius); display: grid; place-items: center; --fg: -0.55; --type: -1; }`:

.c-stub-slot — a DESIGNED placeholder: a card region that names the
chart/surface that will live there. Dashed, so "planned" reads the
same everywhere.


## `:where(.c-drawer-grow)`

Above `:where(.c-drawer-grow) { block-size: auto; max-block-size: 80svh; overflow: hidden; }`:

.c-drawer-grow — a drawer that GROWS with its feed to 80% of the
viewport, then scrolls, overriding the engine drawer's fixed
height. It is a column whose HEAD stays put and whose .u-grow.u-scroll-y
child does the scrolling.


## (section)

- On `:where(.c-drawer-grow[open]), :where(.c-drawer-grow:popover-open) { display: flex; flex-direction: column; }`: the UA keeps the closed dialog display: none; a popover drawer is open by :popover-open

## `:where(.c-drawer-grow, .c-menu) > :where(.l-column:has(> .u-grow.u-scroll-y))`

Above `:where(.c-drawer-grow, .c-menu) > :where(.l-column:has(> .u-grow.u-scroll-y)) { flex: 1 1 auto; min-block-size: 0; }`:

a long list inside a growing drawer or a menu scrolls in its own column, the surface held to 80svh


## `:where(.l-areas) > :where(.c-card)`

Mike, 2026-11-12: "the cards really only apply to the content that
sits in the s-main area"; "the cards really should all be container
sized, for a predictable fill, and then a card that can nicely scale
larger or smaller should be the place that is an auto filling card.
The card provides the block chrome and the container sizing (and
optional action buttons and other various chrome elements)".
A .c-card that is an .l-areas' CHILD is that card — a toast, a tile, a
panel anywhere else is a .c-card as it always was. It is a SIZE
CONTAINER that takes exactly what its area hands it, so its fill is
known before its content is; what it holds (a blk, a table, a chart)
does its content alone and measures the card — cqi and cqb, ch, the
tiers (.v-small .v-medium .v-large) — never the viewport. One flex column:
  header   an hgroup (the title on ONE line, ending in an ellipsis —
           step 0 at a heading's weight, a step over the body and
           under a page's h3, v3.4.5; a small beside it — the
           qualifier) and then its actions, at the end of the line:
           plain buttons, at most two, the rest behind one menu. A
           card named outright (aria-label) whose header is its
           actions alone — no hgroup — has NO TITLE: at every width
           the header takes no line and lies over the top end
           corner (v3.4.5, below), the body the whole card (a map
           under its Edit); a card with nothing to act on drops the
           header
  nav      optional: a tab strip; it keeps its line
  (body)   the ONE other child: it takes what is left and scrolls
           there. A figure is fitted to it instead (its svg fills
           it); a dl is pairs, as many a line as --pair (18ch) fits
  footer   optional: totals, a pager, a form's verbs; its line
A dialog a card holds is none of these and is left alone.


## `:where(.l-areas) > :where(.c-card) › & > :where(header)`

- On `& :where(h2, h3, h4) { --type: 0; font-weight: 600; margin: 0; flex: 0 1 auto; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }`: h4's step and weight (v3.4.5, "every card that keeps a title should be a smaller title")
- On `& > :where(button, a, .c-btn) { flex: none; --type: -2; }`: an action is small: the header stays about a line

## `:where(.l-areas) > :where(.c-card[aria-label]:not(:has(> header > hgroup)):has(> figure, > :not(header, nav, footer, dialog) > figure:only-child))`

Above `:where(.l-areas) > :where(.c-card[aria-label]:not(:has(> header > hgroup)):has(> figure, > :not(header, nav, footer, dialog) > figure:only-child)) { padding: 0; }`:

THE ACTIONS LIE OVER A CARD THAT SHOWS NO TITLE — a card named
outright whose header is its actions alone, at every width (v3.4.5), and every card named outright on the small map
(below). The header takes no line: it lies over the card's top end
corner, and its actions are GLASS — a glyph in a round, its word gone,
its touch target wider than it looks (at every width since v3.5.1). The rest of the card keeps that corner clear: what
follows the header is padded at its inline end by --_corner, one
action's room or two's — the one length a part reads to stay clear of
the actions (a picture's caption does, below). The small map says the
same rule again, as it must: a selector cannot ask the frame's width.
A PICTURE BLEEDS (v3.5.1, Mike: "Remove padding
inbetween map and the card here"): a card named outright whose body
is a figure — the figure itself, or a block that holds that figure
alone — and which shows no title IS that picture: the card drops its
padding, the figure runs to its edges and the card's radius clips it,
the actions lie over it, and the figure is not padded for them — the
words it holds (its figcaption) keep clear of the corner by --_corner
instead. Named outright is the card's statement that its content
makes its title obvious, a map, a photo; a chart says what it counts
in its title (aria-labelledby) and keeps the card's inset, and a card
with a shown title keeps its inset under that title.


## `:where(.l-areas) > :where(.c-card:has(> :not(header, .u-scroll-x, .u-scroll-y):last-child > table:only-child):not(:has(> :not(header) ~ :not(header))))`

A LONE TABLE BLEEDS (v3.5.33, Mike: "a singular element
should just go to the extents of its area … you want to always avoid a
border element then containing a border element"): a card whose body is
one table in a plain holder — under its header or alone — IS that
table's frame: no padding at the sides or under it, the holder scrolls
it; a shown title keeps the card's inset for itself, and a card named
outright with no title drops the top too. A holder that is a
.u-scroll-x/.u-scroll-y draws the table's own frame (the scroller rule) and
so is not this card's.


## `:where(.l-areas) > :where(.c-card[aria-label]) > :where(header:not(:has(> hgroup)))`

- On `position: absolute; inset-block-start: 0.2lh; inset-inline-end: 0.35em; z-index: 3; gap: 0.3em;`: over a table's sticky head (2)

## `:where(.l-areas) > :where(.c-card[aria-label]) > :where(header:not(:has(> hgroup))) › & > :where(button, a, .c-btn)`

- On `&::after { content: ""; position: absolute; inset: -0.45lh; }`: the touch target

## `@container areas (width < 576px)`

THE SMALL MAP — A HEADER TAKES NO LINE (Mike, 2026-11-12: "on mobile
a good space saver is to just remove the card titles (most of them
are actually obvious) and the edit button can be a glass button
overlay; or if you want to keep the titles then at least make them
drastically smaller and put them in like all caps type -2 --fg:1").
Asked of the FRAME (the container named areas), at the width its
small map is chosen at — never of a card, never by a class on one.
The card's own NAME decides, and it is ARIA's word, not a new one:
· a card named outright (aria-label) has a title its content makes
  obvious: the title is not shown — the name stays for a reader —
  and the card shows no title, so its actions lie over it as above
  (the same rule, said for every card named outright): glass in its
  top end corner, the rest of the card clear of it, a picture to its
  edges;
· a card named BY ITS TITLE (aria-labelledby — or not named at all)
  says something its content does not: the title stays, as the
  label — capitals, step −2, in the hue (--fg: 1) — on one tight
  line with its qualifier and its actions, quiet.


## `@container areas (width < 576px) › :where(.l-areas) > :where(.c-card:not([aria-label])) > :where(header)`

- On `& :where(h2, h3, h4) { --type: -2; --fg: 1; text-transform: uppercase; letter-spacing: 0.06em; font-weight: inherit; }`: the label's own weight, as the lined look's

## (section)

- On `@layer block {`: moved here from utility and exception, last in block so it still beats the component recipes (C5: one prefix, one layer)

## `:where(.c-oneline)`

Above `:where(.c-oneline) { flex-wrap: nowrap; }`:

.c-oneline — a row that must not wrap (header clusters, icon pairs).
Composition class: replaces inline flex-wrap styles.


## `:where(.c-oneline) > :where(form, [role="form"])`

a form composed into a one-line row is inline machinery too (with .l-row's, in composition)


## `:where(.c-hud) > :where(.c-hud-tl)`

Above `:where(.c-hud) > :where(.c-hud-tl) { place-self: start start }`:

hud slots — promoted past components so .c-hud-cr etc. override a
component's own place-self (the fab default is end/end).


## `:where(.c-hud.v-mobile) > :where(.c-hud-bc)`

Above `:where(.c-hud.v-mobile) > :where(.c-hud-bc) { margin-block-end: calc(1.15rlh + var(--cfg-touch) / 2); translate: 0 50%; }`:

THE DOCK'S HANDLE RIDES AT THE PILLS' HEIGHT (v3.1.16, "a little difficult to hit on the bottom of the screen"): the centre
slot of a mobile hud sits on the corner pills' middle — their margin
and padding in the root's lines and half a fab, --cfg-touch (v3.4.3; v3.2.4, a
handle at --type -2 measured its own smaller lh and sat low), its own
centre on that line


## `:where(.c-hud) > :where(.c-hud-tl, .c-hud-tr, .c-hud-bl, .c-hud-br):where(.l-row, .l-column)`

Above `:where(.c-hud) > :where(.c-hud-tl, .c-hud-tr, .c-hud-bl, .c-hud-br):where(.l-row, .l-column) { padding: 1lh; gap: var(--gap, 0.5lh); }`:

a corner slot used as a STACK of hud triggers: breathing room from the
viewport edge, tight rhythm between members, members hug the corner.
THE STACK IS A .l-row OR A .l-column (v3.2.14): the slot
word alone only PLACES — a lone member wearing it (a tag, an icon
button) keeps its own padding; the gutter and the rhythm belong to
the slot that holds members.


## `:where(.c-hud) > :where(.c-hud-bl, .c-hud-br):where(.u-glass)`

Above `:where(.c-hud) > :where(.c-hud-bl, .c-hud-br):where(.u-glass) { margin: 1lh; padding: 0.15lh 0.35em; gap: 0.25em; border-radius: calc(var(--cfg-radius) * 1.25); border: 1px solid var(--border); box-sh`:

THE DOCK (v3.1.8, after iOS Calendar's bar): a GLASS
corner slot is a PILL — the gutter becomes its margin, the pill wears
the padding, the full radius and the quiet edge; its buttons are
hud fabs, bare glyphs at rest on the glass. A hud wearing
data-ui-state="away" slides its bottom slots down past the edge — a
translate, nothing reflows — and a .c-hud-cr fab is the handle that stays.
The installed app's permanent dock stands the same pills in its row
(v3.5.4, in the visibility layer). The pill is its members' glass: a
member takes no backdrop of its own — a fab's blur inside the pill's
drew a disc of the pill alone round every glyph wherever what lay
behind the pill was not its own colour (v3.5.4).

Above `& > :where(.c-avatar) { --type: 1; position: relative; margin-inline: max(0px, calc((var(--cfg-touch) - var(--_control-h)) / 2));`:

AN AVATAR IN THE PILL (v3.5.6, "use this for the
avatar on the dock … from the user avatar on the side bar") is the
rail's own account button, a step up; it keeps its chip and takes a
fab's place in the row — the touch square is its width in the rhythm
and its hit area


## `@media (width < 360px)`

Above `@media (width < 360px) { :where(.c-hud) > :where(.c-hud-bl, .c-hud-br):where(.u-glass) { margin-inline: 0.5lh; gap: 0; } }`:

two three-control pills on the narrowest phone (v3.5.23, 341px asked of 320) give up half their margin and their gap


## `:where(.s-app:has(> .c-hud.v-mobile:not([data-ui-state="away"]))) ~ :where(.c-hud) > :where(.c-hud-br.c-toasts)`

Above `:where(.s-app:has(> .c-hud.v-mobile:not([data-ui-state="away"]))) ~ :where(.c-hud) > :where(.c-hud-br.c-toasts) { padding-block-end: 4lh; }`:

THE TOAST PILE'S CLEARANCE (2026-09-24): above the fab
cluster where a phone hud is on, above the dock where a main footer
is — HERE, in the slot's own layer: the components-layer copy had
lost to this padding for as long as it existed


## `:where(.c-card) :where(table)`

FRAME-IN-FRAME, table edition (moved from components, it
lived there as a DEAD rule: the table recipe sits later in that
layer and out-ordered it at zero specificity, which is exactly the
"weird borders" a card-hosted table showed): the card owns the
frame; a table inside one keeps only its two vibrant rules.


## `:where(.c-menu, .c-menu > li) > :where(button, a)`

.c-menu plumbing — must out-rank the button paint in components.
⚠ display/align/padding are set HERE, not assumed: a bare <a> row has no
button recipe behind it, and without flex its icon and label stack.

Above `flex-direction: row; inline-size: auto; block-size: auto;`:

a menu row is a ROW whatever its anatomy: svg + small
inside would otherwise match the DOCK recipe above (icon-over-
caption, fixed box) — this later declaration reclaims it.


## `:where(.c-menu, .c-menu > li) > :where(button, a):where([aria-current="page"], [aria-pressed="true"], [aria-selected="true"])`

current/selected row — same grammar as .c-nav-item: state rides ARIA,
and aria-selected joins it (per Mike: the correct key for a
listbox's chosen row — generalized here like .c-tabs already does).
A highlighted option is [role="option"][aria-selected="true"] (@layer state).


## `:where(.c-menu) :where(mark)`

Above `:where(.c-menu) :where(mark) { background: transparent; --fg: 1; }`:

match highlight in menu rows (per Mike: "subtle professional
— just --fg: 1"): the matched substring in chromatic ink, nothing
else — no background, no bold, no hue shift (the palette's louder
mark stays its own).

Above `:where(.c-menu) :where(mark) { background: transparent; --fg: 1; }`:

NO color property here: the core pipeline computes ink from --fg —
an explicit color would override it (the palette's mark knows).


## `:where(.c-menu, .c-menu > li) > :where(div[role="option"])`

group-pick rows: a menu row that is a DIV holding two
buttons — the pick (grows, reads as the row) and the delete glyph
at the end. Same height, hover and selected paint as a button row;
the row's own buttons drop the button recipe. A disabled delete
(the group is in use) stays visible, dimmed.

Above `& > :where([data-gp-rename]) { flex: 1 1 auto; min-inline-size: 0; inline-size: auto; min-block-size: 0; padding-block: 0.1em; margin-block: 0.15lh; }`:

edit mode (rev 2): the row's own name input, in flow where the
name was; the save check beside it. The rocket toggles hidden.

- On `&:where([hidden]) { display: none; }`: the rocket filters by the hidden attribute; a declared display must not out-rank it

## `:where(.c-hud:has(> .c-toasts))`

Above `:where(.c-hud:has(> .c-toasts)) { view-transition-name: none; }`:

the TOASTS hud is a second not-.mobile .c-hud on desktop — two rendered
boxes on one name = Chrome skips EVERY transition (a law
nearly re-tripped once: the collision arms whenever a toast is
unseen). Toast content differs per page anyway — it rides the root
cross-blur, never a lifted group.
