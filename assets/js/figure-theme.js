// Dark palette for illustrated-essay figure pages (assets/figures/*.html), injected by figure-frames.js.
// The pages hard-code a light palette in their CSS, inline styles and SVG attributes, so every colour is
// remapped in place by its role: surfaces get dark tints of the same hue, ink and lines get light ones,
// saturated fills keep their colour (they carry white text). Light mode restores the original values.
// The theme comes from data-theme on this document's <html>, which the embedding post keeps in sync;
// a page opened on its own follows prefers-color-scheme.
(function () {
  if (window.__figureTheme) return;

  var NAMED = { white: "#ffffff", black: "#000000" };
  var TOKEN = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|\b(?:white|black)\b/g;
  // Muse and Skydive figure palette, so shared colours match the SVG figures exactly.
  var EXACT = {
    fg: { "#000000": "#e8e6e1", "#666666": "#9ba1ab", "#c03d3e": "#f08080", "#068c83": "#4fd1c5", "#5a68c0": "#aab4f2" },
    bg: {
      "#ffffff": "#1f242d",
      "#dee1f2": "#2b3150",
      "#f4eddf": "#3b3427",
      "#f0f8f0": "#1f2c24",
      "#f5f5f5": "#222731",
      "#f1cb7f": "#6a5428",
      "#d19c9c": "#6e4747",
      "#fcf4e2": "#3a3222",
      "#dddddd": "#3a404b",
      "#bbbbbb": "#5b6270",
    },
  };
  // Selected-state rules ([aria-pressed="true"] etc.) that fill with light yellow. "current" maps them like any
  // other surface (a dark amber); the others replace the whole rule's palette so the state reads on dark panels.
  var HIGHLIGHT = "outline"; // "current" | "grey" | "outline"
  var HIGHLIGHTS = {
    grey: { bg: "#343b47", text: "#f3f4f6", fg: "#7a8396" },
    outline: { bg: "#1f242d", text: "#f7d774", fg: "#f5c542" },
  };
  var SELECTED = /\[aria-(?:pressed|selected|current)="(?:true|page)"\]|\.(?:active|selected|is-active)\b/;

  function parse(tok) {
    tok = NAMED[tok] || tok;
    var m,
      r,
      g,
      b,
      a = 1;
    if (tok[0] === "#") {
      var h = tok.slice(1);
      if (h.length === 3 || h.length === 4) h = h.replace(/./g, "$&$&");
      if (h.length !== 6 && h.length !== 8) return null;
      r = parseInt(h.slice(0, 2), 16);
      g = parseInt(h.slice(2, 4), 16);
      b = parseInt(h.slice(4, 6), 16);
      if (h.length === 8) a = parseInt(h.slice(6, 8), 16) / 255;
    } else if ((m = tok.match(/rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,/]+([\d.]+%?))?/))) {
      r = +m[1];
      g = +m[2];
      b = +m[3];
      if (m[4] != null) a = m[4].slice(-1) === "%" ? parseFloat(m[4]) / 100 : +m[4];
    } else return null;
    return { r: r, g: g, b: b, a: a };
  }

  function hex(c) {
    return (
      "#" +
      [c.r, c.g, c.b]
        .map(function (v) {
          return ("0" + Math.round(v).toString(16)).slice(-2);
        })
        .join("")
    );
  }

  function toHsl(c) {
    var r = c.r / 255,
      g = c.g / 255,
      b = c.b / 255,
      max = Math.max(r, g, b),
      min = Math.min(r, g, b);
    var l = (max + min) / 2,
      s = 0,
      h = 0,
      d = max - min;
    if (d) {
      s = d / (1 - Math.abs(2 * l - 1));
      h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
      if (h < 0) h += 360;
    }
    return { h: h, s: s, l: l };
  }

  function fromHsl(h, s, l, a) {
    var c = (1 - Math.abs(2 * l - 1)) * s,
      x = c * (1 - Math.abs(((h / 60) % 2) - 1)),
      m = l - c / 2,
      rgb;
    rgb = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
    var out = { r: (rgb[0] + m) * 255, g: (rgb[1] + m) * 255, b: (rgb[2] + m) * 255, a: a };
    return a < 1 ? "rgba(" + [out.r, out.g, out.b].map(Math.round).join(", ") + ", " + +a.toFixed(3) + ")" : hex(out);
  }

  // role: "bg" for surfaces, "fg" for text and lines, "auto" when only the colour itself can tell.
  function mapColor(tok, role) {
    var c = parse(tok);
    if (!c) return tok;
    var key = hex(c),
      p = toHsl(c),
      h = p.h,
      s = p.s,
      l = p.l;
    if (role === "auto") role = l < 0.45 && s < 0.5 ? "text" : "bg";
    var table = EXACT[role === "bg" ? "bg" : "fg"];
    if (c.a === 1 && table[key]) return table[key];
    var chroma = (Math.max(c.r, c.g, c.b) - Math.min(c.r, c.g, c.b)) / 255;
    var neutral = s < 0.15 || chroma < 0.06;
    if (neutral) {
      h = 220;
      s = 0.14;
    }
    if (role === "bg") {
      if (neutral) l = l > 0.6 ? 0.15 + (1 - l) * 0.5 : 0.2 + l * 0.3;
      else if (l > 0.75) {
        l = 0.18 + (1 - l) * 0.4;
        s = Math.min(s, 0.45) * 0.7;
      } else if (l > 0.55) l -= 0.18;
    } else {
      if (l > 0.95) return tok;
      // Light text was drawn on a dark panel and stays readable; light borders must recede instead.
      if (role === "text" && neutral && l >= 0.5) return tok;
      if (neutral) l = l < 0.5 ? 0.92 - l * 0.55 : Math.max(0.2, 1.02 - l * 0.9);
      else if (l < 0.55) l = Math.min(0.8, 0.68 + (0.55 - l) * 0.2);
      else if (l > 0.85 && role !== "text") l = 0.35;
    }
    return fromHsl(h, s, l, c.a);
  }

  function roleOf(prop) {
    if (/^--/.test(prop)) {
      if (/paper|bg|background|surface|soft|tint/.test(prop)) return "bg";
      if (/ink|text|prose|fg|line|stroke/.test(prop)) return "text";
      return "auto";
    }
    if (prop === "color" || prop === "caret-color") return "text";
    if (/^background|^stop-color|^flood-color/.test(prop)) return "bg";
    if (prop === "fill") return "auto";
    if (/color$|^stroke$|^border|^outline|^column-rule|^text-decoration/.test(prop)) return "fg";
    return null;
  }

  function mapValue(value, role, palette) {
    if (!value || value.indexOf("var(") === 0) return value;
    return value.replace(TOKEN, function (t) {
      return palette ? palette[role === "bg" ? "bg" : role === "text" ? "text" : "fg"] : mapColor(t, role);
    });
  }

  function highlightPalette(style) {
    var palette = HIGHLIGHTS[HIGHLIGHT],
      rule = style.parentRule;
    if (!palette || !rule || !SELECTED.test(rule.selectorText || "")) return null;
    var c = parse(style.getPropertyValue("background-color").trim());
    if (!c) return null;
    var p = toHsl(c);
    return p.h >= 35 && p.h <= 60 && p.s > 0.6 && p.l > 0.7 ? palette : null;
  }

  var dark = false;
  var ruleEdits = []; // [style, prop, original, mapped, priority]
  var inline = new WeakMap(); // element -> {prop: [original, mapped]}
  var ATTRS = ["fill", "stroke", "stop-color", "flood-color", "color"];

  function eachRule(list, fn) {
    for (var i = 0; i < list.length; i++) {
      var r = list[i];
      if (r.style) fn(r.style);
      if (r.cssRules) eachRule(r.cssRules, fn);
    }
  }

  function themeSheets() {
    if (ruleEdits.length) {
      ruleEdits.forEach(function (e) {
        e[0].setProperty(e[1], dark ? e[3] : e[2], e[4]);
      });
      return;
    }
    if (!dark) return;
    for (var i = 0; i < document.styleSheets.length; i++) {
      var sheet = document.styleSheets[i],
        rules;
      if (sheet.ownerNode && sheet.ownerNode.id === "figure-frame-blend") continue;
      try {
        rules = sheet.cssRules;
      } catch (e) {
        continue;
      }
      eachRule(rules, function (style) {
        var palette = highlightPalette(style);
        for (var j = 0; j < style.length; j++) {
          var prop = style[j],
            role = roleOf(prop);
          if (!role) continue;
          var v = style.getPropertyValue(prop),
            mapped = mapValue(v, role, palette);
          if (mapped !== v) ruleEdits.push([style, prop, v, mapped, style.getPropertyPriority(prop)]);
        }
      });
    }
    ruleEdits.forEach(function (e) {
      e[0].setProperty(e[1], e[3], e[4]);
    });
  }

  function themeElement(el) {
    var rec = inline.get(el);
    if (!dark && !rec) return;
    var isText = el.namespaceURI === "http://www.w3.org/2000/svg" && /^(text|tspan|textPath)$/.test(el.localName);
    var st = el.style;
    if (st && st.length) {
      for (var j = 0; j < st.length; j++) {
        var prop = st[j],
          role = roleOf(prop);
        if (!role) continue;
        if (isText && prop === "fill") role = "text";
        var cur = st.getPropertyValue(prop);
        if (!rec) inline.set(el, (rec = {}));
        var known = rec[prop];
        if (known && (cur === known[1] || cur === known[0])) {
          var want = dark ? known[1] : known[0];
          if (cur !== want) st.setProperty(prop, want, st.getPropertyPriority(prop));
          continue;
        }
        var mapped = mapValue(cur, role);
        if (mapped !== cur) {
          // Store the value as the browser serializes it, or the observer would take it for a new original.
          var pr = st.getPropertyPriority(prop);
          st.setProperty(prop, mapped, pr);
          mapped = st.getPropertyValue(prop);
          if (!dark) st.setProperty(prop, cur, pr);
        }
        rec[prop] = [cur, mapped];
      }
    }
    if (el.namespaceURI !== "http://www.w3.org/2000/svg") return;
    ATTRS.forEach(function (a) {
      var cur = el.getAttribute(a);
      if (!cur) return;
      var role = a === "fill" ? (isText ? "text" : "auto") : a === "stroke" || a === "color" ? "fg" : "bg";
      if (!rec) inline.set(el, (rec = {}));
      var key = "@" + a,
        known = rec[key];
      if (known && (cur === known[1] || cur === known[0])) {
        var want = dark ? known[1] : known[0];
        if (cur !== want) el.setAttribute(a, want);
        return;
      }
      rec[key] = [cur, mapValue(cur, role)];
      if (dark && rec[key][1] !== cur) el.setAttribute(a, rec[key][1]);
    });
  }

  function themeTree(root) {
    if (root.nodeType !== 1) return;
    themeElement(root);
    var all = root.getElementsByTagName("*");
    for (var i = 0; i < all.length; i++) themeElement(all[i]);
  }

  function apply(isDark) {
    dark = isDark;
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    themeSheets();
    if (document.body) themeTree(document.body);
  }

  new MutationObserver(function (records) {
    records.forEach(function (r) {
      if (r.type === "childList") r.addedNodes.forEach(themeTree);
      else if (r.target !== document.documentElement) themeElement(r.target);
    });
  }).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["style"].concat(ATTRS) });

  function current() {
    var t = document.documentElement.getAttribute("data-theme");
    if (t) return t === "dark";
    return window.parent === window && window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  new MutationObserver(function () {
    if (current() !== dark) apply(current());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", function () {
    if (current() !== dark) apply(current());
  });

  window.__figureTheme = { apply: apply, mapColor: mapColor };
  if (current()) apply(true);
})();
