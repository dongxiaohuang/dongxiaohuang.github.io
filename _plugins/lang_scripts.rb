# frozen_string_literal: true

require "digest/sha2"

# Every rendered HTML page gets assets/js/lang-switch.js (keeps the reading position across the EN / 中文
# toggle), and every /zh/ page also gets assets/js/zh-nav.js (points the navbar at the Chinese pages).
# The navbar belongs to al_folio_core and this starter may not add _includes/, so the tags go in here;
# pages that still include zh-nav.js by hand are left alone.
module LangScripts
  def self.tag(site, path)
    file = File.join(site.source, path)
    version = File.exist?(file) ? Digest::SHA256.file(file).hexdigest[0, 10] : ""
    %(<script src="#{site.config['baseurl']}/#{path}?v=#{version}"></script>\n)
  end
end

Jekyll::Hooks.register [:documents, :pages], :post_render do |doc|
  next unless doc.output.is_a?(String) && doc.output.include?("</body>") && doc.output.include?('id="navbar"')

  tags = +""
  tags << LangScripts.tag(doc.site, "assets/js/zh-nav.js") if doc.url.start_with?("/zh/") && !doc.output.include?("zh-nav.js")
  tags << LangScripts.tag(doc.site, "assets/js/lang-switch.js")
  at = doc.output.rindex("</body>")
  doc.output = doc.output.dup.insert(at, tags)
end
