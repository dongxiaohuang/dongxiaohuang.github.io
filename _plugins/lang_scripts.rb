# frozen_string_literal: true

require "digest/sha2"

# Every rendered HTML page gets assets/js/lang-switch.js (keeps the reading position across the EN / 中文
# toggle), and every /zh/ page also gets assets/js/zh-nav.js (points the navbar at the Chinese pages).
# The navbar belongs to al_folio_core and this starter may not add _includes/, so the tags go in here;
# pages that still include zh-nav.js by hand are left alone.
#
# An inline head boot runs before first paint when a restore is pending: history.scrollRestoration=manual,
# clear hash, stash the pos on window, and hide the page until lang-switch.js scrolls and reveals.
module LangScripts
  # Runs in <head> before paint. Keep tiny and sync — no external file.
  EARLY = <<~HTML.freeze
    <script>
    (function(){
      var K="lang-switch-pos",p;
      try{p=JSON.parse(sessionStorage.getItem(K)||"null")}catch(e){return}
      if(!p||p.from===location.pathname||Date.now()-p.t>15000)return;
      if("scrollRestoration" in history)history.scrollRestoration="manual";
      if(location.hash)try{history.replaceState(null,"",location.pathname+location.search)}catch(e){}
      window.__langSwitchPos=p;
      document.documentElement.classList.add("lang-switch-pending");
      var s=document.createElement("style");
      s.id="lang-switch-pending-style";
      s.textContent="html.lang-switch-pending{visibility:hidden!important}";
      document.documentElement.appendChild(s);
    })();
    </script>
  HTML

  def self.tag(site, path)
    file = File.join(site.source, path)
    version = File.exist?(file) ? Digest::SHA256.file(file).hexdigest[0, 10] : ""
    %(<script src="#{site.config['baseurl']}/#{path}?v=#{version}"></script>\n)
  end
end

Jekyll::Hooks.register [:documents, :pages], :post_render do |doc|
  next unless doc.output.is_a?(String) && doc.output.include?("</body>") && doc.output.include?('id="navbar"')

  # As early in <head> as possible so pending is set before body paints.
  if doc.output.match?(/<head\b[^>]*>/i) && !doc.output.include?("lang-switch-pending")
    doc.output = doc.output.sub(/<head\b[^>]*>/i) { |m| "#{m}#{LangScripts::EARLY}" }
  end

  tags = +""
  tags << LangScripts.tag(doc.site, "assets/js/zh-nav.js") if doc.url.start_with?("/zh/") && !doc.output.include?("zh-nav.js")
  tags << LangScripts.tag(doc.site, "assets/js/lang-switch.js") unless doc.output.include?("lang-switch.js")
  at = doc.output.rindex("</body>")
  doc.output = doc.output.dup.insert(at, tags)
end
