(function () {
  var root = document.documentElement, KEY = "trasmstudio-guide-theme";
  var bd = document.getElementById("t-dark"), bl = document.getElementById("t-light");
  function apply(t) {
    root.setAttribute("data-theme", t);
    bd.setAttribute("aria-pressed", String(t === "dark"));
    bl.setAttribute("aria-pressed", String(t === "light"));
  }
  var saved = location.hash === "#light" ? "light" : "dark";
  try { var s = localStorage.getItem(KEY); if (s === "light" || s === "dark") saved = s; } catch (e) {}
  apply(saved);
  function pick(t) { apply(t); try { localStorage.setItem(KEY, t); } catch (e) {} }
  bd.addEventListener("click", function () { pick("dark"); });
  bl.addEventListener("click", function () { pick("light"); });
})();
