---
layout: post
title: "图解 Muse 产品设计"
date: 2026-12-07 12:00:00 +0000
description: "用户把一长串待办交给了 Muse。这一周，它每多露一手本事，就多带来一个麻烦。"
tags: [agent, personal-agent, product-design]
categories: illustrations
lang: zh
canonical_id: muse-product-design
permalink: /zh/muse-product-design/
alternate: /en/muse-product-design/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/posts/muse-product-design/cover.png
summary: "用用户的一周拆解 Meta 的 personal agent Muse：每多一样本事就多一个麻烦，设计上就多一个解法。"
card_tags: ["Muse", "Personal Agent", "产品设计"]
---

_用户把一长串待办交给了 Muse。这一周，它每多露一手本事，就多带来一个麻烦_

上一篇[《图解 Muse 安全架构》]({{ '/zh/muse-security-architecture/' | relative_url }})里，用户把邮箱和信用卡交给了 Meta 的 personal agent **Muse**，一个骗子花了一周想把它们骗走。那一篇讲 Muse 怎么防坏人。

这一篇讲另一半：没有坏人的时候，Muse 每天怎么替用户干活，又为什么长成现在这样。

假设用户是一名自由职业设计师。客户多，邮件多，报销单永远拖到月底，答应爸妈的那顿饭也一拖再拖。她脑子里挂着一张待办清单，越拉越长，晚上睡不着时就在心里过一遍。

周一晚上，她装好 Muse，挑了个头像，然后对着空空的输入框愣住了：我该让它干什么？

接下来七天，Muse 每多露一手本事，就带出一个新麻烦。Muse 的设计，就是一个接一个地收拾这些麻烦。

## Meta 的想法：让它干活，别让它添乱 {#idea}

原文说，Muse 的魔力在于看着它真的替你把事办成。它的 System Prompt 第一句是（[原文](https://muse.ai/blog/how-we-designed-muse)）：

> _Your purpose is to make your user’s life better._

可一个真能办事、还会主动开口的助手，很容易变成另一种负担。所以整套设计可以压成一句话：**让它主动干活，只在值得的时候开口，难撤回的事先问你。**

同一句“这周帮我盯着点”，交给四种 AI，每格放一个典型代表。上面一行是用户开口它才动，下面一行是它自己会动；左边只会说，右边会做：

![四种 AI 助手对同一句话的反应：Chatbot、Turn-by-turn agent、Proactive briefing 和 Muse]({{ '/assets/img/posts/muse-product-design/fig01-four-assistants-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![四种 AI 助手对同一句话的反应：Chatbot、Turn-by-turn agent、Proactive briefing 和 Muse]({{ '/assets/img/posts/muse-product-design/fig01-four-assistants-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **Chatbot（如 ChatGPT）：答一句，然后等。** 给你五条时间管理建议，事情还得你自己做。
- **Turn-by-turn agent（如 Manus）：做一件，然后等。** 能动手，但你不发下一句，它就停在那。
- **Proactive briefing（如 ChatGPT Pulse）：会主动说，但不动手。** 每天早上推一组更新卡片，看完之后，事情还是用户自己去办。
- **Muse：闷头干活，只开口一次。** 报销、订餐、合同都在后台办，真正需要她的只有一件：客户 A 拖款了。

每格的代表是我按这些产品最典型的用法归的类，图里它们的回答是示意。这些产品的边界也在变，比如 ChatGPT 也能定时执行任务，大家都在往右下角靠。原文自己的对比只有一句：“Unlike other AI apps, Muse isn’t a turn-by-turn experience.”

## Muse 住在哪：一台自己的电脑，一部用户的手机 {#anatomy}

请过私人助理的人都知道，好助理有自己的办公桌和电脑，你手里只要一部手机：交代事情、看进度、签字。Muse 也是这么分的：

![左边是 Muse 自己的电脑（文件系统、终端、浏览器），右边是用户手机上的各个界面]({{ '/assets/img/posts/muse-product-design/fig02-anatomy-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![左边是 Muse 自己的电脑（文件系统、终端、浏览器），右边是用户手机上的各个界面]({{ '/assets/img/posts/muse-product-design/fig02-anatomy-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **左边是 Muse 自己的电脑：** 有文件系统和终端，能自己写代码，给手头的任务造工具；有完整的浏览器，能搜索、逛网站、填表、完成预订和购买（[原文](https://muse.ai/blog/how-we-designed-muse)）。它能做出文档、PDF、网页。
- **它一直在干活：** 你定下一个目标或任务，它就按计划、也会在相关事情发生时接着往下做、跟进。这些都和你在对话里随口交代的事并行。
- **右边是用户的手机：** 每一格是一个界面，正好对应接下来的一天。

给它头像和性格，原文说是“最自然的选择”。和它长时间聊下去，对着一个公司 logo 说话感觉很怪，团队里每个人心里想象的对象也各不相同。于是 Muse 让每个人创造自己的那一个：头像、名字、风格。这成了用户最喜欢的功能之一。作者的 Muse 叫 Veda，一个梵语名字，寓意智慧。

## 周一：不知道让它干什么 {#monday}

用户盯着输入框里的“Ask me anything…”，打了几个字又删掉。她知道它很能干，就是想不出第一件事该交代什么。

大多数 AI app 给你的都是这样一个空框。前提是你得先知道它能干什么。原文说，早期测试意外发现了这个问题：Muse 能做的太多，人们反而不知道从哪开始（[原文](https://muse.ai/blog/how-we-designed-muse)）。

所以 Muse 被设计成一直在想“我能为你做什么”。它根据你的目标、你的习惯、对话里学到的东西生成点子：

![Muse 根据目标、习惯和对话生成点子]({{ '/assets/img/posts/muse-product-design/fig03-ideas-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![Muse 根据目标、习惯和对话生成点子]({{ '/assets/img/posts/muse-product-design/fig03-ideas-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

这些点子有三种出现方式：上手头几天的小提示；**Ideas** 标签页里的建议；知道你的目标之后，它会根据观察和对话主动提新点子，或者调整原来的计划。

好助理第一天不会干等吩咐，他翻翻你的日程，就会问：“这几张没结的发票，要不要我去催？”（图里这句是示意。）

## 周二：一口气交代三件事 {#tuesday}

周二早上进会议室前，用户连发三条：整理这个月的报销；订周六和爸妈吃饭的餐厅；那份合同什么时候到期？发完她就关了 App。

很多聊天 AI 是一问一答：它答完上一句，你才能说下一句，人得一直守在对话框前。Muse 不是这样：

![一条长对话里同时交代三件事，Muse 在后台并行处理，另开 side chat 聊搬家]({{ '/assets/img/posts/muse-product-design/fig04-one-conversation-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![一条长对话里同时交代三件事，Muse 在后台并行处理，另开 side chat 聊搬家]({{ '/assets/img/posts/muse-product-design/fig04-one-conversation-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Muse 只有**一条长对话**，像和真人聊天。你可以打断它，也可以一次丢好几件事，不用等它回完上一句。它在后台同时处理多件任务，App 关了也照样在做。它的记忆跨对话保留，装得下大量上下文（[原文](https://muse.ai/blog/how-we-designed-muse)）。

但早期测试里，有人还是想给某些话题单独的上下文，项目越复杂越是如此。于是有了 **side chats**。用户把“搬家”这件大事单独开了一个，免得和报销、订餐搅在一起。

对真人助理你也是这样：走廊里交代三句，他记在本子上，你去开会，他去办。搬家这种大事，你会另约时间专门聊。

## 周三：它先开口了 {#wednesday}

周三下午，用户的手机亮了。Muse 说：客户 A 的款拖了 15 天，要不要我起草一封催款邮件？这是她这周第一次收到 Muse 主动发来的消息。

会主动发消息的 AI，最容易沦为垃圾通知。原文说得很直白：既然 Muse 能不经提示就给你发消息，发消息的门槛就必须高，每一条都得真有帮助、值得打断你（[原文](https://muse.ai/blog/how-we-designed-muse)）。

![后台做完的五件事里，只有一件值得通知用户，其余进活动日志]({{ '/assets/img/posts/muse-product-design/fig05-proactive-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![后台做完的五件事里，只有一件值得通知用户，其余进活动日志]({{ '/assets/img/posts/muse-product-design/fig05-proactive-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

后台工作做完，Muse 会先判断结果值不值得拿给你看：只在真有新东西、或者需要你拿主意时才通知你。那天其余四件事，用户要去活动日志里才看得到。

原文认为默认的分寸对大多数人合适。你也随时可以直接告诉你的 Muse：关掉、少发点、多发点。图里的四档旋钮是我的示意，实际的调法就是跟它说一句话。

主动开口还逼出了一个小决定。用户收到消息，连回了三条：“好”“顺便把周六的饭订了”“合同呢？”

![平铺的记录和聊天气泡的对比]({{ '/assets/img/posts/muse-product-design/fig06-bubbles-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![平铺的记录和聊天气泡的对比]({{ '/assets/img/posts/muse-product-design/fig06-bubbles-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

消息不再按轮次来回，用户又爱连发（作者自嘲“像我一样”），一条平铺、不分段的记录就读不下去了。所以 Muse 用**聊天气泡**：标出一个想法在哪结束，下一个从哪开始。

好助理给你的便条也是一张一张的，不会是一卷不断行的纸。

## 周四：它到底在干嘛 {#thursday}

周四用户开了一整天会。Muse 在后台忙了一整天，她反而有点不安：它到底在干嘛？

原文的说法是：“You can’t trust what you can’t see.” 能在后台同时干好几件事很棒，但也让团队开始担心：它具体在做什么？所以他们在界面里加了越来越多的透明度（[原文](https://muse.ai/blog/how-we-designed-muse)）：

![头像状态、活动日志、权限和可编辑的 Memory]({{ '/assets/img/posts/muse-product-design/fig07-transparency-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![头像状态、活动日志、权限和可编辑的 Memory]({{ '/assets/img/posts/muse-product-design/fig07-transparency-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **头像下的一行字：** 显示它此刻在忙的事的片段。
- **点开头像：** 看到完整的活动日志，以及你批准过的权限。
- **Memory 文件：** 它记住的关于你的事，你可以直接读、直接改。权限界面和设置也同样摊开给你看。

用户翻 Memory 时发现，Muse 把爸妈住的城市记错了，她顺手改了过来（示意）。

好助理桌上摊着工作日志，你路过随时能翻；他本子上记错的事，你也可以拿笔改。

## 周五：一个三个月的目标 {#friday}

周五，用户说：“帮我在三月前存下 3 万。”这不是一件今天就能办完的事。

原文说，团队自己开始给 agent 布置好几个长期任务，大多和想达成的目标有关。只有一个活动标签页不够了，他们需要一眼看清 Muse 在跟进的一切，以及它打算怎么做到（[原文](https://muse.ai/blog/how-we-designed-muse)）。

![Goals 标签页：目标拆成可执行的步骤]({{ '/assets/img/posts/muse-product-design/fig08-goals-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![Goals 标签页：目标拆成可执行的步骤]({{ '/assets/img/posts/muse-product-design/fig08-goals-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Muse 很擅长把目标拆开，给出能执行的计划。**Goals** 标签页记着这一切。你可以在那里直接操作，也可以在聊天里和它谈这些任务。图里的金额和步骤都是示意。

就像助理办公室墙上的白板：目标写在最上面，下面一步步划掉。

## 周六：钱都花哪了 {#saturday}

周六，用户问：“这个月钱都花哪了？”

如果答案是一段字，它会很长。原文的例子是：让一个人帮你规划旅行，你不会想要一封 2,000 字的回复，你要的是一份行程单；追踪长期花销，你可能要一个实时的仪表盘，而不是每天一条消息（[原文](https://muse.ai/blog/how-we-designed-muse)）。

![一段长文字和一张花销仪表盘 Artifact 的对比]({{ '/assets/img/posts/muse-product-design/fig09-artifacts-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![一段长文字和一张花销仪表盘 Artifact 的对比]({{ '/assets/img/posts/muse-product-design/fig09-artifacts-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Muse 能做出丰富、可交互的产物，在聊天里发给你，也可以独立于聊天存在。它们叫 **Artifacts**。原文举的例子有花销追踪器、交互式学习指南、找睡眠规律的仪表盘。团队认为，人们会越来越想要量身定做的界面，而不是今天聊天给的一段字。

<details class="callout" markdown="1">
<summary><strong>技术细节：Space 和 Artifacts 是什么关系</strong></summary>

设计博客没细分这部分，这里转述自网上流传的一份 Muse 内部文档（[system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks/tree/main/Meta/muse-agent)），非官方、未经核实。

- **Space 不是另一种东西，是 Artifacts 里一类的新叫法。** Artifacts 分三种：Documents（生成的文件，下载下来就是普通文件，没有在线状态）、Pages（托管在用户电脑上的静态网页）、Interactive apps（同样托管，但自己有数据库，能存状态，重启后还在）。只有 Pages 和 Interactive apps 会被叫作 **Space**，Documents 不会。
- **区别在放不放侧边栏。** 所有 Artifacts 都躺在 Library 里；Space 能额外被放进侧边栏（导航栏，或导航栏下面的 spaces 区），挪位置不改变它是不是 Space。
- **能不能公开分享也按这条线分。** 只有静态的 Pages 能发布成公开链接，Interactive app 不能公开；发布出去的也只是一张静态快照，app 自己数据库里的数据不会跟着流出去，每次发布或更新都要用户当场点一次批准，没有“自动发布”。

</details>

周五计划里“track spending”那一步，就是这张表。图里的数字是示意。

你让助理安排旅行，他交给你的是行程单，不是一封长信。

## 周日：订座，付定金 {#sunday}

周日，Muse 替用户订周六和爸妈的晚餐：搜餐厅、看菜单、比价、填预订表，一路没打扰她。到了要付 ¥500 定金，她的手机上弹出一张卡片。

这里有两种坏办法。每一步都问，用户很快会为了让弹窗消失而什么都点“同意”，原文叫它 **banner blindness**。什么都不问，出一次错就是真金白银。

Muse 的默认是：正常浏览网页放行，遇到难以撤回的事停下来问你（[原文](https://muse.ai/blog/how-we-designed-muse)）：

![浏览、比价、填表直接放行，付定金这种难撤回的动作弹出审批卡片]({{ '/assets/img/posts/muse-product-design/fig10-irreversible-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![浏览、比价、填表直接放行，付定金这种难撤回的动作弹出审批卡片]({{ '/assets/img/posts/muse-product-design/fig10-irreversible-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **只在关键动作上找你：** 原文举的例子是写邮件和买东西。这就是 human-in-the-loop。
- **用确定的界面，不用聊天：** 原文说，Muse 在对话里能处理很多事，但少数地方对话不够用，必须是确定的 UI，没有商量余地：带清楚“接受/拒绝”的结构化审批卡片，以及安全存放你的账号密码。
- **线可以挪：** 默认值之外，你可以把它调得更谨慎，也可以更放松。

图里每个动作落在线的哪一边，是我按“stops for anything hard to undo”画的示意，原文没有给出完整清单。为什么“同意”必须走卡片、不能走聊天，上一篇[《图解 Muse 安全架构》的周三一节]({{ '/zh/muse-security-architecture/#wednesday' | relative_url }})讲过。

助理可以帮你比价、填表，但要刷你的卡，得先把单子递给你签字。

## 一周回顾：每个本事都带来一个麻烦 {#recap}

七天下来，Muse 的设计可以读成一条链：Muse 多一样本事，用户就多一个麻烦，设计上就多一个解法。

![一周回顾：每天的新本事、带来的麻烦和对应的设计]({{ '/assets/img/posts/muse-product-design/fig11-recap-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![一周回顾：每天的新本事、带来的麻烦和对应的设计]({{ '/assets/img/posts/muse-product-design/fig11-recap-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

注意右边一列几乎全是界面，没有一个是“把模型练得更聪明”。模型负责能干，界面负责让用户放心。

| 哪天 | Muse 的新本事        | 用户的麻烦             | Muse 的设计                               | 原文的理由                         |
| ---- | -------------------- | ---------------------- | ----------------------------------------- | ---------------------------------- |
| 周一 | 什么都能做           | 不知道从哪开始         | 上手提示、Ideas 标签页、主动提点子        | 早期测试里人们不知道从哪开始       |
| 周二 | 一条长对话，后台并行 | 一条对话里话题太杂     | side chats                                | 项目复杂后，有人想要单独的上下文   |
| 周三 | 主动发消息           | 被打扰太多             | 高门槛 + 可以让它少发或多发               | 主动消息必须值得打断               |
| 周三 | 消息不按轮次来       | 记录读不下去           | 聊天气泡                                  | 标出一个想法的边界                 |
| 周四 | App 关了也在干       | 不知道它在干嘛         | 头像状态、活动日志、权限、可编辑的 Memory | You can’t trust what you can’t see |
| 周五 | 跑长期任务           | 记不清在跟进什么       | Goals 标签页                              | 需要看清它在跟进的一切和计划       |
| 周六 | 能做丰富的产物       | 一段字不是对的形状     | Artifacts                                 | 要行程单，不要 2,000 字            |
| 周日 | 在网上替你办事       | 乱点，或者闭眼点“同意” | 只为难撤回的事弹审批卡片                  | 避免 banner blindness              |

## 真实世界：差点错过的选拔赛 {#real-world}

这里的用户是虚构的。下面这件事是作者 Mona 自己讲的（[原文](https://muse.ai/blog/how-we-designed-muse)）。

发布前那一周，她让自己的 Muse（Veda）管孩子的开学准备：盯着学校如潮水般的邮件和学区网站，把关键日期放进家庭日历，把要买的文具装进购物车，找到儿子想要的那件卫衣（还在打折），再订一顿庆祝开学第一天的晚餐。

就在那堆邮件里，埋着儿子的体育选拔报名，12 小时后截止。她自己说，这件事她肯定会漏掉。

![Veda 在作者登机前提醒选拔报名即将截止]({{ '/assets/img/posts/muse-product-design/fig12-tryout-zh.svg' | relative_url }}){: .fig-light loading="lazy"}![Veda 在作者登机前提醒选拔报名即将截止]({{ '/assets/img/posts/muse-product-design/fig12-tryout-zh-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Veda 在她登机前发来了消息。她打电话给丈夫，丈夫赶在截止前 4 小时把表交了。她写道，没有这次提醒，儿子就赶不上这次选拔。

这一刻用到了前面好几天的设计：后台一直盯着邮件（周二），只在真正要紧时开口（周三），开口的时机刚好赶在她上飞机前。

## 结语 {#closing}

用户这一周只收到 Muse 主动发来的一条消息，点过一次审批卡片。其余的事，她是回头翻活动日志才知道已经办完了。周六晚上，她和爸妈吃上了那顿拖了很久的饭。

作者在开头说，Muse 想还给人的是最稀缺的东西：**和所爱的人在一起的时间**。整套设计也可以压成一句话：**让它多干活，但每一步都让你看得见、调得动、拦得住。**

## 来源 {#sources}

- 原文：Mona Sarantakos with Christine Awad，[How We Designed Muse](https://muse.ai/blog/how-we-designed-muse)，Muse 博客，2026-09-08
- 原文推荐的延伸阅读：Tarek Sheasha，[Security and Safety for AI Agents: Our Approach with Muse](https://muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse)，2026-09-08；产品设计负责人 Alex 的[演示视频](https://www.youtube.com/watch?v=wHn0hTjvFoo)（未观看）
