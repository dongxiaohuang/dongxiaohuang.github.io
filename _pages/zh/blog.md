---
layout: page
title: 博客
permalink: /zh/blog/
description: 图解大模型推理、缓存和 API 计费。
nav: false
---

{% assign essays = site.data.published_essays.essays | where: "live", true %}
{% assign posts = site.posts | where: "listed", true | where: "lang", "zh" %}
{% capture keys %}{% for e in essays %}{{ e.date }}|e|{{ forloop.index0 | prepend: "00" | slice: -3, 3 }};{% endfor %}{% for p in posts %}{{ p.date | date: "%Y-%m-%d" }}|p|{{ forloop.index0 | prepend: "00" | slice: -3, 3 }};{% endfor %}{% endcapture %}
{% assign keys = keys | split: ";" | sort | reverse %}

<div class="essay-list">
  {% for k in keys %}
    {% assign parts = k | strip | split: "|" %}
    {% assign i = parts[2] | plus: 0 %}
    {% if parts[1] == "p" %}
      {% assign p = posts[i] %}
      <a class="essay-item" href="{{ p.url | relative_url }}">
        {% if p.cover %}<img class="essay-cover" src="{{ p.cover | relative_url }}" alt="" loading="lazy">{% endif %}
        <span class="essay-text">
          <span class="essay-date">{{ p.date | date: "%Y 年 %-m 月 %-d 日" }}</span>
          <span class="essay-title">{{ p.title | split: "：" | first }}</span>
          <span class="essay-desc">{{ p.summary | default: p.description }}</span>
          <span class="essay-tags">
            {% for t in p.card_tags %}<span class="essay-tag">#{{ t }}</span>{% endfor %}
          </span>
        </span>
      </a>
    {% else %}
      {% assign e = essays[i] %}
      <a class="essay-item" href="{{ e.zh_permalink | relative_url }}">
        {% if e.cover %}<img class="essay-cover" src="{{ e.cover | relative_url }}" alt="" loading="lazy">{% endif %}
        <span class="essay-text">
          <span class="essay-date">{{ e.date | date: "%Y 年 %-m 月 %-d 日" }}</span>
          <span class="essay-title">{{ e.title_zh | split: "：" | first }}</span>
          {% if e.summary_zh %}<span class="essay-desc">{{ e.summary_zh }}</span>{% endif %}
          <span class="essay-tags">
            {% for t in e.tags %}<span class="essay-tag">#{{ t }}</span>{% endfor %}
          </span>
        </span>
      </a>
    {% endif %}
  {% endfor %}
</div>

<script src="{{ '/assets/js/zh-nav.js' | relative_url }}"></script>
