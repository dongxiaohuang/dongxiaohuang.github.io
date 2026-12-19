# frozen_string_literal: true

require "json"

# SEO metadata that the al_folio_core layouts do not emit, added to the
# rendered HTML here (same post_render approach as toc_style.rb, so no
# layout or header override is needed):
#
# - hreflang en/zh/x-default for pages/posts that declare `lang:` and
#   `alternate:` (the other language's permalink) in front matter.
#   x-default points at the English version.
# - <html lang> and og:locale corrected from the declared language
#   (the zh homepage previously rendered lang="en", og:locale "en").
# - JSON-LD: Person + WebSite on the homepages, Person on the CV pages,
#   Article on posts that declare `canonical_id:` (the illustrated essays).
# - og:type=article + article:published_time/author on those posts;
#   twitter:card=summary_large_image wherever an og:image exists;
#   a default og:image (profile photo) on pages that have none.
# - An author box with same-series links at the end of essay posts.
#
# Identity facts below are taken from _config.yml, _data/socials.yml and
# the CV page; keep them in sync with those if they change.
module SeoFix
  SITE_URL = "https://dongxiaohuang.com"
  DEFAULT_OG_IMAGE = "#{SITE_URL}/assets/img/prof_pic.jpg"

  PERSON = {
    "@type" => "Person",
    "@id" => "#{SITE_URL}/#person",
    "name" => "Dongxiao Huang",
    "alternateName" => "黄东晓",
    "url" => "#{SITE_URL}/",
    "image" => DEFAULT_OG_IMAGE,
    "jobTitle" => "Senior Staff Researcher",
    "worksFor" => { "@type" => "Organization", "name" => "Tencent IEG Global" },
    "affiliation" => { "@type" => "Organization", "name" => "AI Accelerator, Tencent IEG Global" },
    "alumniOf" => { "@type" => "CollegeOrUniversity", "name" => "Imperial College London" },
    "description" => "Senior Staff Researcher at Tencent IEG Global in London, working on " \
                     "Unreal Engine and AI for game development. Previously led DataBrain, " \
                     "the AI agent platform for game publishing. MSc Computing Science with " \
                     "Distinction, Imperial College London.",
    "sameAs" => [
      "https://github.com/dongxiaohuang",
      "https://www.linkedin.com/in/dongxiao-huang-b2b835151",
      "https://scholar.google.com/citations?user=psALtkgAAAAJ",
      "https://orcid.org/0009-0002-8673-6504",
      "https://www.zhihu.com/people/sergio-89/posts"
    ]
  }.freeze

  WEBSITE = {
    "@type" => "WebSite",
    "@id" => "#{SITE_URL}/#website",
    "name" => "Dongxiao Huang",
    "url" => "#{SITE_URL}/",
    "author" => { "@id" => "#{SITE_URL}/#person" },
    "inLanguage" => %w[en zh-CN]
  }.freeze

  # Illustrated-essay series, by canonical_id, for end-of-article links.
  SERIES = [
    %w[kv-cache prefix-caching vllm batch-api decision-model],
    %w[unreal-engine-mcp muse-product-design muse-security-architecture skydive]
  ].freeze

  module_function

  def absolute(path)
    path.start_with?("http") ? path : "#{SITE_URL}#{path.start_with?('/') ? '' : '/'}#{path}"
  end

  def json_ld(payload)
    %(<script type="application/ld+json">#{JSON.generate(payload)}</script>\n)
  end

  def graph(*nodes)
    { "@context" => "https://schema.org", "@graph" => nodes }
  end

  def article(doc, lang)
    data = doc.data
    node = {
      "@type" => "Article",
      "@id" => "#{absolute(doc.url)}#article",
      "headline" => data["title"],
      "description" => data["description"],
      "url" => absolute(doc.url),
      "inLanguage" => lang == "zh" ? "zh-CN" : "en",
      "author" => { "@id" => "#{SITE_URL}/#person" },
      "publisher" => { "@id" => "#{SITE_URL}/#person" },
      "mainEntityOfPage" => absolute(doc.url)
    }
    node["datePublished"] = doc.date.strftime("%Y-%m-%d") if doc.respond_to?(:date) && doc.date
    image = data["og_image"] || data["cover"]
    node["image"] = absolute(image) if image.is_a?(String) && !image.empty?
    graph(node, PERSON)
  end

  def hreflang_tags(doc, lang)
    alternate = doc.data["alternate"]
    return "" unless alternate.is_a?(String) && !alternate.empty?

    en_url = lang == "zh" ? alternate : doc.url
    zh_url = lang == "zh" ? doc.url : alternate
    [
      %(<link rel="alternate" hreflang="en" href="#{absolute(en_url)}">),
      %(<link rel="alternate" hreflang="zh" href="#{absolute(zh_url)}">),
      %(<link rel="alternate" hreflang="x-default" href="#{absolute(en_url)}">)
    ].join("\n") + "\n"
  end

  def author_box(doc, lang)
    canonical_id = doc.data["canonical_id"]
    series = SERIES.find { |ids| ids.include?(canonical_id) } || []
    siblings = series.reject { |id| id == canonical_id }.filter_map do |id|
      post = doc.site.posts.docs.find { |p| p.data["canonical_id"] == id && p.data["lang"] == lang }
      %(<li><a href="#{post.url}">#{post.data['title']}</a></li>) if post
    end

    if lang == "zh"
      heading = "关于作者"
      bio = "黄东晓（Dongxiao Huang），腾讯 IEG Global（伦敦）Senior Staff Researcher，" \
            "在 AI Accelerator 团队做 Unreal Engine + AI，让游戏研发更快一些；之前负责游戏发行 " \
            "AI agent 平台 DataBrain。帝国理工学院计算科学硕士（Distinction）。"
      more = %(<a href="/zh/">主页</a> · <a href="/zh/cv/">简历</a> · <a href="/zh/blog/">全部图解</a>)
      series_heading = "同系列图解"
    else
      heading = "About the author"
      bio = "Dongxiao Huang is a Senior Staff Researcher at Tencent IEG Global in London, " \
            "working on Unreal Engine and AI for game development in the AI Accelerator team. " \
            "Before that he led DataBrain, the AI agent platform for game publishing. " \
            "MSc Computing Science with Distinction, Imperial College London."
      more = %(<a href="/">Home</a> · <a href="/cv/">CV</a> · <a href="/blog/">All illustrated essays</a>)
      series_heading = "More illustrated essays"
    end

    html = +%(<hr>\n<div class="author-box">\n<p><strong>#{heading}</strong></p>\n<p>#{bio}</p>\n<p>#{more}</p>\n)
    unless siblings.empty?
      html << %(<p><strong>#{series_heading}</strong></p>\n<ul>\n#{siblings.join("\n")}\n</ul>\n)
    end
    html << "</div>\n"
    html
  end

  def process(doc)
    output = doc.output
    return unless output.include?("</head>")

    lang = doc.data["lang"] || (doc.url.start_with?("/zh/") ? "zh" : "en")
    is_essay = doc.data["canonical_id"].is_a?(String) && !doc.data["canonical_id"].empty?
    head = +""

    # Language signals.
    if lang == "zh"
      output = output.sub(/<html lang="[^"]*">/, '<html lang="zh-CN">')
      output = output.sub(%r{<meta property="og:locale" content="[^"]*">},
                          '<meta property="og:locale" content="zh_CN">')
    else
      output = output.sub(%r{<meta property="og:locale" content="en">},
                          '<meta property="og:locale" content="en_US">')
    end

    head << hreflang_tags(doc, lang) unless output.include?("hreflang=")

    # Structured data.
    unless output.include?("application/ld+json")
      if ["/", "/zh/"].include?(doc.url)
        head << json_ld(graph(PERSON, WEBSITE))
      elsif ["/cv/", "/zh/cv/"].include?(doc.url)
        head << json_ld(graph(PERSON))
      elsif is_essay
        head << json_ld(article(doc, lang))
      end
    end

    # Open Graph / Twitter.
    if is_essay
      output = output.sub('<meta property="og:type" content="website">',
                          '<meta property="og:type" content="article">')
      if doc.respond_to?(:date) && doc.date && !output.include?("article:published_time")
        head << %(<meta property="article:published_time" content="#{doc.date.strftime('%Y-%m-%d')}">\n)
        head << %(<meta property="article:author" content="Dongxiao Huang">\n)
      end
    end
    if output.include?('property="og:image"')
      output = output.sub('<meta name="twitter:card" content="summary">',
                          '<meta name="twitter:card" content="summary_large_image">')
    elsif %w[/ /zh/ /cv/ /zh/cv/ /blog/ /zh/blog/ /publications/ /zh/publications/].include?(doc.url)
      head << %(<meta property="og:image" content="#{DEFAULT_OG_IMAGE}">\n)
      head << %(<meta name="twitter:image" content="#{DEFAULT_OG_IMAGE}">\n)
    end

    output = output.sub("</head>") { "#{head}</head>" } unless head.empty?

    # Author box + series links at the end of essay articles.
    if is_essay && output.include?("</article>") && !output.include?('class="author-box"')
      box = author_box(doc, lang)
      output = output.sub("</article>") { "#{box}</article>" }
    end

    doc.output = output
  end
end

Jekyll::Hooks.register [:documents, :pages], :post_render do |doc|
  SeoFix.process(doc)
end
