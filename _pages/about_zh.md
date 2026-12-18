---
lang: zh
alternate: /
description: "黄东晓（Dongxiao Huang），腾讯 IEG Global（伦敦）Senior Staff Researcher，在做 Unreal Engine + AI 的游戏研发提效。之前负责游戏发行 AI agent 平台 DataBrain。帝国理工学院计算科学硕士。"
layout: about
title: 中文
permalink: /zh/
nav: false
subtitle: 腾讯 IEG Global（伦敦）Senior Staff Researcher，在做 Unreal Engine + AI 的游戏研发提效。之前负责游戏发行 AI agent 平台 DataBrain。

profile:
  align: right
  image: prof_pic.jpg
  image_circular: false
  more_info: >
    <p>腾讯 IEG Global · 伦敦</p>
    <p>AI agent · Unreal Engine · 游戏数据</p>
    <p><a href="mailto:me@dongxiaohuang.com">me@dongxiaohuang.com</a></p>

selected_papers: false
social: true

announcements:
  enabled: false

latest_posts:
  enabled: false
---

我是腾讯 IEG Global（伦敦）的 Senior Staff Researcher。2026 年 8 月起在 AI Accelerator 团队，尝试把 AI 用到 Unreal Engine 里，给游戏研发提效。

在这之前我负责 [DataBrain](https://databrain-global.intlgame.com/)，腾讯全球游戏发行团队每天用来查游戏数据的平台，负责其中的 agent、情报与舆情算法。我在 DataBrain 上构建的 AI agent 让大家用自然语言提问，直接拿到图表、数据来源和自动生成的看板。我也在腾讯内部担任 AI agent 开发导师。

DataBrain 起步于深圳：2020 年我加入腾讯互动娱乐事业群，用三年从 0 搭建它，之后在伦敦继续负责到 2026 年。再之前在京东做 NLP，从京东智能音箱到千人千券和情绪模型。硕士毕业于帝国理工学院 Computing Science，本科毕业于上海大学。

## 代表工作

<div class="selected-work">
  <a class="work-item" href="{{ '/zh/projects/games-data-agent/' | relative_url }}">
    <div class="work-main">
      <span class="work-title"><img class="work-logo" src="{{ '/assets/img/logos/agent-mono.png' | relative_url }}" alt="" width="20" height="20">基于 DataBrain 的 AI agent</span>
      <span class="work-desc">构建在 DataBrain 之上：用自然语言查询市场、Steam、评论和达人数据，自动给出图表和看板。</span>
    </div>
    <span class="work-meta">腾讯 IEG Global<br>2023 – 2026</span>
  </a>
  <a class="work-item" href="https://gamewiki.intlgame.com/">
    <div class="work-main">
      <span class="work-title"><img class="work-logo" src="{{ '/assets/img/logos/gamewiki-mono.png' | relative_url }}" alt="" width="20" height="20">GameWiki</span>
      <span class="work-desc">游戏知识库产品，把组织经验转化为随问随答的 AI 专家。</span>
    </div>
    <span class="work-meta">腾讯 IEG Global</span>
  </a>
  <a class="work-item" href="{{ '/zh/projects/overseas-games-data/' | relative_url }}">
    <div class="work-main">
      <span class="work-title"><img class="work-logo" src="{{ '/assets/img/logos/databrain-mono.png' | relative_url }}" alt="" width="20" height="20">DataBrain：海外游戏数据平台</span>
      <span class="work-desc">2020 – 2026 一条线：先从 0 搭建海外游戏数据平台，后在伦敦继续负责，重心转向 AI agent。负责语言与知识层，以及 agent、情报与舆情算法。</span>
    </div>
    <span class="work-meta">腾讯 IEG<br>2020 – 2026</span>
  </a>
  <a class="work-item" href="{{ '/zh/projects/jd-speaker/' | relative_url }}">
    <div class="work-main">
      <span class="work-title">京东智能音箱</span>
      <span class="work-desc">京东智能音箱的意图与实体识别（F1 90% / 87%）、千人千券（用户回流 +6%）和七分类情绪模型（F1 87% → 90%）。</span>
    </div>
    <span class="work-meta">京东 · 北京<br>2018 – 2020</span>
  </a>
</div>

与清华大学合作研究知识增强的语言模型、游戏知识图谱和推荐，发表于 ECAI 2023、SEKE 2023、CCKS 2021 和期刊 _Electronics_。[全部论文]({{ '/zh/publications/' | relative_url }})

2021 年 3 月至 2023 年 7 月，在华南理工大学软件学院担任课程兼职教师，讲授腾讯游戏学院与华南理工大学合作开设的学分课程[《自然语言处理》]({{ '/zh/projects/scut-nlp-course/' | relative_url }})。2026 年 10 月在 Kingston University 做了分享 [_Data-Driven Game Publishing_]({{ '/zh/projects/kingston-talk/' | relative_url }})。之前在[知乎](https://www.zhihu.com/people/sergio-89/posts)写过文章，有一万多关注者。

## <a href="{{ '/zh/news/' | relative_url }}" style="color: inherit">新闻</a>

<div class="news">
  <div class="table-responsive" style="max-height: 60vw">
    <table class="table table-sm table-borderless">
      {%- assign zh_news = site.news | where_exp: "n", "n.zh or n.zh_title" | sort: "date" | reverse -%}
      {%- for n in zh_news limit: 5 -%}
        <tr>
          <th scope="row" style="width: 20%">{{ n.date | date: "%Y.%m.%d" }}</th>
          <td>
            {%- if n.zh_title -%}<a class="news-title" href="{{ n.zh_url | relative_url }}">{{ n.zh_title }}</a>{%- else -%}{{ n.zh }}{%- endif -%}
          </td>
        </tr>
      {%- endfor -%}
    </table>
  </div>
</div>

## 开源贡献

<div class="selected-work">
  <div class="work-item">
    <div class="work-main">
      <span class="work-title"><a href="https://github.com/dbiir/UER-py" style="color: inherit">UER-py</a><img class="gh-stars" src="https://img.shields.io/github/stars/dbiir/UER-py?style=social" alt="GitHub stars of dbiir/UER-py" style="height: 1.1em; vertical-align: -0.2em; margin-left: 0.3rem"> / <a href="https://github.com/Tencent/TencentPretrain" style="color: inherit">TencentPretrain</a><img class="gh-stars" src="https://img.shields.io/github/stars/Tencent/TencentPretrain?style=social" alt="GitHub stars of Tencent/TencentPretrain" style="height: 1.1em; vertical-align: -0.2em; margin-left: 0.3rem"></span>
      <span class="work-desc">为 UER-py 贡献 XLM-RoBERTa 多语言模型支持和 HuggingFace 权重转换，沿用至其后继项目 TencentPretrain。</span>
    </div>
    <span class="work-meta">2021</span>
  </div>
</div>

<script src="{{ '/assets/js/zh-nav.js' | relative_url }}"></script>
