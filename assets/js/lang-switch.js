// Keeps the reading position across the EN / 中文 toggle. Before leaving, it records which heading section
// sits at the top of the viewport and how far into that section the reader is; the translated page restores
// the same spot. The two languages share the same headings in the same order, so the section index carries
// over even though paragraph counts differ. When the heading counts disagree, the page scroll ratio is used.
//
// Flash prevention: _plugins/lang_scripts.rb injects a tiny head script that, when a pending restore exists,
// sets history.scrollRestoration="manual" and hides the page (html.lang-switch-pending) before first paint.
// This file then scrolls and reveals.
(function () {
  var KEY = "lang-switch-pos";
  var MAX_AGE = 15000;
  var PENDING = "lang-switch-pending";

  function root() {
    return document.querySelector('.container[role="main"]') || document.querySelector("main") || document.body;
  }

  function topOf(el) {
    return el.getBoundingClientRect().top + window.scrollY;
  }

  function headings() {
    return Array.prototype.filter.call(root().querySelectorAll("h1, h2, h3"), function (h) {
      if (!h.offsetParent || !h.textContent.trim()) return false;
      var r = h.getBoundingClientRect();
      return r.width > 1 && r.height > 1;
    });
  }

  // Height of the navbar's top row only: on phones the toggle is pressed with the menu open, which makes
  // the whole navbar much taller than the bar the reader sees on the next page.
  function barHeight() {
    var nav = document.getElementById("navbar");
    if (!nav) return 0;
    var row = nav.querySelector(".navbar-brand") || nav.querySelector(".navbar-toggler");
    var top = nav.getBoundingClientRect().top;
    var h = row ? row.getBoundingClientRect().bottom - top + parseFloat(getComputedStyle(nav).paddingBottom) : nav.offsetHeight;
    return Math.max(0, top) + h;
  }

  function anchorY() {
    return window.scrollY + barHeight() + 8;
  }

  function sections() {
    var r = root();
    var start = topOf(r);
    var end = start + r.offsetHeight;
    var hs = headings();
    var tops = [start].concat(hs.map(topOf));
    return { count: hs.length, tops: tops, end: end };
  }

  function capture() {
    var s = sections();
    var y = anchorY();
    var i = 0;
    while (i + 1 < s.tops.length && s.tops[i + 1] <= y) i++;
    var a = s.tops[i];
    var b = i + 1 < s.tops.length ? s.tops[i + 1] : s.end;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return {
      from: location.pathname,
      t: Date.now(),
      count: s.count,
      section: i,
      within: b > a ? Math.min(1, Math.max(0, (y - a) / (b - a))) : 0,
      ratio: max > 0 ? window.scrollY / max : 0,
      atTop: window.scrollY < 4,
    };
  }

  function target(pos) {
    if (pos.atTop) return 0;
    var s = sections();
    var offset = barHeight() + 8;
    if (s.count === pos.count) {
      var a = s.tops[pos.section];
      var b = pos.section + 1 < s.tops.length ? s.tops[pos.section + 1] : s.end;
      return a + pos.within * (b - a) - offset;
    }
    return pos.ratio * (document.documentElement.scrollHeight - window.innerHeight);
  }

  function reveal() {
    document.documentElement.classList.remove(PENDING);
    var s = document.getElementById("lang-switch-pending-style");
    if (s) s.remove();
  }

  document.addEventListener(
    "click",
    function (e) {
      var a = e.target.closest && e.target.closest('a[href$="/language/"]');
      if (!a) return;
      try {
        sessionStorage.setItem(KEY, JSON.stringify(capture()));
      } catch (err) {}
    },
    true
  );

  // Prefer the early head read (window.__langSwitchPos); fall back to sessionStorage for older caches.
  var pos = window.__langSwitchPos || null;
  try {
    if (!pos) pos = JSON.parse(sessionStorage.getItem(KEY) || "null");
    sessionStorage.removeItem(KEY);
  } catch (err) {}
  delete window.__langSwitchPos;

  if (!pos || pos.from === location.pathname || Date.now() - pos.t > MAX_AGE) {
    reveal();
    return;
  }

  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(null, "", location.pathname + location.search);

  // Images, iframes and fonts keep shifting the layout for a while after load, so the spot is re-applied
  // until the reader scrolls on their own.
  var userScrolled = false;
  var revealed = false;
  ["wheel", "touchmove", "keydown", "mousedown"].forEach(function (ev) {
    window.addEventListener(
      ev,
      function () {
        userScrolled = true;
        reveal();
      },
      { passive: true, once: true }
    );
  });

  function apply() {
    if (userScrolled) return;
    var y = Math.max(0, Math.round(target(pos)));
    window.scrollTo(0, y);
    // Only reveal once we are actually at (or near) the restored spot, so a
    // too-early measure that lands at 0 cannot flash the top of the page.
    if (!revealed && (pos.atTop || window.scrollY > 32 || Math.abs(window.scrollY - y) <= 2)) {
      revealed = true;
      reveal();
    }
  }

  apply();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", apply);
  window.addEventListener("load", apply);
  [50, 150, 400, 800, 1500, 2500].forEach(function (ms) {
    setTimeout(apply, ms);
  });
  // Safety: never leave the page hidden if measure failed for some reason.
  setTimeout(function () {
    apply();
    reveal();
  }, 3000);
})();
