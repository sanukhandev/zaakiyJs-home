import { signal } from "@zaakiyjs/signals";

export function ThemeToggle() {
  const dark = signal(document.documentElement.dataset.appearance === "dark");
  const toggle = () => {
    dark.value = !dark.value;
    const theme = dark.value ? "dark" : "light";
    document.documentElement.dataset.appearance = theme;
    try { localStorage.setItem("zaakiy-theme", theme); } catch {}
  };
  return <button class="zk-theme-toggle" type="button" aria-pressed={dark.value} aria-label="Dark appearance" onClick={toggle}>{dark.value ? "Light" : "Dark"}</button>;
}
