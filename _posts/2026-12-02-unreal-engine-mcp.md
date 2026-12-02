---
layout: post
title: "图解 Unreal Engine MCP"
date: 2026-12-02 12:00:00 +0000
description: "Unreal MCP 是运行在 Unreal Editor 进程内的 MCP 服务，它把编辑器操作暴露成工具，让客户端可以查询和调用。"
tags: [unreal-engine, mcp, agent]
categories: illustrations
lang: zh
canonical_id: unreal-engine-mcp
permalink: /zh/unreal-engine-mcp/
alternate: /en/unreal-engine-mcp/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/posts/unreal-engine-mcp/cover.png
summary: "实测 UE 5.8.1 的 MCP 服务：握手、三个入口、830 个工具，以及一次让 Agent 改灯再改回的完整记录。"
card_tags: ["Unreal Engine", "MCP", "Agent"]
---

<p class="post-lang-switch"><a href="{{ '/en/unreal-engine-mcp/' | relative_url }}">English version</a></p>

<script src="{{ '/assets/js/figure-frames.js' | relative_url }}"></script>

**什么是 UE MCP。** Unreal MCP 是运行在 Unreal Editor 进程内的 Model Context Protocol（MCP，模型上下文协议）服务。它把编辑器操作暴露成工具，让客户端可以查询和调用。

**我们怎么检测。** 测试于 2026 年 12 月 1 日，环境是 macOS、Unreal Engine 5.8.1，临时项目启用了 **Unreal MCP** 和 **All Toolsets**。我们用 [MCP Inspector](https://github.com/modelcontextprotocol/inspector) 查看工具列表、工具集目录和当前关卡，用本地协议探针读取灯光、资产和蓝图，再用 Python 脚本批量记录各工具的返回。能力总览按工具名和说明人工归类，没有逐项实测。

## 握手之后，客户端用 tools/list 发现 Unreal 的三个入口 {#discovery}

测试项目 `IllustratedMCP` 启用了 **Unreal MCP** 和 **All Toolsets**。Inspector 通过 Streamable HTTP（可流式传输的 HTTP）连到 `http://127.0.0.1:8000/mcp`，Protocol 面板显示会话使用 `2025-11-25` 版 MCP 协议。连接后，Tools 页列出 `list_toolsets`、`describe_toolset` 和 `call_tool`。实际运行 `list_toolsets` 得到工具集目录。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.html' | relative_url }}?v=4edd7bd7cf#only-counts"
  style="height:160px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-counts.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="counts"
></iframe>

_2026 年 12 月 1 日实测。从左到右是顶层接口数、工具集数和工具集内的工具总数。工具集是分组，和工具的计数单位不同。_

**握手只协商能力。** MCP 客户端先发 `initialize`，双方交换协议版本、能力和实现信息。服务端声明 `capabilities.tools`，表示它支持工具。客户端成功初始化后发 `notifications/initialized`，然后在需要发现工具时调用标准方法 `tools/list`。这次实测的 `initialize` 响应里没有 `instructions`，也没有 Unreal 工具名。 [MCP 生命周期规范](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.html' | relative_url }}?v=4edd7bd7cf#only-lifecycle"
  style="height:602px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-lifecycle.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="lifecycle"
></iframe>

_点任意消息弹出实测 JSON 和规范原文。运行阶段会话一直保留，用完才关闭。握手与 tools/list 取自批量采集，find_actors 取自另一次协议探针会话。点线表示的关闭步骤来自 MCP 规范，本次没有记录。_

**工具名来自 `tools/list` 的响应。** UE 5.8 默认开启 **Enable Tool Search**（ 打开 **Edit → Editor Preferences → General → Model Context Protocol**，也可以在偏好设置里直接搜 `Tool Search`，关闭后会直接返回800+tools），所以我在 Inspector 里看到的是 `list_toolsets`、`describe_toolset` 和 `call_tool`。每项都有名称、说明和参数定义。实测中，`call_tool` 的描述明确引导客户端先用 `list_toolsets` 和 `describe_toolset` 找工具及其参数。关闭该设置时，UE 会通过同一个 `tools/list` 直接公布各工具的定义。 [MCP 工具规范](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [Epic 的 UE 5.8 文档](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor?application_version=5.8#tool-search)

Unreal 的业务工具由 Toolset Registry（工具集注册表）注册，编辑器在游戏线程串行执行工具调用。这是 Epic 的实现方式。 [Epic 的 UE 5.8 文档](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor?application_version=5.8)

下面是用实测记录做的离线 Inspector，点 **Connect** 开始。

- **看握手：** 在 **Protocol** 面板展开消息，最新的在上。
- **试调用：** 在 **Tools** 里选工具，选样例或填参数，点 **Execute Tool**。没有实测记录的参数只生成请求预览。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.html' | relative_url }}?v=4edd7bd7cf#only-discovery&tool=describe_toolset"
  style="height:596px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-discovery.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin allow-downloads"
  loading="lazy"
  title="discovery"
></iframe>

## 按任务看 Unreal MCP 能做什么 {#capability}

分类参考 [Ludus](https://ludusengine.com/) 的任务目录，逐项对照MCP本机工具清单；左侧数字是“有工具可用的子项 / 子项总数”。置灰表示没找到专用工具。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.html' | relative_url }}?v=4edd7bd7cf#only-capability"
  style="height:836px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-capability.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="capability"
></iframe>

_能力分类是对 2026 年 12 月 1 日工具快照的人工归纳。**Supported** 只说明有对应工具，不代表实际调通。点任务可展开工具名，再点工具名跳到下方目录。左上角按钮可切换中英文。_

## 工具目录按 Unreal 实际注册的 toolset 展开 {#catalog}

本机 UE 5.8.1 的实测快照包含 **52 个 toolset、830 个工具集内工具**，另有 `tools/list` 公布的 **3 个顶层工具**。左侧按完整名称的第一段折叠命名空间，展开后可选具体 toolset。右侧标题保留 Unreal 返回的完整名称，调用时也使用该名称。例如 `EditorToolset` 下有 `EditorAppToolset` 和 `LogsToolset`，`editor_toolset` 下的 `ActorTools` 完整名称是 `editor_toolset.toolsets.actor.ActorTools`。点工具可看原始描述、参数和输入定义。搜索会匹配工具名、toolset 名、描述和参数名。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.html' | relative_url }}?v=4edd7bd7cf#only-catalog"
  style="height:587px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-catalog.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="catalog"
></iframe>

_分类直接来自 Unreal MCP。打开目录即可浏览，实测响应和调用演示见上面的 Inspector。_

## 实战例子：让客户端找到太阳，把它压低 {#example}

**我们想做什么。** 只给 Claude Code 一句话，让它在 Unreal 里完成一次“改灯、看效果、改回去”，借此看清 Agent 和 Unreal MCP 之间每一步传了什么。

> 把当前关卡里的太阳（方向光）压低到接近日落，截一张视口图看效果，然后恢复原来的值。不要保存关卡。最后用两三句话告诉我结果。

下面是 2026 年 12 月 2 日在临时空关卡里的实际记录，共 27 步。中间加了一个记录代理抓取消息，只放行发现、查灯、读写变换和截图。

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.html' | relative_url }}?v=4edd7bd7cf#only-example"
  style="height:524px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-example.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="example"
></iframe>

_上排 6 个阶段，下一行是阶段内的步骤，按编号 1–27 的时间顺序发生；‹ › 逐步翻看。改之前的图是当天早先用同一相机位置截的，日落图来自本次会话。长内容已节选。_

**注意：** 模型改和恢复时都只传了 `rotation`，灯的位置从 `(0, 0, 400)` 被清成了 `(0, 0, 0)`；它靠读回发现并用完整变换改了回来。改任何一项都应传完整变换，改完再读一次。

<script src="{{ '/assets/js/zh-nav.js' | relative_url }}"></script>
