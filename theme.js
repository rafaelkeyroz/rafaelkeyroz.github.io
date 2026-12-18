// Light (default) and dark mode. The choice is remembered in this browser.

// Apply the saved mode right away, before the page shows, to avoid a flash
try {
  if (localStorage.getItem("theme") === "dark") {
    document.documentElement.dataset.theme = "dark";
  }
} catch (e) {
  // Storage blocked: just stay in light mode
}

document.addEventListener("DOMContentLoaded", function () {
  const button = document.querySelector(".theme-toggle");

  function updateLabel() {
    const isDark = document.documentElement.dataset.theme === "dark";
    button.textContent = isDark ? "light" : "dark";
  }

  button.addEventListener("click", function () {
    const isDark = document.documentElement.dataset.theme === "dark";
    if (isDark) {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = "dark";
    }
    try {
      localStorage.setItem("theme", isDark ? "light" : "dark");
    } catch (e) {
      // Storage blocked: the mode just won't be remembered
    }
    updateLabel();
  });

  updateLabel();
});
