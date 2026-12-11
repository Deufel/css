# marketing.css · @layer block

Every comment that was in `marketing.css` inside `@layer block`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(.b-hero, .b-proof, .b-features, .b-pricing, .b-faq, .b-cta) > :where(header)`

a block's own <header>: its kicker, title and a line under it,
centred on the prose line. Shared by every block that has one.


## `:where(.b-hero)`

.b-hero — the band is a step up, so its room grows with it


## `:where(.b-proof)`

.b-proof — names in a wrapping row, ruled between where the
browser draws gap decorations, just spaced where it does not


## `:where(.b-split, .b-proof) :where(figure:has(> blockquote))`

a quote in a block: the words large and upright, a mark in the
hue, who said it under them. A <figure> holding a <blockquote> and a
<figcaption> (a name and a small role), in .b-split or
.b-proof alike. Base's tinted italic box is a quote in running text;
this one is the picture.


## `:where(.b-split, .b-proof) :where(figure:has(> blockquote)) › & > :where(blockquote)`

Above `&::before, &::after { font-family: Georgia, "Times New Roman", serif; color: var(--focus); }`:

both marks in the hue, in a serif, inline with the words; the
opening one hangs in the margin so the lines stay flush


## `:where(.b-features)`

.b-features — a grid of points; as many columns as fit


## `:where(.b-split)`

.b-split — text beside media. One column until the page is
48em wide; then the wide line splits at its middle.


## `:where(.b-pricing)`

.b-pricing — tiers whose parts line up: each card is a subgrid
of the row, so names, prices, lists and buttons share lines.
The featured tier is a knob on its card (style="--bg: .85").


## `:where(.b-faq)`

.b-faq — questions on the prose line, a rule between them

Above `@supports not (row-rule: 1px solid) {`:

no gap decorations: a hairline above each question but the first


## `:where(.b-cta)`

.b-cta — the closing ask, centred; usually a band of its own --bg
# marketing.css · @layer exception

Every comment that was in `marketing.css` inside `@layer exception`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `@container marketing (width >= 48em)`

.x-flip — a split with its media first on a wide page
# marketing.css · outside any layer (file header, the spine)

Every comment that was in `marketing.css`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## (section)

marketing.css — the landing-page blocks, an opt-in kit.
Load it after the stylesheet, on a <body class="s-marketing"> page:

  <link rel="stylesheet" href="styles.css">
  <link rel="stylesheet" href="marketing.css">

It adds no layer of its own: every rule joins one the stylesheet
declared (block, exception), so the spine still sets the order.

A .b-* block is a class on a semantic element, almost always a
<section> straight inside .s-main, which makes it a BAND (see
s-marketing in core.shell): full-bleed, a surface, a grid of the
lines full / wide / prose, padded by its own lines. A block only
adds its inside: which line its parts sit on and how they arrange.
It never sets the page's width, a band's padding, or a breakpoint of
the viewport: a block that changes shape asks the page's width with
@container marketing.

Colour, size and room are knobs on the band, never variants:
  style="--bg: .9"              a dark band (ink follows)
  style="--hue: 30; --bg: .5"   a brand band
  style="--marketing-rhythm: 5" a roomier band

THE BLOCKS
  .b-hero      headline, lede, actions; media below on `wide`
  .b-proof     a row of names, or one quote (figure > blockquote + figcaption)
  .b-features  a grid of short points
  .b-split     text beside media; .x-flip puts the media first
  .b-pricing   tiers in a row whose parts line up across cards
  .b-faq       questions that open in place
  .b-cta       the closing ask
