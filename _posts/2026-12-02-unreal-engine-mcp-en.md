---
layout: post
title: "The Illustrated Unreal Engine MCP"
date: 2026-12-02 12:00:00 +0000
description: "Unreal MCP is an MCP server that runs inside the Unreal Editor process. It exposes editor operations as tools that a client can query and call."
tags: [unreal-engine, mcp, agent]
categories: illustrations
lang: en
canonical_id: unreal-engine-mcp
permalink: /en/unreal-engine-mcp/
alternate: /zh/unreal-engine-mcp/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/posts/unreal-engine-mcp/cover.png
summary: "Hands-on with the MCP server in UE 5.8.1: the handshake, three entry points, 830 tools, and a full trace of an agent changing a light and putting it back."
card_tags: ["Unreal Engine", "MCP", "Agent"]
---

<p class="post-lang-switch"><a href="{{ '/zh/unreal-engine-mcp/' | relative_url }}">中文版</a></p>

<script src="{{ '/assets/js/figure-frames.js' | relative_url }}"></script>

**What UE MCP is.** Unreal MCP is a Model Context Protocol (MCP) server that runs inside the Unreal Editor process. It exposes editor operations as tools that a client can query and call.

**How we tested it.** We tested on December 1, 2026, on macOS with Unreal Engine 5.8.1, in a scratch project with **Unreal MCP** and **All Toolsets** enabled. We used [MCP Inspector](https://github.com/modelcontextprotocol/inspector) to look at the tool list, the toolset catalog and the current level, a local protocol probe to read lights, assets and Blueprints, and a Python script to record each tool's response in bulk. The capability overview was sorted by hand from tool names and descriptions; not every item was tested.

## After the handshake, the client finds Unreal's three entry points with tools/list {#discovery}

The test project `IllustratedMCP` has **Unreal MCP** and **All Toolsets** enabled. Inspector connects to `http://127.0.0.1:8000/mcp` over Streamable HTTP, and the Protocol panel shows the session using version `2025-11-25` of the MCP protocol. Once connected, the Tools tab lists `list_toolsets`, `describe_toolset` and `call_tool`. Running `list_toolsets` returns the toolset catalog.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.en.html' | relative_url }}?v=eb5b9761bb#only-counts"
  style="height:160px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-counts.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="counts"
></iframe>

_Measured on December 1, 2026. From left to right: the number of top-level interfaces, the number of toolsets, and the total number of tools inside the toolsets. A toolset is a group, so it is not counted in the same unit as a tool._

**The handshake only negotiates capabilities.** An MCP client first sends `initialize`, and the two sides exchange protocol version, capabilities and implementation details. The server declares `capabilities.tools` to say that it supports tools. After a successful initialization the client sends `notifications/initialized`, and then calls the standard method `tools/list` when it needs to discover tools. In this test, the `initialize` response contained no `instructions` and no Unreal tool names. [MCP lifecycle specification](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.en.html' | relative_url }}?v=eb5b9761bb#only-lifecycle"
  style="height:602px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-lifecycle.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="lifecycle"
></iframe>

_Click any message to see the recorded JSON and the text of the spec. During the operation phase the session stays open; it is closed only when the work is done. The handshake and tools/list come from the bulk capture, and find_actors from a separate protocol-probe session. The dotted closing step comes from the MCP spec and was not recorded in this test._

**Tool names come from the `tools/list` response.** UE 5.8 turns on **Enable Tool Search** by default (open **Edit → Editor Preferences → General → Model Context Protocol**, or search for `Tool Search` in the preferences; with it off, the server returns all 800+ tools directly), so what I saw in Inspector was `list_toolsets`, `describe_toolset` and `call_tool`. Each one has a name, a description and a parameter definition. In the test, the description of `call_tool` explicitly tells the client to use `list_toolsets` and `describe_toolset` first to find tools and their parameters. With the setting off, UE publishes every tool's definition directly through the same `tools/list`. [MCP tools specification](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) · [Epic's UE 5.8 documentation](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor?application_version=5.8#tool-search)

Unreal's working tools are registered by the Toolset Registry, and the editor runs tool calls one at a time on the game thread. This is how Epic implements it. [Epic's UE 5.8 documentation](https://dev.epicgames.com/documentation/unreal-engine/unreal-mcp-in-unreal-editor?application_version=5.8)

Below is an offline Inspector built from the recorded test data. Click **Connect** to start.

- **See the handshake:** expand messages in the **Protocol** panel; the newest is on top.
- **Try a call:** pick a tool under **Tools**, choose a sample or fill in parameters, and click **Execute Tool**. Parameters with no recorded response only produce a request preview.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.en.html' | relative_url }}?v=eb5b9761bb#only-discovery&tool=describe_toolset"
  style="height:596px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-discovery.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin allow-downloads"
  loading="lazy"
  title="discovery"
></iframe>

## What Unreal MCP can do, task by task {#capability}

The categories follow the task catalog from [Ludus](https://ludusengine.com/), checked item by item against the local MCP tool list. The number on the left is "subtasks with a usable tool / total subtasks". Greyed-out items have no dedicated tool that we could find.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.en.html' | relative_url }}?v=eb5b9761bb#only-capability"
  style="height:836px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-capability.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="capability"
></iframe>

_The capability categories are a manual summary of the tool snapshot from December 1, 2026. **Supported** only means a matching tool exists, not that it was actually called successfully. Click a task to expand its tool names, then click a tool name to jump to the catalog below. The button in the top-left corner switches between Chinese and English._

## The tool catalog, by the toolsets Unreal actually registers {#catalog}

The snapshot measured on the local UE 5.8.1 contains **52 toolsets holding 830 tools**, plus the **3 top-level tools** published by `tools/list`. The left side folds namespaces by the first segment of the full name; expand one to pick a specific toolset. The heading on the right keeps the full name Unreal returns, which is also the name you use when calling. For example, `EditorToolset` contains `EditorAppToolset` and `LogsToolset`, and the full name of `ActorTools` under `editor_toolset` is `editor_toolset.toolsets.actor.ActorTools`. Click a tool to see its raw description, parameters and input schema. Search matches tool names, toolset names, descriptions and parameter names.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.en.html' | relative_url }}?v=eb5b9761bb#only-catalog"
  style="height:587px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-catalog.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="catalog"
></iframe>

_The categories come straight from Unreal MCP. Open the catalog to browse it; the recorded responses and call demos are in the Inspector above._

## Worked example: have the client find the sun and lower it {#example}

**What we wanted to do.** Give Claude Code a single sentence and have it do one round of "change the light, check the result, change it back" in Unreal, so we can see exactly what passes between the agent and Unreal MCP at each step.

> Lower the sun (the directional light) in the current level to near sunset, take a viewport screenshot to check the result, then restore the original values. Don't save the level. Finish by telling me the result in two or three sentences.

Below is the actual record from December 2, 2026, in a scratch empty level: 27 steps in total. A logging proxy sat in the middle to capture the messages, and it only allowed discovery, light lookup, transform reads and writes, and screenshots.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/unreal-engine-mcp.en.html' | relative_url }}?v=eb5b9761bb#only-example"
  style="height:524px;background-image:url('{{ '/assets/img/posts/unreal-engine-mcp/fig-example.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="example"
></iframe>

_The top row shows the 6 phases and the row below shows the steps within each phase, which happen in time order as numbered 1–27; use ‹ › to step through them. The "before" image was taken earlier the same day from the same camera position; the sunset image comes from this session. Long content is excerpted._

**Note:** when changing the light and when restoring it, the model passed only `rotation`, and the light's location was reset from `(0, 0, 400)` to `(0, 0, 0)`. It caught this by reading the values back and fixed it with a full transform. Whatever you change, pass the full transform, and read it back afterwards.
