(function () {
  var BREAK = 900;
  var btn = document.querySelector(".navtoggle");
  var nav = document.getElementById("mainnav");
  if (!btn || !nav) { return; }
  function setOpen(open) {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open ? "true" : "false");
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.style.overflow = open ? "hidden" : "";
  }
  btn.addEventListener("click", function () { setOpen(!nav.classList.contains("open")); });
  window.addEventListener("resize", function () { if (window.innerWidth > BREAK) { setOpen(false); } });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") { setOpen(false); } });
})();
