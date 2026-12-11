#!/usr/bin/env node
// tools/sync.mjs: checks that the repo's pieces still agree with each other.
//
//   node tools/sync.mjs
//
// No dependencies. Exits 1 on any problem.
//
//   comments   the stylesheets carry no comments: the explanation lives in
//              docs/ (for people) and notes/ (for agents)
//   notes      every note in notes/styles/ sits under a selector heading;
//              each class that heading names must still be in styles.css,
//              so a note can't outlive its rule
//   links      every relative link in the site, README.md, AGENTS.md and
//              notes/ points at a file that exists (and, in a page, an id
//              that exists)
//
// The docs pages, the class index and llms.txt are checked by
// `node tools/docs.mjs --check`; the laws by tools/check.mjs.

import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (f) => readFileSync(join(root, f), "utf8");
const walk = (dir) => readdirSync(join(root, dir), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(dir, e.name)) : [join(dir, e.name)]);
const problems = [];

// comments
for (const f of ["styles.css", "email.css", ...walk("docs").filter((f) => f.endsWith(".css"))]) {
  const s = read(f).replace(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g, "");
  if (s.includes("/*")) problems.push(`${f}: has a comment (move it to notes/ or the docs)`);
}

// notes
const classes = new Set([...read("styles.css").matchAll(/\.([a-z]-[a-z0-9-]+)/g)].map((m) => m[1]));
for (const f of walk("notes/styles").filter((f) => f.endsWith(".md"))) {
  read(f).split("\n").forEach((line, i) => {
    if (!line.startsWith("## ")) return;
    for (const m of line.matchAll(/\.([a-z]-[a-z0-9]+(?:-[a-z0-9]+)*)/g))
      if (!classes.has(m[1])) problems.push(`${f}:${i + 1}: note filed under .${m[1]}, which styles.css no longer has (move or drop the note)`);
  });
}

// links
const ids = new Map();
const idsOf = (f) => {
  if (!ids.has(f)) ids.set(f, new Set([...read(f).matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  return ids.get(f);
};
function checkLink(from, href) {
  if (/^([a-z]+:|\/\/|#$|mailto:)/i.test(href) || href.includes("<") || href.includes("${")) return;
  const [path, hash] = href.split("#");
  const target = path ? join(dirname(from), decodeURI(path)) : from;
  if (!existsSync(join(root, target)) || (path && statSync(join(root, target)).isDirectory() && !existsSync(join(root, target, "index.html")))) {
    problems.push(`${from}: broken link ${href}`);
    return;
  }
  if (hash && target.endsWith(".html") && !idsOf(target).has(hash)) problems.push(`${from}: no id "${hash}" in ${target}`);
}
for (const f of walk("docs").filter((f) => f.endsWith(".html") && !f.startsWith(join("docs", "src")))) {
  const html = read(f).replace(/<pre[\s\S]*?<\/pre>/g, "");
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) checkLink(f, m[1]);
}
for (const f of ["README.md", "AGENTS.md", ...walk("notes").filter((f) => f.endsWith(".md"))]) {
  const md = read(f).replace(/```[\s\S]*?```/g, "").replace(/`[^`\n]*`/g, "");
  for (const m of md.matchAll(/\]\(([^)\s]+)\)/g)) checkLink(f, m[1]);
}

for (const p of problems) console.log(p);
console.log(problems.length ? `\n${problems.length} sync ${problems.length === 1 ? "problem" : "problems"}.` : "In sync.");
process.exit(problems.length ? 1 : 0);
