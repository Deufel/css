# styles.css · @layer reset

Every comment that was in `styles.css` inside `@layer reset`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(a:focus-visible)`

A LINK'S RING (v3.2.17, the owner: "somewhat related to
the cfg-borderradius scaled by the line height of the element"): a
link has no box of its own, so its ring took no corner. It takes a
control's in proportion — --cfg-radius is the corner of a box
--cfg-control-lead ems tall, so a box one em tall (a link's glyph box)
gets that share of it — at the link's OWN size, --_step being
the factor that sizes its font and its line: a small
link rounds less, radius 0 stays square, radius 3 is a pill as a
button is (the drawn ring's corner is the radius plus the offset). The
offset is a tenth of the line, clear of the glyphs at every step. A
component that gives a link a box (.c-btn, .c-nav-item, a menu row) sets
its own corner in a later layer and keeps it.
