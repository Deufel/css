# styles.css · outside any layer (file header, the spine)

Every comment that was in `styles.css`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

styles.css — one file, thirteen cascade positions, four engines.
https://github.com/Deufel/css · the CDN: cdn.jsdelivr.net/gh/Deufel/css@<tag>/styles.css

THE SPINE (declared once, below; the only place layer order is set)
  reset          the modern reset — no sizes, no colours
  core.color     surfaces and ink as positions on a three-anchor walk
  core.type      the type scale IS the spacing system (lh / em only)
  core.shell     the shells: .s-app (.s-* regions), .s-paper (a sheet),
                 .s-marketing (a landing page of full-bleed bands) and
                 .s-document (a documentation site)
  theme          ALL config — every knob has its single home here
  base           bare-element defaults (consumes the cores)
  composition    the layout primitives (.l-row .l-column .l-grid .l-columns …)
  block          the components — styled HTML, one callout each; a
                 product's own blocks are .b-* classes (2026-12-10)
  utility        call-site helpers — late, so a helper beats a block
  exception      what overrides a block from outside: shipped variants,
                 standing states (data-ui-state), modes (print, focus,
                 view transitions)
  visibility     the display gates — revert-layer; after every block, so a
                 gate out-ranks every display a block ever sets
  mode           the installed app or a tab — the same form one layer
                 later, so it ANDs with a display gate

The four cores are orthogonal: each reads nothing from the others
(the shell reads type's lh — the one sanctioned direction).
Everything from composition down is a CONSUMER and may read all four.

THE THREE LAWS
1 Zero specificity. Every selector is :where()-wrapped; within a layer
  only source order breaks a tie. A specificity fight is a bug.
2 No !important. Important declarations invert layer order and would
  beat the gates. None, anywhere: paper is a print block in exception.
3 Locality. A block's parts and states nest inside its one rule;
  nothing about a block lives anywhere else. Visibility is the single
  exception, by design: a part wears a device or pointer gate, and the
  gate layer owns the only two states, none and revert-layer — so a
  part may use any display. A block is ONE layout (v3.2.0): it fills
  the cell it is handed and never rearranges by the cell's size.

THE VOCABULARY A TEMPLATE MAY USE
  .b-*             a product's block: a class on a semantic element
                   (section, article, nav), never a custom element
  .l-cell            a box the page sizes (composition) — a grid track, a
                   region; a block fills it and never changes its layout
  .l-areas           the page's arranger (composition, v3.4.0): a grid of
                   named areas that fills its cell and never scrolls,
                   one map a width of the main region
  .l-areas > .c-card   THE CARD (block, v3.4.0): a block's chrome and its
                   size container — header · nav · ONE body that
                   scrolls · footer; what it holds measures the card
  gates            .v-mobile .v-tablet .v-desktop .v-ultrawide · .v-small .v-medium .v-large ·
                   .c-* · .v-fine .v-coarse (visibility) · .v-app .v-browser · .v-docked .v-undocked (mode)
  helpers          .u-suc .u-inf .u-wrn .u-dgr · .u-num · .u-bg · .u-bw · .u-glass …
                   (utility — the closed list)
  state            data-ui-state="…" tokens, matched ~= ; native and
                   ARIA state first (disabled, aria-pressed, :open)
  engine           --hue --hue-shift --hue-lock --bg --lift --fg
                   --type --gap — inline where a value is data

DERIVATION: a mechanical re-layering of system.css (2026-10-08) — every
rule body carried verbatim, re-homed on the new spine:
  core.layout → core.shell + composition (split at the primitives)
  components  → block        utility → utility      media → visibility
  skin        → exception    view-transitions → exception
Comments inside carried-over sections may still name the old layers.

CAVEATS RESOLVED (v3.2.15, 2026-11-11): the templates
are migrated — the .block alias (its `@container block` body)
and the .c-portrait/.c-landscape/.c-short/.c-tall gates are purged; no
template wore them, and a block that turns by its cell's shape is what
v3.2.0 retired.

- On `core.color, core.type, core.shell,`: the three cores — orthogonal, standalone
- On `theme, base,`: all config · bare-element defaults
- On `composition, block, utility,`: layout primitives · components · call-site helpers
- On `exception, state, visibility, mode;`: variants, modes · the state paint · the display gates · app or tab, last

## `@property --bg`

Above `@property --bg { syntax: "<number>"; inherits: false; initial-value: 0 }`:

registrations — the only @property declarations; everything else is config in theme


## `@property --fg`

Above `@property --fg { syntax: "<number>"; inherits: true; initial-value: -0.85 }`:

a surface's position must not leak to children


## `@property --hue-shift`

Above `@property --hue-shift { syntax: "<number>"; inherits: true; initial-value: 0 }`:

animated (link hover)


## `@property --lift`

Above `@property --lift { syntax: "*"; inherits: false }`:

animated (link hover)


## `@property --gap`

Above `@property --gap { syntax: "*"; inherits: false }`:

must not inherit; MUST have no default anywhere — unset → guaranteed-invalid → --_pos falls back to --bg


## `@property --rule`

Above `@property --rule { syntax: "*"; inherits: false }`:

per-composition rhythm knob (style API); must not leak into nested compositions — unset → guaranteed-invalid → the primitive's own default


## `@property --columns`

Above `@property --columns { syntax: "*"; inherits: false }`:

a composition's separators (style API): a line drawn in its gaps — the gap decorations, column-rule/row-rule; must not leak into nested compositions — unset → no line


## `@property --rise`

Above `@property --rise { syntax: "*"; inherits: false }`:

.l-columns' column count or width (style API); must not leak into a nested .l-columns


## `@property --area`

Above `@property --area { syntax: "*"; inherits: false }`:

.l-rise's cqb share (style API); must not leak into nested sized canvases


## `@property --_slide`

Above `@property --_slide { syntax: "<number>"; inherits: false; initial-value: 0 }`:

the area an .l-areas child names (style API); must not leak into what the child holds — a frame nested in a card places its own


## `@property --_fade-inline-start`

Above `@property --_fade-inline-start { syntax: "<number>"; inherits: false; initial-value: 0 }`:

animated (a pocket's slide, 1 shut → 0 open): the one clock its translate and its cut both read (v3.5.49)


## `@property --areas-wide`

Above `@property --areas-wide { syntax: "*"; inherits: false }`:

animated (THE SCROLL FADE, v3.5.54): an edge's fade, 0 none → 1 whole, lit by the scroller's own scroll timeline


## `@property --_sem-ink`

Above `@property --_sem-ink { syntax: "*"; inherits: false }`:

an .l-areas frame's maps, one a width of its cell and one for a short-wide cell (style API): a grid-template each; must not leak into a frame nested in a card


## `@property --type`

Above `@property --type { syntax: "<number>"; inherits: true; initial-value: 0 }`:

type.css — the TYPE concern. Standalone, orthogonal, complete.

Type IS the spacing system: everything downstream spaces itself in
em / lh, so one knob moves size, lead, tracking, weight — and thereby
every gap and padding in the system. There is deliberately NO separate
spacing API.

PUBLIC API:
  --type   the step, INHERITED: set it on an element or a
           container — the subtree follows unless an element sets its
           own. SEVEN STEPS, −3 … +3 (v3.3.0): h1=3, h2=2, h3=1,
           h4–h6=0, p=−1, small=−2, sub/sup=−3; bare text and
           controls stand at 0. The scale is continuous, so
           fractional steps are legal (the system uses −0.5 itself).
           Absolute, never compounding: −1 inside −1 is still −1.
THE SCALE (v3.5.0) is stated at three screens — a small one, the
design screen and a large one (--cfg-type-min-*, -mid-*, -max-*), each
a width, a base (step 0, px without the unit) and a ratio, so a step
there is base × ratio^--type. Between two neighbours a step runs in a
straight line with the screen's width; outside them it holds. THE
SCREEN is its width, or its height × 1.684 (the design screen's
1280/760) where that is less. THE SIZE (--cfg-type-size, the
[data-ui-size] switch) multiplies every step. Nothing else bounds it.
A DRAWING IS DRAWN FOR ONE SCREEN: inside an svg with a viewBox a unit
is the drawing's, not a px, and the box scales the whole drawing —
so its words are read at the design screen and size 1.
PUBLIC OUTPUTS:
  --_font-size   the resolved, unfloored size. Components may read it
                 for the iOS floor idiom:
                 font-size: max(16px, var(--_font-size))
                 and for a box that keeps the step while the element's
                 own text is set smaller (the avatar riding a .c-nav-item)
  --_step        the element's step as a multiple of step 0 on the
                 design screen — its ratio^--type
  --_control-h   THE shared control height — resolved per element
                 against its OWN unfloored size, so every set-height
                 control lands on one height at a given --type.

ORTHOGONALITY: this file reads nothing from colour or layout.
REGISTRATION: one, --type — a number that inherits; a step
means the same thing everywhere because the scale is absolute. All
config is plain inherited custom properties with their single home in
@layer theme.

Above `@property --type { syntax: "<number>"; inherits: true; initial-value: 0 }`:

--type INHERITS (canon change): a container's step flows to
everything below it, the way every author already assumes. Safe because
the scale is ABSOLUTE (pow off the configured base, not em-relative) —
inheritance cannot compound: −1 inside −1 is still −1. Elements that set
their own step keep it (normal cascade). This retired .type-flow, whose
utility-layer placement had a wart the native cascade fixes: it squashed
component-set steps (a .c-badge's −2) instead of respecting them.


## `@property --row-width`

Above `@property --row-width { syntax: "<number>"; inherits: false; initial-value: 1 }`:

components (continued) — the FULL port. Every painter converted to the
two-channel contract; every rogue colour formula rebuilt on the
anchors. Audit trail per component in component-check.html.

Above `@property --row-width { syntax: "<number>"; inherits: false; initial-value: 1 }`:

--row-width: registered because non-inheritance is load-bearing —
a field's row share must never leak to siblings/children.


## (section)

reset — minimal, modern-only, deferential to the cores.
No font-size / line-height (type owns them). No px/rem spacing.

the semantic ink-commit flag; unset → components fall back to resting --fg

core.color — the resolver.

core.type — the scale.

layout.css — the LAYOUT concern. Standalone, orthogonal, complete.

Pure geometry: the .s-app shell, the composition primitives, and the
responsive gates. Spacing is lh/em ONLY — layout consumes Type's
rhythm (the one sanctioned inter-core dependency, and it points one
way: layout reads lh; type reads nothing back).

Colour appears in exactly one form: the painter contract from
color.css (.s-* regions are surface publishers: --_surf + --_surf-bg). No colour math,
no literals, no other --_* reads.

NOT here (they are components, not layout): .c-drawer, .c-modal, .c-menu —
they paint, animate, and carry borders. .c-hud IS here: it is pure
positioning (a click-through slot grid).

Layers in this file: core.layout · utility (geometry slice) · media.
The gates MUST cascade after components (the display battle), which is
why `media` is a separate late position in the spine — a concern may
span layers; the file is the concern boundary.

theme — ALL colour config. A theme = --hue + two banks of
(three anchors · flip · st-neut). Everything else is engine tuning.

theme (type slice) — ALL type config, including everything that used
to hide in @property initial-values.

theme — cross-concern config that fits no core.

base (type slice) — the element → step mapping.

base — bare-element defaults consuming the cores.

composition — the layout primitives (was the second half of core.layout).
Pure geometry, zero specificity; a block placed inside one keeps its own
insides, because block cascades later.

components — the representative set, on the new painter.

SMALL RECIPES — the leftovers of the retired product block, kept
because each reads as general. Same layer as every other component;
this block sits later in the file, so on an equal-specificity tie
these win. Product-only recipes live in the product's own sheet,
loaded after this one.

block — THE CARD IN A FRAME (v3.4.0). LAST of the
block sections: the card's parts are made of other recipes (a tab
strip, a table, a button) and out-order them at zero specificity.

utility — the colour-owned utilities (late so a call-site helper
beats a component's own hue/ink).

utility (geometry slice) — pure-geometry utilities owned by layout.
[cleanup: the duplicate .u-scroll-x rule in the old file is deduped]

utility — the non-core slice.

state — what an element IS right now, painted once for everything.
THE HOOKS are native pseudo-classes (what the browser knows: :hover,
:active, :focus-visible, :checked, :disabled, :open) and ARIA states
(what the app knows: aria-pressed, aria-selected, aria-current,
aria-expanded, aria-invalid, aria-disabled, aria-busy). data-ui-state
is kept only for states with no ARIA word (away, unread, read,
leaving, editing). A state never paints: it moves the knobs the colour
engine reads (--state, --bg, --fg, --lift, --hue-lock), so every
component gets the same states with no rules of its own.
THE LOCALITY EXCEPTION (decided 2026-12-10): state PAINT is global and
lives here; state GEOMETRY (a tab's underline, a chevron's turn) stays
in its block. This layer sits after exception, so a state beats any
variant (.x-bare, .x-pri, .x-sec) and only the display gates come later.
HOVER is only where the device hovers, and nothing moves on hover.

skin — the shipped variants. NOT the project layer: project is the
author's, reserved and empty.

CROSS-DOCUMENT VIEW TRANSITIONS — their own layer, SIMPLIFIED
(2026-09-01, per Mike: "ditch the complex view transitions for now
and just use the cross blur everywhere until product is stable").
The directional machinery — data-vt axes, the vt-main named group,
eight push keyframes, the head's direction script — is RETIRED with
it; git holds the whole figure if it ever returns. What remains is
ONE uniform transition: every navigation cross-fades through a
slight blur, ~160ms, riding --cfg-motion so reduced-motion (which
zeroes the knob) collapses it to an instant swap.

media — responsive show/hide via revert-layer. LAST meaningful layer:
the gate's display must out-rank a component's display. (Inline display
still wins — never set display inline on a gated element.)

Why display (not visibility/opacity): display:none removes the element
from the tab order AND the accessibility tree, so the hidden variant
cannot be tabbed into or announced. Don't add aria-hidden/inert/tabindex
to gated copies — redundant on the hidden one, a bug on the shown one.

mode — the installed app or a browser tab (v3.5.12).
The gates' own form, none at rest and back by revert-layer, one layer
later: here revert-layer hands the element to the visibility layer's
verdict, so class="mobile show-browser" is a phone's width AND a tab.
The one question of "installed" is the standalone display mode.


## `@keyframes fade-inline-start`

Above `@keyframes fade-inline-start { to { --_fade-inline-start: 1; } }`:

Keyframes are global by name — outside @layer, like the engine's own.


## `@keyframes progress-slide`

The RECIPE SHELF (.vtd-hero · .vtd-slide · .vtd-fade · [data-vtd])
was cut 2026-09-29 with the lab's View-transitions bench: the
patterns live in git; cross-document VT has been off since 2026-09.

keyframes are global by name — outside @layer
