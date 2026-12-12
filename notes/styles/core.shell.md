# styles.css · @layer core.shell

Every comment that was in `styles.css` inside `@layer core.shell`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(html:has(.s-app), body:has(.s-app))`

Above `:where(html:has(.s-app), body:has(.s-app)) { height: 100%; overflow: hidden; overscroll-behavior: none; }`:

the viewport lock is BOUND to .s-app (was a global html,body rule that
clipped bare documents): a .s-app fills the viewport and lets .s-main
scroll — the shell never does; a non-.page document scrolls normally.


## `:where(.s-app) > :where(*)`

Above `:where(.s-app) > :where(*) { min-inline-size: 0; }`:

THE BLOWOUT GUARD: grid/flex items default to min-size:auto, so one
wide child silently pushes a track past the viewport (the classic
mobile overflow). Shell regions must always be shrinkable; content
inside them wraps or scrolls instead.


## `:where(.s-app)`

.s-app — 10-slot app grid; slots opt-in via .s-* children, empty
tracks collapse. Only nav/main/aside/toolbar scroll; the shell never does.
It is also the NAMED shell container ("page") — shell chrome outside the
s-main containers (the n3 rail) gates on it with @container page (…),
the container version of the width gates. Inline-size containment is
safe here: the page's width comes from the viewport, never its content.

Above `grid-template:`:

THE FULL-HEIGHT-NAV TOPOLOGY (2026-08). The banner is the ONE
full-width band — system-wide things interrupt the whole frame,
nav included. The nav column runs from under it to the viewport
bottom; header/subheader/footer are CONTENT-side bands. This is
safe for every page: a page with no s-nav child leaves the
"n" column empty, the auto track collapses to 0, and h/s/f span
the full width exactly as before — public pages and the mobile
breakpoint (nav display:none) need no special case.
THE DOCK'S ROW IS ITS OWN (v3.5.9, Mike: "make
sure that they are in a dock not overlaying on the page and the
toolbar"): area d is the shell's last row across every column, and
NO REGION NAMES IT — the navigation, the toolbar, the main and its
footer, the asides and the footer all end above it by the map
itself, and a region added later does too. The permanent dock
(visibility) is the one thing placed there; with nothing in it the
auto track is nothing. (v3.4.2 stood the dock in the footer's row,
which the navigation's column ran into: it was told to end above.)

Above `&:where(.s-centered) { max-inline-size: 109em; margin-inline: auto; }`:

centered caps the frame on ULTRA-WIDE screens only (2026-09-10, per
Mike) — a laptop never sees the margins. THE CAP IS IN THE TYPE
(v3.4.8): 109em of the shell's own step 0 is 1600px on the
design screen, and it grows as the type does — a px cap held a 4K
screen's page to a column its larger type no longer fitted.

Above `&:where([data-ui-mode="focus"]) {`:

FOCUS MODE — the SERVER stamps data-ui-mode="focus" on .s-app from
the stored pref (the hidden checkbox is retired): the chrome
collapses and the grid becomes a single column of the main rows,
the dock's row under them (v3.5.9).

Above `& > :where([class^="s-"], [class*=" s-"]) {`:

regions paint their own surface — set --bg on any .s-* child and it
renders. This is the PAINTER CONTRACT from color.css (publisher
form) — the one sanctioned colour reference in this file.

Above `& > :where(.s-nav) { grid-area: n; inline-size: max-content; min-inline-size: var(--s-nav-w, 8lh); max-inline-size: calc(2 * var(--s-nav-w, 8lh)); container-type: inline-size; overflow-x: clip; overfl`:

RAILS ARE DECLARED, TYPE-DERIVED, COMMAND-DRIVEN. The labeled
width is the published knob --rail-w (lh, so it rides the type
scale). The icon width is the item's anatomy spelled out: glyph
(1.15em) + the item's inline padding (2 × 0.6em) + the region
inset (2 × 0.25lh) + the region's 1px border — the same
"type-derived + constant border term" shape as --_control-h.
Every omitted pixel SHRINKS THE GLYPH rather than overflowing
(the reset caps svg at max-inline-size: 100%). overflow-x is
clipped: an overflow-y:auto axis pair cannot keep x visible,
and mid-animation the labels are wider than the rail. The
transition rides the motion config like every other one here.
Collapse is an EXPLICIT WIDTH: the server stamps
--rail-w (var(--cfg-rail-w-icon) when collapsed); labels drop out
through the container-tier gates. No density attribute.

Above `& > :where(.s-nav) { grid-area: n; inline-size: max-content; min-inline-size: var(--s-nav-w, 8lh); max-inline-size: calc(2 * var(--s-nav-w, 8lh)); container-type: inline-size; overflow-x: clip; overfl`:

Rails are QUERY CONTAINERS too: their widths are DECLARED
(--rail-w / the icon anatomy), never content-derived, so inline-size
containment is safe — and rail content can gate on the component
tiers (.v-small at icon width, .v-medium/.v-large when labeled) instead of
inferring density from attributes.

Above `@media (width < 768px), (height < 576px) {`:

THE RAIL COLLAPSES ON A TABLET (v3.2.8, an installed app
at 625 px kept the labelled rail, a third of the width): under 768px
the rail is its icon width whatever the server stamped; the labels
drop through the tier gates as when collapsed. A SHORT screen's rail
is the same (v3.5.10): under 576px of height a rail that still
stands — a product's second rail; its navigation is gated off there
— is its icon width, as on a phone held upright. A navigation whose
items wear a word under the glyph there states the width the words
need, --s-nav-w-icon (v3.5.44); a
second rail the same, --s-toolbar-w-icon (v3.5.46).

Above `& > :where(.s-toolbar) > * { flex-shrink: 0; }`:

THE NAVIGATION RAIL IS THREE PARTS (v3.5.3, "make this
bottom always here and the main part the scrollable area; same for the
top"): a head and a foot that never scroll, and between them the one
child that takes what is left and scrolls when it must — written as
<header> · a div · <footer>, direct children of the nav. The rail does
not scroll itself while it has them; a rail without the three keeps
the old rule (it scrolls whole). The parts and the middle's children
are SHRINK-PROOF: a short screen scrolls the middle, never
squeezes its links; a thin scrollbar takes a reserved gutter and
moves nothing. The toolbar rail scrolls whole, its one spread-column
filling it (below).

Above `& > :where(.s-nav) > :where(header + :not(footer)) { margin: -0.25lh; padding: 0.25lh; }`:

THE MIDDLE HOLDS ITS LINKS' FOCUS RINGS (v3.5.34, "the
focus ring on the main n1 links overflows its track"): a scroller
clips at its padding edge, so the ring round a link — drawn outside
its box, as the foot's is — was cut. The middle reaches into the
rail's own padding (0.25lh, .s-nav's) and gives it back as
its own: the links stand where they stood, the ring has the room.

Above `--cfg-rail-w-icon: calc(1.15em + 1.2em + 0.5lh);`:

the COLLAPSED width is the ANATOMY: glyph (1.15em) +
item inline padding (0.6em × 2) + rail padding (0.25lh × 2). The
server stamps --s-nav-w / --s-toolbar-w to this token;
labels drop through the tier gates, the item stays left-aligned
with unchanged padding, so the glyph never moves — and sits
centered because the width wraps it exactly, at every type size.

Above `& > :where(.s-main-subheader) { grid-area: ms; container-type: inline-size; }`:

ms — a band under the main header: tabs, crumbs, filter strips
that belong to main but must not scroll with it.

Above `& > :where(.s-main) { grid-area: m; overflow: hidden; min-height: 0; container-type: inline-size; }`:

s-main is the page's SIZE CONTAINER — and s-main-header is one too
(above): controls in the header (the views control's labels) gate on
.v-small/.v-medium/.v-large exactly like content in main, resolving against
the CONTENT column's width rather than the viewport. The @container
gates are WIDTH queries, so inline-size is the right type; it also
avoids the block-axis containment that container-type:size would
impose.

Above `& > :where(.s-main) { grid-area: m; overflow: hidden; min-height: 0; container-type: inline-size; }`:

s-main does NOT scroll (per Mike): it is the fixed FRAME,
and every component inside owns its own scrolling (.u-scroll-y on a
roster body, a section, a chart). That single inversion retires the
whole old knot — scrollbar-gutter reservation at the region, the
no-block-padding doctrine, and the per-view padding hand-rolls it
forced. A page whose whole flow should scroll (the marketing
landing) opts in with .u-scroll-y on the region itself.

Above `& > :where(.s-main:not(.u-scroll-y)) > :where(section) { overflow-y: auto; overscroll-behavior: contain; min-block-size: 0; scrollbar-gutter: stable; }`:

a lone direct <section> is the common canvas payload — it scrolls
itself by default, so no view has to remember to say so. ONLY when
s-main is the clipped frame: a region that opted into .u-scroll-y
(the marketing landing) must keep natural-height children, or every
section shrinks to fit and clips itself.

- On `& > :where(.s-main:not(.u-scroll-y)) > :where(section) { overflow-y: auto; overscroll-behavior: contain; min-block-size: 0; scrollbar-gutter: stable; }`: the gutter reserved: content must not shift when a scrollbar appears
Above `& > :where(.s-main:not(.u-scroll-y)) > :where(section.u-owns-scroll) { overflow: visible; block-size: 100%; display: flex; flex-direction: column; min-block-size: 0; scrollbar-gutter: auto; }`:

a section whose COMPONENT owns scrolling opts out with .u-owns-scroll:
the section becomes the fixed flex column filling the
frame and its scrolling child clips instead — so corner badges and
focus rings at the section's edges stop being sheared by the
section's own scroll box (overflow-y:auto clips BOTH axes).

- On `& > :where(.s-main:not(.u-scroll-y)) > :where(section.u-owns-scroll) { overflow: visible; block-size: 100%; display: flex; flex-direction: column; min-block-size: 0; scrollbar-gutter: auto; }`: a section that does not scroll reserves no gutter
Above `& > :where(.s-aside) { grid-area: a; overflow-y: auto; min-height: 0; overscroll-behavior: contain; }`:

ASIDES ARE CONTENT-SIZED: the flanks are rare, one-off surfaces
(a specialized widget, a form, a mini list) and auto width
generalizes for that — the thing brings its own size. So no
containment (it would strip content-sizing and collapse the
auto track) and no declared width. Consequence: aside content
cannot gate on the aside itself; a one-off layout doesn't need
to. s-main-aside (ma) is the main-scoped flank — it starts
under the main header, inboard of the page-scoped s-aside.

Above `@media (width >= 576px) and (height < 576px) {`:

THE SHORT-WIDE SCREEN (v3.5.10, Mike: "a layout
strategy for the situation when you have a somewhat smaller device
that is in landscape mode … just as much for the app mode as it is
the browser mode"). THE CONDITION, one question: a screen at least
576px wide and under 576px tall — a phone on its side; the phone's
own line asked of the height, no new number. Its width passes the
tablet's gate and its height holds a phone's lines (the type reads
the screen as its height × 1.684 there: about 18 to 27 lines of
the body, where a desk holds 34 and a phone upright 37), so rows
are what it lacks and columns what it has. THE SAME REGIONS, THE
SAME ORDER — two rows of the map turn into columns:
  · the main header and the main subheader (the tabs) share ONE
    row, the tabs at its end, at most half of it (the title's own
    measure), scrolling sideways past that. A cell sized by what it
    holds cannot be a query container, so the subheader is none
    here: what it holds asks the page.
  · the dock's row is the dock's COLUMN: area d is the trailing
    edge from under the banner to the bottom, --cfg-dock-side wide
    (theme) — the device's trailing inset, and in the installed
    app the dock's own width on it. No region names it, as none
    names the row: nothing lies under the dock.
The page stands inside the device's leading and bottom insets (a
phone's notch is on a short side here, its home indicator on the
long one), on the main's surface, so the bands are the page's own.
The navigation's column is the product's to gate (the viewport
family reads a short screen as a phone, visibility). Last in the
rule, so it holds in focus mode too: the regions focus hides leave
their tracks empty. Guarded by the height: a phone upright (under
576px wide), a tablet and a desk (576px tall and more) keep the
map above.


## `:where(.s-app) › @media (width >= 576px) and (height < 576px)`

Above `padding: 0 0 env(safe-area-inset-bottom, 0px) 0;`:

v3.5.38 (Mike's drawing: "island on the left sits over the panel, island on the right sits over the labels"): a phone on its side reports the island's inset on BOTH long-edge sides whichever way it lies, so standing inside it gave up two bands of a screen with none to spare — the page runs to both edges and the island lies over what is there


## `:where(:has(> .s-wash))`

Above `:where(:has(> .s-wash)) { isolation: isolate; }`:

.s-wash — the page's tint: a static, viewport-fixed UNDERLAY of two soft
pools in the surface's own colour — the element's --bg resolves the
first, a real child at the next ladder step the second (the engine
resolves --_bg per element, so a pseudo cannot carry its own hue).
No blur, no motion; it re-themes with the hue and with day/night.
(Mike: "persistent on all pages from top to bottom")


## (section)

- On `:where(:has(> .s-wash)) { isolation: isolate; }`: the host is the stacking
context: the pools paint above ITS surface and under its content

## `:where(.s-app) > :where(.s-main)`

Above `:where(.s-app) > :where(.s-main) { gap: var(--gap, 0.25lh); padding: 0.25lh; }`:

shell anatomy — the standard geometry INSIDE the .s-* regions,
owned here so every screen composes it instead of redeclaring it.

Above `:where(.s-app) > :where(.s-main) { gap: var(--gap, 0.25lh); padding: 0.25lh; }`:

s-main is the content stack, ONE consistent shape (per Mike):
the system's own 0.25lh unit as BOTH gap and uniform padding. Safe
now because s-main no longer scrolls (core.layout) — the old
no-block-padding doctrine existed only to protect a sticky head in a
region-level scroller, and that scroller is gone. --gap overrides.


## `:where(.s-main-header) > :where(.l-spread)`

THE ONE-ROW GUARANTEE. The title row (a .l-spread child of the header —
the class stays for the height rule) is a NOWRAP two-cell grid:
title+views left, filters+verbs right, sized by need (minmax(0,1fr) /
auto). Nothing here may ever stack; controls SHRINK instead (the views
control's labels yield via the container gates, resolved against
s-main-header). flex-wrap was how this became two ragged rows.
THE TITLE IS ONE LINE, AT MOST HALF ITS ROW (v3.5.1,
Mike: "Max length should be 50% of container then use … for
overflow"): the first cell's heading never wraps and never takes more
than 50cqi of the header (an inline-size container, so half the row),
less where the verbs leave less; past that the font's ellipsis. Its
whole text is its title attribute, which a hover lays over the row
(THE PAGE'S TITLE in the reveals, block) — the cell is that reveal's
box.

Above `& > :where(:first-child) > :where(hgroup) {`:

a title with a line under it (v3.5.30): an hgroup takes the title's cap, each of its lines one line, the second small and quiet


## `:where(.s-main-header) > :where(.l-spread) › & > :where(:first-child) > :where(hgroup)`

- On `& > :where(small:first-child) { --fg: 1; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase; }`: the overline: what kind of thing the title names (v3.5.32)

## `:where(nav.s-toolbar)`

Above `:where(nav.s-toolbar) { gap: 0.1lh; padding: 0.25lh; }`:

the icon rail (a <nav> filling s-toolbar): tight stack, thin inset.
(railToolbar's <div class="s-toolbar"> keeps composition defaults.)


## `:where(.s-nav) :where(.s-nav-search)`

Above `:where(.s-nav) :where(.s-nav-search) { margin-block: -0.09lh; }`:

[RETIRED 2026-08] the page-gated labeled-rail restyle — the shell
never infers rail shape from page width; the rail's declared
--rail-w (server-stamped) owns it.

Above `:where(.s-nav) :where(.s-nav-search) { margin-block: -0.09lh; }`:

NAV/HEADER ALIGNMENT: the nav's identity block mirrors the
header's two rows — .nav-org is the title row's height by construction
(avatar = control height at step 0), and the search row's margins
compress so gap + search + gap lands exactly on the tabs row, putting
the first <hr> on the header's bottom line. The -0.09lh absorbs the
px-constant parts (control border, tab underline); measured within
±0.6px across the sm/md/lg size settings.


## `:where(.s-nav) :where(.s-nav-account)`

Above `:where(.s-nav) :where(.s-nav-account) { min-block-size: calc(2.7lh + 2px); justify-content: center; }`:

the rail FOOT anatomy (canonical with its .nav-* siblings):
the account block keeps ONE height across densities — the icon
rail's bare avatar occupies the expanded card's natural height (two
text lines + card padding + hairlines), so collapsing never jumps
the foot — and the version tag centers itself in its column, the foot's
or a page's (v3.5.6: the home page's on a phone).


## `:where(.s-toolbar) > :where(.l-spread-column)`

Above `:where(.s-toolbar) > :where(.l-spread-column) { flex: 1; min-block-size: 0; }`:

a spread-column filling the toolbar pins its ends to the region's
full height (sections top, help bottom) and stays scroll-safe.


## `:where(.s-main-header) :where(.c-field)`

Above `:where(.s-main-header) :where(.c-field) { inline-size: auto; }`:

toolbar fields (the collection search, filter chips) size to their
content — .c-field's fill-the-row default is for forms, not the NOWRAP
title row (a search input sizes by its size="" attribute here).


## `:where(body.s-paper)`

s-paper — THE PAPER SHELL: a sheet of a fixed shape, and type
that keeps its place on it. <body class="s-paper"> is the desk;
each .s-sheet in it is one page of --paper-w × --paper-h (letter by
default), as large as the screen holds whole, and the desk scrolls
when there are more sheets than fit. A sheet never scrolls: what
runs past its edge is cut, as on paper.

WHY THE TYPE NEEDS A SHELL. The type engine sizes a step by the
SCREEN, so on a small screen a line holds a different set of words
than on a large one, and a page laid out to fill one sheet runs off
it. On a sheet the screen is the wrong measure: the sheet is. So a
sheet names the design screen as its screen (every step reads as it
does at --cfg-type-mid-vw) and multiplies the whole scale by the
sheet's drawn width over its real width (--_scale, 1 when printed).
Type, every lh and em under it, and the margin all grow and shrink
with the sheet together: the sheet is a picture of the page.

The sheet's width is in viewport units, never cqi: a cq unit
resolves against the nearest container where it is USED, so a
container inside the sheet would read a different "sheet". A
viewport unit is the same number everywhere under the sheet.

KNOBS (on the sheet, or on the body for every sheet):
  --paper-w, --paper-h   the real page size (8.5in × 11in)
  --paper-margin         the real margin (0.5in), scaled with the rest
Print (in exception, with the rest of print) is letter, edge to
edge, one sheet a page; a sheet of another size needs its own @page
size, since @page cannot read a property.


## `:where(.s-paper) > :where(.s-sheet)`

Above `--bg: 0;`:

the sheet is a surface (the painter contract, publisher form)


## `:where(body.s-marketing)`

s-marketing — THE LANDING-PAGE SHELL: a page that scrolls, made of
full-bleed BANDS. <body class="s-marketing"> holds .s-banner,
.s-header (the brand, an .s-nav, a call to action), .s-main and
.s-footer, in that order. The document scrolls; the header sticks.

A BAND is every region and every child of .s-main. It always runs
edge to edge, so its background is full-bleed for free, and it is a
surface (the painter contract, publisher form): --bg / --hue on a band
paints it and its ink follows. Inside, a band is a grid of three named
widths, and its children sit on `wide` unless they ask for another:
  full    edge to edge
  wide    --marketing-w      (72rem)
  prose   --marketing-prose  (38rem, about 65ch of body text)
rem is the root's step 0, which the type engine sizes, so the widths
grow with the type and every band's lines fall in the same place.

RHYTHM IS TYPE: a band's padding is --marketing-rhythm of its OWN
lines, so --type on a band moves its spacing with its text. No
margins between bands: colour separates them, not space.
The flex column (not a grid) is load-bearing: a sticky item sticks
inside its containing block, and a grid item's is its one row.


## `:where(html:has(> body.s-marketing))`

Above `:where(html:has(> body.s-marketing)) { scroll-padding-block-start: 4lh; }`:

an anchor lands below the sticky header (its row is about 3 lines)


## `:where(.s-marketing) > :where(.s-main)`

Above `container-type: inline-size; container-name: marketing;`:

the bands' container: a block asks how wide the page is with
@container (a band cannot ask itself). Its width is the viewport's,
never its content's, so inline-size containment is safe.


## `:where(.s-marketing) > :where(.s-banner)`

Above `:where(.s-marketing) > :where(.s-banner) { --marketing-rhythm: 0.3; --bg: 0.9; text-align: center; }`:

the thin bands: a banner and a header are a line, a footer two


## `:where(.s-marketing) :where(.s-nav)`

the header's nav: a row of links; a ruled gap between them where the
browser draws gap decorations, just the gap where it does not


## `:where(html:has(> body.s-document))`

s-document — THE DOCUMENTATION SHELL: a page that scrolls, with
a doc tree and an "on this page" list that stay put beside it.
<body class="s-document"> holds, in any order:
  .s-header   one row: the site's name, its links, a menu button
  .s-nav      the doc tree (a .c-tree of the site's pages)
  .s-main     the page itself, at reading width
  .s-aside    on this page (a .c-tree of the page's headings)
  .s-footer   the foot
The document scrolls; the header sticks to the top, and the tree
and the list stick under it and scroll themselves when they run long.

THE MAP IS THE SHELL'S. One column on a phone or a small tablet
(the tree and the list are not shown: the page's menu button opens
the tree in a .c-drawer), the tree beside the page where .v-desktop
shows, and the list too from 1200px. The menu button wears
.v-mobile .v-tablet, so the two always agree.

A STICKY HEADER IN A GRID. A sticky item sticks inside its grid
area, so a header in row one alone could never stick. Here the
header's row is exactly --document-head tall and the header spans
every row, top-aligned at that height: it holds its row and sticks
the whole way down. Its content must fit that one line.

THE FOOTER COVERS THE OVERHANG. The tree and the list are a
viewport tall, and at the bottom of the page they stick on past
their own row into the footer's (measured in Chromium: their
bottom edge sits at the viewport's, a footer's height below the
row). So the footer is raised (position: relative; z-index: 1,
under the header's 10) and its own background paints over them;
without it the tree's border ran down through the footer text.

THE CURRENT SECTION. The list marks the heading in view with
:target-current (scroll-target-group, in the state layer) where the
browser has it; elsewhere it is a plain list of links.

KNOBS (on the html element, which reads the header's height for
where an anchor lands):
  --document-head   the header's height (3.25rem)
  --document-nav    the tree's width (16rem)
  --document-toc    the list's width (14rem)
  --document-w      the reading width of what .s-main holds (46rem)


## `:where(body.s-document) › & > :where(.s-main)`

Above `& > :where(article) {`:

a page's article reads as prose: a line's room between its
parts, more before a heading, in each part's own lines


## `:where(.s-document) > :where(.s-aside) :where(.c-tree)`

Above `:where(.s-document) > :where(.s-aside) :where(.c-tree) { scroll-target-group: auto; }`:

the list of the page's headings is a scroll-marker group: the link
to the section in view matches :target-current


## (section)

- On `@layer core.shell {`: moved here from block and exception: the s-app regions' paint and the title reveal (C5: one prefix, one layer)

## `:where(.s-main, .s-nav, .s-nav > header + :not(footer), .s-aside, .s-toolbar)`

scrollbars and smooth scrolling on the regions that scroll (html's own are in base)


## `@media (hover: hover)`

THE PAGE'S TITLE (v3.5.1, Mike: "show on a hover
reveal that does not cause layout shift"). The title row's heading is
one line at most half the row (core.shell) and carries its whole text
in its title attribute. Where the device hovers, the heading hovered
lays that text over the row from where the title starts — one line,
as wide as the row at most, on the header's own surface, half an em
of it past the last word so what it covers starts clear — and nothing
moves: the row keeps its height, the verbs their place, and the
pointer passes through to them. A touch device has no hover: the line
and its ellipsis stay.
WHERE THE TITLE STARTS IS THE HEADING'S OWN START (v3.5.11): the line is the heading's ::before with no inline inset, so
it stands at its static position — the start of the heading's text —
while the cell stays its containing block (the heading clips, the
cell does not). v3.5.1 pinned it to the cell's start; once a menu
button stood before the heading (v3.5.9) the line lay over the button
and the heading's own tail showed past it ("Metrics cs").


## `:where(.s-app) > :where(.s-banner)`

Above `:where(.s-app) > :where(.s-banner) { --bg: 0.4; padding: 0.25lh; }`:

the shipped region paint — ALL .s-* defaults in ONE home now
(s-main-header's stray padding moved here from the grid)


## `@media (width >= 576px) and (height < 576px)`

on a short-wide screen the banner's surface runs to both edges, its words keeping clear of the insets (v3.5.24)

- On `:where(.s-app) > :where(.s-banner) { padding-inline: calc(0.25lh + env(safe-area-inset-left, 0px)) calc(0.25lh + env(safe-area-inset-right, 0px)); }`: the page stands at the edge itself since v3.5.38: no margin to take back

## `:where(.s-app) > :where(.s-toolbar)`

Above `:where(.s-app) > :where(.s-toolbar) { --bg: var(--cfg-main-bg); padding: 0.25lh; border-inline-end: 1px solid var(--border); }`:

The toolbar is TERTIARY NAVIGATION FOR THE CONTENT BESIDE IT, so it shares
that content's surface rather than sitting on its own panel. Given its own
background it reads as a third region competing with the nav drawer, and the
relationship to the tabs above becomes guesswork. Same --bg as s-main, one
hairline to separate them, and the two read as one card.


## `:where(.s-app) > :where(.s-main-header)`

Above `:where(.s-app) > :where(.s-main-header) { --bg: var(--cfg-main-bg); padding: 0.25lh; border-block-end: 0.5px solid var(--border); }`:

the header's divider is a HAIRLINE (2026-09-24: back
at half a pixel once the home lost its search bar; rev 10 had dropped
the 1px line). Drawn ONCE: when the header carries the tabs-underline,
that underline IS the divider.


## `:where(.s-app) > :where(.s-main-header:has(> .c-tabs-underline:last-child))`

Above `:where(.s-app) > :where(.s-main-header:has(> .c-tabs-underline:last-child)) { padding-block-end: 0; }`:

the bottom padding stands down ONLY when the tabs are the header's last
element: the underline needs to sit on the divider
line; any other header keeps its default margin below.


## `:where(.s-app) > :where(.s-main-header:has(+ .s-main-subheader))`

Above `:where(.s-app) > :where(.s-main-header:has(+ .s-main-subheader)) { border-block-end: 0; }`:

the subheader takes over the divider when present; when IT carries
the tabs, the underline is the divider


## `@media (width >= 576px) and (height < 576px)`

…except where the two share a row — the short-wide screen (v3.5.10,
core.shell): there each draws its own part of the one line, the
header under the title, the tabs' underline under the tabs


## `:where(.s-app) > :where(.s-main-subheader:has(> .c-tabs-underline, > .u-scroll-x > .c-tabs-underline))`

Above `:where(.s-app) > :where(.s-main-subheader:has(> .c-tabs-underline, > .u-scroll-x > .c-tabs-underline)) { border-block-end: 0; }`:

its tabs, or its tabs in the scroller that fades them (v3.5.54): a region paints, its child scrolls


## `:where(.s-app) > :where(.s-main-header) > :where(.l-spread)`

TITLE ROW HEIGHT IS CONSTANT. Without this the row collapses to the title's
line box when a screen carries no verbs and no filters, and grows to a
control's height when it does — so moving between two tabs of the SAME
section shifted the title and the tabs by ~2px. The row now always reserves
one control height (the rack convention is --type: -1, which is what
--_control-h resolves to here), whether or not anything is in it.

Above `--type: -1;`:

the verb rack's scale (the convention is --type: -1 on header
controls). The step INHERITS, so the rack's buttons
pick it up for free; the title is untouched because headings set
their own step. Reserve the height and the row stops moving.


## `:where(.s-app) > :where(.s-main-footer)`

Above `:where(.s-app) > :where(.s-main-footer) { --bg: var(--cfg-main-bg); padding: 0.25lh max(1lh, env(safe-area-inset-right)) max(0.25lh, env(safe-area-inset-bottom)) max(1lh, env(safe-area-inset-left)); }`:

the dock: a lh of side room, and the safe-area insets
where the page runs to the phone's rounded corners in app mode
(viewport-fit=cover) — the home's account and bell must not sit in
the corner radius


## `:where(.s-app) > :where(.s-main-footer:has(> .s-nav-version:last-child))`

Above `:where(.s-app) > :where(.s-main-footer:has(> .s-nav-version:last-child)) { padding-block-end: 0.25lh; display: flex; flex-direction: column; gap: 0.25lh; }`:

the version tag LIVES IN THE UNSAFE AREA (Mike: "the
perfect thing to go in the unsafe area"): a footer that ends in the
tag drops the inset padding and the tag's box is the inset itself


## (section)

- On `:where(.s-app) > :where(.s-aside) { --bg: -0.6; padding: 0.25lh; }`: recessed: quieter than s-main (-0.3)

## `:where(.s-app:has(> .x-canvas))`

Above `--canvas: -0.2;`:

THE TONE STACK, and why this value. Three tiers have to stay legible:
chrome (nav -0.8, page/header -0.5) < canvas < a .c-card ON the canvas
(--bg: 0). Push the canvas to -0.06 and it collides with the cards
sitting on it; leave it at s-main's old -0.3 and it barely separates
from the page. -0.2 keeps roughly even air on both sides.

- On `--canvas: -0.2;`: the pair's shared tone — set once, read everywhere
Above `--canvas-gap: 0.25lh;`:

0.25lh is THE spacing unit in this system: the gap of .l-column/.l-row/
.l-spread and the padding of every .s-* region. The canvas gets the same
one. A bespoke value here is how a composed surface drifts out of step
with the compositions sitting inside it.

Above `& > :where(.s-main-header) { --bg: -0.5; }`:

chrome recedes to the page's own tone so the canvas is the only lit
surface: the content is a thing ON the page, not another region OF it.
The crumb bar is NOT in this list — it belongs to the app chrome above
it and keeps s-header's and s-nav's own -0.8, so the top strip
reads as one band rather than three tones stacked.
