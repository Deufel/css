// The docs' one script: the theme switch in the footer, kept across
// pages. data-ui-theme on the root, or none to follow the system.
const root = document.documentElement;
let saved = null;
try { saved = localStorage.getItem("theme"); } catch {}
const store = (v) => { try { v ? localStorage.setItem("theme", v) : localStorage.removeItem("theme"); } catch {} };
if (saved) root.dataset.uiTheme = saved;
addEventListener("DOMContentLoaded", () => {
  for (const group of document.querySelectorAll("[data-theme-switch]")) {
    const on = group.querySelector(`input[value="${saved || ""}"]`);
    if (on) on.checked = true;
    group.addEventListener("change", (e) => {
      const v = e.target.value;
      if (v) root.dataset.uiTheme = v; else delete root.dataset.uiTheme;
      store(v);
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
  const show = () => {
    if (!css) return;
    const set = knobs.filter((i) => i.value !== i.defaultValue && !i.dataset.target);
    css.textContent = set.length
      ? `:root {\n${set.map((i) => `  ${i.dataset.knob}: ${i.dataset.format ? i.dataset.format.replace("{}", i.value) : i.value};`).join("\n")}\n}`
      : "/* move a slider */";
    window.highlightAll?.();
  };
  for (const input of knobs) {
    const target = input.dataset.target ? document.querySelector(input.dataset.target) : root;
    const out = input.closest("label")?.querySelector("output");
    const value = () => (input.dataset.format ? input.dataset.format.replace("{}", input.value) : input.value);
    const set = () => {
      if (input.value === input.defaultValue) target.style.removeProperty(input.dataset.knob);
      else target.style.setProperty(input.dataset.knob, value());
      if (out) out.value = input.value;
      show();
    };
    input.addEventListener("input", set);
    input._set = set;
  }
  for (const btn of document.querySelectorAll("[data-knob-reset]")) {
    btn.addEventListener("click", () => { for (const i of knobs) { i.value = i.defaultValue; i._set(); } });
  }
  show();
});
