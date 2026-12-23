(function () {
  try {
    var KEY = "aggrandize-theme";
    var stored = localStorage.getItem(KEY);
    var theme = stored === "light" || stored === "dark"
      ? stored
      : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
