(() => {
  let theme;
  try { theme = localStorage.getItem("zaakiy-theme"); } catch {}
  if (theme !== "dark" && theme !== "light") {
    theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }
  document.documentElement.dataset.appearance = theme;
})();
