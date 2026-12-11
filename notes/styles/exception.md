# styles.css · @layer exception

Every comment that was in `styles.css` inside `@layer exception`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

- On `@layer exception {`: the .x- voices of card and surface, split from block (C5: one prefix, one layer)

## `:where(.x-card)`

.x-card — a card voiced with the focus hue on its edge; .x-surface — a surface a step further lifted.
The plain .c-card and .c-surface they start from are in block.


## `:where(.x-pri)`

Above `:where(.x-pri) { --lift: initial; --bg: 1; --fg: -1; }`:

.x-pri — the full-blast POSITION on the scale; label is max-contrast
neutral. Opts out of the semantic ink commit by setting --fg literally.


## `:where(.x-sec)`

.x-sec — frosted glass: engine-resolved translucent fill (RCS off the
element's own resolved surface — no channel intermediates), a
hue-tinted rim derived from the HOST surface, and NO --_surf publish:
the label must contrast what shows through, not the faint fill.


## `:where(.x-sec:not(:disabled, [aria-disabled="true"])) > :where(span)`

Above `:where(.x-sec:not(:disabled, [aria-disabled="true"])) > :where(span) { --fg: -0.9; }`:

semantic .x-sec (.u-suc/.u-inf/.u-wrn/.u-dgr): the GLYPH keeps the hue-locked
ink, the LABEL returns to neutral (Mike, 2026-08-31 — hue on both
reads loud; neutral text is the premium read). The span re-runs the
resolver at -0.9, which walks the NEUTRAL pole regardless of the
inherited hue-lock; a no-op on non-semantic .x-sec (same -0.9).


## `:where(.x-sec[aria-pressed="true"])`

Above `:where(.x-sec[aria-pressed="true"]) { --bg: 1; --fg: var(--_sem-ink, -1); background-color: var(--_bg); --_surf: var(--_bg); --_surf-bg: var(--bg); }`:

a PRESSED .x-sec is solid: the skin's translucent fill
was out-cascading the button-group's pressed rule, so a held toggle
read the same as its neighbours


## `:where(.x-bare):where(button, .c-btn)`

Above `:where(.x-bare):where(button, .c-btn) { border: 0; --bg: 0; }`:

disabled rolls the label back WITH the glyph (2026-09-01, per Mike:
the neutral-label rule was overriding the drained ink) — with no
span-level --fg the button's disabled -0.3 inherits into both.

Above `:where(.x-bare):where(button, .c-btn) { border: 0; --bg: 0; }`:

.x-bare — the chrome-less verb: no border, transparent at rest (the glyph
IS the control); hover still lifts. Back-chevrons, inline dismissals.


## `:where(.s-app) > :where(.x-canvas)`

(the standing "active" state is aria-pressed="true" now, and disabled
ink lives in @layer state, which comes after this one)

the canvas, as PAINT — no spanning element
The toolbar is tertiary navigation FOR the content beside it, so the two
must read as one rounded card. That used to be a real element (.pg-canvas)
spanning both areas, with the regions riding transparently on top — which
inverted the painter contract and restated the inset three times.

MEASURED (2026-08): two abutting regions painting the SAME tone show no
seam — .s-app has no grid gap, so the split-corner composition is
pixel-identical to the spanning element. The card is therefore now pure
conditional paint: every canvas region defaults to the full rounded
inset, and each ADJACENCY zeroes the shared edge. The grid state is the
conditional; :has() reads it. Add or remove a region and the corners
re-solve — nothing to opt out of, nothing empty to detect.

A screen opts in by putting .x-canvas on the regions themselves (each
region builds its own part of the page): s-toolbar, s-main, and —
should a screen ever use it — s-main-footer.

every canvas region paints the shared tone itself (the normal painter
contract) and defaults to the FULL rounded inset — a lone s-main.x-canvas
is the whole card, four corners, no other rule needed.


## `:where(.s-app) > :where(.s-toolbar.x-canvas)`

ADJACENCIES — each zeroes the edge it shares, in logical properties.
toolbar | main(+footer): the vertical seam


## `:where(.s-app:has(> .s-main-footer.x-canvas)) > :where(.s-main.x-canvas)`

main over footer: the horizontal seam


## `:where(.s-app) > :where(.s-main.x-canvas) > :where(table)`

(The old NO-BLOCK-PADDING-ON-s-main doctrine is RETIRED, it
protected a sticky table head inside a region-level scroller, and
s-main no longer scrolls — components own their scrolling, sticky
heads stick inside their own .u-scroll-y, and s-main wears the
system's uniform 0.25lh padding like every other composition.)

Card-in-a-card is the defect this invites, and a bare table is where it
shows: the table recipe is itself a card. Directly on the canvas it
drops the frame and adopts the canvas tone. Scoped to a DIRECT child so
a table inside a real .c-card section keeps its own frame.

Above `& :where(thead th) { --bg: var(--canvas); }`:

THE STICKY HEAD MUST BE TOLD THE TONE. --bg is registered
inherits: false — "a surface's position must not leak to children" —
so the head does NOT pick up the canvas value set on the table above.
Left alone it falls to the initial 0 and paints the brightest tone in
the system, which is why it read as a pale band floating over the
list. It keeps a paint (it has to occlude the rows passing under it);
it simply paints the surface it is sitting on.


## `:where([data-ui-skin="carbon"])`

skins — the extremes the system lerps between, re-picked: the surface
anchors per bank and the chromatic ink's poles (--fg: 1 lands on the
skin's accent; the formula is the root's, unchanged)

- On `--cfg-fg-chr-d: 0.557; --cfg-fg-chr-l: 0.647; --cfg-fg-chroma: 0.21;`: the chromatic ink's extremes: the skin's own accent

## `:where([data-ui-skin="material"])`

- On `--cfg-fg-chr-d: 0.496; --cfg-fg-chr-l: 0.835; --cfg-fg-chroma: 0.11;`: the chromatic ink's extremes: the skin's own accent

## `:where([data-ui-radius="0"])`

Above `:where([data-ui-radius="0"]) { --cfg-radius: 0px; }`:

AN EXPLICIT CORNERS CHOICE OUTRANKS A SKIN'S DEFAULT (2026-09-29): the
theme layer's [data-ui-radius] steps restated here, after the skins, so
colour (the skin, the hue) and shape (the corners) are separate choices
a person makes apart — a skin only proposes a radius.


## `:where([data-ui-card="lined"]) :where(.l-areas) > :where(.c-card)`

THE LINED LOOK OF A CARD — A DEMONSTRATION (v3.4.0; Mike, 2026-11-12:
the two looks are "a guideline not the fundamental requirement, just
demonstrating the concept"). Said once above the cards
([data-ui-card="lined"], on the frame's cell): the same card with no
surface of its own — its title a small-caps label on a hairline, its
action words in the hue. Nothing else of the card changes; no switch
is built for it. On the small map the hairline is the card's top
edge, since a title there may not be shown.


## `::view-transition-image-pair(root)`

Above `::view-transition-image-pair(root) { isolation: isolate; }`:

@view-transition { navigation: auto; }  — KILLED (per Mike:
"more trouble than it's worth"). Measured evidence, 2026-09-04: with
the opt-in active, EVERY same-origin navigation stalled ~4s — the
old document was held (its SSE stream stayed open four seconds past
the new document's GET) waiting for a snapshot that never came,
then the transition TIMED OUT and was skipped, showing the naked
white interstitial. Cross-origin navigations (no VT possible): 21ms.
So the transition delivered all cost and no cross-fade. The baked
meta color-scheme keeps plain swaps dark-to-dark. The rules below
stay for any future SAME-document transition experiments; the
html[data-vt-ran] probe stays armed — re-enabling starts by
uncommenting this line and watching that probe.

Above `::view-transition-image-pair(root) { isolation: isolate; }`:

⚠ THE BLEND IS LOAD-BEARING (2026-09-01, the FOUC hunt): the UA's
default cross-fade applies plus-lighter through its OWN animation,
so overriding animation-name silently wiped it — mid-transition the
two half-transparent snapshots summed below 100% and the raw canvas
flashed through on EVERY navigation (read as FOUC). Restoring the
blend explicitly, with LINEAR timing on both sides so the opacities
sum to exactly 1 at every instant, makes the cross seamless again;
the blur rides on top.


## (section)

THE SHELL STANDS STILL (2026-09-01, per Mike): chrome that is
identical on both documents gets its OWN named group — a named
subtree is lifted out of the root snapshot, so the cross-blur
covers only what actually changes. An identical pair cross-fades
invisibly (and when the nav's aria-current mark moves, only that
region softly swaps). Geometry is safe to name because these
regions keep one size across pages at a given density.

⚠ ONE NAME, ONE RENDERED BOX: a view-transition-name
shared by two RENDERED elements makes Chrome skip the ENTIRE
transition — every navigation becomes a hard cut that reads as
page-wide FOUC. The responsive ladder ships literal duplicates
(.c-hud.v-mobile beside .c-hud.v-tablet.v-desktop), saved today only by the
hidden tier's display:none; name each tier DISTINCTLY so a gate
tweak can never collide them.
