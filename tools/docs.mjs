#!/usr/bin/env node
// tools/docs.mjs: builds the documentation pages.
//
//   node tools/docs.mjs           write docs/*.html from docs/src/*.html,
//                                 copy styles.css and highlight.js into docs/,
//                                 and write docs/llms.txt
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
    ["theme", "Themes"],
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
  ["Reference", [
    ["classes", "Class index"],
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
  s += `  <li><a href="index.html"><svg><use href="#i-home"/></svg>Home</a></li>\n`;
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

// ── the class index, and the check that every class is documented ──
// A class is documented when a page's source names it, or when
// docs/src/classes.txt gives it a line. A page or a line that names a class
// no stylesheet has is a dead reference. .b- classes in a page are a
// product's made-up blocks (examples), so only the shipped prefixes count.

const PREFIX = { s: "Shell (.s-)", l: "Layout (.l-)", c: "Components (.c-)", u: "Utilities (.u-)", x: "Exceptions (.x-)", v: "Display gates (.v-)" };
const classRe = /(?<![\w-])\.?([slcuxv]-[a-z0-9]+(?:-[a-z0-9]+)*)(?![\w-])/g;
const sheetClasses = () => [...new Set([...readFileSync(join(root, "styles.css"), "utf8").matchAll(/\.([slcuxvb]-[a-z0-9-]+)/g)].map((m) => m[1]))].filter((c) => !c.startsWith("b-")).sort();
const described = () => new Map(readFileSync(join(src, "classes.txt"), "utf8").split("\n").filter((l) => l.trim() && !l.startsWith("#")).map((l) => { const m = l.match(/^(\S+)\s+(.*)$/); return [m[1], m[2]]; }));
function mentions() {
  const where = new Map();
  for (const p of PAGES) {
    if (p.slug === "classes") continue;
    const html = readFileSync(join(src, `${p.slug}.html`), "utf8");
    for (const m of html.matchAll(/class="([^"]*)"|<code>([\s\S]*?)<\/code>/g)) {
      const text = m[1] !== undefined ? m[1].split(/\s+/).map((c) => "." + c).join(" ") : m[2];
      for (const c of text.matchAll(classRe)) {
        if (!where.has(c[1])) where.set(c[1], new Set());
        where.get(c[1]).add(p.slug);
      }
    }
  }
  return where;
}
function coverage() {
  const have = new Set(sheetClasses()), desc = described(), where = mentions();
  const errors = [];
  for (const c of have) if (!where.has(c) && !desc.has(c)) errors.push(`undocumented: .${c} (explain it on a page, or give it a line in docs/src/classes.txt)`);
  for (const c of desc.keys()) if (!have.has(c)) errors.push(`docs/src/classes.txt names .${c}, which styles.css does not have`);
  for (const [c, pages] of where) if (!have.has(c) && !extra.has(c)) errors.push(`docs/src/${[...pages][0]}.html names .${c}, which styles.css does not have`);
  return errors;
}
// classes a page may name that are not in styles.css: the site's own sheets
const extra = new Set(["docs.css", "marketing.css"].flatMap((f) => [...readFileSync(join(out, f), "utf8").matchAll(/\.([a-z]-[a-z0-9-]+)/g)].map((m) => m[1])));

function classIndex() {
  const desc = described(), where = mentions(), title = Object.fromEntries(PAGES.map((p) => [p.slug, p.title]));
  let s = `<h1>Class index</h1>\n<p>Every class in styles.css, by layer prefix, with the page that explains it. Elements, attributes and custom properties take no prefix and are on the pages themselves.</p>\n`;
  const all = sheetClasses();
  for (const [k, name] of Object.entries(PREFIX)) {
    const list = all.filter((c) => c[0] === k);
    if (!list.length) continue;
    s += `\n<h2 id="${k}">${esc(name)}</h2>\n<table>\n  <thead><tr><th>Class</th><th>What it is</th></tr></thead>\n  <tbody>\n`;
    for (const c of list) {
      const pages = [...(where.get(c) || [])].map((p) => `<a href="${p}.html">${esc(title[p])}</a>`).join(", ");
      s += `    <tr><td><code>.${c}</code></td><td>${desc.has(c) ? esc(desc.get(c)) : "See " + pages + "."}</td></tr>\n`;
    }
    s += `  </tbody>\n</table>\n`;
  }
  return s;
}

const indentBy = (s, n) => s.split("\n").map((l) => (l ? " ".repeat(n) + l : l)).join("\n");

function page({ slug, title }, i) {
  const raw = slug === "classes" ? classIndex() : readFileSync(join(src, `${slug}.html`), "utf8");
  const head = raw.match(/^<!--\s*([\s\S]*?)-->\n?/);
  const meta = Object.fromEntries((head ? head[1] : "").split("\n").map((l) => l.match(/^\s*(\w+):\s*(.*)$/)).filter(Boolean).map((m) => [m[1], m[2].trim()]));
  const body = examples(head ? raw.slice(head[0].length) : raw).trimEnd();
  const hs = headings(body);
  const prev = PAGES[i - 1], next = PAGES[i + 1];
  const sheets = ["styles.css", ...(meta.css ? meta.css.split(/\s+/) : []), "docs.css"];
  const icons = readFileSync(join(src, "icons.svg"), "utf8").trim();

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)} · CSS</title>
${sheets.map((h) => `<link rel="stylesheet" href="${h}">`).join("\n")}
<script src="site.js"></script>
<script src="highlight.js" defer></script>
<!-- Built by tools/docs.mjs from docs/src/${slug}.html. Edit that file, then run: node tools/docs.mjs -->
</head>
<body class="s-document">

${icons}

<header class="s-header">
  <button type="button" class="c-icon v-mobile v-tablet" aria-label="Open the docs" commandfor="doc-drawer" command="show-modal"><svg><use href="#i-menu"/></svg></button>
  <a class="b-brand" href="index.html">CSS</a>
  <nav class="b-links" aria-label="Site">
    <a href="start.html"${PAGES.slice(0, 2).some((p) => p.slug === slug) ? ' aria-current="true"' : ""}>Docs</a>
    <a href="components.html"${slug === "components" ? ' aria-current="true"' : ""}>Components</a>
    <a href="https://github.com/Deufel/css">GitHub</a>
  </nav>
  <div class="c-button-group v-tablet v-desktop" role="radiogroup" aria-label="Theme" data-theme-switch style="--type: -1;">
    <label class="c-btn"><input type="radio" name="theme" value="" checked> System</label>
    <label class="c-btn"><input type="radio" name="theme" value="light"> Light</label>
    <label class="c-btn"><input type="radio" name="theme" value="dark"> Dark</label>
  </div>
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
  <small>CSS: one stylesheet, a few knobs. These pages are built with it.</small>
</footer>

<dialog class="c-drawer c-drawer-left" id="doc-drawer" closedby="any" aria-label="Docs">
  <nav class="l-column" aria-label="Docs">
    <header class="l-spread"><strong>CSS docs</strong><button type="button" class="c-icon" aria-label="Close" commandfor="doc-drawer" command="close"><svg><use href="#i-x"/></svg></button></header>
${indentBy(tree(slug, hs, true), 4)}
    <footer>
      <div class="c-button-group" role="radiogroup" aria-label="Theme" data-theme-switch>
        <label class="c-btn"><input type="radio" name="theme-drawer" value="" checked> System</label>
        <label class="c-btn"><input type="radio" name="theme-drawer" value="light"> Light</label>
        <label class="c-btn"><input type="radio" name="theme-drawer" value="dark"> Dark</label>
      </div>
    </footer>
  </nav>
</dialog>

</body>
</html>
`;
}

// The site is docs/, served as-is (GitHub Pages from /docs), so nothing
// above it is reachable: the build copies the shipped files in beside the
// pages, and writes llms.txt from the same page list.
const ASSETS = ["styles.css", "highlight.js"];
const SITE = "https://deufel.github.io/css/";

const unesc = (s) => s.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");

function llms() {
  let s = `# CSS\n\n> One stylesheet, a few knobs: a design engine where components are styled semantic HTML themed by inherited custom properties (--hue, --bg, --fg, --lift, --type), with zero specificity, no !important and layered display gates.\n\n`;
  s += `Load it with <link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/Deufel/css@<tag>/styles.css"> and pin a tag. Every class names its layer in a one-letter prefix: .s- shell, .l- layout, .c- component, .b- a product's block, .u- utility, .x- exception, .v- display gate.\n\n`;
  s += `## Stylesheet\n\n- [styles.css](${SITE}styles.css): the whole engine, one file\n- [highlight.js](${SITE}highlight.js): syntax highlighting coloured by the engine\n- [AGENTS.md](https://github.com/Deufel/css/blob/master/AGENTS.md): how to author on it\n\n`;
  for (const [group, pages] of TREE) {
    s += `## ${group}\n\n`;
    for (const [slug, title] of pages) {
      const lede = unesc(strip(((slug === "classes" ? classIndex() : readFileSync(join(src, `${slug}.html`), "utf8")).match(/<\/h1>\s*<p[^>]*>([\s\S]*?)<\/p>/) || [, ""])[1]));
      s += `- [${title}](${SITE}${slug}.html)${lede ? ": " + lede : ""}\n`;
    }
    s += `\n`;
  }
  s += `## Optional\n\n- [Home](${SITE}index.html): the landing page, an s-marketing page\n- [App shell demo](${SITE}demo.html): every component in the s-app shell\n- [Paper](${SITE}paper.html): the s-paper shell\n- [Marketing](${SITE}marketing.html): s-marketing for a made-up product\n`;
  return s;
}

const check = process.argv.includes("--check");
let stale = 0;
const outputs = [
  ...PAGES.map((p, i) => [`${p.slug}.html`, () => page(p, i)]),
  ...ASSETS.map((a) => [a, () => readFileSync(join(root, a), "utf8")]),
  ["llms.txt", llms],
];
for (const [name, make] of outputs) {
  const file = join(out, name);
  const body = make();
  if (check) {
    if (!existsSync(file) || readFileSync(file, "utf8") !== body) { console.error(`out of date: docs/${name}`); stale++; }
  } else {
    writeFileSync(file, body);
  }
}
const gaps = coverage();
for (const e of gaps) console.error(e);
if (check && stale) console.error("run: node tools/docs.mjs");
if (stale || gaps.length) process.exit(1);
if (!check) console.log(`built ${PAGES.length} pages, ${ASSETS.length} copies, llms.txt`);
