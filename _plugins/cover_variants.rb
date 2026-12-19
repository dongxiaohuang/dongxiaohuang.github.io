# frozen_string_literal: true

# Covers sit next to their variants, as written by bin/render_covers.js:
#   cover.png       light cover (front matter `cover:`, or `cover:` in _data/published_essays.yml)
#   cover-dark.png  sets `cover_dark`, which the blog lists show in dark mode
#   og.png          sets `og_image` (1200x630 raster), which al_folio_core's metadata emits as og:image / twitter:image
#   cover-zh.png, cover-zh-dark.png, og-zh.png  the same from the Chinese figure; a `lang: zh` post uses them
# Explicit `cover_dark` / `og_image` values win. A post with a cover but no og.png shares the cover itself.
Jekyll::Hooks.register :site, :post_read do |site|
  variant = lambda do |cover, name|
    path = File.join(File.dirname(cover), name)
    path if File.file?(File.join(site.source, path))
  end
  dark_of = ->(cover) { variant.call(cover, File.basename(cover, ".*") + "-dark" + File.extname(cover)) }

  site.posts.docs.each do |post|
    cover = post.data["cover"]
    next unless cover.is_a?(String) && !cover.empty?

    cover = cover.delete_prefix("/")
    suffix = ""
    if post.data["lang"] == "zh" && (zh = variant.call(cover, File.basename(cover, ".*") + "-zh" + File.extname(cover)))
      cover = zh
      suffix = "-zh"
      post.data["cover"] = cover
    end
    post.data["cover_dark"] ||= dark_of.call(cover)
    post.data["og_image"] ||= "/" + (variant.call(cover, "og#{suffix}.png") || cover)
  end

  essays = site.data.dig("published_essays", "essays") || []
  essays.each do |essay|
    cover = essay["cover"]
    next unless cover.is_a?(String) && !cover.empty?

    essay["cover_dark"] ||= dark_of.call(cover.delete_prefix("/"))
  end
end
