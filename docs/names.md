# Class names

Every class carries a one-letter prefix for its layer (renamed 2026-12-11, after v4.0.0). This is the full map from the old names. A pure rename: computed styles are identical once the markup is renamed the same way.

| Prefix | Layer |
| --- | --- |
| `.s-` | core.shell: the shell on `<body>` or the page root, and its regions |
| `.l-` | composition: layout holders |
| `.c-` | block: the framework's components, their parts and modifiers |
| `.b-` | a product's own blocks (none ship here) |
| `.u-` | utility |
| `.v-` | visibility and its sub-layers, and the display modes |
| `.x-` | exception: voices and variants |

Parts and modifiers that only mean something inside one component take its name: `.drawer.left` is `.c-drawer.c-drawer-left`, a hud slot `.tl` is `.c-hud-tl`.

## Shell (core.shell)

| Was | Now |
| --- | --- |
| `.page` | `.s-app` |
| `.pg-aside` | `.s-aside` |
| `.pg-banner` | `.s-banner` |
| `.centered` | `.s-centered` |
| `.pg-footer` | `.s-footer` |
| `.pg-header` | `.s-header` |
| `.pg-main` | `.s-main` |
| `.pg-main-aside` | `.s-main-aside` |
| `.pg-main-footer` | `.s-main-footer` |
| `.pg-main-header` | `.s-main-header` |
| `.pg-main-subheader` | `.s-main-subheader` |
| `.pg-navigation` | `.s-nav` |
| `.nav-account` | `.s-nav-account` |
| `.nav-search` | `.s-nav-search` |
| `.nav-version` | `.s-nav-version` |
| `.pg-subheader` | `.s-subheader` |
| `.pg-toolbar` | `.s-toolbar` |
| `.wash` | `.s-wash` |

## Layout (composition)

| Was | Now |
| --- | --- |
| `.areas` | `.l-areas` |
| `.bento` | `.l-bento` |
| `.cell` | `.l-cell` |
| `.column` | `.l-column` |
| `.flank` | `.l-flank` |
| `.flank-end` | `.l-flank-end` |
| `.flank-start` | `.l-flank-start` |
| `.frame` | `.l-frame` |
| `.grid` | `.l-grid` |
| `.hero` | `.l-hero` |
| `.bottom` (in .hero) | `.l-hero-bottom` |
| `.left` (in .hero) | `.l-hero-left` |
| `.main` (in .hero) | `.l-hero-main` |
| `.right` (in .hero) | `.l-hero-right` |
| `.top` (in .hero) | `.l-hero-top` |
| `.lcr` | `.l-lcr` |
| `.ngrid` | `.l-ngrid` |
| `.rise` | `.l-rise` |
| `.row` | `.l-row` |
| `.row-wide` | `.l-row-wide` |
| `.span-2` | `.l-span-2` |
| `.split` | `.l-split` |
| `.spread` | `.l-spread` |
| `.spread-column` | `.l-spread-column` |
| `.stack` | `.l-stack` |
| `.track` | `.l-track` |

## Components (block)

| Was | Now |
| --- | --- |
| `.alert` | `.c-alert` |
| `.app-icon` | `.c-app-icon` |
| `.avatar` | `.c-avatar` |
| `.badge` | `.c-badge` |
| `.btn` | `.c-btn` |
| `.lock` | `.c-btn-lock` |
| `.btn-touch` | `.c-btn-touch` |
| `.button-group` | `.c-button-group` |
| `.card` | `.c-card` |
| `.chart-host` | `.c-chart` |
| `.chart-legend` | `.c-chart-legend` |
| `.chart-title` | `.c-chart-title` |
| `.crumbs` | `.c-crumbs` |
| `.drawer` | `.c-drawer` |
| `.bottom` (in .drawer) | `.c-drawer-bottom` |
| `.drawer-grow` | `.c-drawer-grow` |
| `.left` (in .drawer) | `.c-drawer-left` |
| `.right` (in .drawer) | `.c-drawer-right` |
| `.top` (in .drawer) | `.c-drawer-top` |
| `.wide` | `.c-drawer-wide` |
| `.fab-1` | `.c-fab-1` |
| `.fab-2` | `.c-fab-2` |
| `.fab-3` | `.c-fab-3` |
| `.field` | `.c-field` |
| `.focus-fab` | `.c-focus-fab` |
| `.i-collapse` | `.c-focus-fab-collapse` |
| `.i-expand` | `.c-focus-fab-expand` |
| `.guide` | `.c-guide` |
| `.guide-part` | `.c-guide-part` |
| `.hud` | `.c-hud` |
| `.bc` | `.c-hud-bc` |
| `.bl` | `.c-hud-bl` |
| `.br` | `.c-hud-br` |
| `.cc` | `.c-hud-cc` |
| `.cl` | `.c-hud-cl` |
| `.cr` | `.c-hud-cr` |
| `.dock` | `.c-hud-dock` |
| `.hud-pop` | `.c-hud-pop` |
| `.tc` | `.c-hud-tc` |
| `.tl` | `.c-hud-tl` |
| `.tr` | `.c-hud-tr` |
| `.icon` | `.c-icon` |
| `.kicker` | `.c-kicker` |
| `.link` | `.c-link` |
| `.list-item` | `.c-list-item` |
| `.org-mark` | `.c-mark` |
| `.menu` | `.c-menu` |
| `.smart` | `.c-meter-smart` |
| `.modal` | `.c-modal` |
| `.anchored` | `.c-modal-anchored` |
| `.nav-icon` | `.c-nav-icon` |
| `.nav-item` | `.c-nav-item` |
| `.num-table` | `.c-num-table` |
| `.oneline` | `.c-oneline` |
| `.otable` | `.c-otable` |
| `.otable-cell` | `.c-otable-cell` |
| `.otable-fold` | `.c-otable-fold` |
| `.otable-head` | `.c-otable-head` |
| `.otable-name` | `.c-otable-name` |
| `.otable-node` | `.c-otable-node` |
| `.otable-row` | `.c-otable-row` |
| `.otable-text` | `.c-otable-text` |
| `.pill` | `.c-pill` |
| `.pocket` | `.c-pocket` |
| `.left` (in .pocket) | `.c-pocket-left` |
| `.right` (in .pocket) | `.c-pocket-right` |
| `.top` (in .pocket) | `.c-pocket-top` |
| `.prelines` | `.c-prelines` |
| `.rail-head` | `.c-rail-head` |
| `.range-pair` | `.c-range` |
| `.search-box` | `.c-search` |
| `.gs-trigger` | `.c-search-trigger` |
| `.gs-tlabel` | `.c-search-trigger-label` |
| `.stub-slot` | `.c-stub-slot` |
| `.surface` | `.c-surface` |
| `.reveal` | `.c-table-reveal` |
| `.table-scroll` | `.c-table-scroll` |
| `.tabs` | `.c-tabs` |
| `.legend` | `.c-tabs-legend` |
| `.slide` | `.c-tabs-slide` |
| `.tabs-underline` | `.c-tabs-underline` |
| `.count` | `.c-tabs-underline-count` |
| `.tab-toggles` | `.c-tabs-underline-toggles` |
| `.tag` | `.c-tag` |
| `.toast` | `.c-toast` |
| `.toasts` | `.c-toasts` |
| `.tree` | `.c-tree` |
| `.truncate-reveal` | `.c-truncate-reveal` |
| `.veil` | `.c-veil` |

## Utilities (utility)

| Was | Now |
| --- | --- |
| `.bg` | `.u-bg` |
| `.bw` | `.u-bw` |
| `.center` | `.u-center` |
| `.clickable` | `.u-clickable` |
| `.container` | `.u-container` |
| `.content-1` | `.u-content-1` |
| `.content-2` | `.u-content-2` |
| `.content-3` | `.u-content-3` |
| `.content-4` | `.u-content-4` |
| `.delta` | `.u-delta` |
| `.dgr` | `.u-dgr` |
| `.est` | `.u-est` |
| `.fade` | `.u-fade` |
| `.far` | `.u-far` |
| `.fill` | `.u-fill` |
| `.glass` | `.u-glass` |
| `.grow` | `.u-grow` |
| `.inf` | `.u-inf` |
| `.no-select` | `.u-no-select` |
| `.nowrap` | `.u-nowrap` |
| `.np` | `.u-np` |
| `.num` | `.u-num` |
| `.num-bad` | `.u-num-bad` |
| `.num-flat` | `.u-num-flat` |
| `.num-good` | `.u-num-good` |
| `.number` | `.u-number` |
| `.owns-scroll` | `.u-owns-scroll` |
| `.past` | `.u-past` |
| `.print` | `.u-print` |
| `.scroll-x` | `.u-scroll-x` |
| `.scroll-y` | `.u-scroll-y` |
| `.start` | `.u-start` |
| `.stress` | `.u-stress` |
| `.suc` | `.u-suc` |
| `.truncate` | `.u-truncate` |
| `.vh` | `.u-vh` |
| `.vr` | `.u-vr` |
| `.wrn` | `.u-wrn` |

## Visibility (visibility and mode)

| Was | Now |
| --- | --- |
| `.show-app` | `.v-app` |
| `.show-browser` | `.v-browser` |
| `.c-desktop` | `.v-c-desktop` |
| `.c-mobile` | `.v-c-mobile` |
| `.c-tablet` | `.v-c-tablet` |
| `.coarse` | `.v-coarse` |
| `.desktop` | `.v-desktop` |
| `.docked` | `.v-docked` |
| `.fine` | `.v-fine` |
| `.large` | `.v-large` |
| `.medium` | `.v-medium` |
| `.mobile` | `.v-mobile` |
| `.small` | `.v-small` |
| `.tablet` | `.v-tablet` |
| `.ultrawide` | `.v-ultrawide` |
| `.undocked` | `.v-undocked` |

## Exceptions (exception)

| Was | Now |
| --- | --- |
| `.bare` | `.x-bare` |
| `.canvas` | `.x-canvas` |
| `.Card` | `.x-card` |
| `.pri` | `.x-pri` |
| `.sec` | `.x-sec` |
| `.Surface` | `.x-surface` |

## Theme

| Was | Now |
| --- | --- |
| `.dark` | `.u-dark` |
| `.light` | `.u-light` |

They still live in core.color and theme, next to the page-level `data-ui-theme` rules they share.

## Custom properties

| Was | Now |
| --- | --- |
| `--c-wide` `--c-desktop` `--c-tablet` `--c-mobile` `--c-short` | `--areas-wide` `--areas-desktop` `--areas-tablet` `--areas-mobile` `--areas-short` |
| `--lo` `--hi` | `--range-lo` `--range-hi` |
| `--pg-navigation-w` `--pg-navigation-w-icon` | `--s-nav-w` `--s-nav-w-icon` |
| `--pg-toolbar-w` `--pg-toolbar-w-icon` | `--s-toolbar-w` `--s-toolbar-w-icon` |

## Not renamed

- `.x-card` and `.x-surface` are still a card and a surface on their own, as `.Card` and `.Surface` were. Making them modifiers of `.c-card` and `.c-surface` changes print and focus-mode output, so it's left for the card anatomy work.
