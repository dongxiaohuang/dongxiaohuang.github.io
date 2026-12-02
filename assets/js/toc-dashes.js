// Dash table of contents, enabled with `toc_style: dashes` in front matter (see _plugins/toc_style.rb).
// Wide screens get a fixed column of short dashes on the left, one per h2/h3, with the current section
// darker. Hovering, focusing or clicking the column opens a card with the heading titles beside it.
// Narrower screens get a collapsible list at the top of the post instead.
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

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  function level(h) {
    return h.tagName === "H3" ? "toc-dashes-h3" : "toc-dashes-h2";
  }

  function buildList(className) {
    var list = el("ol", className);
    var items = headings.map(function (h) {
      var item = el("li", "toc-dashes-item " + level(h));
      var link = el("a", "", h.textContent.trim());
      link.href = "#" + h.id;
      item.append(link);
      list.append(item);
      return item;
    });
    return { list: list, items: items };
  }

  headings.forEach(function (h, i) {
    if (!h.id) h.id = "section-" + (i + 1);
    h.classList.add("toc-dashes-target");
  });

  var root = el("div", "toc-dashes");
  var rail = el("button", "toc-dashes-rail");
  rail.type = "button";
  rail.setAttribute("aria-label", label);
  rail.setAttribute("aria-expanded", "false");
  var dashes = headings.map(function (h) {
    var dash = el("span", "toc-dashes-dash " + level(h));
    rail.append(dash);
    return dash;
  });

  var panel = el("nav", "toc-dashes-panel");
  panel.setAttribute("aria-label", label);
  var card = el("div", "toc-dashes-card");
  var panelList = buildList("toc-dashes-list");
  card.append(el("div", "toc-dashes-title", label), panelList.list);
  panel.append(card);
  root.append(rail, panel);
  document.body.append(root);

  var inline = el("details", "toc-dashes-inline");
  inline.append(el("summary", "", label), buildList("toc-dashes-inline-list").list);
  var langSwitch = content.querySelector(":scope > .post-lang-switch");
  content.insertBefore(inline, langSwitch ? langSwitch.nextSibling : content.firstChild);

  function setOpen(open) {
    root.classList.toggle("is-open", open);
    rail.setAttribute("aria-expanded", String(open));
  }
  rail.addEventListener("click", function () {
    setOpen(!root.classList.contains("is-open"));
  });
  panel.addEventListener("click", function (event) {
    if (event.target.closest("a")) {
      setOpen(false);
      event.target.blur();
    }
  });
  document.addEventListener("click", function (event) {
    if (!root.contains(event.target)) setOpen(false);
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setOpen(false);
  });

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
    [dashes, panelList.items].forEach(function (group) {
      if (current >= 0) group[current].classList.remove("is-active");
      if (index >= 0) group[index].classList.add("is-active");
    });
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
