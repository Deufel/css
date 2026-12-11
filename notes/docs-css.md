# docs/docs.css · @layer block

Every comment that was in `docs/docs.css` inside `@layer block`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(.b-example)`

the live part paints the page's paper, so an example reads as it
would on a page; the listing under it is the same markup
# docs/docs.css · @layer state

Every comment that was in `docs/docs.css` inside `@layer state`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(.b-links) > :where(a[aria-current]:not([aria-current="false"]))`

Above `:where(.b-links) > :where(a[aria-current]:not([aria-current="false"])) { --fg: -1; }`:

the section of the site you are in
# docs/docs.css · outside any layer (file header, the spine)

Every comment that was in `docs/docs.css`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

docs.css — the documentation site's own blocks. The site is a product
built on styles.css like any other, so its blocks are .b-* classes on
semantic elements, in the stylesheet's block layer, at zero
specificity. Load it after styles.css on a <body class="s-document">.

  .b-brand     the site's name in the header
  .b-links     the header's row of links
  .b-example   a live example over the listing of its own markup
               (tools/docs.mjs writes these from <example> in a page);
               --example-h gives the live box or an iframe a height
  .b-pager     previous and next at the foot of a page
