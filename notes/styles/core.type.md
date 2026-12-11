# styles.css · @layer core.type

Every comment that was in `styles.css` inside `@layer core.type`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `:where(*)`

Above `--_screen: var(--cfg-type-screen, min(100vi, 100vb * 1.684));`:

THE SCALE AT THREE SCREENS (v3.5.0, Mike
2026-11-16: "we are essentially just looking to use the
https://utopia.fyi/ system"): at each anchor — the small screen,
the design screen, the large screen — a step is its base ×
its ratio^--type (pow() takes the raw step, so −1/−2 fall on the
ratio +1/+2 climb on). THE SCREEN is the width, or the height ×
1.684 (the design screen's 1280/760) where that is less — a wide,
short screen takes no more type than its lines hold — unless
--cfg-type-screen names it (a drawing does, theme). t1 runs 0 → 1
from the small screen to the design screen, t2 from the design
screen to the large one, each held outside its range (a length
over a length is a number), so a step is a straight line between
neighbours and flat beyond the ends; --cfg-type-size multiplies
it. No floor, no ceiling: the anchors are the scale.

Above `--_step: pow(var(--cfg-type-mid-ratio), var(--type));`:

the element's step as a multiple of step 0 on the design screen (a
focused link's corner reads it)

Above `--_control-h: calc(var(--_font-size) * var(--cfg-control-lead) + 2px);`:

THE shared control height — per element, off its OWN unfloored
size: height = unfloored font × --cfg-control-lead + 2px border.
Consumers set block-size to this and CENTRE content, so
line-height never enters the box math — which is what makes a
button and a field match exactly at every step.

Above `font-weight: clamp(`:

optical weight — a function of --type, like size. Climbs only
above step 0; the clamp floor keeps body/small at base weight.

Above `--_dur-fast: calc(var(--cfg-motion) * 0.12s);`:

THE MOTION SCALE: every transition and animation takes its time from
these three, so --cfg-motion: 0 stops everything and 10 slows it all
for a look. Derived on every element (moved from the theme layer,
2026-12-11), so --cfg-motion set anywhere takes effect below it. A loop
is a whole multiple of --_dur-slow. tools/check.mjs fails a literal
duration.
