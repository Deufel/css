#!/usr/bin/env node
// tools/docs.mjs: builds the documentation pages.
//
//   node tools/docs.mjs           write docs/*.html from docs/src/*.html
//   node tools/docs.mjs --check   exit 1 if a built page is out of date
//
// No dependencies. Each source page in docs/src is the page's own content:
// an <h1>, a lede, and sections that open with an <h2 id="…">. This script
// wraps it in the s-document shell (header, doc tree, on-this-page list,
// footer, the drawer the tree opens in on a phone) and expands examples:
//
//   <example>…markup…</example>
//
// becomes a .b-example: the markup itself, live, over a listing of that
// same markup. What the page shows is what the code says, always.
// Attributes on <example> go on the live box (a knob, a class).

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "docs", "src");
const out = join(root, "docs");

// The doc tree, in reading order. A page's file is docs/src/<slug>.html.
const TREE = [
  ["Start", [
    ["start", "Getting started"],
    ["laws", "The laws"],
  ]],
  ["Engines", [
    ["color", "Colour"],
    ["type", "Type"],
    ["gates", "Display gates"],
  ]],
  ["Building", [
    ["shells", "Shells"],
    ["layout", "Layout"],
    ["components", "Components"],
    ["blocks", "Blocks"],
    ["utilities", "Utilities and exceptions"],
  ]],
  ["Behaviour", [
    ["state", "State and motion"],
  ]],
];
const PAGES = TREE.flatMap(([group, pages]) => pages.map(([slug, title]) => ({ slug, title, group })));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const strip = (s) => s.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

// remove the common leading indent and the blank lines around a snippet
function dedent(s) {
  const lines = s.replace(/^\s*\n/, "").replace(/\n\s*$/, "").split("\n");
  const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(pad)).join("\n");
}

function examples(html) {
  return html.replace(/^([ \t]*)<example([^>]*)>([\s\S]*?)<\/example>/gm, (_, indent, attrs, body) => {
    const code = dedent(body);
    return `${indent}<figure class="b-example">\n` +
      `${indent}  <div${attrs}>\n${code.split("\n").map((l) => (l ? indent + "    " + l : l)).join("\n")}\n${indent}  </div>\n` +
      `${indent}  <pre><code class="html">${esc(code)}</code></pre>\n` +
      `${indent}</figure>`;
  });
}

// the page's sections: every h2 and h3 with an id
function headings(html) {
  const list = [];
  for (const m of html.matchAll(/<h([23])\s[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)) {
    list.push({ level: +m[1], id: m[2], text: strip(m[3]) });
  }
  return list;
}

function toc(hs, indent) {
  let s = "", open = false;
  for (const h of hs) {
    if (h.level === 2) {
      if (open) s += `</ul></li>\n`;
      s += `${indent}<li><a href="#${h.id}">${esc(h.text)}</a>`;
      open = false;
      const next = hs[hs.indexOf(h) + 1];
      if (next && next.level === 3) { s += `<ul>\n`; open = true; } else s += `</li>\n`;
    } else {
      s += `${indent}  <li><a href="#${h.id}">${esc(h.text)}</a></li>\n`;
    }
  }
  if (open) s += `${indent}</ul></li>\n`;
  return s;
}

function tree(current, hs, withSections) {
  let s = `<ul class="c-tree">\n`;
  s += `  <li><a href="../index.html"><svg><use href="#i-home"/></svg>Home</a></li>\n`;
  for (const [group, pages] of TREE) {
    s += `  <li><small>${group}</small>\n    <ul>\n`;
    for (const [slug, title] of pages) {
      const here = slug === current;
      s += `      <li><a href="${slug}.html"${here ? ' aria-current="page"' : ""}>${esc(title)}</a>`;
      if (here && withSections && hs.some((h) => h.level === 2)) {
        s += `\n        <ul>\n${toc(hs.filter((h) => h.level === 2), "          ")}        </ul>\n      `;
      }
      s += `</li>\n`;
    }
    s += `    </ul>\n  </li>\n`;
  }
  return s + `</ul>`;
}

const indentBy = (s, n) => s.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");

function page({ slug, title }, i) {
  const raw = readFileSync(join(src, `${slug}.html`), "utf8");
  const head = raw.match(/^<!--\s*([\s\S]*?)-->\n?/);
  const meta = Object.fromEntries((head ? head[1] : "").split("\n").map((l) => l.match(/^\s*(\w+):\s*(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
  const body = examples(head ? raw.slice(head[0].length) : raw).trimEnd();
  const hs = headings(body);
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  const sheets = ["../styles.css", ...(meta.css ? meta.css.split(/\s+/) : []), "docs.css"];
  const icons = readFileSync(join(src, "icons.svg"), "utf8").trim();

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)} · CSS</title>
${sheets.map((h) => `<link rel="stylesheet" href="${h}">`).join("\n")}
<script src="site.js"></script>
<script src="../highlight.js" defer></script>
<!-- Built by tools/docs.mjs from docs/src/${slug}.html. Edit that file, then run: node tools/docs.mjs -->
</head>
<body class="s-document">

${icons}

<header class="s-header">
  <button type="button" class="c-icon v-mobile v-tablet" aria-label="Open the docs" commandfor="doc-drawer" command="show-modal"><svg><use href="#i-menu"/></svg></button>
  <a class="b-brand" href="../index.html">CSS</a>
  <nav class="b-links" aria-label="Site">
    <a href="start.html"${PAGES.slice(0, 2).some((p) => p.slug === slug) ? ' aria-current="true"' : ""}>Docs</a>
    <a href="components.html"${slug === "components" ? ' aria-current="true"' : ""}>Components</a>
    <a href="https://github.com/Deufel/css">GitHub</a>
  </nav>
</header>

<nav class="s-nav" aria-label="Docs">
${indentBy(tree(slug, hs, false), 2)}
</nav>

<main class="s-main">
  <article>
${body}
  </article>
  <nav class="b-pager" aria-label="Pages">
    ${prev ? `<a href="${prev.slug}.html"><small>Previous</small>${esc(prev.title)}</a>` : `<span></span>`}
    ${next ? `<a href="${next.slug}.html"><small>Next</small>${esc(next.title)}</a>` : `<span></span>`}
  </nav>
</main>

<aside class="s-aside" aria-label="On this page">
  <small>On this page</small>
  <ul class="c-tree">
${toc(hs, "    ")}  </ul>
</aside>

<footer class="s-footer">
  <div class="l-spread">
    <small>CSS: one stylesheet, a few knobs. These pages are built with it.</small>
    <div class="c-button-group" role="radiogroup" aria-label="Theme" data-theme-switch>
      <label class="c-btn"><input type="radio" name="theme" value="" checked> System</label>
      <label class="c-btn"><input type="radio" name="theme" value="light"> Light</label>
      <label class="c-btn"><input type="radio" name="theme" value="dark"> Dark</label>
    </div>
  </div>
</footer>

<dialog class="c-drawer c-drawer-left" id="doc-drawer" closedby="any" aria-label="Docs">
  <nav class="l-column" aria-label="Docs">
    <header class="l-spread"><strong>CSS docs</strong><button type="button" class="c-icon" aria-label="Close" commandfor="doc-drawer" command="close"><svg><use href="#i-x"/></svg></button></header>
${indentBy(tree(slug, hs, true), 4)}
  </nav>
</dialog>

</body>
</html>
`;
}

const check = process.argv.includes("--check");
let stale = 0;
PAGES.forEach((p, i) => {
  const file = join(out, `${p.slug}.html`);
  const html = page(p, i);
  if (check) {
    if (!existsSync(file) || readFileSync(file, "utf8") !== html) { console.error(`out of date: docs/${p.slug}.html`); stale++; }
  } else {
    writeFileSync(file, html);
  }
});
if (check && stale) { console.error("run: node tools/docs.mjs"); process.exit(1); }
if (!check) console.log(`built ${PAGES.length} pages`);
