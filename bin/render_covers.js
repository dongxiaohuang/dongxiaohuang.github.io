#!/usr/bin/env node
// Renders post covers from their figures, next to each post's `cover:` path:
//   cover.png       1200px wide, light figure cropped to its content plus a small margin, on white (blog list, light)
//   cover-dark.png  same crop of the dark figure, on transparent (blog list, dark)
//   og.png          1200x630, light figure on white (og:image / twitter:image; crawlers don't render SVG)
// A cover with a `zh` entry also gets cover-zh.png, cover-zh-dark.png and og-zh.png from its Chinese figure,
// which the /zh/ post and the Chinese blog list use.
// Covers keep the figure's own aspect ratio so it fills the list card; og.png keeps the fixed social size.
// _plugins/cover_variants.rb picks up cover-dark.png and og.png automatically.
//
//   node bin/render_covers.js <base-url> [--no-og] [name ...]
//
// <base-url> is a running preview of this site (figure pages and figure-theme.js are loaded from it).
// Set PW_CHANNEL=chrome to use the installed Chrome instead of Playwright's bundled Chromium.

const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = (process.argv[2] || "http://127.0.0.1:4010").replace(/\/$/, "");
const NO_OG = process.argv.includes("--no-og");
const ONLY = process.argv.slice(3).filter((a) => a !== "--no-og");
const COVER_WIDTH = 1200;
const COVER_PAD = 16;
const CARD_ASPECT = 1.618; // .essay-cover in assets/css/main.scss
const ROOT = path.resolve(__dirname, "..");

// svg: a figure with a `-dark.svg` sibling. figure: an `#only-<fig>` figure of an illustrated-essay page,
// themed by figure-theme.js; dropBottom trims trailing caption lines (CSS px).
// page: a standalone cover page under assets/figures/, captured around the children of `el` (its background
// is part of the design, so the crop is by layout box rather than by drawn pixels) and themed by figure-theme.js.
// zh: fields that replace the above for the Chinese variant; `translate` runs figure-zh.js on an essay figure.
const COVERS = [
  { name: "skydive", dir: "assets/img/posts/skydive", svg: "fig02-anatomy-en", zh: { svg: "fig02-anatomy-zh" } },
  { name: "muse-product-design", dir: "assets/img/posts/muse-product-design", svg: "fig01-four-assistants", zh: { svg: "fig01-four-assistants-zh" } },
  {
    name: "muse-security-architecture",
    dir: "assets/img/posts/muse-security-architecture",
    svg: "fig01-four-boundaries",
    zh: { svg: "fig01-four-boundaries-zh" },
  },
  { name: "kv-cache", dir: "assets/img/essays/kv-cache", figure: "kv-cache.en", fig: "bill", zh: { figure: "kv-cache", translate: true } },
  { name: "vllm", dir: "assets/img/essays/vllm", figure: "vllm.en", fig: "vlarrive", dropBottom: 90, zh: { figure: "vllm", translate: true } },
  {
    name: "prefix-caching",
    dir: "assets/img/essays/prefix-caching",
    figure: "prefix-caching.en",
    fig: "pxwaste",
    zh: { figure: "prefix-caching", translate: true },
  },
  { name: "batch-api", dir: "assets/img/essays/batch-api", figure: "batch-api.en", fig: "price", zh: { figure: "batch-api", translate: true } },
  {
    name: "unreal-engine-mcp",
    dir: "assets/img/posts/unreal-engine-mcp",
    page: "unreal-engine-mcp-cover",
    el: "#fig-cover",
    background: "#fbfaf6",
    zh: { page: "unreal-engine-mcp-cover.zh" },
  },
];

async function pageShot(page, cover, theme, crop) {
  await page.goto(`${BASE}/assets/figures/${cover.page}.html`, { waitUntil: "load" });
  if (theme === "dark") {
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
    await page.addScriptTag({ url: `${BASE}/assets/js/figure-theme.js` });
  }
  await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode())));
  await page.waitForTimeout(400);
  const clip = await page.evaluate(
    ({ sel, crop, pad, aspect }) => {
      const root = document.querySelector(sel);
      const r = root.getBoundingClientRect();
      if (!crop) return { x: r.x, y: r.y, width: r.width, height: r.height };
      const boxes = [...root.children].map((c) => c.getBoundingClientRect());
      const x0 = Math.max(r.left, Math.min(...boxes.map((b) => b.left)) - pad);
      const y0 = Math.max(r.top, Math.min(...boxes.map((b) => b.top)) - pad);
      const x1 = Math.min(r.right, Math.max(...boxes.map((b) => b.right)) + pad);
      let y1 = Math.min(r.bottom, Math.max(...boxes.map((b) => b.bottom)) + pad);
      // Grow a crop wider than the list card with more of the page's own background rather than leaving
      // bands of the card colour above and below it.
      const grow = Math.min((x1 - x0) / aspect - (y1 - y0), r.height - (y1 - y0));
      if (grow > 0) {
        const top = Math.min(grow / 2, y0 - r.top);
        y1 = Math.min(r.bottom, y1 + grow - top);
        return { x: x0, y: y0 - top, width: x1 - x0, height: y1 - y0 + top };
      }
      return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
    },
    { sel: cover.el, crop, pad: 14, aspect: CARD_ASPECT }
  );
  return page.screenshot({ clip });
}

async function figureShot(page, cover, theme) {
  await page.goto(`${BASE}/assets/figures/${cover.figure}.html#only-${cover.fig}`, { waitUntil: "load" });
  await page.waitForTimeout(400);
  if (cover.translate) {
    await page.addScriptTag({ url: `${BASE}/assets/js/figure-zh.js` });
    await page.waitForTimeout(200);
  }
  await page.evaluate(() => window.renderFinal && window.renderFinal());
  await page.addStyleTag({ content: "html, body, body.only { background: transparent !important; }" });
  if (theme === "dark") {
    await page.evaluate(() => document.documentElement.setAttribute("data-theme", "dark"));
    await page.addScriptTag({ url: `${BASE}/assets/js/figure-theme.js` });
  }
  await page.waitForTimeout(400);
  const el = page.locator(`#fig-${cover.fig}`);
  const box = await el.boundingBox();
  const clip = { ...box, height: box.height - (cover.dropBottom || 0) };
  return page.screenshot({ clip, omitBackground: true });
}

async function svgShot(browser, url) {
  const probe = await browser.newPage();
  await probe.goto(`${BASE}/robots.txt`);
  const size = await probe.evaluate(async (src) => {
    const img = new Image();
    img.src = src;
    await img.decode();
    return { width: img.naturalWidth, height: img.naturalHeight };
  }, url);
  await probe.close();
  return withPage(browser, { viewport: size, deviceScaleFactor: 2 }, async (page) => {
    await page.goto(`${BASE}/robots.txt`);
    await page.setContent(`<html><body style="margin:0;background:transparent"><img src="${url}" style="display:block"></body></html>`);
    await page.evaluate(() => document.images[0].decode());
    return page.screenshot({ omitBackground: true });
  });
}

// A fresh page per capture: resizing a page between screenshots makes headless Chrome tile stale layers.
async function withPage(browser, options, fn) {
  const page = await browser.newPage(options);
  try {
    return await fn(page);
  } finally {
    await page.close();
  }
}

// Crops a transparent-background capture to its drawn pixels, so every figure fills the cover the same way.
async function trim(browser, buf) {
  return withPage(browser, {}, (page) =>
    page.evaluate(
      async (src) => {
        const img = new Image();
        img.src = src;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.width;
        c.height = img.height;
        const ctx = c.getContext("2d");
        ctx.drawImage(img, 0, 0);
        const { data } = ctx.getImageData(0, 0, c.width, c.height);
        let x0 = c.width,
          y0 = c.height,
          x1 = -1,
          y1 = -1;
        for (let y = 0; y < c.height; y++) {
          for (let x = 0; x < c.width; x++) {
            if (data[(y * c.width + x) * 4 + 3] > 8) {
              if (x < x0) x0 = x;
              if (x > x1) x1 = x;
              if (y < y0) y0 = y;
              if (y > y1) y1 = y;
            }
          }
        }
        const out = document.createElement("canvas");
        out.width = x1 - x0 + 1;
        out.height = y1 - y0 + 1;
        out.getContext("2d").drawImage(c, x0, y0, out.width, out.height, 0, 0, out.width, out.height);
        return out.toDataURL("image/png");
      },
      `data:image/png;base64,${buf.toString("base64")}`
    )
  );
}

async function compose(browser, src, { width, height, background, pad }) {
  return withPage(browser, { viewport: { width, height }, deviceScaleFactor: 1 }, async (page) => {
    await page.setContent(
      `<html><body style="margin:0;background:${background}">` +
        `<img src="${src}" style="display:block;box-sizing:border-box;width:${width}px;height:${height}px;padding:${pad};object-fit:contain">` +
        `</body></html>`
    );
    await page.evaluate(() => document.images[0].decode());
    return page.screenshot({ omitBackground: background === "transparent" });
  });
}

// Scales a capture to COVER_WIDTH and adds `pad` px on every side, keeping its aspect ratio.
async function fit(browser, src, { background, pad }) {
  const size = await withPage(browser, {}, (page) =>
    page.evaluate(async (s) => {
      const img = new Image();
      img.src = s;
      await img.decode();
      return { width: img.width, height: img.height };
    }, src)
  );
  const inner = COVER_WIDTH - 2 * pad;
  const height = Math.round((inner * size.height) / size.width) + 2 * pad;
  return compose(browser, src, { width: COVER_WIDTH, height, background, pad: `${pad}px` });
}

(async () => {
  const browser = await chromium.launch({ channel: process.env.PW_CHANNEL });

  const variants = COVERS.flatMap((cover) => [{ ...cover, suffix: "" }, ...(cover.zh ? [{ ...cover, ...cover.zh, suffix: "-zh" }] : [])]);
  for (const cover of variants) {
    if (ONLY.length && !ONLY.includes(cover.name)) continue;
    const dir = path.join(ROOT, cover.dir);
    const write = (name, buf) => {
      const file = name.replace(/(-dark)?\.png$/, `${cover.suffix}$&`);
      fs.writeFileSync(path.join(dir, file), buf);
      console.log(path.join(cover.dir, file));
    };

    const png = (buf) => `data:image/png;base64,${buf.toString("base64")}`;

    if (cover.page) {
      const shot = (theme, crop) =>
        withPage(browser, { viewport: { width: 1200, height: 800 }, deviceScaleFactor: 2 }, (page) => pageShot(page, cover, theme, crop));
      write("cover.png", await fit(browser, png(await shot("light", true)), { background: cover.background, pad: 0 }));
      write("cover-dark.png", await fit(browser, png(await shot("dark", true)), { background: "transparent", pad: 0 }));
      if (!NO_OG)
        write(
          "og.png",
          await compose(browser, png(await shot("light", false)), { width: 1200, height: 630, background: cover.background, pad: "15px 0" })
        );
      continue;
    }

    const capture = (theme) =>
      cover.svg
        ? svgShot(browser, `${BASE}/${cover.dir}/${cover.svg}${theme === "dark" ? "-dark" : ""}.svg`)
        : withPage(browser, { viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 2 }, (page) => figureShot(page, cover, theme));
    const light = await trim(browser, await capture("light"));
    const dark = await trim(browser, await capture("dark"));
    write("cover.png", await fit(browser, light, { background: "#fff", pad: COVER_PAD }));
    write("cover-dark.png", await fit(browser, dark, { background: "transparent", pad: COVER_PAD }));
    if (!NO_OG) write("og.png", await compose(browser, light, { width: 1200, height: 630, background: "#fff", pad: "40px 48px" }));
  }

  await browser.close();
})();
