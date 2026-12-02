# frozen_string_literal: true

require "digest/sha2"

# `toc_style: dashes` in a post's or page's front matter loads assets/js/toc-dashes.js.
# The layouts belong to al_folio_core and this starter may not add _includes/, so the
# script tag is added to the rendered page here instead.
Jekyll::Hooks.register [:documents, :pages], :post_render do |doc|
  next unless doc.data["toc_style"] == "dashes"
  next unless doc.output.include?("</body>") && !doc.output.include?("toc-dashes.js")

  site = doc.site
  file = File.join(site.source, "assets/js/toc-dashes.js")
  version = File.exist?(file) ? Digest::SHA256.file(file).hexdigest[0, 10] : ""
  src = "#{site.config['baseurl']}/assets/js/toc-dashes.js?v=#{version}"
  lang = doc.data["lang"] || site.config["lang"]
  tag = %(<script defer src="#{src}" data-lang="#{lang}"></script>\n)
  doc.output = doc.output.sub("</body>") { "#{tag}</body>" }
end
