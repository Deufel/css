# styles.css · @layer utility

Every comment that was in `styles.css` inside `@layer utility`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

- On `@layer utility {`: moved here from base and block (C5: one prefix, one layer)

## `:where(.u-scroll-x, .u-scroll-y)`

scrollbars on the scrolling utilities (the elements' own are in base, the regions' in core.shell)


## `:where(.u-vr)`

Above `:where(.u-vr) { border-inline-start: 0.5px solid var(--border); padding-inline-start: 0.5em; }`:

.u-vr — THE VERTICAL RULE (Mike 2026-10-07): hr's line
stood on end, on the inline-start edge of the element that begins a
new column — a grid area, a flex item — so the seam rides the
content and needs no track of its own. hr's ink, hr's weight.


## `:where(.u-est)`

Above `:where(.u-est) { font-style: italic; }`:

semantic encoding (see semantic-encoding.md)
Two independent axes: color = valence, typography = certainty/time.

Above `:where(.u-est) { font-style: italic; }`:

certainty: an estimate/projection reads as "not yet real".


## `:where(.u-past)`

Above `:where(.u-past) { --fg: -0.55; }`:

time: a past period is quieted ink — legible, clearly behind. Hue is
untouched, so a past delta keeps its valence colour.


## `:where(.u-num)`

valence for NUMBERS — a self-contained formatting family, separate from
the .u-suc/.u-dgr hue-LOCK helpers (those pin hue for buttons/graphs and are
a different concern). These set a high-chroma --fg toward a stated hue,
so the ink itself reads green/red. The author picks the class from
trend × polarity (a falling cost is favorable → .u-num-good). The number
the delta annotates stays plain ink; only the delta gets a class.

.u-num — a numeric cluster (value + unit + delta) that reads as one unit:
never wraps, digits align in columns (tabular) and stand on the line
(lining: old-style figures never line up in a column), delta rides the
baseline. Lining is stated since v5, when .u-num moved from base to
utility and so began to beat the Tufte table's own lining figures.


## `:where(.u-number)`

Above `:where(.u-number) { display: inline-block; font-family: var(--cfg-font-mono); font-variant-numeric: tabular-nums; min-inline-size: calc(var(--digits, 3) * 1ch); text-align: end; white-space: nowrap; }`:

.u-number — a live numeric readout: mono, tabular, right-aligned, a fixed
width of --digits characters (default 3). A value that changes never
moves its neighbours. NOTHING SHIFTS is a law of the engine: a count,
a clock, a slider's value wears .u-number. (2026-09-29)


## `:where(.u-scroll-x, .u-scroll-y):where(:has(> table))`

the table FRAME (per Mike): border + radius live on
the SCROLL CONTAINER — the table's own frame scrolled away with its
content. Generic: any table directly inside a scroll box is framed
by it; tables outside scrollers keep their own border. The
"this extends" signal is the scrollbar itself, brightened, and THE
SCROLL FADE (utility), which cuts the edges from the padding box and
leaves this frame whole.

THE SCROLLER PAINTS THE SURFACE (v3.2.1): a table's own
--_bg is opaque and sat over the roster's scroll fade (below) — the
root cause of a fade that never showed; inside a scroller the table
is transparent and the frame's surface shows through its rows

the table inside drops its own frame: that rule lives in the table's
own rule below (&:where(:is(.u-scroll-x, .u-scroll-y) > *))


## `:where(.u-suc)`

Above `:where(.u-suc) { --hue-lock: var(--cfg-hue-suc); --_sem-ink: 1 }`:

(.active is retired: a highlighted option is [role="option"][aria-selected="true"], in @layer state)

Above `:where(.u-suc) { --hue-lock: var(--cfg-hue-suc); --_sem-ink: 1 }`:

semantic hue helpers — lock hue + flag components to commit ink


## `:where(.u-bw)`

Above `:where(.u-bw) { --chroma: 0; }`:

black & white — the one mono mechanism


## `:where(.u-glass)`

frosted surface — the engine's own resolved surface, translucent,
over a backdrop blur. Publishes like .u-bg. Knobs: --glass-alpha
(0.65 — a dialog over its dimmed backdrop) · --glass-blur (0.5lh).
Needs content BEHIND it to read as glass. TWO RULES (2026-10-05,
toasts over a map unreadable): an overlay that must read
over ANYTHING — a hud card — raises --glass-alpha (0.88; a toast wears
0.75 and shows a little of what is behind it); and quiet is INK (--fg), never opacity on the card —
opacity multiplies into the glass and the words go with it.

Above `background-color: color-mix(in oklch,`:

alpha via color-mix-with-transparent: PLAIN substitution of --_bg,
the one consumption pattern the engine promises (RCS re-parsing of
the unregistered intermediate is not promised and was the failure).


## `:where(.u-no-select)`

Above `:where(.u-no-select) { user-select: none; -webkit-user-select: none; }`:

.u-no-select — text nobody copies (v3.5.16): a label
under an icon, a caption on a control. A long press or a drag on a
touch device does not start a selection in it.


## `:where(.u-start)`

Above `:where(.u-start) { align-items: start; }`:

.u-start — a composition whose items align to the block start (an icon
beside multi-line text). Replaces inline align-items.


## `:where(.u-grow)`

Above `:where(.u-grow) { flex: 1 1 auto; min-block-size: 0; }`:

.u-grow — the block-axis complement to .u-fill: take the leftover space
in a flex chain AND stay shrinkable (min-block-size: 0 defeats the
auto-min). Chain it from a region's child down to a .u-scroll-y and
the INNER surface becomes the scroller instead of the region.


## `:where(.u-far)`

Above `:where(.u-far) { margin-inline-start: auto; }`:

.u-far — the member pushed to the far end of its row (v3.1.11): the trash tab at the end of a tab row, a verb at the right of
a head. One declaration, where the toast's menu, the combo-box's
clear and the list's tag each spelled it on their own.


## `:where(.u-container)`

Above `:where(.u-container) { container-type: inline-size; }`:

.u-container — the generic self-measuring wrapper: content inside it
gates on ITS width (cards in a grid, widgets in a flank).


## `:where(.u-scroll-x)`

Above `:where(.u-scroll-x) { overflow-x: auto; overscroll-behavior-inline: none; min-inline-size: 0; }`:

scroll viewports — the axis scrolls; pair with a constrained size (a
flex/grid track, a max-block-size, etc.) since something must bound the
box for it to scroll. min-*-size:0 defeats the flex/grid auto-min so it
can shrink-and-scroll inside a parent.
THE BOX STOPS AT ITS EDGE (v3.2.17, the owner on an
iPhone, a table's box rubber-banding): overscroll-behavior none on the
axis the box scrolls, and on that axis only — at the end of its travel
it neither bounces nor hands the scroll on to the page. `contain` kept
iOS's local bounce, and as a shorthand it claimed both axes: a scroll
container ends the chain on every axis it claims, scrollable or not
(measured in Chromium), so a page's vertical scroll stopped dead over
every .u-scroll-x table. Claiming the one axis frees the other. A
.u-scroll-y that fits still ends the chain, as contain did — it lives
where nothing round it scrolls (a filling page's block, a dialog's
body).


## `@supports (animation-timeline: scroll())`

THE SCROLL FADE (v3.5.19; every scroller's since
v3.5.54) — "more this way": a scroller's content fades
out at an edge exactly while something hides beyond it, on each axis
it scrolls and at no other edge. No word: every scroller of the engine
wears it — .u-scroll-x .u-scroll-y .l-track .c-table-scroll pre, a card's body,
the reading section, a rail's middle — and
.u-fade puts it on a block's own scroller. ONE MECHANISM, a mask on the
scroller itself: an edge's number runs 0 → 1 over the first (or back
over the last) --fade of the scroller's own travel on that axis, and a
scroller that does not overflow on an axis has no active timeline
there, so no fade. The mask is the box less those edges, cut from the
padding box alone: nothing joins the layout (any display, any number
of children) and a border stays whole. Under a pinned table head the
start edge does not fade. The content fades into whatever lies under
the scroller; a scroller that paints a surface of its own fades that
too, so a REGION never wears it — a
region paints the shell's surface, and its scrolling child fades (the
navigation rail's middle; a tab strip in the subheader). Where scroll
timelines are missing nothing fades.
--fade is the reach. (v3.5.19's two veils painted --_surf over a
one-child grid.)


## `@supports (animation-timeline: scroll()) › :where(.u-scroll-x, .u-scroll-y, .l-track, .c-table-scroll, pre, .u-fade, .s-app > .s-main:not(.u-scroll-y) > section:not(.u-owns-scroll), .l-areas > .c-card > :not(header, nav, footer, dialog, figure, :has(> figure:only-child)), .s-nav > header + :not(footer), .c-drawer > nav > header + :not(footer), .l-hero > :is(.l-hero-left, .l-hero-main, .l-hero-right)):where(:not(.s-app > *))`

- On `mask-composite: exclude, add;`: the two edge bands, joined, cut out of the whole box
Above `&:where(:has(> table > thead)) { animation-name: fade-inline-start, fade-inline-end, none, fade-block-end; }`:

a pinned table head is its start edge's own sign — the rows go under
it — and no blur lies under it


## `:where(.u-latex)`

.u-latex — text set the way LaTeX sets it: justified, hyphenated
(it needs a lang="" on the page or an ancestor to know the words),
with the hyphen held off short words and short fragments, in a
book serif. Meant for prose on an .s-sheet, fine anywhere.


## `:where(.u-stress)`

Above `:where(.u-stress) { resize: both; overflow: auto; min-inline-size: 14rem; }`:

.u-stress — the lab's resize handle (per Mike: "give each
form a resize so we can stress test"). Drag the corner; the
specimen reflows at any width — and any height since the blocks
(a block answers its height too). A LAB utility — product
surfaces size by composition, not by handles.


## `:where(.u-content-1)`

Above `:where(.u-content-1) { --_content: var(--cfg-content-1); }`:

.u-content-1 · .u-content-2 · .u-content-3 — a surface centred at a rung of
THE CONTENT LADDER (the tokens in theme; 2026-10-01, replacing
.measure + --measure, which said the word twice): the class names the
rung, the rule is one for all three. It fills anything narrower. The
dialog wears the same words — .c-modal reads --_content with rung 2 as
its default, so a confirm is a .c-modal.u-content-1 and a workbench a
.c-modal.u-content-3; one ladder, two kinds of surface. Rosters take no
rung: they fill the canvas.


## `:where(.u-center)`

Above `:where(.u-center) { text-align: center; }`:

(.type-flow is RETIRED, --type inherits natively now; the
class was the opt-in workaround and its utility-layer rule squashed
component-set steps, which the native cascade respects.)


## (section)

- On `:where(.u-center) > :where(svg) { margin-inline: auto; }`: a declared-box glyph centres like the text beside it

## `:where(.u-print)`

Above `:where(.u-print) { display: none; }`:

.u-print — the sheet's own line (v3.5.17): what a screen
says in its chrome — a date's days, its place — said once on paper.


## (section)

("active" lives in the skin layer — a standing STATE must outrank the
shipped variants, and utility sits below skin in the layer order, so
.x-bare's --bg: 0 was eating the state's --bg: 1.)


## `:where(span[data-ui-state="on"]:has(> svg:only-child))`

data-ui-state, generalized past tags (per Mike)
The on-ring recipe (border + inset focus ring) needs a BOX; a bare
icon holder — a span whose whole content is one svg — can't wear it.
"on" commits full-chroma ink instead (the engine's own emphasis
grammar); "off" keeps the standard grayscale quiet from above.
