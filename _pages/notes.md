---
layout: page
title: Blog
permalink: /blog/
description: Illustrated notes on LLM inference, caching and API pricing.
nav: true
nav_order: 4
---

{% assign essays = site.data.published_essays.essays | where: "live", true %}
{% assign posts = site.posts | where: "listed", true | where: "lang", "en" %}
{% capture keys %}{% for e in essays %}{{ e.date }}|e|{{ forloop.index0 | prepend: "00" | slice: -3, 3 }};{% endfor %}{% for p in posts %}{{ p.date | date: "%Y-%m-%d" }}|p|{{ forloop.index0 | prepend: "00" | slice: -3, 3 }};{% endfor %}{% endcapture %}
{% assign keys = keys | split: ";" | sort | reverse %}

<input id="essay-search" type="search" placeholder="Search essays…" aria-label="Search essays" autocomplete="off">
<p id="essay-search-empty" hidden>No essays match your search.</p>

<div class="essay-list">
  {% for k in keys %}
    {% assign parts = k | strip | split: "|" %}
    {% assign i = parts[2] | plus: 0 %}
    {% if parts[1] == "p" %}
      {% assign p = posts[i] %}
      <a class="essay-item" href="{{ p.url | relative_url }}">
        {% if p.cover %}<img class="essay-cover" src="{{ p.cover | relative_url }}" alt="" loading="lazy">{% endif %}
        <span class="essay-text">
          <span class="essay-date">{{ p.date | date: "%b %-d, %Y" }}</span>
          <span class="essay-title">{{ p.title | split: ":" | first }}</span>
          <span class="essay-desc">{{ p.summary | default: p.description }}</span>
          <span class="essay-tags">
            {% for t in p.card_tags %}<span class="essay-tag">#{{ t }}</span>{% endfor %}
          </span>
        </span>
      </a>
    {% else %}
      {% assign e = essays[i] %}
      {% assign en = site.pages | where: "url", e.en_permalink | first %}
      <a class="essay-item" href="{% if en %}{{ e.en_permalink | relative_url }}{% else %}{{ e.zh_permalink | relative_url }}{% endif %}">
        {% if e.cover %}<img class="essay-cover" src="{{ e.cover | relative_url }}" alt="" loading="lazy">{% endif %}
        <span class="essay-text">
          <span class="essay-date">{{ e.date | date: "%b %-d, %Y" }}</span>
          {% if en %}
            <span class="essay-title">{{ e.title_en | split: ":" | first }}</span>
            <span class="essay-desc">{{ e.summary_en }}</span>
          {% else %}
            <span class="essay-title">{{ e.title_zh | split: "：" | first }}</span>
            <span class="essay-desc">{{ e.summary_zh }}</span>
          {% endif %}
          <span class="essay-tags">
            {% for t in e.tags_en %}<span class="essay-tag">#{{ t }}</span>{% endfor %}
          </span>
        </span>
      </a>
    {% endif %}
  {% endfor %}
</div>

<script>
(function () {
  var input = document.getElementById('essay-search');
  var empty = document.getElementById('essay-search-empty');
  if (!input) return;
  input.addEventListener('input', function () {
    var q = input.value.trim().toLowerCase();
    var visible = 0;
    document.querySelectorAll('.essay-item').forEach(function (item) {
      var hit = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
      item.style.display = hit ? '' : 'none';
      if (hit) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  });
})();
</script>
