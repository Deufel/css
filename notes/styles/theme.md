# styles.css · @layer theme

Every comment that was in `styles.css` inside `@layer theme`, in source order, under the selector it sat in or above. `grep` a class name to find its note.

THE THEME RULE (Mike, 2026-12-11): a theme, a skin and every `data-ui-*`
setting attribute (theme, skin, size, font, radius, motion) assigns
`--cfg-*` values and nothing else (`color-scheme` beside `--cfg-dark` is
the one browser hint). The cores derive everything from the cfg on every
element (`:where(*)`), so moving a cfg anywhere, on the root or on any
element, re-derives everything under it. Never resolve a derived `--_*`
from a cfg in the theme layer: a value resolved at the root is inherited
already computed, and a cfg moved lower down would change nothing.


## `:where(:root)`

Above `--hue: 255;`:

defaults

- On `--_surf: var(--_anchor-zero);`: until something paints, contrast the paper
- On `--cfg-dark: 0;`: 0 light, 1 dark (a fraction lies between). core.color mixes the light and dark poles by it, so this is the whole light/dark switch
Above `--cfg-content-1: min(40ch, 94vw);`:

THE CONTENT LADDER (2026-10-01, Mike: the Open Props spelling —
.u-content-1 · .u-content-2 · .u-content-3): the three widths a surface
may take, in ch so they resolve in the WEARER's type and grow with
--type and the text-size preference; 94vw keeps a floating surface
off the viewport's edges. 1 a column (a wizard station, a confirm,
a form alone) · 2 reading (a settings leaf, prose, the default
dialog) · 3 working (a record page's grid, a workbench dialog).

- On `--cfg-content-4: min(150ch, 96vw);`: THE WIDE BENCH (v3.2.10): a table of many columns — the held rows, a mapping of a sheet — reads at its width, not the reading rung's
Above `--cfg-fg-ink-d: 0.16; --cfg-fg-ink-l: 0.96;`:

engine tuning (plain numbers; ink-pole L pairs are 0–1)

- On `--cfg-fg-ink-d: 0.16; --cfg-fg-ink-l: 0.96;`: neutral ink L on light / dark hosts
- On `--cfg-fg-chr-d: 0.45; --cfg-fg-chr-l: 0.80;`: chroma  ink L on light / dark hosts
Above `--cfg-lt-flip: 0.66; --cfg-lt-st-neut: 1;`:

THE POLES: the light bank (--cfg-lt-*) and the dark bank (--cfg-dk-*),
each a neg / zero / pos anchor plus flip and st-neut. core.color picks
between the banks by --cfg-dark on every element; a theme moves a pole
by setting it, anywhere.

Above `--cfg-hue-suc: 145; --cfg-hue-inf: 255; --cfg-hue-wrn: 75; --cfg-hue-dgr: 25;`:

semantic hues — .u-suc/.u-inf/.u-wrn/.u-dgr consume these


## `@media (prefers-color-scheme: dark)`

theme switch — OS default · runtime attribute · static island.
The OS rule is guarded against every explicit trigger, so a manual
light choice wins over prefers-color-scheme: dark. The dark remap is
stated twice (a media query can't join a selector list) — change both.
Each switch sets only color-scheme and --cfg-dark.


## `:where(:root[data-ui-theme="dark"]), :where(.u-dark)`

:root[…] (0,1,1) — MUST outrank the :root base block (0,1,0) AND the
OS media rule; the old :where() wrapper had specificity ZERO, so an
explicit dark could never beat the base light anchors (dark rendered
light; only System worked). Manual choice > OS > base, by specificity.


## `:where(:root)`

Above `--cfg-type-min-vw: 360px;`:

THE THREE SCREENS (v3.5.0): the small screen (a
phone), the design screen (the laptop the product is drawn and
tuned on, so every page tuned there keeps fitting) and the large
screen (4K), each its width, its base — step 0, px without the
unit — and its ratio. The phone and the laptop read the v3.4 type
to rounding; a larger screen grows toward the large anchor (Mike,
2026-11-16: a large TV and a small phone show about as many lh and
ch, read from their distances). Step 0 on the design screen,
14.7px, sits just under 16px, so editable fields lean on the
input-only font floor to dodge iOS focus-zoom.

Above `--cfg-type-size: 1;`:

THE SIZE: a multiplier on every step — the size switch sets it

- On `--cfg-control-lead: 2.06;`: line-box 1.5 + 2×0.28 vertical padding
Above `--cfg-wght-base: 400; --cfg-wght-step: 90; --cfg-wght-max: 850;`:

optical weight


## `:where([data-ui-size="sm"])`

Above `:where([data-ui-size="sm"]) { --cfg-type-size: 0.9; }`:

THE SIZE SWITCH multiplies every step (v3.5.0; the sizes are
the product's to tune) — it never bounds the type


## (section)

- On `:where([data-ui-size="xl"]) { --cfg-type-size: 1.35; }`: marketing

## `:where(svg[viewBox]) > :where(*)`

Above `:where(svg[viewBox]) > :where(*) { --cfg-type-screen: var(--cfg-type-mid-vw); --cfg-type-size: 1; }`:

A DRAWING IS DRAWN FOR ONE SCREEN (v3.5.0): a px is
a screen's unit, but inside a coordinate system that scales its
content — an svg with a viewBox — a unit is the drawing's. The
drawing's box is sized in lh/em, so it has already taken the screen
and the size, and it scales everything inside with it; the words in
it are therefore read at the design screen and size 1, whatever the
real ones are — taken twice, a 4K screen's figure outgrew its ring.
The svg itself keeps the page's type: an icon is sized in its own em.


## `:where([data-ui-font="grotesk"])`

Above `:where([data-ui-font="grotesk"]) { --cfg-font-ui:"Hanken Grotesk",system-ui,sans-serif; --cfg-font-display:"Hanken Grotesk",sans-serif; --cfg-font-mono:"Spline Sans Mono",ui-monospace,monospace; font-`:

font switch — orthogonal to skin; consumers load the webfonts. Sets the
three font cfgs only; base applies font-family on html and on any
[data-ui-font] element (font-family inherits as a resolved value, so it
must be re-applied where the cfg changes).


## `:where(:root)`

- On `--cfg-radius: 9px;`: geometry — consumed by components
- On `--cfg-touch: 2.75rem;`: the least recommended touch target, 44 CSS px (Apple HIG; WCAG 2.5.5):
a hud fab and a dock control are exactly this wide (v3.4.3)
- On `--cfg-motion: 1;`: motion multiplier (a later formal pass)
Above `--cfg-dock-foot: max(env(safe-area-inset-bottom, 0px) - 0.75lh, 0.5lh);`:

THE PERMANENT DOCK (v3.4.2; every touch device,
v3.4.6; its two pills, v3.5.4) — the rule is in
the visibility layer; its one number has its home here. In the
installed app on a touch device, a phone or a tablet, the shell's
last row is the dock: the browser's two glass pills, standing over
the home indicator's inset.
--cfg-dock-foot is the gap under the pills: the bottom inset less
three quarters of a line — an iPhone's 34px inset is the home
indicator's, which ends 13px up, so the pills stand just clear of
it, not a whole inset over it (v3.5.6, "move the
dock down a bit") — half a line where a device has less.
DERIVED: --cfg-dock-inset, the dock's height — the touch square, a
quarter line over it (the engine's --gap; half a line while the
tiles stood on a band) and
the foot; 0 wherever no permanent dock
stands: it stands in the installed app (the .v-app gate's
question) on a touch pointer (the .v-coarse gate's, the dock's own — a
token on :root cannot read an element's gate, so it asks the gate's
question). A surface pinned to the viewport that must not sit under
the dock (the hud, a .c-modal) takes it as its foot; its lines are
the wearer's, the body's line in each of them.

Above `--cfg-dock-side: 0px;`:

THE TRAILING EDGE OF A SHORT-WIDE SCREEN (v3.5.10)
— DERIVED, the shell's last column there (core.shell): nothing on
any other screen; on a short-wide one the device's trailing inset;
and where the permanent dock stands — the app on a touch pointer —
the dock's COLUMN on that inset: the touch square and a quarter
line each side. The dock takes no row there, so --cfg-dock-inset is
nothing. What is pinned to the viewport (the hud, a .c-modal) ends
on it as it ends on the row.

Above `--cfg-main-bg: -0.3;`:

THE MAIN'S POSITION (v3.5.6): the surface the main column's regions
stand on — its header, subheader, body, footer, the toolbar — and
the permanent dock's row under them, one number

WHERE THE DOCK STANDS is one question, asked here for the tokens
and by the .v-docked / .v-undocked gates (mode) for everything else: a
touch pointer in the installed app (v3.5.44, Mike: "the
dock only goes in app mode"). A browser tab has none at any size, a
phone's included (v3.5.35 stood one there): its title row keeps its
controls. The band of v3.5.35 and its two numbers (--cfg-dock-band,
--cfg-dock-corner) are retired: the tiles are glyphs on the main's
surface.


## `@media (pointer: coarse) and (display-mode: standalone) and (width >= 576px) and (height < 576px)`

v3.5.24: the dock's column stands WITHIN the trailing inset, never beside it — a phone on its side reports the island's inset on both edges, and the band beyond the dock stood empty


## `:where([data-ui-skin="carbon"])`

skins — a skin is only --cfg-* values (moved from the exception layer
to theme, 2026-12-11): the extremes the system lerps between, re-picked: the surface
anchors per bank and the chromatic ink's poles (--fg: 1 lands on the
skin's accent; the formula is the root's, unchanged)

- On `--cfg-fg-chr-d: 0.557; --cfg-fg-chr-l: 0.647; --cfg-fg-chroma: 0.21;`: the chromatic ink's extremes: the skin's own accent

## `:where([data-ui-skin="material"])`

- On `--cfg-fg-chr-d: 0.496; --cfg-fg-chr-l: 0.835; --cfg-fg-chroma: 0.11;`: the chromatic ink's extremes: the skin's own accent

## `:where(:root:has([data-ui-motion="off"]))`

Above `:where(:root:has([data-ui-motion="off"])) { --cfg-motion: 0 }`:

the ::view-transition pseudos hang off <html>, but the pref attribute
rides the #html div — :has() carries it up so motion off/debug governs
the cross-document transition too (2026-09-01)


## `@media (prefers-reduced-motion: reduce)`

MOTION IS ONE CFG: --cfg-motion, 1 normal, 0 none, 10 ten times slower.
data-ui-motion off / on / debug and the reduced-motion preference only
set it. core.type turns it into the three durations on every element,
so a theme or any element may set --cfg-motion directly (e.g. 0.5).
Radius the same: data-ui-radius 0–3 only sets --cfg-radius; the steps
come after the skins in source, so an explicit corners choice outranks
a skin's radius (colour and shape are separate choices).
