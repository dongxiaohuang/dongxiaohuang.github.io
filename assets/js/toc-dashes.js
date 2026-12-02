// Dash table of contents, enabled with `toc_style: dashes` in front matter (see _plugins/toc_style.rb).
// Wide screens get a fixed column of dashes on the left, one per h2/h3, that opens into the heading list
// on hover or keyboard focus. Narrower screens get a collapsible list at the top of the post instead.
(function () {
  var script = document.currentScript;
  var content = document.querySelector("#markdown-content") || document.querySelector(".post-content");
  if (!content) return;

  var headings = Array.prototype.filter.call(content.querySelectorAll("h2, h3"), function (h) {
    return h.textContent.trim();
  });
  if (headings.length < 2) return;

  var lang = (script && script.dataset.lang) || document.documentElement.lang || "en";
  var label = lang.indexOf("zh") === 0 ? "目录" : "Contents";

  function buildList(className) {
    var list = document.createElement("ol");
    list.className = className;
    return list;
  }

  function buildItem(h) {
    var item = document.createElement("li");
    item.className = h.tagName === "H3" ? "toc-dashes-item toc-dashes-h3" : "toc-dashes-item toc-dashes-h2";
    var link = document.createElement("a");
    link.href = "#" + h.id;
    var dash = document.createElement("span");
    dash.className = "toc-dashes-dash";
    dash.setAttribute("aria-hidden", "true");
    var text = document.createElement("span");
    text.className = "toc-dashes-text";
    text.textContent = h.textContent.trim();
    link.append(dash, text);
    item.append(link);
    return item;
  }

  var nav = document.createElement("nav");
  nav.className = "toc-dashes";
  nav.setAttribute("aria-label", label);
  var navList = buildList("toc-dashes-list");
  nav.append(navList);

  var inline = document.createElement("details");
  inline.className = "toc-dashes-inline";
  var summary = document.createElement("summary");
  summary.textContent = label;
  var inlineList = buildList("toc-dashes-inline-list");
  inline.append(summary, inlineList);

  var rows = headings.map(function (h, i) {
    if (!h.id) h.id = "section-" + (i + 1);
    h.classList.add("toc-dashes-target");
    var row = buildItem(h);
    navList.append(row);
    inlineList.append(buildItem(h));
    return row;
  });

  document.body.append(nav);
  var langSwitch = content.querySelector(":scope > .post-lang-switch");
  content.insertBefore(inline, langSwitch ? langSwitch.nextSibling : content.firstChild);

  var current = -1;
  function update() {
    var line = window.innerHeight * 0.3;
    var index = -1;
    for (var i = 0; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top - line > 0) break;
      index = i;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) index = headings.length - 1;
    if (index === current) return;
    if (current >= 0) rows[current].classList.remove("is-active");
    if (index >= 0) rows[index].classList.add("is-active");
    current = index;
  }

  var queued = false;
  function schedule() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () {
      queued = false;
      update();
    });
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  update();
})();
