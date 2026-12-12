# styles.css — the engine, the blocks, the charts

**Before you change anything, read `notes/`.** The stylesheets carry no
comments: the reasoning behind every rule (history, decisions, gotchas,
measurements) lives in `notes/`, one file per layer in `notes/styles/`, each
note under its selector, so `grep -rn <class> notes/` finds it. Keep it
true: when you change a rule, update its note; when you learn why something
is the way it is, write it there. You may reorganise `notes/` freely
(`notes/README.md`). Never put comments back in a stylesheet.

The website is `docs/` (GitHub Pages serves it as is): pages are built from
`docs/src/` by `node tools/docs.mjs`, which also copies `styles.css` and
`highlight.js` in and writes `docs/llms.txt`. A class no page explains needs
a line in `docs/src/classes.txt`. Before you push, run:

    node tools/check.mjs styles.css docs/marketing.css docs/docs.css
    node tools/docs.mjs --check
    node tools/sync.mjs

A rule that must break a law is listed in `tools/law-exceptions.txt`
(file, layer, full selector, code) and explained in `notes/conflicts.md`.

styles.css is a small design **engine**, not a component library. You style
semantic HTML (button, table, form), compose a handful of layout classes,
and theme everything by setting a few inherited custom properties. There
are no variant classes. A button is a button; its look comes from the
`--fg`/`--hue`/`--bg` it inherits. The source is the `Deufel/css` repo
(`styles.css`, `email.css`, AGENTS.md — this text — and a README); a
product commits a copy (for example `static/styles.css`) and owns it
from then on.

## ONE file, one spine

Eleven layers, declared once; the layer order IS the cascade (the
unlayered position makes the file's twelfth):

    @layer reset,
           core.color, core.type, core.shell,               /* the three cores — orthogonal */
           theme, base,                                      /* ALL config · bare-element defaults */
           composition, block, utility,                      /* layout primitives · components · the closed helper list */
           exception, visibility;                            /* variants, states, modes · the display gates, LAST */

- `core.color` surfaces and ink as positions on a three-anchor walk;
  `core.type` the type scale IS the spacing system (lh/em only);
  `core.shell` the `.s-app` shell and its `.s-*` regions. The cores read
  nothing from each other (the shell reads type's lh only).
- `theme` holds every knob's single home; `base` the bare defaults.
- `composition` the primitives (.l-row .l-column .l-grid .l-spread .l-stack .l-frame .l-columns …).
- `block` the components — a product's block is a `.b-*` class on a
  semantic element (`section`, `article`, `nav`) and owns one rule; a product's
  blocks live in the product's own sheets (a file per block, served as one `blocks.css`) in this
  same layer.
- `utility` the CLOSED helper list, late so a helper beats a block.
- `exception` what overrides from outside: modes (print, focus, view
  transitions). Skins live in `theme`: a skin, a theme and every
  `data-ui-*` setting attribute only assign `--cfg-*` values; the cores
  derive everything from them on every element.
- `state` THE STATE PAINT, once for everything (2026-12-10): native
  pseudo-classes and ARIA states move the knobs (`--state`, `--bg`,
  `--fg`, `--lift`, `--hue-lock`); a block keeps only its state GEOMETRY.
  `data-ui-state` only where ARIA has no word (away, unread, read,
  leaving, editing). Hover only inside `@media (hover: hover)`, and
  nothing moves on hover. Every duration is `var(--_dur-fast)`,
  `var(--_dur)` or `var(--_dur-slow)` (`--cfg-motion` times 0.12s, 0.2s,
  0.3s); a loop is a whole multiple of `--_dur-slow`. `tools/check.mjs`
  fails a literal duration or a bare `:hover`.
- `visibility` the gates — `display: revert-layer` — last, so a gate
  outranks every display a block sets.

ONE PREFIX, ONE LAYER. Every class names its layer in a one-letter
prefix: `.s-` the shell and its regions, `.l-` layout (composition),
`.c-` the framework's components, `.b-` a product's own blocks, `.u-`
utilities, `.x-` exceptions (voices and variants), `.v-` the gates and
modes (container gates `.v-c-*`). A part or modifier that only means
something inside one component takes its name (`.c-drawer-left`,
`.c-hud-tl`). Elements, attributes and custom properties take no
prefix. `notes/names.md` maps the old names.

THE THREE LAWS. (1) Zero specificity: every selector is `:where()`-
wrapped; within a layer only source order breaks a tie; a specificity
fight is a bug to root-cause, never to out-specify. (2) No `!important`,
anywhere (an important declaration inverts the layers and beats the
gates; paper is a plain print block in `exception`). (3) Locality: a
block's parts and states nest inside its one rule; nothing about a block
lives anywhere else — visibility is the one exception, by design, because
a part wears a device or pointer gate and the gate layer owns the only
two states. A block is ONE layout (v3.2.0): it never rearranges by its
cell's size. Enforcement is `node tools/check.mjs styles.css`, run in CI:
zero specificity, no `!important`, every rule in a declared layer, motion
from the motion scale, hover only where the device hovers, every class in
its prefix's layer (a rule may restyle another prefix's class inside its
own, an element's recipe may read any class, and state, visibility and
mode cross every prefix by design).

## THE PAINTER MODEL (colour)

Colour is computed, never picked. You never write a hex.

- THE THEME: the page's light or dark is `data-ui-theme="light|dark"` on
  `<html>` (unset follows the OS). `.u-dark` / `.u-light` make a local
  pocket in the other theme (a dark band on a light page). Both set only
  `--cfg-dark` (0/1; core.color mixes the light `--cfg-lt-*` and dark
  `--cfg-dk-*` poles by it, on every element, so a pole moved anywhere
  re-derives everything below) and `color-scheme`, so scrollbars, inputs, the select and the file button
  follow, the date and time inputs' calendar and clock icons too
  (re-checked 2026-12-11 in Chromium 158 at 3×: light on a dark pocket,
  dark on a light one, under either page theme).
- `--hue` (0–360) sets a subtree's hue; `--hue-shift` nudges it
  relative to context; `--hue-lock` pins it absolutely — ONLY for
  semantics (`.u-suc .u-inf .u-wrn .u-dgr`), never as a colouring tool.
- `--fg` IS THE CORE: the INK, a walk from −1 through 0 to +1 that
  states the ink's intent. The sign picks neutral (−) or chromatic (+);
  the magnitude is how far the ink stands from the surface under it — it
  is mixed from that surface toward the ink pole, so 0 IS the surface
  (invisible) and ±1 the pole. The poles turn light on a dark surface and
  dark on a light one; the strength is always --fg's. `--fg: -1` full
  neutral ink; `-0.85` body text (the default); `-0.5…-0.6` quiet;
  `0.85` vivid ink at the hue (links, coloured numbers). Measured: on
  paper −1 is 18.8:1 and 0.85 is 5.1:1; on the full-hue surface (`--bg:
  1`) −1 is 5.0:1 and +1 only 3.0:1 — text on a strong surface takes
  neutral ink. AN SVG HAS NO BACKGROUND: every mark is `currentColor`
  and `--fg` alone colours it, mixed from whatever surface is behind.
- `--bg` is the SURFACE the ink is measured from: an ABSOLUTE position
  on a −1…+1 walk through three anchors (−1 neutral floor, 0 paper, +1
  full chroma). `--lift` is a RELATIVE surface, N above the host (cards,
  buttons, fields). Setting `--bg` moves the surface only; a strong
  surface states its ink too (`.x-pri` is `--bg: 1; --fg: -1`).
  `--chroma` scales saturation.
- `--type` is a STEP on the type scale and inherits; the scale is
  absolute so steps never compound. Type IS spacing: one step re-rhythms
  text, gaps and control heights. Components never re-type themselves;
  a usage site nudges, through the knob.
- THE UNITS LAW (checked): everything scales with `--type`. A font-size
  names no absolute unit; block-axis spacing (margin, padding, inset, gap,
  scroll-*) is `lh`, inline-axis spacing `em`, and a one-value shorthand
  is written as both (`padding: 0.25lh 0.4em`). 0, %, var(), env() and a
  1px hairline are always fine. Exceptions: U1, U2 in `notes/conflicts.md`.
- THE SCALE IS STATED AT THREE SCREENS (v3.5.0, after utopia.fyi): a
  small screen, the design screen and a large screen —
  `--cfg-type-min-*`, `-mid-*`, `-max-*`, each a width (`-vw`, 360px ·
  1280px · 3840px), a base (`-base`, step 0 in px without the unit:
  13.4 · 14.7 · 34) and a ratio (`-ratio`, 1.178 at all three). At an
  anchor a step is base × ratio^`--type`; between two neighbours it runs
  in a straight line with the screen's width, outside them it holds.
  THE SCREEN is its width, or its height × 1.684 (the design screen's
  1280/760) where that is less, so a wide, short screen takes no more
  type than its lines hold; `--cfg-type-screen` replaces the reading.
  Nothing else bounds the type. Elements take: h1 3, h2 2, h3 1, h4–h6 0
  (at weight 600), p −1, small −2, sub/sup −3; bare text and controls 0.
- THE SIZE (v3.5.0): `--cfg-type-size` multiplies every step;
  `[data-ui-size]` sets it — sm 0.9, md 1 (the default), lg 1.1, xl
  1.35. Everything in lh and ch follows, and a layout switch in `ch` on
  a container asks how many characters fit at the type in force (in
  `@media`, `ch` ignores the page's font — the switch is a container
  query). `--_step` is an element's step as a multiple of step 0 on the
  design screen.
- A DRAWING IS DRAWN FOR ONE SCREEN (v3.5.0): inside an `svg` with a
  `viewBox` a unit is the drawing's, not a px — the box, sized in lh/em,
  has already taken the screen and the size and scales the whole
  drawing — so its words are read at the design screen and size 1,
  whatever the real ones are (`--cfg-type-screen` is the design width
  there). The `svg` itself keeps the page's type: an icon is sized in
  its own em.
- `--focus` and `--border` are the derived token pair every surface
  computes: read them, never redefine them. A focused link (a box with no
  corner of its own) rings at a control's corner in proportion to its own
  type — `--cfg-radius × --_step / --cfg-control-lead`,
  offset a tenth of its line; radius 0 stays square (v3.2.17).

Publisher contract: a region, `.u-bg`, `.c-card` or `.c-surface` paints via
`background-color: var(--_bg)`. Internal `--_` variables are not the
API; if you reach for `--_sem-ink` you want `--hue-lock` + `--fg`.

## THE SHELL · THE GATES · THE FRAME · THE PAGE · THE BLOCK

The layout contract, restated by Mike (2026-10-20) after
a page drifted from it. Five parts, each with one job; a page
that strays from any of them is the bug.

THE SHELL IS ONE FUNCTION. The product has one shell function that emits the chrome — the
stacked header (crumbs · title + verbs · filters | actions), the tab
band, the n3 rail — and then `<main class="s-main l-column">` with the
page's body as its child. Every region it writes is one grid area of
`.s-app` (`core.shell`): the two are designed for each other and nothing
else writes a region. CHROME IS EVERYTHING AROUND THE THING YOU WORK IN;
s-main is the thing, the area that expands. A dynamic layout hides
chrome explicitly — focus mode collapses the grid; a phone's nav is, in
a browser tab, the header's menu button and the navigation in a drawer, and in the installed app the hub and the dock — never
by a page's own rule. THE PAGE'S TITLE (v3.5.1) is one line and at most half its row (50cqi of the
header), the font's ellipsis past that; the shell writes its whole text
in its `title` attribute, and where the device hovers, the heading
hovered lays the whole over the row on the header's surface — nothing
moves, the pointer passes through to the verbs; paper prints it whole.

THE GATES ARE THE FOUNDATION. The `visibility` layer is last. A gate
class sets `display: none`, and the matching query sets `display:
revert-layer`, which hands the element back whatever display a lower
layer gave it — flex, grid, a block's one-off — so any component is
turned on and off declaratively, as a union of readable class names:
`.v-mobile .v-tablet .v-desktop .v-ultrawide` (viewport), `.v-c-mobile .v-c-tablet
.v-c-desktop` (the nearest container), `.v-small .v-medium .v-large` (density
tiers), `.v-fine .v-coarse` (pointer — the iOS layouts, the dock),
`.v-app .v-browser` (the display mode — the installed app, or a
browser tab; v3.4.6). THE VIEWPORT FAMILY ASKS WHICH DEVICE, BY EITHER
SIDE (v3.5.10): a screen under 576px wide OR tall is a phone's —
`.v-mobile` shows there, `.v-tablet` and `.v-desktop` only from 576px of
height — so a phone on its side takes every phone variant a template
states. Each family is its own layer (v3.5.13): words of different families on one element AND, words of one family union; an OR across families is two elements. (Before v3.5.13:
the display mode excepted (v3.5.9): its two words have no rest state,
they only TAKE OUT (`.v-app` everywhere but the app, `.v-browser` in
the app) and stand last, so one of them beside one other family ANDs on
the same element: `class="v-mobile v-browser"` is a phone's width in a tab,
`class="v-coarse v-app"` a touch device in the app. A part of a block is
shown or hidden ONLY this way, in the templ — never by the block's own
`@container` or `@media`.
WHERE THE DOCK STANDS (v3.5.35): `.v-docked` and
`.v-undocked`, in the mode's layer — a touch pointer, in the installed app
or on a phone's screen (under 576px on either side) in a browser tab.
The dock wears `.v-docked`; a control that moved into it and stays in the
title row elsewhere wears `.v-undocked`. The same condition sets
`--cfg-dock-inset`, so the two can never disagree.

THE FRAME. `s-main` never scrolls (`overflow: hidden`, an inline-size
container). A page's body is ONE `<section>`, in one of two shapes:
- a FILLING page — `section.l-cell.u-owns-scroll`: a size container at 100%
  height, clipped; the page fits, its blocks own any scrolling;
- a READING column — `section.l-column.u-content-2|3`: natural height, the
  section scrolls itself (the frame's rule for a lone section).
Nothing else. A wrapper div, a bare `.l-column`, a `.u-grow` on the body are
the three ways a page has drifted.

THE PAGE ARRANGES. On a filling page the body's one child is the
ARRANGER — a `.b-page` (for example `.b-event`, `.b-report`) whose rule
is a grid of named areas that fills the cell: `block-size: 100%`, strip
rows `auto`, the rest `minmax(0, 1fr)`, every area named for the block
it holds, no `overflow: auto` on the arranger. The page should fit with
no scrolling; where a thing may run long, its BLOCK scrolls it locally.
ONE switch, a container query in `ch` on the arranger's parent (the
cell), stacks the areas when fewer characters fit than the columns need;
stacked, the rows are `max-content` and the arranger scrolls — the
honest degradation the engine states for `.l-rise`. (The Summary is the
one page allowed to run long; it still has this shape.)

    @layer block {
      :where(.b-event) {
        display: grid; block-size: 100%; min-block-size: 0; overflow: hidden; gap: 0.75lh 2em;
        grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
        grid-template-rows: auto auto minmax(0, 1fr) minmax(0, 1fr);
        grid-template-areas: "metrics date weather location" "metrics date contacts location" "orders orders orders orders" "sales sales sales photos";
        & > :where(*) { min-inline-size: 0; min-block-size: 0; }
        & > :where(.b-orders) { grid-area: orders; }                     /* … one line a block … */
        @container (width < 96ch) { overflow-y: auto; grid-template-columns: minmax(0, 1fr); grid-template-rows: none; grid-auto-rows: max-content;
          grid-template-areas: "metrics" "date" "weather" "location" "contacts" "orders" "sales" "photos"; }
      }
    }

THE ARRANGER IS A WORD NOW, AND ITS CHILD IS THE CARD (v3.4.0; Mike,
2026-11-12: "everything should be built with the goal of fitting on a
single page and areas will scroll themselves" — on every device, the
phone "is NOT EXEMPT"; "the card provides the block chrome and the
container sizing"). The grid a page wrote as a .b-* block of its own is
`.l-areas`: it fills the cell and never scrolls, and states one MAP — a
grid-template: the areas, each row's lines, the columns — for each
container gate, inline where the page is written: `--areas-desktop`,
`--areas-tablet`, `--areas-mobile` (768 and 576 px of the frame's CELL, so a
rail narrows the map and the viewport does not), and `--areas-wide` for a
cell from 1280px, the design screen's width (v3.5.5:
two thirds of it split three ways is a drawing near its drawn size). A
narrower map falls back to the wider one and the wide map to the desk's,
so a page that states no wide map is as it was; the wide map has no gate
word — `.v-c-desktop` holds from 768px up, and a part that changes on the
wide map asks its card, which the map makes wide. Most rows are a budget
(`minmax(0, 6lh)`); ONE row fills (`minmax(0, 1fr)`). A child names its
area (`--area`). A `.c-card` that is an `.l-areas` child is THE CARD: the
block's chrome and a SIZE CONTAINER, nothing more — `header` (an hgroup:
the title on one line, step 0 at a heading's weight since v3.4.5, a
small beside it; then at most two actions, plain buttons; a card named
outright whose header is its actions alone has NO TITLE, and at every
width its actions lie over its top end corner, v3.4.5, as glass, v3.5.1)
· `nav` (a tab strip) · ONE body, which
takes what is left and scrolls there (a `figure` is fitted, a `dl` is
pairs) · `footer`. What the body holds — a .b-* block, a table, a chart — does its
content alone and measures the card (cq units, ch, the tiers, the
container gates), never the viewport: a .b-* block in a card writes no head,
no verbs and no scroller of its own. Every card is on every device: a
gate shortens a word, it never removes a card. ON THE SMALL MAP A HEADER
TAKES NO LINE: a card named outright (`aria-label`) does not show its
title — its content makes it obvious — and its actions lie over its top
end corner as glass; a card named by its title (`aria-labelledby`)
keeps it as the label, capitals at step −2 in the hue. The switch is
the frame's own width (it is a container named `areas`), never a class
on a card. Where the actions lie over, the rest of the card keeps their
corner clear by `--_corner` (one action's room or two's), the inline
padding of what follows the header. A PICTURE BLEEDS (v3.5.1): a card named outright that shows no title and whose body is a
figure — or a .b-* block that holds that figure alone — is that picture: no
padding, the figure to the card's edges under its radius, the actions
over it, and the clearance on the words it holds (a figcaption reads
`--_corner`), never on the figure. A chart is named by its title and
keeps the card's inset. A LONE TABLE BLEEDS (v3.5.33): a card whose body is one table in a plain holder, under
its header or alone, drops its padding at the sides and under it — the
card the table's only frame; a shown title keeps the inset for itself. A
bordered thing never directly holds a bordered thing; several things in
a card are borderless tonal surfaces. THE FRAME above is still s-main and its one section;
`.l-areas` is what fills that section. A page written before v3.4.0 keeps its .b-* arranger
until it is moved.

    <section class="l-cell u-owns-scroll">
      <div class="l-areas" style='--areas-desktop: "metrics info map" minmax(0, 6lh) "sales sales prefs" minmax(0, 1fr) / 3fr 4fr 3fr; --areas-mobile: …;'>
        <section class="c-card" style="--area: metrics;" aria-label="Metrics">
          <header><hgroup><h3>Metrics</h3></hgroup><button type="button">…</button></header>
          <dl>…</dl>
        </section>
        …

THE SHORT-WIDE SCREEN (v3.5.10: "a layout strategy for
… a somewhat smaller device that is in landscape mode … just as much for
the app mode as it is the browser mode"). A phone on its side passes the
tablet's or the desk's WIDTH gate while its height holds a phone's lines
(the type reads it by its height: 18 to 21 lines of the body, where the
design screen holds 34), so the chrome that stood in rows took a third
of it. THE RULE: a screen has rows or it has columns, and the chrome
stands on the axis it has to spare. ONE CONDITION — at least 576px wide
and under 576px tall, the phone's own line asked of the height — and
each layer answers it once. THE GATES: a phone on its side is still a
phone (above), so the rail is gated off and every phone variant holds.
THE SHELL keeps its regions and their order and turns two rows into
columns: the main header and the tabs share ONE row (the tabs at its
end, at most half of it, scrolling sideways past that; the subheader is
no query container there), and the dock's row is the dock's COLUMN —
area d on the trailing edge, `--cfg-dock-side` wide: the device's
trailing inset and, in the installed app, the same two pills on it,
turned. No region names the column. The page stands inside the leading
and bottom insets, on the main's surface; a second rail is its icon
width. THE FRAME: a cell that is wide and short (the same condition,
asked of the cell — a small tablet or a short window too) takes
`--areas-short` where a page states one and the width's own map where it
does not: more columns than rows, the rows sharing the height (fr),
every card still on it. A roster needs none: the shell's rows are its
gain. THE OVERLAYS: a `.c-modal` and the hud end on the dock's column and
stand inside the leading inset; a drawer's padding on the edge it hangs
from is the device's inset where that is more. UNCHANGED: a phone
upright is under 576px wide; a tablet and a desk — an iPad on its side
is 768px tall — keep the rail, the header's rows and the dock's row.

THE CELL under it: `.l-cell` is a size container — a grid track, a region.
The layout hands a cell its size; size containment collapses it under an
auto-height parent, and a flex-grown cell answers its queries with
nothing (Chrome evaluates them at the flex base size) — a cell is a
definite track or a region sized by knobs, never flex alone.

THE BLOCK. `.b-name` on a semantic element (`<section class="b-orders">`,
never a custom element: the element keeps its meaning) is the component
and its only hook (DECIDED 2026-12-10; `<blk-*>` tags are retired). ONE FLEX
LAYOUT, ONE RULE, in the product's own file for it (for example
`blocks/<name>.css`, served as one `blocks.css`, layer `block`,
every selector `:where()`-wrapped, no `!important`). CO-LOCATION IS A
PAIRING: the file is named for the tag and
opens with a head naming every templ that opens it (`/* .b-orders —
opened by view/board.templ */`); each such templ names the file in the
comment of the component that opens it; a templ never styles a block in
a `<style>`; a file no templ opens is stale. A block FILLS whatever box
it is handed, NEVER REARRANGES ITSELF (no `@container`, no `@media` of
its own — the gates in the templ decide what shows), and gives its
overflowing part (a list, a table, a chart) `overflow: auto` with
`min-block-size: 0`: the title on a hairline with its verbs at the right,
the content under it, no card (a .b-* block an `.l-areas` card holds leaves
even the title and the verbs to the card, v3.4.0); spaced in lh (the unit that moves with
`--type`), never em. It is iterated as it is built — the block and its
file together, on the bench — rather than designed from a principles
page (Mike, 2026-10-10):

    @layer block {
      :where(.b-orders) {
        display: flex; flex-direction: column; gap: 0.25lh; …   /* its box */
        & > :where(header) { … }                                 /* parts, by element */
        & > :where(div) { flex: 1 1 auto; min-block-size: 0; overflow: auto; }   /* the part that may run long */
        &:where([data-ui-state~="armed"]) { … }                  /* states, ~= tokens */
      }
    }

- Parts are semantic elements (header h3 small strong figure ul li time
  mark progress footer …); a part class (.ring .dot .av) means something
  only inside its block.
- A part that must go on a phone wears a VIEWPORT gate (`.v-tablet
  .v-desktop`) or a container gate (`.v-c-tablet .v-c-desktop`) in the templ;
  a block asks its own width in ch only when the person says a part
  must go — never lh, px or an aspect.
- Knobs for colour and type, inline only where a value is DATA (an
  avatar's hue); helpers only from the closed utility list; state is
  native and ARIA first (disabled, aria-pressed, :open), painted in
  `@layer state`; a block's own `data-ui-state="a b"` tokens (matched
  `~=`) only where ARIA has no word; nothing reaches outside the tag.
- A block COMPOSES other blocks by giving each a `.l-cell` of its own in a
  definite track (never an auto one — containment collapses it).
- FEWEST LINES: the engine's defaults first; a block rule restates
  nothing the family (`_lined.css`) or the base already says; a repeated
  fragment is one rule in a shared `_file.css`; a rule that exists to
  cancel another rule is a bug.
- A block is written FOR THE BENCH FIRST: the product's Layout bench
  (`/admin/layout`) puts one block in ONE region the person resizes;
  it is looked at wide and narrow before a page wears it.

UNITS AND READABILITY. Space in `lh`, width in `ch`, never `px`. A
layout switch asks "how many characters fit here at the type this person
reads", so it is a CONTAINER query in `ch` — in `@container`, `ch`
follows the container's font and so the person's scale; in `@media` it
resolves against the browser's initial font and ignores it. Media
queries stay for the device's own facts: pointer, print, hover. (The
engine's gate thresholds are still px and rem — a change pending its own
version.)

## LAYOUT — the shell and the primitives

FOUR SHELLS, one class on `<body>` each: `.s-app` (below), `.s-paper`
(sheets of a fixed shape, `.s-sheet`), `.s-marketing` (a landing page of
full-bleed bands; its blocks are `marketing.css`) and `.s-document` (a
docs site: `.s-header` sticks, `.s-nav` holds the doc tree and stands
beside the page from 768px, `.s-aside` holds "on this page" from 1200px,
both sticky under the header; the page scrolls; knobs `--document-head`
`--document-nav` `--document-toc` `--document-w` on `html`). The docs in
`docs/` are an `.s-document` site built from `docs/src` by `tools/docs.mjs`;
`docs/shells.html` shows each shell working.

Regions are grid areas on `.s-app`: s-banner, s-header, s-subheader,
s-nav (n1), s-toolbar (the n3 rail), s-main-header, s-main-
subheader (tabs, crumbs, strips that must not scroll), s-main, s-main-
aside, s-main-footer, s-aside, s-footer. Set `--bg` on any to repaint.
THE DOCK'S TILES ARE GLYPHS SINCE v3.5.44: what follows
describes the row and the column, which stand; a tile is a `.c-nav-icon`,
its glyph in the touch square on the main's own surface, named by its
`aria-label`, the one shown (`aria-current`) filled; a `<nav>` of them is
the product's places, spread across the row. The band, its paper tiles
and their words (v3.5.35–v3.5.40) are retired. IT STANDS IN THE INSTALLED
APP ALONE, on touch: `.v-docked` asks `(pointer: coarse) and (display-mode:
standalone)`, `.v-undocked` its complement; a browser tab has none at any
size. A main header there may draw its one line inside itself (an `hr`,
or the underline of tabs it holds) and then draws none at its foot.
THE PERMANENT DOCK (v3.4.2; every touch device, v3.4.6:
"we want the persistent dock on tablet as well … gated on app vs
browser"): the dock — `.s-app > .c-hud.c-hud-dock`, shown by its own gates
(for example `.v-coarse.v-app`, a touch device — a phone or a tablet at
any width — in the installed app alone; a dock that shows in a
browser tab is two floating glass pills and a handle) — is, in the
installed app (`@media (display-mode: standalone)`, no width), the
shell's last row ACROSS THE WHOLE WIDTH. THE DOCK'S ROW IS ITS OWN
(v3.5.9: "in a dock not overlaying on the page and the
toolbar"): area `d`, the last row of the shell's map across every
column, and NO REGION NAMES IT — the navigation, the toolbar, the main
and its footer, the asides and the footer end above it by the map
itself, a region added later too; nothing is told to end above the dock,
and focus mode's map ends on the same row. On a short-wide screen
(v3.5.10) the same area is the trailing COLUMN and the pills stand in
it, turned (THE SHORT-WIDE SCREEN, above). No handle. IT IS THE
SAME TWO PILLS (v3.5.4, Mike, after iOS Calendar's
toolbar: "I want this kind of dock"): the browser's glass pills (THE
DOCK, under COMPONENTS), one at each end of the row in the hud's own
one-cell grid, each as tall as its touch-square controls need; the row
stands on the main's surface (`--cfg-main-bg`, v3.5.6 — the one number
the main column's regions share) and is `--cfg-dock-inset` tall =
`--cfg-touch` + 0.5lh (the pill's padding and edge) over
`--cfg-dock-foot`, the bottom inset less three quarters of a line, half a
line at least (v3.5.6: the pills just clear of the home
indicator; an iPhone upright about 73px). A pill stands in from the side
by the side inset and its own inline gutter, and on the foot. An
`.c-avatar` in a pill is the account button, a step up, a fab's place in
the row; a fab that is the page shown is filled whole at the pole, its
glyph in the pole's ink (`--bg: 1; --fg: -1`, v3.5.8).
v3.4.7's evenly spaced bar (its pills dissolved) and the
navigation's band it stood on are retired. The bar's rule decides no display — the dock's
gates do; what answers the bar from elsewhere (the knob, a frame's
clearance, the toasts' foot, a main footer's inset) asks
the app on a touch pointer, `(display-mode: standalone) and (pointer:
coarse)`, since it cannot read the dock's gate. The page ends above it;
the hud and a `.c-modal` take `--cfg-dock-inset` as their foot (0 where no
permanent dock stands) and `--cfg-dock-side` as their trailing edge (0
but on a short-wide screen); a drawer, modal over the whole screen,
covers it. (v3.4.1's status band under
the device's clock is retired: the system paints that bar.)
THE INSTALLED APP (v3.4.6): `.v-app` shows in the installed app
alone (`display-mode: standalone`, the manifest's display), `.v-browser`
everywhere else — a tab, a tab gone full screen; the mode's values, as
`.v-fine .v-coarse` are the pointer's. CSS sees the display mode alone (iOS's
`navigator.standalone` is a script's); the engine asks "installed" one
way, `(display-mode: standalone)`, everywhere. The mode's words only
take out (v3.5.9, THE GATES above): the one family that ANDs with
another on the same element.
THE TOUCH TARGET (v3.4.3): `--cfg-touch` (2.75rem, 44 CSS px — Apple's
HIG figure and WCAG 2.5.5's) is the least recommended target; a hud fab
and a dock control are exactly that square, one number, in a tab and in
the installed app alike (v3.5.4).
THE FRAME'S GAP (v3.4.4): an `.l-areas` frame's gap is the engine's normal
`--gap`, 0.25lh, as `.l-row` `.l-column` `.l-grid` and `.s-main` have it (it
was 0.5lh 1.5ch); a page never writes one on a frame.
THE CARD'S TITLE (v3.4.5: "every card that keeps a title
should be a smaller title"): step 0 at 600, h4's step and weight — a
step over the body, under a page's h3 (it was step 1); the small map's
label keeps its own weight.
Rails are min-width, type-derived and SERVER-DRIVEN (`--s-nav-w`
/ `--s-toolbar-w` stamped once on `.s-app`; collapse is a stored pref,
labels drop through the tiers). THE NAVIGATION RAIL IS THREE PARTS (v3.5.3): `nav.s-nav` written `<header>` · a div ·
`<footer>` — the head and the foot never scroll, the one child between
them takes what is left and scrolls (a reserved thin gutter, contained);
the rail itself does not scroll. THE NAVIGATION IN A DRAWER (v3.5.9): a `<nav>` that is a side drawer's child
(`dialog.c-drawer.c-drawer-left > nav`) is the same three parts in the drawer's box
— it fills the drawer, the head and the foot stay, the middle scrolls —
and a query container (a side drawer's width is declared, as a rail's
is), so the rail's own markup, tier gates and all, stands in it
unchanged; a fab in it has no free-floating margin. The toolbar rail scrolls whole. Asides are content-sized. ONE topology:
no alternate grids at narrow widths — a region that cannot fit gates
itself and its track collapses.

Flow primitives: `.l-row` / `.l-column` (flex; `.l-row` centres its items —
`.u-start` to top-align), `.l-grid` (auto-fit, `--grid-min`), `.l-split`,
`.l-spread` (space-between), `.l-spread-column`, `.l-lcr`, `.l-flank`/`.l-flank-
start`/`.l-flank-end`, `.l-stack` (overlap — one grid area), `.l-frame` (a box
at `--ratio`, 16/9 by default, its child filling it), `.l-areas` (the
page's arranger, v3.4.0: a grid of named areas that fills its cell and
never scrolls, a map a container gate — `--areas-desktop` `--areas-tablet`
`--areas-mobile`, `--areas-wide` from 1280px (v3.5.5) and `--areas-short` for a cell
576px wide and more and under 576px tall (v3.5.10) — its children naming
their `--area`), `.c-oneline`,
`.u-nowrap`, `.u-truncate`, `.u-grow`, `.u-fill`, `.u-far` (pushed to the far end of its row), `.u-center`, `.u-vr` (an hr stood
on end), `section.u-owns-scroll` (the component-scrolled section every
full-height roster is built on). `.u-scroll-x` / `.u-scroll-y` (and
`.c-table-scroll`) STOP AT THEIR EDGE on the axis they scroll —
`overscroll-behavior: none` on that axis only: no bounce, no hand-off to
the page, the other axis free (v3.2.17; `contain` on both
axes had held a page's vertical scroll over every `.u-scroll-x` table).
EVERY SCROLLER FADES (v3.5.54): an edge with more beyond
it fades, on each axis the box scrolls and at no other edge — `.u-scroll-x`
`.u-scroll-y` `.l-track` `.c-table-scroll` `pre`, a card's body, the reading
section, a rail's middle — with no word; `.u-fade` puts it on a block's own
scroller. It is a mask on the scroller lit by its own scroll timelines, so
nothing joins the layout and a border stays whole; no fade
lies under a pinned table head. A region never wears it: a region
paints, its scrolling child fades (a tab strip in the subheader is
`.s-main-subheader > .u-scroll-x > .c-tabs-underline`). SEPARATORS (2026-12-10): `--rule` on a `.l-row` `.l-column` `.l-grid` `.l-spread`
`.l-spread-column` draws a line in its gaps (`--rule: 1px solid var(--border)`),
the CSS gap decorations: a toolbar, a stat row or a nav list never puts a
border or a `::before` on its items; without browser support there is no
line. `--gap` takes ONLY the ladder's rungs:
block `0 · 0.25lh · 0.5lh · 1lh`, inline `0.25em · 0.5em · 1em`. THE
CONTENT LADDER: `.u-content-1` (a column, 40ch) · `.u-content-2` (reading,
70ch) · `.u-content-3` (working, 100ch), in the wearer's own ch; rosters
take no rung. A width written as a length is a regression.

THE GATES' LINES (the families are the contract's, above): viewport
576px / 768px of width, each from 576px of height (under it a screen is
`.v-mobile`, v3.5.10), `.v-ultrawide` 1920px and up at an aspect of 2:1 or
wider; the short-wide screen `(width >= 576px) and (height < 576px)`;
the display mode `(display-mode: standalone)` and its complement;
the tiers `< 8rem` · `8–20rem` · `≥ 20rem` on the nearest container
("and-up" is the multi-class idiom `class="v-medium v-large"`). A gate goes
on a wrapper that also carries a layout primitive — revert-layer
restores the primitive's display, not a default.

Focus mode is a stored pref (`data-ui-mode="focus"` on `.s-app`). Print
strips every region but s-main*, surfaces to white, ink to black, and
no control prints (a `.c-button-group` with the buttons, v3.4.5). A FRAME
ON PAPER (v3.4.5): an `.l-areas` keeps its map's areas and
columns, but it and its cell grow with what they hold, a row as tall as
its tallest card; a card prints its whole body — never the window it
scrolled — a fitted figure at its drawing's aspect, and never splits at
a sheet's edge; the frame runs on to a second sheet. A .b-* arranger's
cell keeps the one sheet.

## COMPONENTS (styled semantics + a few words)

`.c-card` (lifted panel; `.x-card` the voiced edge; as an `.l-areas` frame's
child it is THE CARD — the block's chrome and a size container, v3.4.0,
see THE PAGE ARRANGES), `.c-surface` (a lift step
with no line), `.c-tag` (a label; pair a hue helper), `.c-pill` (a held
value — its word, the value strong, a trailing glyph, on one line, the
ends fully round; a link or a button where it removes what it holds; the
tag's ink and size, v3.5.55), `.c-avatar`, `.c-crumbs`
(a crumb `<a>` is a bare link), `.c-tree`, `.c-tabs` / `.c-tabs-underline`,
`.c-toolbar` (`role="toolbar"`: groups, `role="group"`, separated by the
gap's own lines — solid between groups, dashed between wrapped lines,
none dangling, the lines balanced; `--rule`, `--toolbar-row-rule`),
`.c-button-group` (a member is a button with aria-pressed OR `<label
class="c-btn"><input type="radio"> word</label>` — the dot hidden, the
checked member pressed, v3.1.17; `.c-tabs` hides its radios the same way,
no `.u-vh`), `.c-range` (two ranges on ONE track — a low and a high
thumb, the band between them painted from `--range-lo`/`--range-hi` percents the page
stamps; the page keeps the low below the high, v3.2.6; v3.2.7 the legend at zero specificity; v3.2.17 the pair parts at either end — past the middle the low thumb lies over the high — and a disabled member drains the band), `.c-nav-item`/`.c-nav-icon`, `.c-drawer` (+ .left/.right/
.c-drawer-top/.c-drawer-bottom, `.u-glass`; its padding on the edge it hangs from is the
device's inset where that is more, v3.5.10; a side drawer's `<nav>` is
the navigation rail's three parts, v3.5.9), `.c-modal` (a `.u-content-*` rung; `.u-content-1` the confirm,
`.u-content-3` the workbench), `.c-menu` (popover; it opens below its opener
and toward the middle of the page, up only where no room is below, and
holds its width — `--menu-min`, 22ch, 36ch for a menu of selects, v3.5.54),
`.c-search`, `.c-icon`
(THE icon-only square — explicit, aria-label required), `.u-glass` (the surface at `--glass-alpha` over a
`--glass-blur`; 0.65 a dialog, 0.88 an overlay that must read over
anything), `.c-veil` (a glass card over its `.l-stack` sibling), `.c-hud`
(viewport overlay slots t/c/b × l/c/r; a slot word only places — a
corner slot that is a `.l-row` or a `.l-column` is a stack and takes the
gutter and the rhythm, a lone member wearing the word keeps its own
padding, v3.2.14), `.s-wash`, `.u-stress` (the lab's
resize handle, both axes).

THE DOCK (v3.1.8, after iOS Calendar's bar): a hud whose `.c-hud-bl` and
`.c-hud-br` slots are `.u-glass` — a glass corner slot is a PILL (margin,
padding, full radius, the quiet edge) holding hud fabs, bare glyphs at
rest — the pill is their glass, a member takes no backdrop of its own
(v3.5.4: a fab's blur inside the pill's drew a disc of the pill alone round
each glyph); the hud wearing `data-ui-state="away"` slides its bottom slots
down past the edge (a translate), and a `.c-hud-cr` fab is the handle that
stays. In a browser tab the dock takes no clearance: the canvas runs
under the pills, the handle is the relief; only the toast pile clears it
while it is on screen (v3.1.9). In the installed app the same pills stand
in the shell's last row (THE PERMANENT DOCK, under LAYOUT). THE CURRENT PAGE (v3.4.7: "an active state for the home icon … keep it small
though"): a fab that is the page shown wears `aria-current="page"` (any
truthy value, the nav item's grammar) and sets its glyph on a small soft
disc — `--bg: 0.25` of its hue a fifth of an em round the glyph, painted by
the glyph's own box (a round fill and a spread shadow), the ink at the pole
as a current nav item's — so nothing moves and the fab keeps its size, in a
pill in a tab and in the app alike.

Dialogs are native `<dialog class="c-modal">` at a rung of the content
ladder, opened in HTML — `commandfor="<id>" command="show-modal"` — and
closed by their head's × (one head helper closes a modal or a
popover alike) or a bare `command="close"`; `closedby="any"` and
`data-preserve-attr="open"` are MANDATORY on a live page (a morph would
close it; a product's tests should refuse a dialog without them, a
`.sm`/`.lg` word, or a dialog nested in a form). A verb that posts then
closes has ONE spelling, `dialogPost(url, form, then…)` — the post, then
on success the dialog closes; a refusal that answers an error keeps it
open with what was typed. The foot is `dialogFoot`: Cancel left (a native
reset), the verb right. A long body scrolls in a `.u-grow.u-scroll-y` child of
the modal's column — THE SCROLLING MODAL (v3.2.9): the head and the foot
stay, the scroller scrolls; never a sticky foot of the page's own. The
rungs are content-1 (a confirm) · content-2 (reading, the default) ·
content-3 (the workbench) · content-4 (THE WIDE BENCH, v3.2.10: a table of
many columns, min(150ch, 96vw)). A roster of long cells is `table.c-table-reveal`
(v3.2.10): every cell one line, the font's ellipsis at the clip, the whole
cell in place on hover or focus-within; widths on a `colgroup` from the
page's own sheet; `.c-truncate-reveal` is the same on one box (`--clip-at`
where its one line ends, v3.2.12). A `table.c-table-reveal` cell whose text is ONE
`.c-truncate-reveal` box shows it whole OVER the rows after it — the cell
keeps its line, nothing moves (v3.2.15); bare text in a
cell can only grow its row. A `.c-tabs-underline.u-scroll-x` strip
scrolls sideways only and never shrinks (v3.2.13); a stepper is a
`.c-field.c-button-group`, its buttons flush on the field's edge (v3.2.13).
`.c-modal.c-modal-anchored` sits by `position-area` off its
opener. Menus are `popover` + `popovertarget`; a closed `.c-menu` must be
`display:none`. A POCKET (v3.5.41; a word since v3.5.43) is
`<menu class="c-pocket" popover>`, anchored as a menu is: it slides whole
out of its opener's edge — `translate` and `clip-path` together, no
opacity, nothing inside resizing — a step off the opener, at least the
opener's width. Its side is declared, the foot or `.c-pocket-top` `.c-pocket-left`
`.c-pocket-right`, and never flips. A `.c-nav-icon` in it is the dock's tile, so a
pocket out of a dock tile is a column of the same tiles. An opener in a
pocket opens the next while the first stays; the pockets are siblings.
Anatomy glyphs are DECLARED boxes (`width="24" height="24"`); `.c-icon`
self-centres. Know what a word IS before composing it: `.x-sec` is a
BUTTON voice — on a wrapper it paints a ghost box.

THE FORM CANON (restored 2026-10-20):

- ANATOMY: `<fieldset>` owns the row; `<label>` owns the field as
  `span` (the word) → `small` (THE STATE SLOT) → the control, in that
  order, and the engine lays them on a grid: the word and the state on
  line one, the control full width under. The `small` is ALWAYS present,
  empty when there is nothing to say (`<small></small>` reserves the
  line, so a message never shifts the form), and it carries STATE —
  "saved ✓", "needed", the error — never a caption. A checkbox or radio
  label is `input` then `span`, its small under the span: the line it
  reserves is a floor, a longer message takes the lines it needs (v3.2.15).
- A FIELDSET IS ONE ROW: its children share it by `--row-width`, a bare
  number on each child (`style="--row-width: 3"` beside a 1 — a 3:1
  split); it does nothing outside a fieldset. A row with one child is a
  column. `<legend>` names the group; its `small` is the GROUP's state.
- THE ROWS BREATHE: a form's rows — its fieldsets, the head and the action
  row (`.l-spread`), a `.c-tabs` groove, a `details` tail — each breathe 0.35lh
  after themselves, the last one excepted (v3.2.15;
  the seam was the fieldset's alone).
- EVERYTHING FILLS THE WIDTH; a button in a fieldset hugs its word.
  `required` draws the asterisk — never typed. `[role="form"]` is the
  formless spelling (a card of controls that posts per change).
- THE STATE GRAMMAR, the engine's: `aria-invalid="true"` on the control
  lights the small and rims the field red — the server renders it (the
  problem judged at render, the message in the small) or a signal
  patches it as the person types (`data-attr:aria-invalid` +
  `data-text` on the small, the profile form's loop). A tone on the
  LABEL (`label.u-wrn`, `.u-suc`, `.u-inf`, `.u-dgr`) lights its small and rims
  its control in that tone; a tone on the FIELDSET lights the legend's
  small. A class on the small itself does nothing — the slot's ink is
  neutral by design. There is no native-validity hook (`:user-invalid`
  styles nothing): the browser's bubble is never the message.
- A REFUSAL ABOUT A FIELD goes to that field's small, not a toast; a
  refusal about nothing in particular is the toast.
- THE ACTION ROW is `.l-spread`, Cancel left (a native reset —
  the fields fall back to their stored values, no seed strings), the
  verb right. Datastar submits (`data-on:submit__prevent="@post(…,
  {contentType: 'form'})"`), handlers answer 204 and the morph re-lands.
- THE EDIT CARD is the one record-form shape: h3 +
  pencil unlocks, Cancel a native reset, Save posts. The lab's Forms
  page is the practice bench; every specimen there is the canon.

## THE NUMBER FAMILY (utility — keep apart from the hue locks)

`.u-num` (nowrap, tabular, auto-spaces a `.u-delta`), `.u-delta`, `.u-num-good`
/ `.u-num-bad` (chromatic green/red INK — colour the VALENCE, not the
sign), `.u-num-flat`, `.u-number` (a live readout `--digits` wide; nothing
shifts), `.u-est` (italic, ~: an estimate), `.u-past` (quiet: a prior
period), `.c-num-table`. Colour encodes valence, typography encodes
certainty and time; the axes never collide. Which digits appear is Go
(rounding, currency, k/M); how they look is CSS.

## SVG CHARTS — painted by the engine

A chart is a Go function returning an SVG string, dropped in with
`@templ.Raw(...)` (view/chartrender.go holds the general builders and
the shared helpers — `foLabel`, `foLine`, `hueShift`/`hueStyle`, `ff2`, `scEsc`,
`niceStep`, `chartMax`, `ChartPoint`; page-owned builders import them,
never copy them). No client library, no canvas, NO COLOUR: every stroke
and fill is `currentColor`, and `--fg` on the element or its `<g>` is the
ink. The ladder (shipped values — do not invent rungs):

| layer | `--fg` |
|---|---|
| faint gridlines | −0.13 |
| axis lines | −0.4 |
| labels (foLabel default, `--type: -2`) | −0.8 |
| data marks | 1 (full chroma — the data is the star) |
| a single neutral series | −0.85 |
| quiet outlines, a silhouette behind the data | −0.25 at low fill-opacity |
| a prior period | −0.55 dashed |

Series step `--hue-shift` +30° apiece from the theme hue (`hueShift`/
`hueStyle`): a fixed step, never divided by count. `--hue-lock` in a
chart ONLY where a colour IS a meaning (kept = suc, spent = dgr).

Builder anatomy: fixed `viewBox` (W × H in logical units), margins for
labels, `xp`/`yp` closures, ~8% headroom, back-to-front `<g>` layers each
setting `--fg` once, `<title>` in every mark (free tooltips), ALL text
through `foLabel` (a foreignObject the engine types — never SVG `<text>`,
never a font or px literal). THE SCALING TRAP: the drawing scales by
rendered width over viewBox width, text included — pin the nominal W to
the host's width and say so. Area-proportional bubbles (r ∝ √value).
`%` in `Fprintf` is `%%`; `%g` for coordinates; raw strings for fragments.

Integration: data in a renderer method (never computed in a template), a
view struct per mark, the builder in the template. Interaction is
BACKEND-DRIVEN: a toggle or a grouping is a query-param link or a posted
signal, the handler re-renders the whole page; legends double as filters,
tinted by the same `hueShift` index the marks use. The quieting doctrine:
no per-mark totals (gridlines and titles do the work, one selective
direct label at most), a legend toggle keeps identical content in both
states, a single series gets no legend, sorted marks wherever order is
free, ONE axis always — two measures are two charts. Never `<progress>`
for a chart. The lab's Charts page is the shelf to copy from.

LABELS NEVER COLLIDE (2026-10-19: a long product name wrapped
inside a 16-unit foreignObject and printed over the next row). A label's
box is the space it OWNS, never a guess: a row label owns its row's
height, a column label its column's width (`step`, not a constant), a
value label the gap to the next mark. A label that must stay on one line
goes through `foLine` (one line, `.u-truncate`, the whole text in its
title); `foLabel` is for short words a builder controls (ticks, figures);
`foWrapLabel` only where its box has the height for two lines. Size the
label margin from the data (the longest label, capped — `dotPlotSVG`
reserves up to two fifths of the width), never a fixed 130. Before a
builder ships, feed it the longest real label and twenty points and READ
the PNG; a chart fed by a model or a person gets labels nobody chose.

THE TUFTE RULES (The Visual Display of Quantitative Information — the
Ask agent's direction carries the same words): above all show the data;
maximise the data-ink, erase what carries none (no frames, no 3-D, no
fills behind text, no legend a direct label can replace); a chart earns
its place only when it shows more than a sentence can — two or three
numbers go in the sentence or a small table; the title states the
finding ("Ultra sold the most, $3.39K"), not the axis; label the marks
directly; several measures of the same items are SMALL MULTIPLES (the
same labels, the same order, side by side), never one crowded chart;
integrate words and graphics — the prose says what the chart means, it
never re-reads the chart's numbers.

LIVE CHARTS (the Ask beta): a model-written SVG with Datastar attributes
is UNTRUSTED CODE. It never runs in the page's document: `view.LiveFrame`
puts it in an iframe `sandbox="allow-scripts"` (no same-origin: no
cookie, no session, no post as the person) with a CSP of no connect, form
or frame source; the engine and the runtime load inside (the static
handler answers `Origin: null` for `datastar.js` alone). Inside, the same
ink ladder and `foreignObject` text apply; motion is CSS transitions on
transform and opacity driven by signals, under a second.

## Authoring checklist

- Theme with the knobs, never a class; never a hex, an ID selector or
  `!important`; never fight specificity.
- Compose the primitives; NO NEW CSS CLASSES: a thing
  composition cannot express is a conversation at the lab bench, never a
  silent class. A product's component is a `.b-*` rule in blocks.css.
- Inline `style=` carries ONLY knobs or anchor plumbing; the geometry
  ratchet counts everything else and counts may only go down.
- Native dialog and popover for open/close; Datastar only for logic
  beyond that.
- VERIFY WITH EYES: a specimen in the lab (`/admin/lab`) or
  `go run ./cmd/snap`, then READ the PNGs at three widths before the
  one deploying commit.

## The FOUC ledger (do not relearn)

Cross-document view transitions are OFF (a ~4 s stall on every
same-origin navigation, measured); the opt-in stays commented in the
exception layer with the `html[data-vt-ran]` probe armed. Assets are
VERSIONED (`av()` stamps `?v=`; immutable caches) so HTML never pairs
with a stale sheet. One view-transition name, one rendered box —
overlays whose content differs per page get `view-transition-name:
none`. The baked `meta color-scheme` keeps plain document swaps
dark-to-dark. Restart the app before judging a CSS change: staticfs
caches assets at boot.

PRINT (the media layer, v3.1.2): the sheet is letter with half-inch
margins; `.s-app` prints as a block, the main runs auto-high, and a main's
`section.l-cell` gets the sheet's height less the head — a size container
under a block page has no height and printed nothing ().
Every region but s-main* is stripped — the subheader (the tabs) with
them — and PAPER TAKES NO ACTION (v3.1.3): no button, popover, crumb
trail, tab or fab prints; surfaces go white, ink black.
