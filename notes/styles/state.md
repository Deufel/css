# styles.css · @layer state

Every comment that was in `styles.css` inside `@layer state`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(button, a, [role="button"], summary, .u-clickable, .c-btn):where(:not([disabled], [aria-disabled="true"]))`

pointer: interactive elements are state islands; the engine turns
--state into a lift and an ink gain


## `:where([aria-pressed="true"])`

Above `:where([aria-pressed="true"]) { --lift: initial; --bg: 1; --fg: -1; }`:

pressed: a toggle that is on stands at the full-blast position
(was data-ui-state="active"; a pressed button was a 0.55 lift)


## `:where([role="option"][aria-selected="true"])`

a highlighted option in a list (was the .active utility)


## `:where(button:disabled, button[aria-disabled="true"], .c-btn[aria-disabled="true"])`

Above `:where(button:disabled, button[aria-disabled="true"], .c-btn[aria-disabled="true"]) { --fg: -0.3; }`:

disabled: drained ink over any component read and any variant


## `:where([aria-invalid="true"])`

Above `:where([aria-invalid="true"]) { --hue-lock: var(--cfg-hue-dgr); }`:

invalid: the danger hue, whatever the component


## `:where([aria-busy="true"])`

Above `:where([aria-busy="true"]) { cursor: progress; }`:

busy: the wait cursor; the work's own progress speaks


## `:where(.c-tree) :where(a):where([aria-current]:not([aria-current="false"]), :target-current)`

Above `:where(.c-tree) :where(a):where([aria-current]:not([aria-current="false"]), :target-current) { --fg: 0.85; font-weight: 600; }`:

current, in a tree of links: the page shown (aria-current), or the
section in view where the tree is a scroll-marker group
(:target-current; a browser without it ignores the word)
