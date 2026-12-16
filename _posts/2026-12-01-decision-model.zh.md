---
layout: post
title: "图解 Decision Model 选型"
date: 2026-12-01 12:00:00 +0000
description: "把同一张工单发给 Jev、Microsoft、OpenAI、Gemini 等决策模型，并排比较请求、价格、耗时、榜单与用量。"
tags: [ai-infra, agent, decision-model]
categories: illustrations
lang: zh
canonical_id: decision-model
permalink: /zh/decision-model/
alternate: /en/decision-model/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/essays/decision-model/cover-zh.png
cover_dark: assets/img/essays/decision-model/cover-zh-dark.png
og_image: /assets/img/essays/decision-model/og-zh.png
summary: "把同一张工单发给不同的决策模型，请求、价格、耗时和榜单分数都不一样。这篇文章把它们并排摆出来。"
card_tags: ["AI Infra", "Agent", "Decision Model"]
---

<script src="{{ '/assets/js/figure-frames.js' | relative_url }}?v=3a6c78ad6b"></script>

> ##### TLDR
>
> 把同一张工单发给不同的决策模型，请求、价格、耗时和榜单分数都不一样。这篇文章把它们并排摆出来。
>
> - **请求**
>   - 四家都有 choice 题；是非题 Jev、Microsoft 和 Google 叫 noul，OpenAI 叫 predicate。
>   - Microsoft 与 Jev 的请求体几乎一样，OpenAI 把题目放进数组。
>   - OpenAI 单请求最多 400 题，Google 最多 1,000 题。
> - **价格**
>   - 输入价：Jev 1.14 和 Microsoft Decision-1.1 各 $0.042，OpenAI 和 Google 各 $0.10（每百万 token），输出都不计费。
> - **耗时**
>   - Jev 厂商称 70–500 毫秒；Google Gemini Decision 2 官方端到端 120–170 毫秒（第一代第三方转述 150–250）。
>   - Microsoft 第一代自称 85 毫秒，JevBench 实测 459 毫秒。OpenAI 没查到毫秒数。
> - **效果**
>   - Artificial Analysis v2 第一名 Drex Max v1.1 为 73，前三名相差不到 1 分。
>   - LeanMCP JevBench 前五名在 75.6–78.0，Microsoft 为 75.6。两个榜不能互相换算。
>   - Google 称 Gemini Decision 2 在 Artificial Analysis 上 79 分并列第一，版本未写明。
> - **证据范围**
>   - 请求体按 TypeSafe、OpenAI、Google 的官方文档核对过；价格、耗时和榜单多来自第三方报道和托管页，没有逐项核对官方文档。
>     {: .block-tip }

并不是所有决策模型都一样。Jev、Microsoft 的 Decision-1.1、OpenAI 的 Decisions API、Google 的 Gemini Decision 2，各有各的接口、价格和脾气，挑哪一个会直接影响你的程序，而且并不像看上去那么简单。

事实上，如果把**同一张工单**分别发给它们，我们会得到几份不同的请求、不同的价格，以及几套不太能互相比较的耗时数字。

这些模型更新得很快，所以我只看一个固定的快照：**2026-12-01** 能查到的公开资料（12-16 补上了 12-15 发布的 Gemini Decision 2 和新的用量数据）。这样一年后更新这篇文章也会容易一些;)

我把文档、报道和榜单翻了一遍，把它们画成了 5 张图。有一点要先说清楚：请求体我对着三家的官方文档核对过，但价格、耗时和榜单多来自第三方报道和托管页，没有逐项核对。每处不确定的地方，我都会在它出现的地方说出来。

那么，先从最基本的问题开始。

## 什么是决策模型？

大语言模型擅长写，决策模型擅长选。你给它一份证据和一道题，它不写回复，只在你给定的几个答案里选一个，并且告诉你它有多大把握。

拿客服来说。一封信进来，信里写着「这个月被重复扣款了两次，订单号 A1023」。回复怎么写，仍然交给大语言模型。但这封信该进 billing 还是 tech_support，不需要写一个字，选一个就行。这就是决策模型的位置：

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-where"
  style="height:375px;background-image:url('{{ '/assets/img/essays/decision-model/fig-where.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="where"
></iframe>

_决策模型是你程序里的一个部件：证据进去，答案和概率出来；p 过了阈值 τ 就直接入队，否则交回大语言模型或人工。三家 API 在虚线框里可以互换。_

注意图中的 **τ**。模型只负责给出概率，要不要相信它，由你的程序来定。概率够高就直接执行；不够高，就把工单交回大语言模型或真人。

而右边那四个虚线框，就是这篇文章要比较的东西。

## 请求

先看最直观的差别：同一道题，三家怎么问。

下面是同一张工单、同一道单选题（三个候选队列）写成的请求。题干和每个候选的描述一个字都没改。有一点四家一致：**每个候选都带一句描述**，模型是靠这句话区分它们的，所以描述要写得能把选项分开。

再看包装，会发现它们分成两派。TypeSafe Jev、Microsoft Decision-1.1 和 Google 用的是**同一个形状**：题目放进对象，候选写成 `criteria`（候选名对应一句描述）。Microsoft 的文档自己也说，它的请求方式「类似 System One API」；Google 的区别是证据字段叫 `input`，而不是 `state`。OpenAI 是另一派：题目放进**数组**，用 `name` 给题起名，候选写成 `choices`（每项有 `value` 和 `description`）。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-req"
  style="height:810px;background-image:url('{{ '/assets/img/essays/decision-model/fig-req.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="req"
></iframe>

_同一道单选题的请求体。上半是 Jev、Microsoft、Google 共用的形状，表里是各家不同的地方（Google 一行已换成 `gemini-decision-2`，端点不变）；下半是 OpenAI。形状按各家官方文档，选项和描述是我们自己写的，只留了一道题。_

Microsoft 有两处和别家不同：`model` 填的是你自己部署的名字，不是底层模型名；端点在你的 Foundry 资源下面，认证用 Microsoft Entra ID 或 `api-key`。

包装之外，题型的名字也不一样：是非题 Jev 和 Google 叫 noul，OpenAI 叫 predicate（见 Decision Model 汇总）。是非题里「什么算是、什么算否」的描述，Jev 写在 `criteria.true / false`，Google 的例子写成 `true_description / false_description`。单次请求能放的题数差得更远：OpenAI 最多 **400** 题，Google 最多 **1,000** 题；Jev 的文档只说同一状态可以并行多题。三种题型可以混在同一个请求里；Google 的 score 题把等级写成**有序数组**（从低到高），而 choice 是「名字 → 描述」的对象（[Google 博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)的视频例子、[文档 · Ask multiple questions](https://aistudio.google.com/docs/decisions-api#multiple-questions)）。

所以换一家并不难：Jev、Microsoft、Google 几乎可以照搬，换成 OpenAI 要把对象改成数组。

## 价格

三家的输出都不计费，账单只看输入。

Jev 是 TypeSafe 官方定价页上的 **$0.042**（2026-11-03，见 图解 Jev）；Microsoft Decision-1.1 在 Foundry 的全球标准部署上也是 **$0.042**，美国数据区 $0.046，欧盟和亚太数据区 $0.05（[Microsoft 发布文章](https://commandline.microsoft.com/microsoft-decision-model-ga)）；OpenAI 和 Google 都是 **$0.10**，单位是每百万 token（OpenAI 的价格各家转述不一，以官方 Decisions 指南为准）。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-price"
  style="height:330px;background-image:url('{{ '/assets/img/essays/decision-model/fig-price.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="price"
></iframe>

_四家的输入标价，单位是每百万 token。Gemini Decision 2 和 1 同价（[Google 博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)）。_

token 单价要换成每道题的成本，得知道每道题有多长。假设一张工单加题干共 300 个 token（这是我的假设，不是实测），Jev 和 Microsoft 大约是 $13，OpenAI 和 Google 大约是 $30，都是每百万题。这是推算，我没有逐项验证。

**输出为什么不收费？** 因为它不生成文字。Google 的文档写明它「生成零个文本 token，所以输出 token 用量永远是 0」；[eesel 的文章](https://www.eesel.ai/blog/gemini-decisions-api)的解读是，它把输入读一遍，一次前向就给每个允许的答案打分，而不是一个 token 一个 token 地往外写，所以输出免费，延迟也不随题数增加。这是第三方的解读，官方只说了前半句。

## 耗时

耗时更难比。只有两家给了毫秒数，而且都是厂商自己的口径。

Jev 的 **70–500 毫秒** 是 TypeSafe 自述，托管页 OrcaRouter 另外给了 **179 毫秒** 的首 token 中位数。Google 的 Gemini Decision 2 是 **120–170 毫秒**（端到端），这是 Google 在[发布博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)里第一次给出的官方数字。第一代的 **150–250 毫秒**（端到端）和 **50–100 毫秒**（模型计算）则来自 [eesel 的文章](https://www.eesel.ai/blog/gemini-decisions-api)转述（模型计算那个数是在输入不超过 16K token、1 到 100 题时测的，几乎持平）。OpenAI 这次没有查到。

Microsoft 的数字最有意思。第一代 Decision-1 自称中位 **85 毫秒**（二手报道转述），但 JevBench 在 124 个请求的速度子集上实测中位 **459 毫秒**。官方对 1.1 只说「比第一代快两倍以上」，没有给毫秒数。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-latency"
  style="height:385px;background-image:url('{{ '/assets/img/essays/decision-model/fig-latency.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="latency"
></iframe>

_浅色框是端到端的区间，紫色是更窄的指标：Jev 的红点是托管页的 p50 首 token，Gemini 的紫框是模型计算，Microsoft 的紫点是厂商数字、红点是 JevBench 实测。Gemini Decision 2 的 120–170 毫秒是 [Google 官方博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)给的端到端区间，Decision 1 那一行是第三方转述。口径不同，框的长短不能直接比。_

还要记住，这些都是单次小请求的延迟，不含你的重试和回退。想比较尾延迟，得在自己的负载上测第 95 百分位耗时。

## 效果

最后是效果。榜单很多，但每个榜单有自己的尺子。

**Artificial Analysis Decision Index v2**（2026-11-08）私有数据占 45%，v1 是 25%，所以它的分数不能和 v1.0 或 v2.1 混着比。Liquid 自己引用的 d1.2-ultra 75 分来自 v2.1，因此没有画进下图。**LeanMCP JevBench** 的综合分是六类数据集先类内、再类间平均，部分模型只覆盖部分类别。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-score"
  style="height:545px;background-image:url('{{ '/assets/img/essays/decision-model/fig-score.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="score"
></iframe>

_上：Artificial Analysis v2，虚线圆点是「在榜首 1 分内」的近似值。中：LeanMCP JevBench 快照。下：[Google 博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)报的 Artificial Analysis 分数，版本没写，单独一条轴；Decision 1 的 66 是按「高 13 分」倒推的，所以画成虚线。三条轴的范围不同，不要跨图比位置。_

Jev 在 JevBench 上是 **1.13**，不是 1.14，所以这一行不能直接当成 1.14 的成绩。Microsoft 那一行榜上写作「Microsoft Decision 1」，没标是不是 1.1。Microsoft 自己的发布文章说，Decision-1.1 在 Artificial Analysis v2.1 上是 68 分，比第一代高 6 分；这是 v2.1，同样没画进图里。

Google 称 Gemini Decision 2 在 Artificial Analysis Decision Index 上 **79 分并列第一**，比第一代高 13 分（[Google 博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)）。博客没写是 v2 还是 v2.1，而 v2 榜首在 12-01 只有 73，所以 79 大概率是另一版本或之后的新快照，图里单独放在最下面一条轴上。

## 用量

榜单告诉你谁更准，不告诉你谁在被用。[OpenRouter Decisions 排行](https://openrouter.ai/rankings/decisions)按**真实请求量**排名（数据截至 2026-12-15，2026-12-16 读取；上一版快照截至 11-30）。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-usage"
  style="height:400px;background-image:url('{{ '/assets/img/essays/decision-model/fig-usage.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="usage"
></iframe>

_OpenRouter 上请求量前十的决策模型（数据截至 2026-12-15）。深色是 TypeSafe 的两个 Jev 版本。右列是榜单自己标的变化。Gemini Decision 2 在 12-15 当天才发布，还没进前十。_

榜首仍是 Jev 1.13（**10.3 亿次**，首次过 10 亿）和 Jev 1.14（9.11 亿次）。按作者算，12 月 7 日那一周 TypeSafe 占 **65.8%** 的请求，Perplexity 18.8%，Liquid 6.5%，Microsoft 2.8%，Google 2.7%，OpenAI 1.6%，Cloudflare 0.7%（[OpenRouter Decisions 排行](https://openrouter.ai/rankings/decisions)）。

和 11-30 的快照比，变化最大的有三处：

1. **Microsoft 和 Google 在追。** 两家的周请求量比前一周分别涨了 **121%** 和 **114%**，份额从 1.2% 和 1.0% 涨到 2.8% 和 2.7%，都超过了 OpenAI。Gemini Decision 1 从第 8 名升到第 6 名（8,110 万次，+90%），Microsoft-Decision-1.1 从第 10 名升到第 7 名（7,520 万次，+170%）。
2. **Perplexity 的免费版降温。** Decider V1.3（免费）从 3.18 亿次降到 2.25 亿次，被付费的 V1.2（2.72 亿次）反超，佐证了下面说的「免费版里有试用成分」。
3. **Liquid 换代。** d1.3-ultra 新进前十（3,010 万次），挤掉了 d1.2-ultra。

两次快照的统计窗口可能不一样（「变化」列是榜单自己算的，没写对比哪个时段），所以只看名次和量级，不要把两次的百分比直接相减。

这个数只算 OpenRouter 上的请求，不含各家自己平台上的直接调用，所以更像「开发者在第三方路由上愿意试什么」，不是整个市场的份额（这是我的推断，榜单没有说明）。Decider V1.3 标了免费，请求量里可能有试用的成分。用量也不代表效果好，Jev 在这里领先，在上面 JevBench 的分数却只排第三。

## 能力

价格和分数之外，还有一个很实际的问题：它能不能读你手上的证据。音频和视频，目前只有 Google 明确写了支持；Microsoft 收文本、JSON 和图片；开放权重的模型则要逐个检查点去核对。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-modal"
  style="height:350px;background-image:url('{{ '/assets/img/essays/decision-model/fig-modal.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="modal"
></iframe>

_可视化对比：填色是支持，黄色是实验功能，灰色是不支持或文档没写。Jev 的图片需要加请求头、属于实验功能；Microsoft 的文档写明不收音频和视频；OpenAI 的文档写明不支持文件和音频；PDF 和视频在 Jev、Microsoft、OpenAI 的文档里没有提到，也按灰色处理。Gemini 两行对着 [Google 官方文档](https://aistudio.google.com/docs/decisions-api#input)核对过（Decision 1 于 2026-12-01 读取，Decision 2 于 2026-12-16 读取：输入类型、1,000 题和 262,144 token 上限两代相同）。各家功能更新很快，以官方文档为准。_

| 模型                                             | 题型                                  | 模态                                                    | 单请求题数                                                                                       | 部署                                                                                                                      |
| ------------------------------------------------ | ------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Jev 1.14                                         | Choice / Noul / Score                 | 文本；图片、Box 为实验功能                              | 同状态并行多题                                                                                   | 托管                                                                                                                      |
| OpenAI gpt-6-luna                                | predicate / choice / score（2–10 级） | 文本、图片、JSON、对话历史                              | 最多 400                                                                                         | 托管，支持提示缓存                                                                                                        |
| Microsoft Decision-1.1                           | noul / choice / score                 | 文本、JSON、图片（base64 放在 assets 里）；无音频、视频 | —，单请求输入上限约 32K token                                                                    | Foundry，已正式发布（GA）                                                                                                 |
| Gemini Decision 1                                | 是非 / 单选 / 评分（2–255 项）        | 文本、图片、音频、视频、PDF                             | 最多 1,000，上下文 262,144 token                                                                 | 托管，v1beta                                                                                                              |
| Gemini Decision 2（12-15）                       | 同上                                  | 同上，长上下文和视觉更强                                | 同上（最多 1,000，262,144 token；[文档](https://aistudio.google.com/docs/decisions-api#limits)） | 托管，v1beta；[Gemini for business](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions) 公开预览 |
| Liquid d1.2 / ultra                              | 含多选、数值范围、单框或多框          | 含音频、片段定位                                        | —                                                                                                | 托管                                                                                                                      |
| Perplexity Decider / Flash v1.3                  | 有序或无序标签                        | 文本和视觉                                              | —                                                                                                | 托管和开放权重                                                                                                            |
| 开放权重（HF、Liquid Open d1、AgentDecision-4B） | 按检查点                              | 按检查点                                                | —                                                                                                | 本地部署；4B 为署名-非商业许可                                                                                            |

这张表整理自 Decision Model 汇总 引用的各家文档。OpenAI 的 ZDR（零数据留存）和 HIPAA 要求能不能满足，我还没有核对。

和 Jev、OpenAI 比，Gemini Decision（两代相同）最明显的不同是**输入类型**。它一次请求能同时读文本、图片、音频、视频和 PDF，上下文 262,144 token。[eesel 的文章](https://www.eesel.ai/blog/gemini-decisions-api)说，多数对手只收文本，或者文本加图片，窗口在 24K 到 65K 之间（这是它 2026-10-11 查的对手页面，可能已经变了）。Google 自己举的例子是「通话录音配账户信息」「扫描的 PDF 理赔单配受损照片」，没有另外的转写或 OCR 费用。

Decision 2 没加新的输入类型，演示和用例见 [Google 发布页](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)。

再看价格和托管，有三点：

1. **价格和 OpenAI 一样，每 token 约是 Jev 的 2.4 倍。** 多出来的钱买的是多模态输入和大窗口。
2. **托管更窄。** 没有开放权重，不能自托管。Vertex AI 上，eesel 在 11 月 12 日写的是「即将推出」，我没能核实现在的状态；我能确认的是 Gemini Developer API 的 v1beta，另外 OpenRouter 和 Vercel AI Gateway 上也有。Decision 2 发布时又加上了 Google Cloud 的 [Gemini for business](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions)（公开预览，[Google 博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)），企业托管这一条松动了。
3. **没有折扣。** Google 官方文档的[限制一节](https://aistudio.google.com/docs/decisions-api#limitations)（2026-12-01 读取，12-16 Decision 2 发布后复查未变）写明不支持上下文缓存、批处理 API 和 Flex、Priority 推理，每次请求里一样的系统上下文都按全价算；OpenAI 则支持提示缓存。好处是共享输入每次请求只算一遍，不管问几道题，eesel 的说法是十道题问同一张工单，比调十次便宜得多。

所以选法大致是：输入是纯文本工单，Jev 和 Microsoft 每个 token 更便宜；输入里有语音、图片、PDF，或者需要超过 32K 的上下文，或者同一份输入要做几十项检查，Gemini 更合适。Decision 2 价格不变、更快，这笔交换比第一代更划算。

## 输出为什么不用钱？

先说结论：**因为它不生成文字，而不是因为输出特别便宜。**

大语言模型要一个 token 一个 token 地往外写，每写一个就要再跑一遍模型，所以输出贵。TypeSafe 在[发布文章](https://typesafe.ai/blog/introducing-system-one-models-and-jev)里自己列了对比：大模型的输出 token 约比输入贵 5 倍，Jev 的输出免费（原话是「太便宜，不值得计量」），原因是它「并行，一次查询生成所有输出」。Google 的[文档](https://aistudio.google.com/docs/decisions-api.md)更直白：零个文本 token，输出 token 用量永远是 0。

综述 [The Hitchhiker's Guide to System 1 Models](https://arxiv.org/abs/2610.33775) 把它列成一张复杂度表：自回归大模型要跑和输出 token 数一样多的串行前向，决策模型只要 1 次并行前向。所以真正要收费的工作，只剩「把输入读一遍」。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-passes"
  style="height:300px;background-image:url('{{ '/assets/img/essays/decision-model/fig-passes.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="passes"
></iframe>

_大语言模型每写一个 token 就要再跑一遍模型，决策模型只跑一次，输出的是概率而不是文字。输出价约为输入价 5 倍是 TypeSafe 发布文章里的对比。_

## 如果我来设计，架构、训练和推理怎么做？

不用凭空设计，开放的做法已经不少。下面是从公开资料里归纳的。Jev 本身的架构没有公开，发布文章只说是「新的模型架构」；综述说它是双向编码器，但那是综述的说法，我没能核实。

**架构：两条路线。**

- **小编码器**：Laya（421M，ModernBERT）、Julia-1（144M）、[Verdict-MQ](https://arxiv.org/abs/2610.20778)（395M，ModernBERT）。其中 Julia-1 和 Laya 在 llama.cpp 上单题中位耗时 3 和 5 毫秒（RTX PRO 6000，来自 [HF 博客](https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp)）。
- **改造大语言模型**：[Perplexity Decider](https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider)（Qwen3.8-27B，小的是 Qwen3.5-4B）、[Clef](https://blog.cloudflare.com/clef-decision-models/)（Qwen3.8-27B 和 Qwen3.5-9B）、Microsoft（第一代是 Qwen3.5-9B，1.1 是 Gemma 4 26B A4B）、[GLiDE](https://arxiv.org/abs/2611.26509)（Qwen 的混合架构）。同一张表里 4B–27B 的模型是 12–43 毫秒。

**读出方式。** 以 Perplexity 为例：每道题后面放一个特殊的 `<|marker|>` 标记，每个选项配一个标签 token（A、B、C）；在 marker 位置，把基座语言模型的输出层**只保留选项标签对应的那几行**，训练它把隐藏状态变成选项分数，再做 softmax。Verdict 是编码器的版本：每个选项前一个标记，读它的隐藏状态，加上题型向量，过两层 MLP 得到一个 logit。Clef 则冻结骨干，加一个路由头和 rank-256 的低秩适配器（LoRA）。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-readout"
  style="height:450px;background-image:url('{{ '/assets/img/essays/decision-model/fig-readout.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="readout"
></iframe>

_一次前向怎么变成概率：答案在读出位置取（Perplexity 用专门的 marker，Inner Jev 直接读提示的最后一个位置），决策头把隐藏状态变成各选项的分数，再按题型转成概率。图里的数字是演示值。_

**那词表的大小去哪了？** 基座语言模型的输出层本来对整个词表（十万量级）的每个 token 都输出一个 logit。决策模型只在选项标签上取值，有两种做法：一是照常算出整个词表的 logit，再只取 A、B、C 那几个位置，在这几个里做 softmax（HF 的 Transformers 和 Inner Jev 都是这样）；二是像 Perplexity 那样，直接把输出层裁成只剩这几行，训练时也只在这几行上算交叉熵。结果是：概率只在 K 个选项里分，加起来等于 1，词表里其他 token 的概率被丢掉，不参与。这就是「答案永远是你给的选项」的来源。两点补充：选项用的是**标签 token**（A、B、C），不是选项原文，这样不会因为原文被切成多个 token、长短不一而产生偏差；原文和描述放在输入里让模型去读。Google 允许一道题有 2–255 个选项，字母不够用。Inner Jev 的读出只支持字母 A 到 P，最多 16 个选项；更多选项各家怎么配标签，我没有查到。Verdict 不走这条路：它给每个选项一个标记，读那个位置的隐藏状态，用一个小 MLP 变成一个分数，选项个数和词表无关。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-vocab"
  style="height:330px;background-image:url('{{ '/assets/img/essays/decision-model/fig-vocab.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="vocab"
></iframe>

_Inner Jev 的字母读出：最后一个提示位置的隐藏状态经过语言模型头，得到整个词表的 logit，只保留字母 A 到 P 那几行，在这几个里做 softmax，其余 token 全部丢掉。柱子的数量和高度是示意。_

**最简单的起点。** [Releasing the Inner Jev](https://arxiv.org/abs/2610.17205) 把这条路线写得最清楚。提示是一段 JSON，里面有 state、问题和用 A、B、C……标好的选项，用模型自带的聊天模板，关掉思考。不生成答案，只取**最后一个提示位置**上字母 A 到 P 这几个 token 的 logit，在这几个里做 softmax，所以这个读出最多支持 16 个选项。不用训练，Gemma 4 31B 在 OpenDecisions 上就有 79.6 分，Jev 是 80.1。再往上一步：冻结语言模型，加 rank-32 的 LoRA 和一个决策头。决策头从语言模型头里那几个字母的行初始化，再加一个从零开始学的小修正。用 DecisionBank（261,561 条决策）训练，目标是概率分布，训练时打乱选项顺序，三个随机种子的权重取平均；除 Gemma 4 31B 外都用双向注意力。结果 Gemma 4 31B 升到 89.0。消融显示提升主要来自 LoRA，只训练决策头几乎没有收益；全程没有强化学习，没有奖励模型，也没有额外的损失。校准只用温度缩放：每种题型在没见过的任务族上拟合一个温度，且不小于 1，只会降低置信度，不会改变答案。如果单次前向的置信度低于阈值，还可以让基座模型先写一小段不超过 512 token 的推理，再让决策模型重读一遍，把两次的概率平均。

**注意力改成双向。** Perplexity 和 [GLiDE](https://arxiv.org/abs/2611.26509) 都把骨干里的全注意力层从因果改成双向，让证据、题目和候选答案互相看见。Perplexity 的消融显示这样更好。

**训练。**

1. **统一格式**：把数百个公开数据集（情感、自然语言推理、意图、实体匹配、审核、事实核查、评分……）都转成「一个 state、若干题、各自的选项、一个目标」。目标可以是金标选项，也可以是一个概率分布（[Perplexity](https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider)）。
2. **分阶段**：先通才全量微调（交叉熵），再针对领域做 LoRA 精调（合并回去时按权重，防止漂移），视觉能力再加一步 LoRA；文本阶段取三个随机种子的权重平均。
3. **蒸馏**：小模型用大模型的概率分布当目标，最小化 KL。Perplexity 的说法是这比交叉熵泛化更好，可能因为它传递了教师对非金标选项的置信。[GLiDE](https://arxiv.org/abs/2611.26509) 用多个教师，包括会推理的模型，把推理「蒸馏进」一次前向。Inner Jev 的训练数据也是这个思路：把金标和 Qwen3.8-27B（开着推理、两次采样取平均）的软标签对半混合当目标。
4. **校准**：用严格正当评分规则（Brier、对数损失，序数题用 CRPS）。Cloudflare 公开了 [Clef](https://blog.cloudflare.com/clef-decision-models/) 的做法：标签平滑交叉熵加 Brier，再把 RLCD（为校准决策做的强化学习）当第二目标，给相邻的序数选项部分分，并对参考模型加惩罚防止漂移。TypeSafe 的 RLCD 细节没公开，只公开了原则；开源复现 OpenJev-RLCD 用的是监督微调加温度缩放，不是真的强化学习（都来自[综述](https://arxiv.org/abs/2610.33775)）。
5. **增强与不变性**：Clef 用合成数据打乱字段顺序、提示和 schema 结构。一篇[紧凑编码器论文](https://arxiv.org/abs/2610.30970)测到，把所有选项放在一起读的模型，换选项顺序会改变 12%–23% 的答案，逐个选项打分则不会变。

**推理**：一次读入（Prefill），在 marker 位置取 logit，对选项做 softmax，没有解码。单选的 confidence 是 (最大概率 − 1/K) / (1 − 1/K)（来自 [HF 博客](https://huggingface.co/blog/decision)）。

**短板。** 因为不写中间步骤，需要中间推理才能做对的题它会吃亏。[What Can't Jev Decide?](https://arxiv.org/abs/2610.24929) 测到：一次前向就能解决的题，Jev 对 97.5%；需要先想一想的题只对 74%。而且它不知道自己的极限，置信度挡不住「输入里的状态本身过时」这类错误。

## 一次请求里有多个 question，推理怎么做？

先说各家承诺的行为。Google 的[文档](https://aistudio.google.com/docs/decisions-api.md)写明：每道题都在共享输入上做一次前向，题与题互相看不见，题数增加时延迟几乎持平。Jev 的文档说题目并行评估。llama.cpp 的 [HF 博客](https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp)说题是独立回答的，其中 Kev-4B、lev 和 OpenJev「只处理一次 state」，别的模型没说。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-pack"
  style="height:290px;background-image:url('{{ '/assets/img/essays/decision-model/fig-pack.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="pack"
></iframe>

_一个请求被拼成一个序列：共享的 state 只编码一次，每道题是一个块，各自在自己的 marker 处读出答案。_

实现上，核心是**注意力掩码**：把 state 和所有题打包进一个序列，用掩码规定「谁能看谁」。Perplexity 把三种方案都试了：

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-mask"
  style="height:300px;background-image:url('{{ '/assets/img/essays/decision-model/fig-mask.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="mask"
></iframe>

_state（S）和两道题（Q1、Q2）的三种注意力方案。每行是读的一方，每列是被读的一方，打勾表示能看。Perplexity 最后选了中间那种。_

- **全都能看全部**（v1.2）：state 的计算共享，但一道题的答案会随着别的题而变。
- **题互相隔离**（v1.3，最终采用）：state 能看所有题，每道题只看 state 和自己。题之间只通过 state 间接影响，结果更稳定。
- **完全可缓存**：state 只看自己，每道题看 state 和自己。state 与题无关，可以跨请求缓存。默认没有用这种，因为让 state 看到题对不少任务很重要，不过小规模微调就能切过去。

[Verdict](https://arxiv.org/abs/2610.20778) 把规则写得最细（开源，编码器）。它有四条：

1. **state 只看 state**。state 的编码与题无关，可以缓存。
2. **每个题块只看 state 和自己，且每块的位置编号都从 state 后面开始**。所以答案不依赖同一请求里还有哪些题、顺序如何，一起问和单独问结果相同。
3. **题块里：题目 token 能看全部选项，每个选项只看 state、题目和自己**。选项之间只能通过题目 token 间接交流。
4. **同一题的所有选项共用位置编号**。换选项顺序，任何东西都不变。

第 3 条不能省。如果选项之间也能互相看，它们的标记 token 因为位置和可见范围都相同，会塌缩成同一个表示，模型输出均匀分布而且学不会，不变性测试却会顺利通过。

收益是：一次前向读完整个案例，比每道题单独跑一遍快 2.7–2.8 倍（batch 8；batch 1 是 1.3–1.8 倍）。代价是：如果给每道题一份「看得见这道题的 state 副本」，在 RACE 和 MultiRC 上高 0.9–3.5 分，但慢 1.4–2.5 倍，在它自己的决策基准上没有可测的增益。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.html' | relative_url }}?v=72c920cd5f#only-cost"
  style="height:230px;background-image:url('{{ '/assets/img/essays/decision-model/fig-cost.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="cost"
></iframe>

_同样三道题，分开调用要读 1,980 个 token，打包成一次只读 780 个。数字是演示用的假设（600 token 的工单、三道各 60 token 的题），不是实测。_

解码器版本怎么做？Cloudflare 说 [Clef](https://blog.cloudflare.com/clef-decision-models/) 是先做一次只读入的前向，再并行给 schema 里的有效选项打分。因果掩码本身就是上图第三种的形状：state 在前，只看到自己。这是我的推断：商业 API 多半也是这类做法，但 Google、Jev、OpenAI 都只公开了行为（互相看不见、一次前向），没有公开实现。

还有一个数字要小心：综述写「10 个决策约是单次的 1.3 倍」，但我在 Verdict 原文里找到的是上面那些倍数，没找到 1.3，所以没有采用。

**对用法的含义**：同一份证据的所有问题放进同一个请求；一道题的答案不能当另一道题的输入，因为它们本来就互相看不见；加几道投机性的题几乎不加延迟，只多算它们自己的指令 token。

## 怎么选

把这几项放在一起，选型其实就是四步：

1. **按题型和模态筛。** 只有文本和单选，四家都能发；要音频或视频，只剩 Google。
2. **用同一批工单、同一份候选，发给入围的两三家。** 请求体按上面的包装各自改写，题干和候选一字不动。
3. **记整单指标。** 接纳覆盖率、接纳正确率、回退率、每成功任务成本和第 95 百分位耗时（口径见 Decision Model 汇总）。
4. **固定版本再复测。** 模型版本、选项顺序和阈值都要记下来，因为榜单分数一换版本就不能直接比。升级同一家的模型也一样：Gemini Decision 1 → 2 的[官方迁移说明](https://aistudio.google.com/docs/decisions-api#calibration-migration)写明不能只改模型名——
   - noul 概率从 0.01–0.99 放开到 0–1，客户端里卡这个区间的检查要删；
   - 概率分布和 score 的 confidence 算法都变了，阈值 τ 要按题型在自己的标注数据上重调；
   - 同一请求里增删其他题会带来很小的数值漂移，阈值卡得紧就用和生产一样的题目组合来校准。

就是这样，不复杂。难的是第 2 步和第 3 步要在你自己的数据上跑一遍。

**备注：Anthropic。** 我没查到 Anthropic 自己的决策模型或决策 API（只是这次搜索没查到，不代表一定没有）。Vercel 的 [AI SDK](https://ai-sdk.dev/docs/ai-sdk-core/decisions) 提供 `anthropic.decisionModel(...)`，但那是套在 Claude 上的包装，是非题的概率靠提示词估出来，不是一次前向算出的校准概率。要拿 Claude 做对照，可以把 Claude Haiku 当通用大模型基线，论文里也是这么用的，例如 [Commit or Abstain?](https://arxiv.org/pdf/2610.29961)。

## 继续探索

- [The Hitchhiker's Guide to System 1 Models](https://arxiv.org/abs/2610.33775)：决策模型的综述，含五类架构、RLCD 和校准理论（注意：它对 Jev 内部和 API 的描述与官方文档不一致，只当综述用）。
- [Verdict: Encode Once, Decide Many](https://arxiv.org/abs/2610.20778)：一次读完 state 和所有题的结构化注意力掩码，开源。
- [Perplexity Decider v1.3](https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider)：三种注意力方案、marker 读出和三阶段训练。
- [Cloudflare Clef](https://blog.cloudflare.com/clef-decision-models/)：Clef 的训练与推理做法。
- [Releasing the Inner Jev](https://arxiv.org/abs/2610.17205)、[GLiDE](https://arxiv.org/abs/2611.26509)、[What Can't Jev Decide?](https://arxiv.org/abs/2610.24929)：零训练基线、从推理教师蒸馏、一次前向的能力边界。
- [Gemini Decision 2 发布博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)（Google，2026-12-15）：79 分、120–170 毫秒、价格不变、三题型混合示例和 Google 内部用例。
- [Gemini Decisions API: how Google's decision model works, costs, and compares](https://www.eesel.ai/blog/gemini-decisions-api)（eesel，2026-11-24）：Gemini Decision 1 的机制、成本、限制和与 Jev、OpenAI 的对比，写得很清楚。

## 来源与致谢

数据查阅于 2026-12-01，多为第三方报道和托管页：[Artificial Analysis Decision Index v2](https://artificialanalysis.ai/articles/decision-index-v2)、[Gemini Decisions API 报道](https://aiweekly.co/alerts/google-launches-gemini-decisions-api-at-010-per-1m-tokens)、[eesel：Gemini Decisions API](https://www.eesel.ai/blog/gemini-decisions-api)、[OpenAI Decisions API 定价报道](https://fourweekmba.com/ai-openai-prices-decisions-api-0-10-m-input-no-output-fees/)、[OrcaRouter 上的 Jev 1.14](https://www.orcarouter.ai/models/typesafe/jev-1.14)，用量数据来自 [OpenRouter Decisions 排行](https://openrouter.ai/rankings/decisions)（CC BY 4.0，2026-12-16 更新为截至 2026-12-15 的数据，首版截至 2026-11-30），榜单快照取自 Decision Model 汇总。没有逐项核对官方文档。

**Gemini Decision 2 的来源**（2026-12-16 补充）：Gemini Decision 2 的分数、耗时、价格、用法和用例来自 [Google 发布博客](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)（2026-12-15）；迁移、confidence、输入类型、题数与上下文上限、限制来自 [Google Decisions API 文档](https://aistudio.google.com/docs/decisions-api)（2026-12-16 读取）；企业托管见 [Gemini for business 文档](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions)，第三方托管见 [OpenRouter](https://openrouter.ai/google/gemini-decision-2)。都是厂商自述，没有独立复测。

请求体来自这三份官方文档：[TypeSafe Choice](https://docs.typesafe.ai/primitives/choice)、[OpenAI Decisions API](https://developers.openai.com/api/docs/guides/decisions)、[Google Decisions API](https://aistudio.google.com/docs/decisions-api.md)。Microsoft 的请求体和价格来自 [Microsoft-Decision-1.1 正式发布](https://commandline.microsoft.com/microsoft-decision-model-ga) 和 [Foundry 文档](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-microsoft-decision)，85 毫秒和 32K token 来自第三方 [wilsonwu.me](https://wilsonwu.me/blog/2026/microsoft-decision-1/) 与 [innfactory.ai](https://innfactory.ai/en/ai-models/microsoft-decision-1/)。图和文风参考 Maarten Grootendorst 的 [A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses)：粗黑描边、平面填色、从小到大逐个拆开、口语化的讲法。文字和图都是重新撰写和绘制的。
