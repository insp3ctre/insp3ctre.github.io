(() => {
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "portfolio-theme";

  function savedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return undefined;
    }
  }

  let preference = savedTheme();

  function applyTheme() {
    const dark = preference === "dark" || (preference !== "light" && systemTheme.matches);
    root.dataset.theme = dark ? "dark" : "light";
  }

  // Apply the palette before the stylesheet loads to avoid a flash on navigation.
  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector(".theme-toggle");
    const themeColor = document.querySelector('meta[name="theme-color"]');

    function updateTheme() {
      applyTheme();
      toggle.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
      themeColor.content = getComputedStyle(root).getPropertyValue("--paper").trim();
    }

    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(storageKey, preference);
      } catch {
        // The control still works for this page when storage is unavailable.
      }
      updateTheme();
    });

    systemTheme.addEventListener("change", updateTheme);
    window.addEventListener("storage", (event) => {
      if (event.key === storageKey || event.key === null) {
        preference = savedTheme();
        updateTheme();
      }
    });
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) {
        const stored = savedTheme();
        if (stored !== undefined) preference = stored;
        updateTheme();
      }
    });

    updateTheme();
    toggle.hidden = false;
  });
})();
