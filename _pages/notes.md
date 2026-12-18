---
lang: en
alternate: /zh/blog/
layout: page
title: Blog
permalink: /blog/
description: Illustrated notes on LLM inference, caching and API pricing.
nav: true
nav_order: 4
---

<div class="hide-page-header" hidden></div>

{% assign essays = "" | split: "" %}
{% for e in site.data.published_essays.essays %}
{% if e.live %}
    {% assign is_post = site.posts | where: "canonical_id", e.id | first %}
    {% unless is_post %}{% assign essays = essays | push: e %}{% endunless %}
{% endif %}
{% endfor %}
{% assign posts = site.posts | where: "listed", true | where: "lang", "en" %}
{% capture keys %}{% for e in essays %}{{ e.date }}|e|{{ forloop.index0 | prepend: "00" | slice: -3, 3 }};{% endfor %}{% for p in posts %}{{ p.date | date: "%Y-%m-%d" }}|p|{{ forloop.index0 | prepend: "00" | slice: -3, 3 }};{% endfor %}{% endcapture %}
{% assign keys = keys | split: ";" | sort | reverse %}
{% assign all_tags = "" | split: "" %}
{% for e in essays %}{% for t in e.tags_en %}{% assign all_tags = all_tags | push: t %}{% endfor %}{% endfor %}
{% for p in posts %}{% for t in p.card_tags %}{% assign all_tags = all_tags | push: t %}{% endfor %}{% endfor %}
{% assign all_tags = all_tags | uniq | sort %}

<div class="blog-search">
  <i class="fa-solid fa-magnifying-glass fa-sm"></i>
  <input id="essay-search" type="search" placeholder="Search essays or tags…" aria-label="Search essays" autocomplete="off">
</div>
{% if all_tags.size > 0 %}
<div class="essay-tag-chips" id="essay-tag-chips">
  {% for t in all_tags %}<button type="button" class="essay-tag-chip" data-tag="{{ t }}">#{{ t }}</button>{% endfor %}
  <button type="button" class="essay-tag-chip essay-tag-more" id="essay-tag-more" hidden>…</button>
</div>
{% endif %}
<p id="essay-search-empty" hidden>No essays match your search.</p>

<div class="essay-list">
  {% for k in keys %}
    {% assign parts = k | strip | split: "|" %}
    {% assign i = parts[2] | plus: 0 %}
    {% if parts[1] == "p" %}
      {% assign p = posts[i] %}
      <a class="essay-item" href="{{ p.url | relative_url }}" data-path="{{ p.url | relative_url }}">
        {% if p.cover %}<img class="essay-cover{% if p.cover_dark %} essay-cover-light{% endif %}" src="{{ p.cover | relative_url }}" alt="" loading="lazy">{% endif %}
        {% if p.cover_dark %}<img class="essay-cover essay-cover-dark" src="{{ p.cover_dark | relative_url }}" alt="" loading="lazy">{% endif %}
        <span class="essay-text">
          <span class="essay-date">{{ p.date | date: "%b %-d, %Y" }}<span class="essay-views" hidden> · <i class="fa-regular fa-eye"></i> <span class="essay-views-count"></span></span></span>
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
      {% assign e_url = e.zh_permalink | relative_url %}
      {% if en %}{% assign e_url = e.en_permalink | relative_url %}{% endif %}
      <a class="essay-item" href="{{ e_url }}" data-path="{{ e_url }}">
        {% if e.cover %}<img class="essay-cover{% if e.cover_dark %} essay-cover-light{% endif %}" src="{{ e.cover | relative_url }}" alt="" loading="lazy">{% endif %}
        {% if e.cover_dark %}<img class="essay-cover essay-cover-dark" src="{{ e.cover_dark | relative_url }}" alt="" loading="lazy">{% endif %}
        <span class="essay-text">
          <span class="essay-date">{{ e.date | date: "%b %-d, %Y" }}<span class="essay-views" hidden> · <i class="fa-regular fa-eye"></i> <span class="essay-views-count"></span></span></span>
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
  function norm(s) { return s.trim().toLowerCase().replace(/^#+/, ''); }
  function apply() {
    var q = norm(input.value);
    var visible = 0;
    document.querySelectorAll('.essay-item').forEach(function (item) {
      var hit = !q || item.textContent.toLowerCase().indexOf(q) !== -1;
      item.style.display = hit ? '' : 'none';
      if (hit) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
    document.querySelectorAll('.essay-tag-chip').forEach(function (chip) {
      chip.classList.toggle('is-active', q !== '' && chip.getAttribute('data-tag').toLowerCase() === q);
    });
  }
  input.addEventListener('input', apply);
  document.querySelectorAll('.essay-tag-chip').forEach(function (chip) {
    chip.addEventListener('click', function () {
      var tag = chip.getAttribute('data-tag');
      input.value = (norm(input.value) === tag.toLowerCase()) ? '' : tag;
      apply();
      input.focus();
    });
  });
  // Cap the tag chips at two rows, with a "… +N" toggle to expand.
  var chipsWrap = document.getElementById('essay-tag-chips');
  var moreBtn = document.getElementById('essay-tag-more');
  function clampTags() {
    if (!chipsWrap || !moreBtn || chipsWrap.classList.contains('is-expanded')) return;
    var chips = Array.from(chipsWrap.querySelectorAll('.essay-tag-chip:not(.essay-tag-more)'));
    chips.forEach(function (c) { c.classList.remove('is-hidden'); });
    if (chips.length === 0) { moreBtn.hidden = true; return; }
    var tops = Array.from(new Set(chips.map(function (c) { return c.offsetTop; }))).sort(function (a, b) { return a - b; });
    if (tops.length <= 2) { moreBtn.hidden = true; return; }
    var maxTop = tops[1];
    var hidden = 0;
    chips.forEach(function (c) { if (c.offsetTop > maxTop) { c.classList.add('is-hidden'); hidden++; } });
    moreBtn.hidden = false;
    if (moreBtn.offsetTop > maxTop) {
      var visible = chips.filter(function (c) { return !c.classList.contains('is-hidden'); });
      var last = visible[visible.length - 1];
      if (last) { last.classList.add('is-hidden'); hidden++; }
    }
    moreBtn.textContent = '… +' + hidden;
  }
  if (moreBtn) {
    moreBtn.addEventListener('click', function () {
      var expanded = chipsWrap.classList.toggle('is-expanded');
      if (expanded) {
        chipsWrap.querySelectorAll('.essay-tag-chip').forEach(function (c) { c.classList.remove('is-hidden'); });
        moreBtn.textContent = 'Show less';
      } else {
        clampTags();
      }
    });
    window.addEventListener('resize', function () { if (!chipsWrap.classList.contains('is-expanded')) clampTags(); });
    window.addEventListener('load', clampTags);
    clampTags();
  }
  // Per-article view counts from GoatCounter (JSON endpoint; 404 = no views yet). Under 100 only the eye shows
  // (.is-low in main.scss); hovering it reveals the number, and a tap toggles it without following the card link.
  document.querySelectorAll('.essay-item').forEach(function (item) {
    var path = item.getAttribute('data-path');
    var slot = item.querySelector('.essay-views');
    var num = item.querySelector('.essay-views-count');
    if (!path || !slot || !num) return;
    fetch('https://dongxiaohuang.goatcounter.com/counter/' + encodeURIComponent(path) + '.json')
      .then(function (r) {
        if (r.status === 404) return { count: '0' };
        if (!r.ok) throw new Error('count fetch failed');
        return r.json();
      })
      .then(function (d) {
        var count = d.count || '0';
        num.textContent = count + (count === '1' ? ' view' : ' views');
        var low = parseInt(count.replace(/\D/g, ''), 10) < 100;
        slot.classList.toggle('is-low', low);
        slot.hidden = false;
        if (low) {
          slot.querySelector('i').addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            slot.classList.toggle('is-open');
          });
        }
      })
      .catch(function () { /* leave hidden on network error */ });
  });
})();
</script>
