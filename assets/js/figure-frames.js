// Iframes with class `figure-frame` show one figure of an illustrated-essay page in `#only-<id>` mode.
// The figure page posts its rendered height as {figH}, and {figScroll} when it wants to be scrolled into view.
// Figure-only mode paints the page white; it is made transparent here so the post background shows through.
// The static capture behind the frame stays until the first {figH}, which the figure sends once it is laid out.
window.addEventListener("message", function (event) {
  var data = event.data;
  if (!data || !(data.figH || data.figScroll)) return;
  document.querySelectorAll("iframe.figure-frame").forEach(function (frame) {
    if (frame.contentWindow !== event.source) return;
    // Only the last height of a frame's burst is applied: a figure may report its own zoom height and
    // figure-fit.js its corrected one right after, and the first must not be drawn.
    if (data.figH) {
      var first = !frame._figH;
      frame._figH = data.figH;
      if (first)
        requestAnimationFrame(function () {
          frame.style.height = frame._figH + "px";
          frame._figH = 0;
          frame.classList.add("is-loaded");
        });
    }
    if (data.figScroll) frame.scrollIntoView({ behavior: "smooth" });
  });
});

// The figure pages also follow the site theme: figure-theme.js is injected into each one and reads
// data-theme from its own <html>, which is kept equal to this page's (theme.js resolves "system" into it).
// It inherits this script's ?v=, as does figure-fit.js below, so the posts' cache-buster must cover both.
var figureThemeSrc = (document.currentScript && document.currentScript.src.replace(/figure-frames\.js/, "figure-theme.js")) || "";
var figureFitSrc = figureThemeSrc.replace(/figure-theme\.js/, "figure-fit.js");

function siteTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function themeFrame(frame) {
  var doc;
  try {
    doc = frame.contentDocument;
  } catch (e) {
    return;
  }
  if (!doc || !doc.head || doc.location.href === "about:blank") return;
  doc.documentElement.setAttribute("data-theme", siteTheme());
  if (!doc.getElementById("figure-theme") && figureThemeSrc) {
    var script = doc.createElement("script");
    script.id = "figure-theme";
    script.src = figureThemeSrc;
    script.onload = function () {
      frame.classList.add("is-themed");
    };
    doc.head.append(script);
  }
}

function fitFrame(frame, doc) {
  if (!figureFitSrc || doc.getElementById("figure-fit")) return;
  var script = doc.createElement("script");
  script.id = "figure-fit";
  script.src = figureFitSrc;
  doc.head.append(script);
}

new MutationObserver(function () {
  document.querySelectorAll("iframe.figure-frame").forEach(themeFrame);
}).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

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
      themeFrame(frame);
      fitFrame(frame, doc);
    }
    frame.addEventListener("load", blend);
    if (frame.contentDocument && frame.contentDocument.readyState === "complete") blend();
  });
});
