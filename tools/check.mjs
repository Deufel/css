#!/usr/bin/env node
// tools/check.mjs: checks a stylesheet against the three laws.
//
//   node tools/check.mjs styles.css
//   node tools/check.mjs --report styles.css   (also print the audit notes)
//
// No dependencies. Exits 1 when a law is broken.
//
// A rule listed in tools/law-exceptions.txt (by layer and full selector)
// is a known, logged exception: it is listed with --report and does not
// fail. A listed rule that no longer exists fails the run.
//   node tools/check.mjs --keys styles.css   prints every rule's key
//
// LAWS (fail the run)
//   specificity   every selector is zero specificity: wrap it in :where()
//   important     no !important
//   unlayered     every style rule sits inside an @layer block
//   layer-name    a top-level @layer block names a layer the spine declares
//                 (a typo silently makes a new layer at the end of the order)
//   motion        a transition or animation takes its time from the motion
//                 scale (var(--_dur-fast), var(--_dur), var(--_dur-slow)), never
//                 a literal, so --cfg-motion: 0 stops everything
//   hover         a :hover rule sits inside @media (hover: hover), so a touch
//                 screen never keeps a stuck hover
//   layer         one prefix, one layer: a rule that names a prefixed class
//                 sits in that prefix's layer (.c- .b- block, .l- composition,
//                 .u- utility, .x- exception, .s- core.shell, .v- visibility
//                 or mode). Each selector must name a class of the rule's own
//                 layer, unless the rule is anchored on an element (its
//                 outermost rule starts with a type selector or names no
//                 prefixed class at the start): an element's own recipe may
//                 read any class as a modifier. state, visibility and mode
//                 are cross-cutting (state paint, display gates, modes) and
//                 exempt. A law-exception on a rule covers its nested rules.
//   comment       a stylesheet carries no comments: the reasons live in
//                 notes/ (for agents) and docs/ (for people)
//   units         everything scales with --type: a font-size names no absolute
//                 unit (px rem vh …), block-axis spacing (margin, padding,
//                 inset, gap, scroll-*) is in lh, inline-axis spacing in em.
//                 0, %, var(), env() and a 1px hairline are always allowed.
//
// NOTES (printed with --report, never fail)
//   undefined-var   var(--x) with no fallback, and --x is never set or registered
//   unread-var      --x is set but nothing reads it
//   dup-decl        the same property twice in one rule (often a fallback)
//   dup-rule        the same selector twice at the top of the same layer

import { readFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const args = process.argv.slice(2);
const report = args.includes("--report");
const files = args.filter((a) => !a.startsWith("--"));

// logged exceptions: tools/law-exceptions.txt, "<code>  <file>  <layer>  <selector>"
const exceptions = new Map();
const exFile = join(dirname(fileURLToPath(import.meta.url)), "law-exceptions.txt");
for (const line of readFileSync(exFile, "utf8").split("\n")) {
  const m = line.match(/^(\w+)\s+(\S+)\s+(\S+)\s+(.+?)\s*$/);
  if (m && !line.startsWith("#")) exceptions.set(`${m[2]}  ${m[3]}  ${m[4]}`, { code: m[1], file: m[2], used: false });
}
if (!files.length) {
  console.error("usage: node tools/check.mjs [--report] file.css …");
  process.exit(2);
}

function lineOf0(a, b) { let i = 0; while (a[i] === b[i]) i++; return a.slice(0, i).split("\n").length; }

// ── parse ────────────────────────────────────────────────────────────
// A small CSS reader: enough to walk rules, at-rules and declarations,
// including native nesting. Comments are blanked (newlines kept), so
// offsets still map to line numbers.

function blankComments(src) {
  let out = "";
  let i = 0;
  while (i < src.length) {
    const c = src[i];
    if (c === "/" && src[i + 1] === "*") {
      const end = src.indexOf("*/", i + 2);
      const stop = end === -1 ? src.length : end + 2;
      out += src.slice(i, stop).replace(/[^\n]/g, " ");
      i = stop;
    } else if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < src.length && src[j] !== c) j += src[j] === "\\" ? 2 : 1;
      out += src.slice(i, j + 1);
      i = j + 1;
    } else {
      out += c;
      i++;
    }
  }
  return out;
}

// Read one block body starting at index i (just after "{").
// Returns { items, end } where end is the index just after the closing "}".
function readBlock(s, i) {
  const items = [];
  let start = i;
  let depth = 0; // ( ) and [ ] depth
  while (i < s.length) {
    const c = s[i];
    if (c === '"' || c === "'") {
      let j = i + 1;
      while (j < s.length && s[j] !== c) j += s[j] === "\\" ? 2 : 1;
      i = j + 1;
      continue;
    }
    if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") depth--;
    else if (depth === 0 && c === ";") {
      const text = s.slice(start, i).trim();
      if (text) items.push({ kind: "decl", text, at: start + lead(s, start) });
      start = i + 1;
    } else if (depth === 0 && c === "{") {
      const prelude = s.slice(start, i).trim();
      const at = start + lead(s, start);
      const inner = readBlock(s, i + 1);
      items.push({ kind: "block", prelude, at, items: inner.items });
      i = inner.end;
      start = i;
      continue;
    } else if (depth === 0 && c === "}") {
      const text = s.slice(start, i).trim();
      if (text) items.push({ kind: "decl", text, at: start + lead(s, start) });
      return { items, end: i + 1 };
    }
    i++;
  }
  const text = s.slice(start).trim();
  if (text) items.push({ kind: "decl", text, at: start + lead(s, start) });
  return { items, end: i };
}

function lead(s, i) {
  let k = 0;
  while (i + k < s.length && /\s/.test(s[i + k])) k++;
  return k;
}

// split on top-level commas
function splitList(s) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "(" || c === "[") depth++;
    else if (c === ")" || c === "]") depth--;
    else if (c === "," && depth === 0) {
      out.push(s.slice(start, i).trim());
      start = i + 1;
    }
  }
  out.push(s.slice(start).trim());
  return out.filter(Boolean);
}

// ── specificity ──────────────────────────────────────────────────────
// Zero specificity means: after :where(…) groups, "&" (whose parent is
// checked on its own), "*", combinators and whitespace are taken out,
// nothing is left. :is/:not/:has count as their arguments, so they pass
// only when every argument passes.

function stripBalanced(sel, name) {
  // remove every name( … ) group, balanced
  let out = "";
  let i = 0;
  while (i < sel.length) {
    if (sel.startsWith(name + "(", i)) {
      let depth = 0;
      let j = i + name.length;
      for (; j < sel.length; j++) {
        if (sel[j] === "(") depth++;
        else if (sel[j] === ")" && --depth === 0) break;
      }
      i = j + 1;
    } else {
      out += sel[i++];
    }
  }
  return out;
}

function leftover(sel) {
  let s = stripBalanced(sel, ":where");
  // :is / :not / :has / :matches: zero only if every argument is zero
  for (const fn of [":is", ":not", ":has"]) {
    let k;
    while ((k = s.indexOf(fn + "(")) !== -1) {
      let depth = 0;
      let j = k + fn.length;
      for (; j < s.length; j++) {
        if (s[j] === "(") depth++;
        else if (s[j] === ")" && --depth === 0) break;
      }
      const inner = s.slice(k + fn.length + 1, j);
      const bad = splitList(inner).map(leftover).filter(Boolean);
      s = s.slice(0, k) + (bad.length ? fn.toUpperCase() + "[" + bad.join(",") + "]" : "") + s.slice(j + 1);
    }
  }
  // a pseudo-element cannot go inside :where(), so its weight is allowed,
  // and so is a pseudo-class written on the pseudo-element itself
  s = s.replace(/::[\w-]+(\([^)]*\))?(:[\w-]+(\([^)]*\))?)*/g, "");
  return s.replace(/[&*>+~\s]/g, "");
}

// ── units ────────────────────────────────────────────────────────────
// Everything scales with --type: set it on any ancestor and the text and
// the room around it grow together. So a font-size never names an absolute
// unit, block-axis spacing is in lh and inline-axis spacing in em. Allowed
// anywhere: 0, %, var(), env(), and a 1px hairline (a border's own unit).

const SPACING = /^(padding|margin|inset|scroll-padding|scroll-margin|gap|row-gap|column-gap|top|bottom|left|right|text-indent)(-[a-z-]+)?$/;
function topTokens(v) {
  const out = []; let d = 0, cur = "";
  for (const c of v) { if (c === "(") d++; if (c === ")") d--; if (/\s/.test(c) && !d) { if (cur) out.push(cur); cur = ""; } else cur += c; }
  if (cur) out.push(cur);
  return out;
}
function axesOf(prop, n) {
  if (/^(padding|margin|inset|scroll-padding|scroll-margin)$/.test(prop)) return [["both"], ["block", "inline"], ["block", "inline", "block"], ["block", "inline", "block", "inline"]][n - 1];
  if (/-block(-start|-end)?$|-(top|bottom)$|^(top|bottom|row-gap)$/.test(prop)) return Array(n).fill("block");
  if (/-inline(-start|-end)?$|-(left|right)$|^(left|right|column-gap|text-indent)$/.test(prop)) return Array(n).fill("inline");
  if (prop === "gap") return n === 1 ? ["either"] : ["block", "inline"];
  return null;
}
const WANT = { block: ["lh"], inline: ["em"], either: ["lh", "em"], both: [] };
function units(decl) {
  const m = decl.match(/^([a-z-]+)\s*:\s*([\s\S]*)$/);
  if (!m) return null;
  const [, prop, val] = m;
  const lengths = (v) => [...v.matchAll(/(-?\d*\.?\d+)([a-z]+)\b/g)].filter((u) => +u[1] !== 0 && !(u[2] === "px" && Math.abs(+u[1]) === 1)).map((u) => u[2]);
  if (prop === "font-size") {
    const bad = lengths(val).filter((u) => u !== "em");
    return bad.length ? `${short(decl)}   (font-size in ${bad.join(", ")}: use --type or em, so it scales)` : null;
  }
  if (!SPACING.test(prop)) return null;
  const t = topTokens(val.trim());
  const axes = axesOf(prop, t.length);
  if (!axes) return null;
  for (let i = 0; i < t.length; i++) {
    const want = WANT[axes[i]];
    const bad = lengths(t[i]).filter((u) => !want.includes(u));
    if (bad.length) return `${short(decl)}   (${axes[i] === "both" ? "one value for both axes: write the block (lh) and inline (em) values" : axes[i] + " spacing in " + bad.join(", ") + ": use " + want.join(" or ")})`;
  }
  return null;
}

// ── layer ownership ──────────────────────────────────────────────────

const PREFIX_LAYERS = { c: ["block"], b: ["block"], l: ["composition"], u: ["utility"], x: ["exception"], s: ["core.shell"], v: ["visibility", "mode"] };
const CROSS_LAYERS = ["state", "visibility", "mode"];
const inLayer = (layer, names) => names.some((w) => layer === w || layer.startsWith(w + "."));

function fnGroups(sel, fn) {
  const out = [];
  let k = 0;
  while ((k = sel.indexOf(fn + "(", k)) !== -1) {
    let d = 0, j = k + fn.length;
    for (; j < sel.length; j++) { if (sel[j] === "(") d++; else if (sel[j] === ")" && --d === 0) break; }
    out.push([k, j + 1, sel.slice(k + fn.length + 1, j)]);
    k = j + 1;
  }
  return out;
}
function dropFn(sel, fn) {
  for (const [a, b] of fnGroups(sel, fn).reverse()) sel = sel.slice(0, a) + sel.slice(b);
  return sel;
}
// :where(a, b) x → [a x, b x]: every plain alternative a selector stands for
function alternatives(sel) {
  for (const fn of [":where", ":is"]) {
    const g = fnGroups(sel, fn);
    if (g.length) {
      const [a, b, inner] = g[0];
      return splitList(inner).flatMap((alt) => alternatives(sel.slice(0, a) + alt + sel.slice(b)));
    }
  }
  return [sel];
}
const conditionless = (sel) => dropFn(dropFn(sel, ":has"), ":not");
const firstCompound = (sel) => conditionless(sel).trim().split(/\s*[\s>+~]\s*/)[0];
const elementAnchored = (sel) => alternatives(sel).every((alt) => { const f = firstCompound(alt); return /^[a-z]/i.test(f) || !/\.[a-z]-/.test(f); });
function nest(sel, parents) {
  if (!parents) return [sel];
  return parents.map((p) => (sel.includes("&") ? sel.replace(/&/g, ":is(" + p + ")") : p + " " + sel));
}

// ── walk ─────────────────────────────────────────────────────────────

const problems = [];
const notes = [];
const sets = new Map(); // --x → [where]
const reads = new Map(); // --x → [where]
const readsNoFallback = new Map();
const registered = new Set();

for (const file of files) {
  const raw = readFileSync(file, "utf8");
  const src = blankComments(raw);
  if (src !== raw) problems.push(["comment", `${file}:${lineOf0(raw, src)}`, "the stylesheet carries no comments: put the note in notes/ or the docs"]);
  const rawLines = raw.split("\n");
  const starts = [0];
  for (let k = 0; k < src.length; k++) if (src[k] === "\n") starts.push(k + 1);
  const lineOf = (at) => {
    let lo = 0, hi = starts.length - 1;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (starts[mid] <= at) lo = mid; else hi = mid - 1;
    }
    return lo + 1;
  };
  const where = (at) => `${file}:${lineOf(at)}`;
  const { items } = readBlock(src, 0);

  // the spine: the first top-level @layer statement with a list
  const spine = new Set();
  for (const it of items) {
    if (it.kind === "decl" && /^@layer\s/.test(it.text)) {
      for (const n of splitList(it.text.replace(/^@layer\s+/, ""))) spine.add(n.split(".")[0]);
    }
  }

  const topRules = new Map(); // "layer|selector" → [at]

  function visit(list, ctx) {
    for (const it of list) {
      if (it.kind === "decl") {
        if (it.text.startsWith("@")) continue; // @layer a, b; @import …
        if (ctx.inKeyframes || ctx.inProperty) continue;
        if (/!\s*important/i.test(it.text)) problems.push(["important", where(it.at), it.text]);
        if (/^(transition|animation)(-duration|-delay)?\s*:/.test(it.text) && /(^|[\s,(*:])\d*\.?\d+m?s\b/.test(it.text.replace(/^[^:]*:/, " ").replace(/(^|[\s,(*:])0m?s\b/g, " ")))
          problems.push(["motion", where(it.at), `${short(it.text)}   (use var(--_dur-fast|--_dur|--_dur-slow))`]);
        if (!ctx.owned) { const u = units(it.text); if (u) problems.push(["units", where(it.at), u]); }
        const m = it.text.match(/^(--[\w-]+)\s*:/);
        if (m) push(sets, m[1], where(it.at));
        for (const v of it.text.matchAll(/var\(\s*(--[\w-]+)\s*(,)?/g)) {
          push(reads, v[1], where(it.at));
          if (!v[2]) push(readsNoFallback, v[1], where(it.at));
        }
        continue;
      }
      const p = it.prelude;
      if (p.startsWith("@")) {
        const name = p.match(/^@([\w-]+)/)[1];
        if (name === "property") {
          registered.add(p.replace(/^@property\s+/, "").trim());
          visit(it.items, { ...ctx, inProperty: true });
        } else if (name === "keyframes" || name === "font-face" || name === "page" || name === "counter-style" || name === "font-feature-values") {
          visit(it.items, { ...ctx, inKeyframes: true });
        } else if (name === "scope") {
          const m = p.match(/^@scope\s*\(([^)]*)\)/);
          visit(it.items, { ...ctx, scope: m ? m[1].trim() : ctx.scope });
        } else if (name === "layer") {
          const layer = p.replace(/^@layer\s*/, "").trim();
          if (!ctx.layer && spine.size && !spine.has(layer.split(".")[0]))
            problems.push(["layer-name", where(it.at), `@layer ${layer} is not in the spine`]);
          visit(it.items, { ...ctx, layer: ctx.layer ? ctx.layer + "." + layer : layer });
        } else {
          const hover = ctx.hover || (name === "media" && /\(\s*hover\s*:\s*hover\s*\)/.test(p));
          visit(it.items, { ...ctx, hover }); // @media @container @supports @scope @starting-style …
        }
        continue;
      }
      if (ctx.inKeyframes) continue;
      // a style rule
      if (!ctx.layer) problems.push(["unlayered", where(it.at), short(p)]);
      // a rule may be a known, logged exception, listed by its layer and
      // full selector in tools/law-exceptions.txt (see notes/conflicts.md)
      const full = splitList(p).flatMap((sel) => nest(ctx.scope ? sel.replace(/:scope/g, ctx.scope) : sel, ctx.parents));
      const key = `${basename(file)}  ${ctx.layer || "-"}  ${full.join(", ").replace(/\s+/g, " ")}`;
      if (args.includes("--keys")) console.log(key);
      const excused = exceptions.has(key);
      if (excused) exceptions.get(key).used = true;
      if (/:hover\b/.test(p) && !ctx.hover && !excused)
        problems.push(["hover", where(it.at), `${short(p)}   (wrap it in @media (hover: hover))`]);
      for (const sel of splitList(p)) {
        const rest = leftover(sel);
        if (rest) (excused ? notes : problems).push(["specificity", where(it.at), `${short(sel)}   (left over: ${rest})${excused ? "  [logged exception]" : ""}`]);
      }
      if (!ctx.inRule) {
        const key = (ctx.layer || "") + "|" + (ctx.cond || "") + "|" + p.replace(/\s+/g, " ");
        push(topRules, key, where(it.at));
      }
      // duplicate properties in this one rule
      const seen = new Map();
      for (const d of it.items) {
        if (d.kind !== "decl" || d.text.startsWith("@")) continue;
        const prop = d.text.split(":")[0].trim();
        if (seen.has(prop)) notes.push(["dup-decl", where(d.at), `${prop} (also at line ${lineOf(seen.get(prop))}) in ${short(p)}`]);
        else seen.set(prop, d.at);
      }
      // one prefix, one layer
      const anchored = ctx.inRule ? ctx.anchored : elementAnchored(full.join(", "));
      const owned = excused || ctx.owned;
      if (ctx.layer && !anchored && !owned && !inLayer(ctx.layer, CROSS_LAYERS)) {
        const stray = new Set();
        for (const sel of full) for (const alt of alternatives(sel)) {
          const names = [...conditionless(alt).matchAll(/\.([a-z])-[\w-]+/g)].filter((m) => PREFIX_LAYERS[m[1]]);
          if (names.length && !names.some((m) => inLayer(ctx.layer, PREFIX_LAYERS[m[1]]))) for (const m of names) stray.add(m[0]);
        }
        if (stray.size) problems.push(["layer", where(it.at), `${[...stray].join(" ")} in @layer ${ctx.layer}   (${short(p)})`]);
      }
      visit(it.items, { ...ctx, inRule: true, parents: full, anchored, owned });
    }
  }
  // condition context for dup-rule keys
  const visitTop = (list, ctx) => {
    for (const it of list) {
      if (it.kind === "block" && /^@(media|container|supports)/.test(it.prelude)) {
        const hover = ctx.hover || /^@media/.test(it.prelude) && /\(\s*hover\s*:\s*hover\s*\)/.test(it.prelude);
        visitTop(it.items, { ...ctx, hover, cond: (ctx.cond || "") + it.prelude });
      } else if (it.kind === "block" && /^@layer/.test(it.prelude)) {
        const layer = it.prelude.replace(/^@layer\s*/, "").trim();
        if (!ctx.layer && spine.size && !spine.has(layer.split(".")[0]))
          problems.push(["layer-name", where(it.at), `@layer ${layer} is not in the spine`]);
        visitTop(it.items, { ...ctx, layer: ctx.layer ? ctx.layer + "." + layer : layer });
      } else {
        visit([it], ctx);
      }
    }
  };
  visitTop(items, {});

  for (const [key, at] of topRules) {
    if (at.length > 1) {
      const [layer, cond, sel] = key.split("|");
      notes.push(["dup-rule", at[0], `${short(sel)} in @layer ${layer}${cond ? " " + cond : ""}, also at ${at.slice(1).map((w) => w.split(":").pop()).join(", ")}`]);
    }
  }
}

for (const [name, at] of readsNoFallback) {
  if (!sets.has(name) && !registered.has(name)) notes.push(["undefined-var", at[0], `${name} is read but never set (${at.length}×)`]);
}
for (const [name, at] of sets) {
  if (!reads.has(name)) notes.push(["unread-var", at[0], `${name} is set but never read`]);
}

function push(map, k, v) {
  if (!map.has(k)) map.set(k, []);
  map.get(k).push(v);
}
function short(s) {
  s = s.replace(/\s+/g, " ");
  return s.length > 80 ? s.slice(0, 77) + "…" : s;
}

for (const [key, e] of exceptions) if (!e.used && !args.includes("--keys") && files.some((f) => basename(f) === e.file)) problems.push(["exception", "tools/law-exceptions.txt", `${e.code} matches no rule: ${short(key)}`]);

// ── print ────────────────────────────────────────────────────────────
for (const [kind, at, msg] of problems) console.log(`${at}  ${kind}  ${msg}`);
if (report) {
  if (problems.length) console.log("");
  for (const [kind, at, msg] of notes.sort((a, b) => a[0].localeCompare(b[0]))) console.log(`${at}  note:${kind}  ${msg}`);
}
const n = problems.length;
console.log(n ? `\n${n} law ${n === 1 ? "problem" : "problems"}.` : "The laws hold.");
process.exit(n ? 1 : 0);
