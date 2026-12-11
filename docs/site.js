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
  // a range with data-knob="--name" sets that knob on its data-target (or the root)
  for (const input of document.querySelectorAll("input[data-knob]")) {
    const target = input.dataset.target ? document.querySelector(input.dataset.target) : root;
    const out = input.closest("label")?.querySelector("output");
    const set = () => { target.style.setProperty(input.dataset.knob, input.value); if (out) out.value = input.value; };
    input.addEventListener("input", set);
  }
});
