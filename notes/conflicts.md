# Conflict log

Rules that break a law, fight each other, or don't make sense, where the fix
is a judgment call. Each entry says what it is, what I recommend, and what
happens now. Nothing here was decided silently: where the sweep changed
behaviour, the entry says so.

Mike rules on each one. Mark it **agreed**, **rejected** or **changed** and
the next sweep acts on it.

Entries use the class names of their day. [names.md](names.md) maps the old names to the prefixed ones (2026-12-11).

A rule that knowingly breaks a law is listed by its file, layer and full
selector in `tools/law-exceptions.txt` with its code (C1, C5, U1 …), so
`tools/check.mjs` lists it under `--report` instead of failing. (Until
2026-12-11 the marker was a `/* law-exception: Cn */` comment on the rule;
the stylesheet has no comments now.)

---

## C1. The bare `& > svg` rules depend on specificity

**What.** 14 rules size an icon with a bare type selector, `& > svg`, which
weighs (0,0,1). They are a set: the button's own `& > svg` (1.15em) and the
dock button's, the crumbs', .nav-icon's, the tab's, the menu row's and so on.
Each wins over any later zero-specificity rule that also sizes an svg. Wrapping
them in `:where()` (which is what law 1 asks) changed real sizes: a button's
icon inside a crumb trail went from 9.5px to 8.2px, a dock button's icon from
13.4px to 15.5px, a logo's svg in a header button jumped in size.

**Why it's a judgment call.** The fix is not mechanical. Someone has to pick,
for each pair, which rule is meant to win, and then order them in the source
(or move the size into one place).

**Recommend.** One rule for icon size: an svg in a control is `1lh`-based or
`1.15em`, set once in the button rule, and every component that wants a
different size says so with a knob (`--icon: 1em`) instead of its own `& > svg`
rule. Then all 14 wrap cleanly.

**Now.** Left as they are, each listed as C1 in `tools/law-exceptions.txt`.

## C2. Hover used to beat "selected" by accident

**What.** A menu row that is current (`aria-current`, `aria-pressed`,
`aria-selected`) and a current tab in `.tabs-underline`: the `:hover` rule
weighed (0,1,0) and the selected rule 0, so while you hovered a selected row
it looked *less* selected (menu row `--bg` 0.3 dropped to 0.16; the current
tab's ink went from -1 to -0.9).

**Recommend.** Accept the new behaviour: selected stays selected under the
pointer. This is what the comments on those rules describe.

**Now.** Changed by the sweep (both rules are zero specificity, the selected
rule comes later).

## C3. The theme switch said it relied on specificity

**What.** The dark/light block's comment said "Manual choice > OS > base, by
specificity". In fact the OS rule is guarded (`:not([data-ui-theme]):not(.light):not(.dark)`),
so the three never compete, and source order is enough. Verified: computed
styles are identical with all three at zero specificity, for `data-ui-theme`
dark, light and unset (with a light OS), and `.dark` on `:root`. The OS-dark
branch was not run.

**Recommend.** Keep it as is; the comment is updated in PR B with the rename.

**Now.** Zero specificity, no change in output.

## C4. `.c-` already means "container gate"

**What.** Mike decided components become `.c-{thing}`. Today `.c-mobile`,
`.c-tablet`, `.c-desktop` are the container gates (visibility layer), and
`--c-desktop`, `--c-tablet`, `--c-mobile`, `--c-wide`, `--c-short` are the
`.areas` map knobs. `.c-mobile` would read as "a component called mobile".

**Recommend.** Rename the container gates into the visibility namespace
(`.v-c-mobile`, or `.v-cq-mobile`), and the map knobs after their block
(`--areas-desktop` …, which is also what the property-naming rule asks).

**Resolved 2026-12-11.** The container gates are `.v-c-mobile` `.v-c-tablet` `.v-c-desktop`, and the map knobs are `--areas-wide` `--areas-desktop` `--areas-tablet` `--areas-mobile` `--areas-short`.

## C5. One namespace, one layer: where that doesn't hold today

Mike decided each namespace lives in one layer. These classes are styled as
the *subject* of a rule in more than one layer today (the context classes,
like `.page` in a descendant selector, are left out):

| class | layers | what's going on |
|---|---|---|
| `.btn` | reset, block, exception | reset sets the pointer; the voices `.pri` `.sec` `.bare` live in exception |
| `.pri`, `.sec` | block, exception | button voices are "variants", so they sit in exception |
| `.card` | block, exception, visibility | exception holds the paper (print) rules, visibility the focus mode |
| `.tag` | block, utility | utility pins its size in some contexts |
| `.spread` | core.shell, composition, block, exception, visibility.viewport | the shell and the header re-lay it |
| `.row`, `.column` | composition, block, utility | the hud's slots and the toast pile restyle them |
| `.field` | core.shell, block | the shell sizes a field in the header |
| `.hud`, `.toasts`, `.br` … | core.shell, block, utility, exception, visibility | the hud's slot words are utilities |
| `.grow`, `.scroll-y` | block, utility | the scrolling modal restyles them in block |
| `.pg-*` regions | core.shell, base, exception, visibility | painted in exception, hidden in visibility |
| `.menu` | block, utility | the menu's row rules live in utility (a locality problem too) |
| `.tabs-underline` | block, exception, visibility | the header's tab strip in exception |
| `.suc .inf .wrn .dgr` | block, utility | a field's tone in block |

**Recommend.** Two kinds of fix:
1. *State and mode* (print, focus mode, the header's tab strip): that's the
   exception the ethos doc already allows ("state paint is global, state
   geometry stays in the block"). Keep, but put them under the state layer
   the ethos thread is adding.
2. *A component restyled from outside* (`.menu` rows in utility, `.row` in the
   hud, `.tag` in utility): move into the owning component's rule, as a nested
   `&:where(…)` context. That is a straight locality fix.

**Done (v5.0.0, 2026-12-11).** `tools/check.mjs` now has a `layer` law and CI enforces it: a rule that names a prefixed class sits in that prefix's layer. A rule may restyle another namespace's class inside its own (`.c-menu > .l-row` in block), an element's own recipe (`table`, `label`, `form`) may read any class as a modifier (`th.u-num`), and state, visibility and mode are cross-cutting. What moved: the number family, `.u-vr` and the scroller frame to utility; `.c-focus-fab`, `.c-search`, `.c-hud` and its slots, `.c-oneline`, the `.c-menu` plumbing and the card's table to block (the ones from utility last in block, so they still beat the component recipes); the `.s-app` region paint, the canvas's tone stack and the title reveal to core.shell; `.x-card` and `.x-surface` to exception; `.l-*` contexts (a form in a row, an hr in a row) to composition; the `.c-btn` pointer out of reset. Logged exceptions (`law-exception: C5`): `.u-bg`, `.u-dark` and `.u-light` stay in core.color and theme, because the colour core owns the pocket and the painter class; the scroll fade's default wearers list stays one rule in utility. A computed-style diff of every element on all 15 pages at 5 screens decides each move.

## C6. Button voices are in the exception layer

`.pri` and `.sec` are how a button looks, not an override from outside. Under
"one namespace, one layer" they belong with the button (`.c-button` variants,
or `--voice` knob). **Recommend:** move them into the button rule. **Now:** renamed `.x-pri` and `.x-sec` (Mike chose `.x-` for the exception layer, 2026-12-11); still in exception.

## C7. Two spellings for dark mode and for motion

Dark mode: `data-ui-theme="dark"` on `:root`, *or* `.dark` / `.light` on any
element. Motion: `data-ui-motion` on any element, *and* `:root:has([data-ui-motion])`
to lift it to the root. **Recommend:** one spelling each, the data attribute
on `:root`; `.dark`/`.light` on a subtree only if a product needs a dark panel
inside a light page (keep it then, but say so). **Now:** decided 2026-12-11 for dark mode: the page's theme is `data-ui-theme` on `:root`, and `.u-dark` / `.u-light` are local pockets (renamed from `.dark` / `.light`). Both already set `color-scheme`, so native controls and scrollbars follow. Test page: https://claude.ai/artifact/VPovyipBMmq6uFqBNLTbN6. The date and time icons follow the pocket too (re-checked 2026-12-11 in Chromium 158 at 3×, both page themes; the earlier "icons stay dark" note was a misread of a 1× screenshot). Motion is untouched.

## C8. `email.css` cannot follow the laws

It is meant to be inlined into mail, where `:where()` and `@layer` are not
supported. **Recommend:** keep it outside the checker (CI checks styles.css
only). **Now:** excluded.

## C9. The fieldset legend's `flex`

`@scope (fieldset) { :scope > * { flex: … } }` carried (0,1,0) and beat the
legend's own `flex: 1 0 100%` rule written right after it. Now the legend rule
wins, as written. A rendered legend is not a flex item, so nothing moves on
screen. **Recommend:** accept. **Now:** changed (no visible effect).

## C10. Classes worn on the wrong element changed

The diff harness puts every class on every element. A few nonsense pairs
changed (`.otable` on a `<select>`, `.nav-item` on a `<fieldset>`, `.cal-dow`
on a `<select>`). No template does this. **Recommend:** ignore.

## C11. EventOS tests don't see nested selectors

**Closed 2026-12-11.** EventOS keeps its own copy now, and `tools/check.mjs` in CI is the only check here.

AGENTS.md says EventOS's `engine_test.go` enforces the laws on its copy, but
the copy had 290 selectors with specificity, nearly all nested (`&:hover`,
`& > svg`, `&[open]`) or in `:root`/`[data-ui-*]` config. Either the test
skips nested rules or it isn't run against this file. **Recommend:** treat
`tools/check.mjs` (now in CI here) as the source of truth, and have EventOS
call it or drop its copy of the check.

## C12. Colour anchors and state tuning: config or internal?

The ethos doc lists `--lt-*`, `--dk-*` and `--st-*` as internal (`--_`). The
cleanup brief listed the colour anchors as config. They are values a product
would tune (the light and dark anchors, how much hover lifts), set once in the
theme layer and read by the resolver, so this PR made them `--cfg-lt-*`,
`--cfg-dk-*`, `--cfg-st-hover`, `--cfg-st-fg-gain`. What the resolver derives
from them per element (`--_flip`, `--_st-neut`, `--_anchor-*`) is `--_`.
**Recommend:** keep that split, and update the ethos doc's example.

Resolved 2026-12-10: the ethos doc's example now matches this split.

## C13. The state layer changes some markup a product already wears

**Closed 2026-12-11.** EventOS no longer loads this stylesheet, so no product has markup to migrate. The new spellings below stand.

The state PR moves the state paint into `@layer state` (after `exception`).
Four spellings change, and EventOS templates that use them need the new one:

| Was | Now | Look |
| --- | --- | --- |
| `data-ui-state="active"` | `aria-pressed="true"` | Same full-blast position |
| `button[aria-pressed="true"]` (a 0.55 lift, chromatic ink) | the same attribute | Now full-blast, like the old "active" |
| `.active` | `[role="option"][aria-selected="true"]` | Same paint |
| `.page[data-ui-state="focus"]` | `.page[data-ui-mode="focus"]` | Same |
| `form[data-ui-state="locked"]` | removed (it was deprecated) | The form reads as a normal form |

Also: hover only applies where the device hovers, and the nav tile's and
the fab's 2px hover lift are gone (nothing moves on hover). The roster's
sort buttons in eventos.css (`aria-pressed`) now take the full-blast paint
from the state layer. **Recommend:** keep the single pressed look; if the
roster wants its quieter look, give it `--bg`/`--fg` in its own block rule
with a logged exception.

`data-ui-state="on"` and `"off"` stay for now: tags and the roster's filter
icons use them, and ARIA has no exact word for a filter that is set.

---

## U1. Touch inputs keep a 16px floor

The units law (2026-12-11) says a font size never names an absolute unit, so
`--type` scales everything. On a coarse pointer, text inputs, textareas and
selects use `font-size: max(16px, var(--_font-size))`: iOS Safari zooms the
page into any field whose text is under 16px. Dropping the floor would bring
that zoom back. **Now.** Kept, listed as U1. Below 16px these fields stop
shrinking with `--type`; above it they scale.

## U2. The one-time-code input centres glyphs with `ch`

`input[autocomplete="one-time-code"]` draws six boxes and spaces its
monospace digits into them with `letter-spacing` and a start padding of
`(cell − 1ch) / 2`. `ch` is the digit's own width, which is what centring
needs, and it scales with `--type` like `em`. **Now.** Kept, listed as U2.

## The units sweep (2026-12-11)

Mike chose: block spacing in `lh`, inline spacing in `em`, and visual
changes are fine. 50 values were converted (block `em` → `lh` at ÷1.5,
inline `lh` → `em` at ×1.5, one-value shorthands split into `Xlh Yem`),
plus: `padding: 2px` (c-tabs) → `0.08lh 0.12em`, the fab hit pad
`inset: -4px` → `-0.17lh -0.25em`, c-modal `margin: 4vh` → `1.5lh` (and its
max height to match), s-document `scroll-padding … + 1rem` → `+ 0.5lh`, the
coarse-pointer checkbox floor `max(1.4rem, …)` → `1.4em`, the dl `gap` in
`ch` → `em`, and the mobile hud's `1.15rlh` → `1.15lh`. Sizes (widths,
heights) are not under the law: `rem` remains in `--document-*`,
`.c-drawer-wide`, `.l-track`'s `--track-min` and `.c-modal-anchored`'s
minimum width. Open question for Mike: should sizes follow `--type` too?
