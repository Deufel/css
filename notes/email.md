# email.css · outside any layer (file header, the spine)

Every comment that was in `email.css`, in source order, under the selector it sat in or above. `grep` a class name to find its note.


## `.mail`

Above `.mail { margin: 0; padding: 24px 16px; background: #eff2f6; color: #0c0d10;`:

mail.css — THE MICRO EDITION of system.css for HTML mail (2026-10-02,
Mike: "a mail.css we can use inline in the email").

WHAT CARRIES OVER: the anchors' colours, baked to sRGB at the default
hue (255) for a light and a dark scheme; the column rung as the card's
measure (40em); the type and spacing rhythm in px; the names (.card,
.btn, .kicker, .foot).
WHAT CANNOT: custom properties, oklch(), @layer, @scope, :where(),
container queries — Gmail strips or ignores every one of them. So this
file is literal CSS, every selector scoped under .mail, and it ships
INLINE in the mail's <head><style> (Gmail honours class selectors in a
head style since 2016; Outlook desktop keeps only the inline style
attributes a sender adds on top — the renderer sets the few that
matter: the card's background, the ink, the button). A mail is ONE
card: kicker · title · lead · a code or a button · the foot.
Generated values: light paper oklch(99% .004 255), wash 96%, ink 16%,
muted 48%, border 88%, pos oklch(52% .16 255); dark paper 22%, wash
10%, ink 96%, muted 72%, border 34%, pos oklch(68% .17 255).


## `.mail .card, .mail .card *`

Above `.mail .card, .mail .card * { -webkit-user-select: none; user-select: none; }`:

only the code selects (Mike): the card's words are read, the
six digits are taken — a long press on a phone lands on the one thing
