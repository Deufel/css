# Cleanup audit (2026-12-10)

What the first sweep found in `mike.css` and `eventos.css`, what it fixed, and
what's left. Judgment calls are in [conflicts.md](conflicts.md).

_Since 2026-12-11, `eventos.css` is gone from this repo: EventOS keeps its own copy of the stylesheet, so the product-only recipes listed below live there now._

## How it was checked

- **`tools/check.mjs`** reads the stylesheet and fails on a law break:
  a selector with specificity (law 1), `!important` (law 2), a style rule
  outside `@layer`, or a top-level `@layer` name the spine doesn't declare (a
  typo there silently makes a new layer at the end). `--report` adds notes:
  custom properties read but never set, set but never read, the same property
  twice in one rule, the same selector twice in one layer. No dependencies;
  CI runs it on every push and pull request.
- **A computed-style diff.** A generated page puts every class in the two
  sheets on 14 kinds of element, with every state attribute and inside 18
  common parents (about 180,000 elements). Each element's computed style,
  and its `::before`/`::after`, is compared before and after a change, at four
  screens (phone, tablet, desk, short-wide), under four `:root` setups (theme,
  size, radius, font, skin, motion, focus mode) and once with every element
  hovered, focused and active at once. The harness is not in the repo yet; it
  lives in the thread and can be added if you want it.

## What the sweep fixed

1. **Law 1, zero specificity.** 290 selectors carried weight; 276 are now
   wrapped in `:where()`. The other 14 are the icon-size group logged as C1.
   Two real regressions came out of the wrap and were fixed in place, not
   by adding weight back:
   - a table inside `.scroll-x` / `.scroll-y` got its own border back (the
     scroller's "table drops its frame" rule is now part of the table's rule);
   - `.org-mark` in a `.nav-item`: the general `.org-mark` rule now comes
     first, so the nav-item one wins by order (its comment said it won by
     specificity).
   Two behaviour changes were kept on purpose (C2: hovering a selected menu
   row or tab no longer un-selects it; C9: a legend's flex value, not visible).
2. **The calendar and the command palette** moved to `eventos.css` (Mike,
   2026-12-10). The palette's results list loses its edge fade unless the
   markup adds `.fade` (mike.css no longer names `.p-results`).
3. **The laws are now checked here**, not only in EventOS (C11).

## Dead or broken, not fixed yet

| what | where | note |
|---|---|---|
| `--surf-l` set, never read; `--_bg-l` read, never set | palette (now eventos.css) | the selected palette row's `--surf-l: var(--_bg-l)` does nothing |
| `--_fg` read, never set | eventos.css `.wh-mark` | falls back to its default |
| `--surface-chroma` set, never read | eventos.css `.ctx-state` | dead |
| `:where(:root)` written three times in `@layer theme` | colour, type, cross-concern config | fine, but one rule per concern is easier to scan |
| `.otable > .otable-head` twice, `input[type=range]` twice, `.toast` twice, `select:open::picker(select)` twice | block | split rules for one thing; merge in the rename pass |
| header says "thirteen cascade positions", README "twelve", AGENTS.md "eleven layers" and leaves out `mode` | mike.css, README.md, AGENTS.md | the spine has 12 layers (with `mode`) |
| README's CDN pin is v3.1.0 | README.md | the file is at v3.5.55 |
| empty file `mike` at the root | repo | stray |

## Naming: the approved rule, applied

Rule (Mike, 2026-12-10): public knobs stay bare, everything internal gets
`--_`, all config gets `--cfg-`, and a component's parameter is named after its
block. Applied in this PR (computed styles identical before and after):

| was | now |
|---|---|
| `--surf` `--surf-bg` `--flip` `--st-neut` `--anchor-neg/zero/pos` `--content` `--crumb-sep` | `--_surf` `--_surf-bg` `--_flip` `--_st-neut` `--_anchor-*` `--_content` `--_crumb-sep` |
| `--lt-*` `--dk-*` (the colour anchors and their flip points) | `--cfg-lt-*` `--cfg-dk-*` |
| `--fg-ink-d/-l` `--fg-chr-d/-l` `--fg-chroma` `--st-hover` `--st-fg-gain` `--border-mix` `--focus-boost` | the same with `--cfg-` in front |
| `--font-ui` `--font-mono` `--font-display` `--font-latex` | `--cfg-font-*` |
| `--hue-suc` `--hue-inf` `--hue-wrn` `--hue-dgr` (and eventos' `--hue-ant`) | `--cfg-hue-*` |
| `--content-1` … `--content-4` | `--cfg-content-1` … |
| `--rail-w-icon` | `--cfg-rail-w-icon` |

A product that overrides any of these in its own sheet (EventOS sets fonts
and hues) has to rename them too.

Left for the class rename pass, because the block names are about to change
(`.c-*`) and the parameters should be named once, after the new names: `--c-*`
on `.areas`, `--area`, `--ratio` on `.frame`, `--digits` on `.number`,
`--lo`/`--hi` on `.range-pair`, `--clip-at` on `.truncate-reveal`, `--cols`
`--rows` on `.ngrid`/`.otable`, `--depth`, `--cell` on `.bento`, `--pair`,
`--track-min`, `--measure`, `--dock`, `--canvas` `--canvas-gap`, `--fill`.
Also left: `--state` (the ethos thread's state layer is about to redo it),
`--focus` and `--border` (public read-only outputs, documented as such), and
the calendar's `--gc` `--gr` `--lanes` (product code, set inline by the server).
The EventOS shell knobs (`--cfg-dock-*`) are still in global config; they move
with the s-app shell.

## Every component, by the layer that styles it

Classes, by the layer where most of their rules sit. A class in `[brackets]`
after a name is also styled as the subject of a rule in those layers (see C5).
Bare elements (`button`, `input`, `select`, `table`, `dialog`, `details`,
`progress`, `meter`, `fieldset`, `label`, `a`, `hr`, `kbd`, `mark`, headings)
are styled in `base` and `block` and are components in their own right.

- **block (60), the components:** `.alert` `.anchored` `.app-icon` `.avatar`
  `.badge` `.btn` [reset, exception] `.button-group` `.Card` `.card` [exception,
  visibility] `.chart-host` `.chart-legend` `.chart-title` `.crumbs` `.drawer`
  `.drawer-grow` `.fab-1` `.fab-2` `.fab-3` `.field` [core.shell] `.guide`
  `.guide-part` `.hud-pop` `.icon` `.kicker` `.link` [visibility] `.list-item`
  `.menu` `.modal` `.nav-icon` `.nav-item` `.org-mark` `.otable` (with
  `-cell -fold -head -name -node -row -text`) `.pill` `.pocket` `.prelines`
  `.rail-head` `.range-pair` `.reveal` (on a table) `.slide` (on .tabs) `.smart`
  (on a meter) `.stub-slot` `.Surface` `.surface` `.tab-toggles` `.table-scroll`
  `.tabs` `.tabs-underline` [exception, visibility] `.tag` [utility] `.toast`
  `.tree` `.truncate-reveal` `.veil`; custom elements `copy-button`,
  `date-picker`, `day-picker`, `multi-select`, `single-select`, `combo-box`,
  `group-pick`, `hold-confirm`
- **composition (16), layout:** `.areas` `.bento` `.cell` `.flank-start`
  `.flank-end` `.frame` `.grid` `.hero` `.lcr` `.ngrid` `.rise` `.row-wide`
  `.span-2` `.split` `.stack` `.track`; also `.row` `.column` `.spread`
  `.spread-column`
- **core.shell, the app shell:** `.page` and its regions `.pg-banner`
  `.pg-header` `.pg-subheader` `.pg-navigation` `.pg-toolbar` `.pg-main-header`
  `.pg-main-subheader` `.pg-main` `.pg-main-aside` `.pg-main-footer` `.pg-aside`
  `.pg-footer`; `.nav-account` `.nav-search` `.nav-version` `.wash` `.canvas`
  `.hud` `.dock` `.focus-fab`
- **base, the number family:** `.num` `.number` `.delta` `.num-good`
  `.num-bad` `.num-flat` `.est` `.past` `.num-table`; and `.search-box` `.vr`
- **utility (36), helpers:** `.suc` `.inf` `.wrn` `.dgr` `.bg` `.bw` `.glass`
  `.active` `.center` `.far` `.fill` `.grow` `.start` `.nowrap` `.oneline`
  `.truncate` `.no-select` `.np` `.print` `.vh` `.stress` `.container`
  `.scroll-x` `.scroll-y` `.fade` `.content-1`…`.content-4`, the hud slots
  `.tl .tc .tr .cl .cc .cr .bl .bc .br`, `.toasts`
- **exception:** `.pri` `.sec` `.bare` (button voices), the `.pg-*` paints,
  `.canvas`, the skins (`data-ui-skin`), radius (`data-ui-radius`), print
- **visibility, the gates:** `.mobile` `.tablet` `.desktop` `.ultrawide` ·
  `.small` `.medium` `.large` · `.c-mobile` `.c-tablet` `.c-desktop` ·
  `.fine` `.coarse`
- **mode:** `.show-app` `.show-browser` `.docked` `.undocked`
- **theme:** `.dark` `.light`
- **eventos.css (product only):** the command palette (`.palette`,
  `.gs-trigger`, `.p-*`), the calendar (`.cal-*`), `.roster`, the maps
  (`.county-map`, `.erd-map`, `google-maps`, `mini-map`, `.gmap-*`, `.il-*`,
  `.map-dot` …), `.lab-resize`, `.dt-head`, `.ctx-state`, `.wh-mark`, `.ant`
