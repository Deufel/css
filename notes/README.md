# notes

The reasoning behind the code, for agents first: why a rule is the way it
is, what was tried, what was measured, what broke. Plain markdown, so
`grep -rn c-btn notes/` finds every note about a class. People read the
docs site (`docs/`); these notes are the layer under it.

Agents may reorganise this folder freely: split, merge, rename, rewrite,
delete what's no longer true. Two rules hold, and `node tools/sync.mjs`
checks the first:

1. A note in `notes/styles/` sits under a `## ` heading naming the selector
   it is about. If that class leaves `styles.css`, the note moves or goes.
2. Notes never go back into the stylesheets as comments.

## What's here

- `styles/`: every comment that was in `styles.css` (until 2026-12-11), one
  file per `@layer`, in source order, each under the selector it sat in or
  above. `top.md` is the file header: the spine, the laws, the vocabulary.
- `email.md`, `marketing.md`, `docs-css.md`: the same for the other sheets.
- `ethos.md`: the laws, the engines, the shells, naming, state and motion,
  what's decided and what's open.
- `conflicts.md`: rules that break a law or need a judgment call (C1 …, U1 …).
  The codes are the ones in `tools/law-exceptions.txt`.
- `audit.md`: the first cleanup sweep and every component by layer.
- `names.md`: every class's prefixed name, mapped from the old one.
- `releases/`: the release notes.

Older notes use the class names of their day; `names.md` maps them.
