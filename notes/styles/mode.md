# styles.css · @layer mode

Every comment that was in `styles.css` inside `@layer mode`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `@media (pointer: coarse) and (display-mode: standalone)`

Above `@media (pointer: coarse) and (display-mode: standalone) { :where(.v-docked) { display: revert-layer } :where(.c-crumbs) > :where(.v-undocked) + :where(a, span)::before { display: none } }`:

.v-docked / .v-undocked — where the permanent dock stands and where it
does not (v3.5.35; the installed app alone): the dock's own question (theme,
--cfg-dock-inset), so a control that moves into the dock and its
copy in the title row are one word each, never a list of modes.
