/** @jsx createElement */
import { createElement, render } from "loomjs";
import { App } from "./App.js";

export function toggleTheme() {
  const root = document.documentElement;
  const isDark = root.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
}



const root = document.getElementById("root");
if (root) {
  render(<App />, root);
}
