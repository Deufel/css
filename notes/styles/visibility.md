# styles.css · @layer visibility

Every comment that was in `styles.css` inside `@layer visibility`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

EVERY FAMILY IS ITS OWN LAYER (v3.5.13): viewport,
tier, container and pointer, in that order, with mode after them all.
Each is none at rest and back by revert-layer, and revert-layer hands
the element to the family before it — so words of DIFFERENT families
on one element AND (class="mobile fine" is a phone's width and a
mouse), words of ONE family union (class="tablet desktop"). An OR
across families is two elements.

Breakpoints follow the Bootstrap grid boundaries: phones < 576 ·
576–768 tablet · ≥768 desktop. THIS FILE IS THE SINGLE SOURCE —
change thresholds here, in this layer; there is no override file.
(The old @layer project — the reserved downstream-consumer slot —
retired 2026-09-01, per Mike: single-tenant; app components live in
this file's components layer like every other component.)
THE GATES ARE :where()-WRAPPED (v3.1.1): zero
specificity like every rule.

A PHONE ON ITS SIDE IS STILL A PHONE (v3.5.10): the
viewport family asks which DEVICE this is, and a screen under 576px
on EITHER side is a phone's — .v-mobile shows there, .v-tablet and
.v-desktop only where the screen is also 576px tall and more. So a
short-wide screen takes every phone variant a template already
states (the rail gated off, a glyph for a word, the phone's menu)
and the shell's short-wide map (core.shell) arranges it. A phone
upright is under 576px wide and was .v-mobile before; a tablet and a
desk are 576px tall and more and read exactly as before.


## `@media (width >= 1920px) and (min-aspect-ratio: 2/1)`

Above `@media (width >= 1920px) and (min-aspect-ratio: 2/1) { :where(.v-ultrawide) { display: revert-layer } }`:

ULTRA-WIDE (v3.1.15): pixels AND aspect — a 21:9 desk
at 1920 and up, never a tall 4K; a member of the viewport family,
shown there alone (a control that only matters on such a screen)


## `@media (width >= 576px) and (height >= 576px)`

Above `@media (width >= 576px) and (height >= 576px) { :where(.c-crumbs) > :where(.v-mobile) + :where(a, span)::before { display: none } }`:

THE DOCK TAKES NO CLEARANCE (v3.1.9): the canvas
runs to the bottom edge under the pills — the dock's handle is the
relief for the rare control they cover. (v3.1.8 and before padded
s-main, the toolbar and the main footer by the bar's height; the
gap read as a hole once the dock was away.)

Above `@media (width >= 576px) and (height >= 576px) { :where(.c-crumbs) > :where(.v-mobile) + :where(a, span)::before { display: none } }`:

a gated crumb takes its separator with it (the home crumb is
.v-mobile; its follower's chevron must not stand alone wider)


## `@media (width < 576px), (height < 576px)`

A PHONE'S TITLE ROW (v3.5.20, Mike: "the same style
as the ones in the dock … we don't need to put areas around these"):
where the rail is gone the page header's title is a step down and its
Menu and its verbs are bare glyphs in the touch square, the app's and
a tab's alike. Here, past the hues and the states, so a verb's own
surface gives way.


## (section)

[RETIRED 2026-08] the declared aside width: asides are content-
sized now (containment removed in core.layout), so the auto track
hugs whatever one-off widget the flank carries.

[RETIRED 2026-08] the narrow shell re-flow: ONE topology. Dynamic
design is gates, not alternate grids — a region that cannot fit at
a width gates itself (.v-c-desktop on an aside) and its track
collapses. Narrow reachability of a gated flank is an app decision
(dock, drawer), not a shell re-slot.

DENSITY TIERS (component scale): small = the glyph alone; medium =
glyph + label; large = the full block. "and-up" is the multi-class
idiom (class="medium large"). The c-* family below remains the
LAYOUT band family — two families, two jobs.
THE 8rem BOUNDARY IS RAIL MATH: the tiers are what a rail's
content gates on, so small/medium must STRADDLE the rail's two
declared widths at EVERY type size. Icon width (glyph anatomy) tops
out ≈ 4rem at xl type; the labeled 8lh bottoms out ≈ 9.7rem at sm
type (rem is fixed, lh rides the type scale — that skew is why
10rem broke: labeled-at-sm fell into .v-small and stacked the foot).
8rem sits between them with margin on both sides.

the c-* family — the SAME breakpoints as .v-mobile/.v-tablet/.v-desktop,
measured against the CONTAINER instead of the viewport. Inside a pg
region the available width is the region's, not the window's (the
nav column eats 140–260px), so region content declares its ranges
against the surface it actually lives on. s-main-header and
s-main are the query containers (core.layout). The frame's wide
map (v3.5.5, from 1280px of its cell) has no word here: .v-c-desktop
is open-ended, and inside a card these ask the card.

(the ORIENTATION and HEIGHT gates — .c-portrait/.c-landscape,
.c-short/.c-tall, bare selectors on the zero-specificity debt list —
are purged with the .block they answered inside: v3.2.15, 2026-11-11; no template wore them.)


## `@media not all and (pointer: coarse)`

Above `@media not all and (pointer: coarse) { :where(.v-fine) { display: revert-layer } :where(.c-crumbs) > :where(.v-coarse) + :where(a, span)::before { display: none } }`:

the two words are exhaustive (v3.5.14): .v-fine is every pointer that is
not coarse, so a device reporting none still gets one of the two; a
gated crumb takes its follower's chevron with it, as the viewport's does


## `:where(.s-app) > :where(.c-hud.c-hud-dock)`

THE PERMANENT DOCK (v3.4.2; every touch device,
v3.4.6; its own row, v3.5.9; the installed app alone). The dock is .s-app > .c-hud.c-hud-dock, shown by its gate (.v-docked):
the shell's last row, area d, the row no region names, across the
whole width — every region ends above it by the shell's map — as
tall as --cfg-dock-inset, on --cfg-dock-foot, just clear of the home
indicator. What answers it from elsewhere — a frame taking no
clearance, the toasts no extra foot, a main footer giving the inset
back — asks the dock's own question (theme). Here, after the gates:
the bar out-ranks the slot utilities.

THE TILES ARE GLYPHS (v3.5.44, Mike: "make the dock icons
icon only and remove the contrasting colour from the dock"): the
dock stands on the main's own surface, a quarter line over its
tiles, and a tile — a .c-nav-icon of a group (.c-hud-bl, .c-hud-br) or of the
places (a <nav>, its tiles spread across the row) — is its glyph in
the touch square, named by its aria-label; the one shown is the nav
item's own fill (any truthy aria-current). The band, its paper tiles
and their words (v3.5.35–v3.5.40) are retired. The rule asks no
mode: the dock shows by its gate (.v-docked).

Above `& > :where(small) { place-self: end center; translate: 0 100%; }`:

the dock's footnote (a version) hangs under the tiles' row, in the foot (v3.5.22)


## `@media (width >= 576px) and (height < 576px)`

ON A SHORT-WIDE SCREEN THE DOCK IS A COLUMN (v3.5.10, "a layout strategy for … a somewhat smaller device that is
in landscape mode"). A phone on its side has no row to spend, so the
shell's map stands area d on the trailing edge (core.shell) and the
same element fills that column, as wide as --cfg-dock-side: the same
groups, turned — the first at the top, the second at the bottom, the
places down the column — each tile its glyph still. Guarded by the
short-wide screen alone — an iPad on its side is 768px tall and
keeps the row.


## `@media (width >= 576px) and (height < 576px) › :where(.s-app) > :where(.c-hud.c-hud-dock)`

- On `& > :where(small) { display: none; }`: the column has no foot for the footnote to hang in (v3.5.37)

## `@media (pointer: coarse) and (display-mode: standalone)`

Above `:where(.s-main-header:has(> hr, > .l-flank-end nav > .c-tabs-underline)) { border-block-end: 0; }`:

THE APP'S HEADER (v3.5.44; the tabs beside the tools, v3.5.45): where the dock stands a main header may draw its one line inside itself — under its opening rows, an hr, or the foot of the row that holds its tabs in a scroller — and then draws none at its foot. Asked here because those rows show where the dock does (their gate); every row is a primitive of its own. THE TABS' ROW is a .l-flank-end: the scroller of tabs, then the tools; the rule runs the row's whole foot, the tabs standing on it and the tools centred over it. The scroller may stand in a .l-column under the trail (v3.5.47): the tools are then centred over both lines.


## `:where(.s-app):where([data-ui-mode="focus"]) > :where(.s-banner, .s-header, .s-subheader, .s-nav, .s-toolbar, .s-aside, .s-main-aside, .s-footer)`

Above `:where(.s-app):where([data-ui-mode="focus"]) > :where(.s-banner, .s-header,`:

FOCUS MODE chrome-hide — lives here (not in core.layout) so it beats
component display rules. .c-crumbs sets display:flex in @layer components,
which is later than core.layout; only a rule at or after components can
hide a .s-subheader.c-crumbs. The media layer is the sanctioned home for
display-state switches (the .v-mobile/.v-tablet/.u-print gates above), and focus
mode is exactly that kind of switch.


## `:where(.s-app):where([data-ui-mode="focus"]) > :where(.s-main.x-canvas)`

focus mode hides the toolbar but :has() still sees it in the DOM — the
card would keep a squared, flush left edge against a rail that is no
longer there. Re-solve to the lone-main shape (this layer is later than
skin, so it wins).


## `@media print`

PRINT — the ink-on-paper view. The themed surfaces are a screen medium;
on paper the system becomes austere. Keep s-main* (content + its header
for context), drop every other chrome region, and quiet the surfaces to
white while KEEPING borders — hairline structure, no fill. This is where
Tufte's asceticism lives without compromising the screen experience.

Above `@page { size: letter; margin: 0.5in; }`:

THE PAPER IS LETTER (v3.1.2: "optimized for 8½ × 11"): one
sheet, half-inch margins. THE CANVAS KEEPS A HEIGHT: a block page
makes s-main auto-high, and a size container inside it (a board's
cell) then has no height at all — it printed nothing. The main is
let free and a main's cell is given the sheet's height less the
head, so its board arranges on paper as it does on a screen.

Above `@page s-paper { size: letter; margin: 0; }`:

s-paper ON PAPER: the sheet is the page. It carries its own margin,
so its named page has none, and at its real width its scale is 1.
Here and not in core.shell because an @page in a later layer wins
over a named one in an earlier layer.

Above `:where(html:has(.s-app), body:has(.s-app)) { height: auto; overflow: visible; }`:

THE FRAME ON PAPER (v3.4.5, "close but … a more
consistent output"): a sheet is not a screen to fit. An .l-areas frame
keeps its map — the areas, the columns — but the frame and its cell
grow with what they hold and a row is as tall as its tallest card; a
card prints its whole body, never the window it scrolled, still a
container across (its tiers and gates ask its width), and never
splits at a sheet's edge.

- On `:where(html:has(.s-app), body:has(.s-app)) { height: auto; overflow: visible; }`: the shell's clip is the screen's: a frame runs on to a second sheet
- On `& > :where(figure) > :where(svg) { position: static; block-size: auto; } }`: a fitted drawing prints at its own aspect
Above `:where(.s-app) :where(button:not(.c-link), [popover], .c-crumbs, .c-tabs, .c-tabs-underline, .c-button-group, .c-fab-1, .c-fab-2, .c-fab-3, .c-hud) { display: none; }`:

PAPER TAKES NO ACTION (v3.1.3): no verb, no menu, no
trail, no tab prints — the main header keeps its title, the canvas
its facts; the subheader (the tabs) goes with the rails; a segmented
control goes with its buttons (v3.4.5); with no verb beside it the
title prints whole, as many lines as it takes (v3.5.1)

Above `:where(.s-app) :where(button.c-link) { text-decoration: none; }`:

a link-button names a thing (an order's number): it prints as its words (v3.5.17)

Above `:where([data-ui-theme], body, .s-app, .s-main, .s-main-header, .s-main-subheader,`:

surfaces → white; borders stay. Regions and painted components lose
their fill but keep their outline — the canvas under them too, and a
.c-surface, which has no outline to keep (v3.4.5: a sheet is white
whether or not the browser prints backgrounds).

Above `:where(.s-main, .s-main *) { --fg: -1; }`:

ink → black on white, regardless of screen tone

Above `:where(.s-main) { max-inline-size: none; }`:

let content use the full page width on paper
