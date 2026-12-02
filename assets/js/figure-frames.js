// Iframes with class `figure-frame` show one figure of an illustrated-essay page in `#only-<id>` mode.
// The figure page posts its rendered height as {figH}, and {figScroll} when it wants to be scrolled into view.
window.addEventListener("message", function (event) {
  var data = event.data;
  if (!data || !(data.figH || data.figScroll)) return;
  document.querySelectorAll("iframe.figure-frame").forEach(function (frame) {
    if (frame.contentWindow !== event.source) return;
    if (data.figH) frame.style.height = data.figH + "px";
    if (data.figScroll) frame.scrollIntoView({ behavior: "smooth" });
  });
});
