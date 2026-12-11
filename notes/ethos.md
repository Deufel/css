# The CSS ethos

_The working copy is the [ethos doc](https://claude.ai/artifact/MVUoFht4scVDKzyhevh8pb). This file is a snapshot of it, last synced 2026-12-10._

styles.css is a set of engines, each of which turns a few inherited knobs into correct output without knowing anything about the components it styles. Three of them are settled: colour, type, and the display gates. The fourth, the shell, is the open problem. Today it's one product's layout hard-coded into the engine. The test for each engine is the same: does it work for a product it has never seen, with nothing but knobs and words?

The project is called CSS and the stylesheet is `styles.css`, with no brand name. It's a stylesheet a product copies in, and it won't be published as a package.

| Engine | Status | What a product supplies | What the engine guarantees |
| --- | --- | --- | --- |
| Colour | Settled | `--fg` (the ink), `--hue`, and `--bg` / `--lift` (the surface it sits on) | Ink and surfaces that harmonise automatically |
| Type | Settled | A step (`--type`) and the size | Correct type and spacing on any screen, within reason |
| Display gates | Settled | A word on the element (`.v-mobile`, `.v-c-tablet`, `.v-coarse`, …) | It shows in that context and hands back its own display everywhere else, without knowing any class |
| Shell | Open | A body class: s-app, s-paper, s-document, s-marketing or s-scroller | Should be: correct regions, scrolling and insets for any product's map |

## The laws

Four rules hold everywhere. The engine's cascade only works if they hold, so they aren't up for opt-out.

1. **Zero specificity.** Every selector is wrapped in `:where()`. Within a layer, source order alone breaks a tie. If two rules fight over specificity, that's a bug to fix at its root, never something to out-specify.
2. **No `!important`.** An important declaration inverts the layer order and beats the gates.
3. **Locality.** Everything about a block lives in its one rule: its parts, its states, its scroller. The one exception is visibility, which belongs to the gate layer.
4. **The layer order is the cascade.** reset, the three cores (color, type, shell), theme, base, composition, block, utility, exception, visibility. Each layer has one job, and visibility comes last so a gate outranks any display a block sets.

One check, as of v3.5.55: `.org-mark svg` (line 3282) and `.nav-item > .org-mark > svg` (line 1819) aren't wrapped in `:where()`. The only enforcement of these laws today is EventOS's Go tests, which run on the copy after it has shipped.

## The three settled engines

Each engine owns one concern, reads nothing from the others, and is driven entirely by inherited custom properties or a class word. That is the level of abstraction to aim for.

- **Colour is computed, never picked.** `--fg` is the core: a walk from −1 through 0 to +1 that states the ink's intent. Its sign picks neutral or chromatic ink, and its size is how far the ink stands from the surface underneath (0 is the surface itself). `--hue` sets a subtree's hue. `--bg` and `--lift` place the surface the ink is measured from, on a walk from the neutral floor to full chroma. An SVG has no background, so its marks are `currentColor` and `--fg` alone colours them. A product sets a hue and states its ink; the engine keeps every surface, ink, border and focus ring in harmony. Hue locks (`.u-suc .u-inf .u-wrn .u-dgr`) are for meaning, never for decoration.
- **Type is spacing, stated at three screens.** `--type` is a step on one absolute scale, interpolated between a small, a design and a large screen. Gaps, control heights and widths follow because space is written in `lh` and widths in `ch`. A product picks steps and a size. The engine keeps it correct from a phone to a 4K screen.
- **The display gates.** A gate word sets `display: none`, and its matching query sets `display: revert-layer`, which hands back whatever display a lower layer gave the element. So any element, however complex, is shown or hidden by context with one word, and the gate never needs to know the component. Each family (viewport, container, density, pointer, display mode) is its own layer: words from different families AND together, and words from the same family union.

What makes these three work: the product states *what it wants*, as a hue, a step or a context, and never *how*. None of them encodes a product's layout.

## The open engine: the shell

The shell is where EventOS's choices are still baked in. `core.shell` hard-codes one topology: a 9-row, 5-column grid (banner, nav, header, subheader, main and its head and foot, aside, toolbar, footer, dock), a full-height nav, a viewport that never scrolls, and a dock row. Another product with a different shell has to fight that grid or ignore it.

**Decided: the shell is swappable with one class on `<body>`.** A product picks `s-app`, `s-paper`, `s-document`, `s-marketing` or `s-scroller`. `s-app`, `s-paper`, `s-marketing` and `s-document` exist; `s-scroller` doesn't yet. The [docs site](../docs/shells.html) shows each one.

Every shell uses the same region classes, so the same markup can move between shells:

`.s-banner` · `.s-nav` · `.s-header` · `.s-main` · `.s-aside` · `.s-footer` · `.s-dock`

A shell decides three things: how it scrolls, which regions it shows, and its map (a `grid-template` per gate). The engine owns the mechanics that every shell shares: the blowout guard, safe-area insets, `.s-main` as a size container, empty regions collapsing, and the gates.

| Shell | Scrolls | Typical regions | For | Status |
| --- | --- | --- | --- | --- |
| `s-app` | The viewport is fixed and regions scroll themselves | banner, nav rail, header, main, aside, dock | Dashboards and tools where everything fits on one screen | Exists (today's shell) |
| `s-paper` | Not its concern | None of its own. It's only the minimal settings that keep the type scale correct inside a box with a forced aspect ratio, such as a sheet. | Paper-shaped pages, like mike.deufel.dev | Exists |
| `s-document` | The page scrolls, and the nav and table of contents stick | header, nav (the doc tree), main at reading width, aside (on this page), footer | A documentation site | Exists (the docs pages use it) |
| `s-marketing` | The page scrolls, in full-bleed sections | header, main of stacked sections (hero, features, pricing, call to action), footer | A landing page | Exists (index.html uses it) |
| `s-scroller` | One scroll-snap axis, a screen at a time | main and an optional dock | Onboarding, slides, a kiosk feed | To build |

The `s-scroller` row is my reading of the name. With this model, EventOS's dock, pocket and rail are `s-app`'s chrome blocks, and the other shells don't carry them.

## Naming: one letter per layer

Every class carries a one-letter prefix for its layer, and **one prefix means one layer** (decided, and applied on 2026-12-11: [names.md](names.md) has the full map from the old names). Everything sharing a prefix lives in that layer or in one of its sub-layers, so the class name tells you where its rules are and what beats what. Elements and custom properties take no prefix.

| Prefix | Layer | Status | Was | Now |
| --- | --- | --- | --- | --- |
| `.v-` | visibility (and its sub-layers) | Decided | `.mobile`, `.c-tablet`, `.coarse`, `.small`, `.show-app`, `.docked` | `.v-mobile`, `.v-c-tablet`, `.v-coarse`, `.v-small`, `.v-app`, `.v-docked` |
| `.u-` | utility | Decided | `.num`, `.suc`, `.truncate`, `.scroll-x`, `.content-2` | `.u-num`, `.u-suc`, `.u-truncate`, `.u-scroll-x`, `.u-content-2` |
| `.c-` | component (the framework's components) | Decided | `.card`, `.tag`, `.menu`, `.modal` | `.c-card`, `.c-tag`, `.c-menu`, `.c-modal` |
| `.b-` | block (a product's own blocks) | Decided | `<blk-orders>`, `<blk-event>` custom elements | `<section class="b-orders">`, `<article class="b-event">` |
| `.l-` | composition | Decided | `.row`, `.column`, `.stack`, `.areas` | `.l-row`, `.l-column`, `.l-stack`, `.l-areas` |
| `.s-` | core.shell | Decided | `.page`, `.pg-main`, `.pg-navigation` | `.s-app`, `.s-main`, `.s-nav` (every `pg-*` region is `.s-*`) |
| `.x-` | exception | Decided | `.bare`, `.pri`, `.sec`, `.canvas`, `.Card`, `.Surface` | `.x-bare`, `.x-pri`, `.x-sec`, `.x-canvas`, `.x-card`, `.x-surface` |

`.c-` is free for components because the container gates moved to `.v-c-*`. The class names are applied, but some classes still have rules outside their prefix's layer (the list below). Moving those rules changes the cascade, so each one needs its own computed-style check.

**Product blocks are classes on semantic elements (decided).** The `<blk-*>` custom elements were only styling hooks, and they hid what the thing is. A block is now a `section`, `article`, `nav` or `aside` with a `.b-` class, so the accessibility tree keeps its meaning and the prefix still marks it as product code. Because one prefix means one layer, the framework's components and a product's blocks need two layers. I suggest renaming today's `block` layer to `component` for `.c-` and keeping `block` for `.b-`, after it, so a product's block can always restyle a framework component it holds.

### Where today's layers make one prefix per layer awkward

- **The display mode is its own top-level layer.** `.show-app`, `.show-browser`, `.docked` and `.undocked` sit in `@layer mode`, after visibility. Fix: make it a sub-layer, `visibility.mode`, so all `.v-` words live under visibility.
- **The number family is in `base`.** `.num`, `.delta`, `.est`, `.past`, `.num-good`, `.number` and `.vr` are written in base. As `.u-` they move to utility.
- **Hue locks are split between block and utility.** `.suc .inf .wrn .dgr` have rules in both layers. They become `.u-` and live only in utility.
- **Some components are mostly utility.** `.hud` has 17 rules in utility, 3 in block and 3 in exception. `.menu` has 10 in block and 8 in utility. `.drawer`, `.oneline` and `.table-scroll` are split the same way. Each needs one home.
- **The shell's regions are styled from five layers.** `.page` and the `pg-*` regions get rules in core.shell, base, exception, visibility and utility, mostly for focus mode and the modes. Rules that react to state should key off the `data-ui-*` attribute in exception, not restate the region's own rules.
- **`.areas` is split across composition, block and visibility.** The card-in-a-frame rules (7 in block) belong to `.c-card` and the map stays in `.l-areas`.
- **`.btn` has rules in reset and core.color as well as block.** The reset and colour parts should target the `button` element, so only `.c-btn` rules live in block.
- **Cross-layer context is still fine.** A rule in one layer can mention another layer's class as context, as in `.c-card .l-row`. The rule is about where a class's own rules live, not where its name appears.

### Custom properties (decided)

| Kind | Rule | Examples |
| --- | --- | --- |
| Public knobs | Bare, short, inherited | `--hue`, `--bg`, `--fg`, `--lift`, `--type` |
| Internal | Start with `--_`. Not part of the API. | `--_bg`, `--_surf`, `--_flip`, `--_st-neut`, `--_anchor-*` (values derived per element) |
| Configuration | Start with `--cfg-`, one home in the theme layer | `--cfg-radius`, `--cfg-font-ui`, `--cfg-hue-suc`, the colour anchors `--cfg-lt-*` / `--cfg-dk-*`, the hover tuning `--cfg-st-hover` / `--cfg-st-fg-gain` |
| Component parameters | Named after their block | `--menu-min`, and today's `--lo` / `--hi` become `--range-lo` / `--range-hi` |

Applied with the class rename: `--areas-*`, `--range-lo`/`--range-hi`, `--s-nav-w`, `--s-toolbar-w`.

## Components

The framework branch (after the EventOS move) has 40 components with their own rules in the block layer, plus a few written in base. Each one becomes `.c-{thing}`. Parts listed in brackets only mean something inside their component, so they become `.c-{thing}-{part}`, or a plain element where one fits.

| Group | Was | Now |
| --- | --- | --- |
| Surfaces | `.card` / `.Card`, `.surface` / `.Surface`, `.veil`, `.alert`, `.toast` | `.c-card`, `.c-surface`, `.c-veil`, `.c-alert`, `.c-toast`. The capitalised voiced-edge variants become a knob or `.x-` |
| Labels and values | `.tag`, `.pill`, `.badge`, `.avatar`, `.kicker`, `.app-icon`, `.org-mark` | `.c-tag`, `.c-pill`, `.c-badge`, `.c-avatar`, `.c-kicker`, `.c-app-icon`, `.c-mark` |
| Controls | `.btn`, `.btn-touch`, `.button-group`, `.icon`, `.link`, `.field`, `.range-pair`, `.search-box`, `.gs-trigger` | `.c-btn`, `.c-btn-touch`, `.c-button-group`, `.c-icon`, `.c-link`, `.c-field`, `.c-range`, `.c-search`, `.c-search-trigger` |
| Navigation | `.crumbs`, `.tabs`, `.tabs-underline`, `.nav-item`, `.nav-icon`, `.rail-head`, `.tree`, `.list-item` | `.c-crumbs`, `.c-tabs`, `.c-tabs-underline`, `.c-nav-item`, `.c-nav-icon`, `.c-rail-head`, `.c-tree`, `.c-list-item` |
| Overlays | `.modal`, `.menu`, `.drawer` \[`.left` `.right`\], `.drawer-grow`, `.pocket`, `.hud` \[`.hud-pop`, `.fab-1/2/3`\] | `.c-modal`, `.c-menu`, `.c-drawer` (sides `.c-drawer-left` …), `.c-drawer-grow`, `.c-pocket`, `.c-hud` (slots `.c-hud-tl` … `.c-hud-br`), `.c-hud-pop`, `.c-fab-1/2/3` |
| Data | `.otable` \[`-row` `-cell` `-name` `-text` `-fold`\], `.table-scroll`, `.truncate-reveal`, `.chart-host` | `.c-otable` and its parts, `.c-table-scroll`, `.c-truncate-reveal`, `.c-chart` |
| Guide | `.guide` \[`.guide-part`\] | `.c-guide`, `.c-guide-part` |
| Leftovers to decide | `.stub-slot`, `.oneline`, `.prelines` | `.c-stub-slot`, `.c-oneline`, `.c-prelines` for now. Probably `.u-` (they're text helpers) or delete |

The calendar and the command palette are being removed. `.drawer-grow`, `.pocket` and `.hud` are `s-app` chrome, so they may move with that shell instead of staying general components.

### The card, the one compound (proposed, waiting on the preview)

A component normally either paints (a surface) or holds (a layout). A **compound** does both and has fixed slots. `.c-card` is the only compound, and it's named here so it doesn't become a loophole.

- **Fixed slots, chosen by element, not by class.** A `header` holds a title (`h2`–`h4`), an optional subtitle (`p`), toolbar actions (`menu`) and a close button (`button[aria-label]`). Next comes the body, as any other child. Last, a `footer` for the action row.
- **`.surface` folds in.** A card with only a body is a surface. `.surface` goes away, or survives as a paint-only `.u-surface` for things that only need a raised background.
- **Modal and drawer reuse the anatomy.** A `dialog.c-modal` and a `.c-drawer` hold the same header, body and footer, so every panel in a product reads the same way, to people and to agents.

## State and motion

The stylesheet uses four kinds of state hooks today, and motion is almost fully tied to `--cfg-motion` already. The proposal: native pseudo-classes and ARIA states are the state API, a single `state` layer turns them into knob changes, and every duration comes from one motion scale.

### What's there today (framework branch)

| Hook | Uses | Notes |
| --- | --- | --- |
| Native pseudo-classes | `:hover` 52, `:popover-open` 12, `:focus-visible` 10, `:open` 5, `:focus-within` 5, `:disabled` 5, `:checked` 5, `:active` 4, `:focus` 3, `:indeterminate` 2 | Only 2 of the 52 `:hover` rules sit inside `@media (hover: hover)`, so hover can stick on touch screens. |
| ARIA states | `aria-invalid` 8, `aria-pressed` 7, `aria-disabled` 7, `aria-current` 11, `aria-selected` 6, `aria-expanded` 5, `aria-busy` 2 | The good part. These already drive forms, tabs, nav and button groups. |
| `data-ui-state` tokens | `focus`, `away`, `on`, `off`, `active`, `locked`, `editing`, `guide`, `unread`, `read`, `leaving` | A mix. `on`, `off` and `active` repeat ARIA. `focus` is a page mode, not a state. `locked` is deprecated. |
| State classes | `.active` (a transient highlight) | It duplicates `aria-selected` and `data-ui-state="active"`. |

Motion: 35 transition and animation declarations. 24 multiply `--cfg-motion` directly and 10 use a local `--_dur` that does. The one exception is the scroll-driven edge fade, which follows scroll position, not time, so it's fine. `prefers-reduced-motion` and `data-ui-motion="off"` both set it to 0, and `debug` sets 10. The base durations are scattered: 0.12s, 0.14s, 0.2s, 0.25s, 0.3s, 160ms, 1.4s and 3s.

### Decided (Mike, 10 Dec)

1. **Two state vocabularies only.** Native pseudo-classes for what the browser knows (hover, focus, open, checked, disabled). ARIA states for what the app knows: `aria-current`, `aria-selected`, `aria-pressed`, `aria-expanded`, `aria-invalid`, `aria-disabled`, `aria-busy`.
2. **`data-ui-state` only where neither one has a word.** That covers `away`, `unread`, `read`, `leaving` and `editing`. Drop `on`, `off` and `active` in favour of `aria-pressed` and `aria-selected`. Move page focus to a mode attribute. Delete `locked`. Retire the `.active` class.
3. **One `state` layer that maps states to knobs.** A state never paints. It nudges the knobs the colour engine already reads, so every component gets the same states for free. For example: selected, pressed or current sets `--bg: 1; --fg: -1`. Hover sets `--lift` one step up. Invalid locks the hue to `--hue-dgr`. Disabled quiets `--fg`. Busy sets the wait cursor. Components only add state rules for geometry, such as a tab's underline moving.
4. **One motion scale.** Three internal durations, `--_dur-fast`, `--_dur` and `--_dur-slow`, each `--cfg-motion` times a base, plus one easing. The knobs (`--bg`, `--fg`, `--lift`) are registered with `@property`, so a single transition in the state layer animates every state change. Enter and exit use `@starting-style` and `allow-discrete`, as the overlays already do.
5. **Hover only where hover exists.** Every `:hover` rule goes inside `@media (hover: hover)`.
6. **Checked by script.** The law-check flags any `transition` or `animation` whose duration doesn't come from `--_dur*`, any `:hover` outside the hover query, and any state class.

**As built (state PR):** `@layer state` sits after `exception`, so a state beats any variant (`.bare`, `.pri`), and only the gates come later. A pressed toggle (`aria-pressed="true"`) takes the full-blast position that `data-ui-state="active"` had, so the two pressed looks are now one. A highlighted option is `[role="option"][aria-selected="true"]`, replacing `.active`. Page focus is `data-ui-mode="focus"`. `data-ui-state="on"` and `"off"` are kept for now, because tags and the filter icons use them and ARIA has no exact word.

**Conflict with the locality law.** Law 3 says a block's states live in its own rule. A shared state layer goes against that. Decided (Mike, 10 Dec): the law gets an exception: *state paint is global and lives in the state layer; state geometry is local and stays in the block.* The layer would sit between utility and exception, and it needs no class prefix because its hooks are attributes and pseudo-classes.

### Full ARIA on every component?

No. You don't need a full ARIA retrofit. Native elements already give agents and screen readers their roles and names, and a `button`, `a`, `dialog`, `details` or `input` needs no `role`. What's worth enforcing is the short list of ARIA *states* above, because that's the one thing native HTML can't express. It's also exactly what this proposal makes the stylesheet's state API, so the markup that styles correctly is also the markup that reads correctly.

On AI: most browser agents read the accessibility tree and the DOM first and only fall back to screenshots when the structure is unclear. Vision-only agents will see the page either way, but the tree is cheaper and more reliable for them. web.dev's guidance is the same as the rule above: semantic elements first, ARIA only as the fallback. Sources: [Build agent-friendly websites (web.dev)](https://web.dev/articles/ai-agent-site-ux?hl=en), [Playwright MCP snapshots](https://playwright.dev/mcp/snapshots).

## Product opinions

These are strong choices that sit on top of the engines. They belong to a product's shell ethos or to an opt-in kit, not to the engine. Each one is a fair default for an app like EventOS, and none of them should be required.

| Opinion | Where it belongs |
| --- | --- |
| Fit on one screen: every block scrolls itself, phones included (`.areas`, `owns-scroll`) | A shell's ethos (the `app` scroll model) |
| Touch and installed-app chrome: the dock, `.pocket`, `.hud` fabs, iOS-style title rows | EventOS's shell blocks |
| Glass and a fade on every scroller | An opt-in kit |
| Data display: the number family, `.num-table`, SVG charts and the Tufte rules | An opt-in data kit |
| Paper: letter at half-inch margins, and no action prints | An opt-in kit, with the margins as knobs |
| Datastar and server-driven habits: forms answer 204, charts are built on the backend | The authoring skill, not the stylesheet |

## EventOS-only (done)

EventOS keeps its own copy of the stylesheet since 2026-12-11, and this repo has no product-only code left. These pieces were taken out:

- The product-components section (about lines 3272 to 3526): `.county-map`, `.erd-map`, `.il-*`, `.gmap-*`, `.map-dot`, `.place-*`, `.pin-label`, `.wh-mark`, `.chart-host`, `.stub-slot`, `.lab-resize`
- Kind shifts: `.is-event` (+30) and `.is-activation` (+60)
- `.ant` and `--hue-ant`, a brand's hue lock. Semantic locks should stay generic.
- `.org-mark`, a logo lock-up
- Ticket references in comments: 137 mentions of EventOS in the stylesheet and 40 in AGENTS.md. The reasoning stays, and the ticket history moves to a changelog.
- AGENTS.md's EventOS paths and tools: `/admin/lab`, `cmd/snap`, `editCard`, `screenShell`, `av()`

## Building it fresh in 2026, for SaaS products

If I started over today, I'd keep the three engines and the laws, rebuild the shell as a map, lean on platform features that are now in every browser, and cut the file to a fraction of its size. Half of the current 300 KB is comments, and most of those are history that git already holds. The only hard requirement is the `--bg` / `--fg` convention, and it stays exactly as it is.

### What I'd keep

| Keep | Why |
| --- | --- |
| `--bg` / `--fg` on OKLCH, with `--hue`, `--lift`, `--chroma` | It's the best idea here. Colour comes out right with no palette to maintain. |
| Type as spacing (`--type` steps, space in `lh`, width in `ch`) | One knob re-rhythms a whole subtree. That matters for dense SaaS screens. |
| The layer order as the cascade, `:where()`, no `!important` | Predictable overrides are the whole point of a shared stylesheet. |
| The `revert-layer` gates, one layer per family | They show or hide anything with one word and never need to know the component. |
| Styling native elements, the form canon, ARIA and `data-ui-state` for state | SaaS is mostly forms and tables. Semantic HTML keeps it accessible for free. |
| Container queries in `ch` for layout switches | A block responds to its box, not the viewport. |
| The `.areas` map idea | It's the right model for the shell too. |

### What I'd throw out

| Throw out | Why |
| --- | --- |
| Version and ticket history in comments | Keep one line of why per rule. The story lives in git. |
| The hard-coded 9-row shell | Replace it with a map each product supplies. |
| The dock, pocket, hud fabs and iOS title rows in the core | They're one product's chrome. They become that product's blocks. |
| Rules that exist to cancel other rules | The laws already call these bugs. Delete them instead of documenting them. |
| Product-only components and hue locks | They go into the product's own stylesheet. |
| Named font presets (`data-ui-font="grotesk"` and the rest) | Fonts are a product's config, not the engine's. |
| Px thresholds on the viewport gates | Move them to `em`, so the gates follow the type size like everything else. |

### Platform features I'd lean on

| Feature | Status | What it replaces or adds |
| --- | --- | --- |
| `@scope` with a lower bound | In every browser since Firefox 146 (Dec 2025) | A block's rule that stops at nested blocks, instead of long `:where()` chains. Keep `:where()` inside for zero specificity. |
| Container style queries | Baseline May 2026 | Reacting to a knob, for example flipping ink when `--bg` crosses a value, without a class |
| Anchor positioning | Firefox 147 joined Chrome and Safari | Menus, tooltips and pickers placed and flipped by CSS alone |
| `popover`, `dialog`, `command` / `commandfor` | `command` reached Safari in 26.2 | Open and close with no script |
| `@property` | Everywhere | Typed, animatable knobs with real defaults |
| Relative colour (`oklch(from …)`), `color-mix()`, `light-dark()` | Everywhere | Derived surfaces and borders in a line each |
| `subgrid` | Everywhere | Aligned columns across form rows and card lists |
| `text-wrap: balance / pretty`, `field-sizing: content` | Mostly everywhere | Better headings and auto-growing inputs with no script |

I'd wait on `if()` and `@function`. They're Chrome-only for now. `contrast-color()` is worth watching for automatic ink.

**Gap decorations (decided).** `column-rule` and `row-rule` on flex and grid containers draw separators between items from the container, so there are no borders or pseudo-elements on each item, and nothing dangles when items wrap. Support is still uneven, so they're a progressive enhancement: where a browser lacks them there's simply no separator, and nothing else changes. They're the default separator for toolbars, button groups, stat rows, the nav and tab strips.

### The shape

One `styles.css`, one section per layer, each section opening with a few lines that say what the layer owns. A small check script in this repo would enforce the laws: no `!important`, every selector wrapped, the layer list intact, braces balanced. Each product ships its own shell map and its own `blocks.css`. My target for the core is under 80 KB uncompressed, down from 300 KB, without losing a feature a SaaS product needs.

Support sources: [web.dev, December 2025 platform release notes](https://web.dev/blog/web-platform-12-2025) and the [web-features release notes, May 2026](https://web-platform-dx.github.io/web-features-explorer/release-notes/may-2026).

## Open questions for Mike

- [ ] Does "a shell is a map, and the engine owns the mechanics" match what you want from the shell?
- [ ] Is the scroll model (`app` or `document`) the right second knob, or are there other axes a shell's ethos varies on, such as nav placement or density?
- [ ] Should the shell's maps ride viewport gates (`.mobile`, `.desktop`) or the page container, the way `.areas` rides container gates?
- [ ] Should opt-in kits ship as separate files or as layers in one file?
