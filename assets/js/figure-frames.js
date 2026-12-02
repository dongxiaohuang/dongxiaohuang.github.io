// Iframes with class `figure-frame` show one figure of an illustrated-essay page in `#only-<id>` mode.
// The figure page posts its rendered height as {figH}, and {figScroll} when it wants to be scrolled into view.
// Figure-only mode paints the page white; it is made transparent here so the post background shows through.
// The static capture behind the frame stays until the first {figH}, which the figure sends once it is laid out.
window.addEventListener("message", function (event) {
  var data = event.data;
  if (!data || !(data.figH || data.figScroll)) return;
  document.querySelectorAll("iframe.figure-frame").forEach(function (frame) {
    if (frame.contentWindow !== event.source) return;
    if (data.figH) {
      frame.style.height = data.figH + "px";
      frame.classList.add("is-loaded");
    }
    if (data.figScroll) frame.scrollIntoView({ behavior: "smooth" });
  });
});

document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll("iframe.figure-frame").forEach(function (frame) {
    function blend() {
      var doc;
      try {
        doc = frame.contentDocument;
      } catch (e) {
        return;
      }
      if (!doc || !doc.head || doc.location.href === "about:blank" || doc.getElementById("figure-frame-blend")) return;
      var style = doc.createElement("style");
      style.id = "figure-frame-blend";
      style.textContent = "html, body, body.only { background: transparent !important; }";
      doc.head.append(style);
    }
    frame.addEventListener("load", blend);
    if (frame.contentDocument && frame.contentDocument.readyState === "complete") blend();
  });
});
