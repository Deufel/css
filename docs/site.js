// The docs' one script: the theme switch in the header (and the phone
// drawer), kept across pages and in step with each other. data-ui-theme on the root, or none to follow the system.
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch {}
const store = (v) => { try { v ? localStorage.setItem("theme", v) : localStorage.removeItem("theme"); } catch {} };
if (saved) root.dataset.uiTheme = saved;
addEventListener("DOMContentLoaded", () => {
  const switches = [...document.querySelectorAll("[data-theme-switch]")];
  const mark = (v) => {
    for (const g of switches) {
      const on = g.querySelector(`input[value="${v}"]`);
      if (on) on.checked = true;
    }
  };
  mark(saved || "");
  for (const group of switches) {
    group.addEventListener("change", (e) => {
      const v = e.target.value;
      if (v) root.dataset.uiTheme = v; else delete root.dataset.uiTheme;
      store(v);
      mark(v);
    });
  }
  // a radio group with data-pocket-switch makes its data-target a .u-light or .u-dark pocket, or neither to follow the page
  for (const group of document.querySelectorAll("[data-pocket-switch]")) {
    const target = document.querySelector(group.dataset.target);
    group.addEventListener("change", (e) => {
      target.classList.remove("u-light", "u-dark");
      if (e.target.value) target.classList.add(e.target.value);
    });
  }
  // an input with data-knob="--name" sets that knob on its data-target (or
  // the root). data-format wraps the value ("{}px", "oklch({}% 0.01 0)").
  // Nothing is saved: a reload or another page starts from the defaults.
  const knobs = [...document.querySelectorAll("input[data-knob]")];
  const css = document.querySelector("[data-knob-css]");
  // a button with data-preset="--a: 1; --b: 2" sets those knobs on the root
  // (data-fonts names a stylesheet to load first); sliders move to match
  let preset = {}, fonts = "";
  const fmt = (i) => (i.dataset.format ? i.dataset.format.replace("{}", i.value) : i.value);
  const show = () => {
    if (!css) return;
    const all = { ...preset };
    for (const i of knobs) if (i._moved && !i.dataset.target) all[i.dataset.knob] = fmt(i);
    const lines = Object.entries(all).map(([k, v]) => `  ${k}: ${v};`);
    css.textContent = lines.length ? `${fonts && `@import url("${fonts}");\n\n`}:root {\n${lines.join("\n")}\n}` : "/* pick a preset or move a slider */";
    window.highlightAll?.();
  };
  for (const input of knobs) {
    const target = input.dataset.target ? document.querySelector(input.dataset.target) : root;
    const out = input.closest("label")?.querySelector("output");
    input._out = out;
    input.addEventListener("input", () => {
      input._moved = true;
      delete preset[input.dataset.knob];
      target.style.setProperty(input.dataset.knob, fmt(input));
      if (out) out.value = input.value;
      show();
    });
  }
  const clear = () => {
    for (const k of Object.keys(preset)) root.style.removeProperty(k);
    preset = {}; fonts = "";
    for (const i of knobs) {
      const target = i.dataset.target ? document.querySelector(i.dataset.target) : root;
      target.style.removeProperty(i.dataset.knob);
      i.value = i.defaultValue; i._moved = false;
      if (i._out) i._out.value = i.value;
    }
    for (const b of document.querySelectorAll("[data-preset]")) b.setAttribute("aria-pressed", "false");
  };
  for (const btn of document.querySelectorAll("[data-preset]")) {
    btn.addEventListener("click", () => {
      clear();
      fonts = btn.dataset.fonts || "";
      if (btn.dataset.fonts && !document.querySelector(`link[href="${btn.dataset.fonts}"]`)) {
        document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: btn.dataset.fonts }));
      }
      for (const decl of btn.dataset.preset.split(";")) {
        const at = decl.indexOf(":");
        if (at < 0) continue;
        const k = decl.slice(0, at).trim(), v = decl.slice(at + 1).trim();
        preset[k] = v;
        root.style.setProperty(k, v);
      }
      for (const i of knobs) {
        const n = parseFloat(preset[i.dataset.knob]?.replace(/^oklch\(/, ""));
        if (!i.dataset.target && !Number.isNaN(n)) { i.value = n; if (i._out) i._out.value = i.value; }
      }
      btn.setAttribute("aria-pressed", "true");
      show();
    });
  }
  for (const btn of document.querySelectorAll("[data-knob-reset]")) btn.addEventListener("click", () => { clear(); show(); });
  show();
});
