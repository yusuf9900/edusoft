(function () {
  function normalizeHref(href) {
    if (!href) return null;
    return href;
  }

  document.addEventListener("click", function (e) {
    var target = e.target;
    if (!(target instanceof Element)) return;

    var button = target.closest("button[data-href]");
    if (!button) return;

    var href = normalizeHref(button.getAttribute("data-href"));
    if (!href) return;

    window.location.href = href;
  });
})();
