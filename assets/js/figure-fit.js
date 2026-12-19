// Fits an illustrated-essay figure (assets/figures/*.html#only-<id>) into a narrow frame, injected by figure-frames.js.
// The figures are laid out for desktop widths; on a phone their rows run past both edges of the frame. When the
// drawn content is wider than the frame, the figure is zoomed down until it fits. It is measured again once the
// figure has settled after a step (no DOM change, transition or animation for a moment), so a row sliding in from
// off-screen does not count, and from scratch on a change of width.
// Labels clipped inside a fixed-width box (overflow hidden) get a smaller font, down to 8px, then a little more
// zoom; clipped code panels wrap their lines.
(function () {
  var m = location.hash.match(/^#only-(\w+)/);
  var fig = m && document.getElementById("fig-" + m[1]);
  if (!fig) return;

  // Same message the figure pages send; a zoom change alone does not reach their ResizeObserver.
  function report() {
    parent.postMessage({ figH: Math.ceil(fig.getBoundingClientRect().height) + 16, fig: m[1] }, "*");
  }

  function visible(el) {
    if (el.checkVisibility) return el.checkVisibility({ opacityProperty: true, visibilityProperty: true });
    var cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.opacity !== "0";
  }

  function extent() {
    var box = fig.getBoundingClientRect();
    var left = box.left,
      right = box.right;
    var all = fig.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var r = all[i].getBoundingClientRect();
      if (!r.width || !r.height || (r.left >= box.left && r.right <= box.right) || !visible(all[i])) continue;
      if (r.left < left) left = r.left;
      if (r.right > right) right = r.right;
    }
    return right - left;
  }

  // Returns how much wider than its box the worst label still is at 8px (1 when every label fits).
  function shrinkLabels() {
    var worst = 1;
    var all = fig.querySelectorAll("*");
    for (var i = 0; i < all.length; i++) {
      var el = all[i];
      var cs = getComputedStyle(el);
      // A fixed-size code panel with overflow hidden: wrap its lines and let it grow instead.
      if (el.nodeName === "PRE" && cs.overflowX === "hidden" && el.scrollWidth > el.clientWidth + 1) {
        el.style.minHeight = cs.height;
        el.style.height = "auto";
        el.style.whiteSpace = "pre-wrap";
        el.style.overflowWrap = "anywhere";
        continue;
      }
      if (el.closest("pre, code, svg")) continue;
      if (cs.overflowX === "visible" || cs.overflowX === "auto" || cs.overflowX === "scroll") continue;
      var size = parseFloat(cs.fontSize);
      while (el.scrollWidth > el.clientWidth + 1 && size > 8) {
        size -= 0.5;
        el.style.fontSize = size + "px";
      }
      if (el.clientWidth >= 12) worst = Math.max(worst, el.scrollWidth / el.clientWidth);
    }
    return Math.min(worst, 1.5);
  }

  // vllm.html and batch-api.html zoom their figures themselves (no lower than 0.6). Their zoom is the base here,
  // so this only takes over below their minimum.
  // Within one width the zoom only goes down: a stepper's widest step sets it, so later steps don't jump back.
  var width = innerWidth,
    base = 1,
    mine = null,
    floor = 1;
  function fit(fresh) {
    if (fig.style.zoom !== mine) {
      base = parseFloat(fig.style.zoom) || 1;
      floor = base;
    }
    if (fresh) floor = base;
    var zoom = Math.min(base, floor);
    fig.style.zoom = zoom === 1 ? "" : String(zoom);
    var avail = document.documentElement.clientWidth;
    for (var k = 0; k < 3; k++) {
      var need = extent();
      if (need <= avail + 1) break;
      zoom = Math.max(0.3, zoom * (avail / need));
      fig.style.zoom = zoom.toFixed(3);
    }
    // A label in a box sized in % of the figure still fits after a further zoom-out, which widens the box.
    var worst = shrinkLabels();
    if (worst > 1.02) {
      zoom = Math.max(0.3, zoom / worst);
      fig.style.zoom = zoom.toFixed(3);
    }
    mine = fig.style.zoom;
    floor = zoom;
    report();
  }

  function moving() {
    if (!fig.getAnimations) return false;
    return fig.getAnimations({ subtree: true }).some(function (a) {
      return a.playState === "running" && !(a.effect && a.effect.getComputedTiming().iterations === Infinity);
    });
  }

  var timer = 0,
    pendingFresh = false;
  function later(fresh) {
    pendingFresh = pendingFresh || fresh === true;
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (moving()) return later();
      fit(pendingFresh);
      pendingFresh = false;
    }, 300);
  }

  if (moving()) later(true);
  else fit(true);
  new MutationObserver(later).observe(fig, { subtree: true, childList: true, characterData: true });
  // vllm.html and batch-api.html refit on every `resize`, including the one the embedding post fires when it sets
  // the frame to the figure's height. Put this zoom straight back (a microtask, so before the frame is drawn) when
  // the page merely restored its own value; otherwise the height would change, fire another resize, and loop.
  new MutationObserver(function () {
    if (fig.style.zoom === mine) return;
    if (mine !== null && parseFloat(fig.style.zoom) === base && innerWidth === width) {
      fig.style.zoom = mine;
      report();
    } else later();
  }).observe(fig, { attributes: true, attributeFilter: ["style"] });
  fig.addEventListener("transitionend", later);
  fig.addEventListener("animationend", later);
  if (document.fonts) document.fonts.ready.then(later);

  addEventListener("resize", function () {
    if (innerWidth === width) return;
    width = innerWidth;
    later(true);
  });
})();
