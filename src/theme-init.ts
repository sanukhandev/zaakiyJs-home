// Keep this script small. Vite inlines it before the first paint on every page.
export default `(() => {
  let theme;
  try { theme = localStorage.getItem("zaakiy-theme"); } catch {}
  if (theme !== "dark" && theme !== "light") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.appearance = theme;
})();`;
