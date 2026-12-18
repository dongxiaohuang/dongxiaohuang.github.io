// Chinese labels for the illustrated-essay figure pages (assets/figures/{kv-cache,prefix-caching,vllm,batch-api}.html),
// injected by figure-frames.js into the figures of /zh/ posts. The figure pages are byte copies of the Obsidian
// originals (bin/essay-status checks them), so the translation is applied at runtime instead of in the files.
// Each text node, title and placeholder whose trimmed text matches a key exactly is replaced; sentences that the
// figures split around a <b>number</b> are translated piece by piece so the pieces still read in order.
// Example prompts and tokens ("You are helpful .", "I love eating", "The cache stores …") stay in English:
// the Chinese article quotes them.
(function () {
  // Other figure pages (unreal-engine-mcp.html) carry their own Chinese and quote recorded English data.
  if (!/\/(kv-cache|prefix-caching|vllm|batch-api)\.html$/.test(location.pathname)) return;
  var ZH = {
    // Stepper controls
    "▶ Replay": "▶ 重播",
    "⏸ Pause": "⏸ 暂停",
    "▶ Resume": "▶ 继续",
    "Next step": "下一步",
    "Prev step": "上一步",
    "↺ Reset": "↺ 重置",
    Reset: "重置",
    "Reset (all same)": "重置（全部相同）",

    // kv-cache
    "(illustrative numbers)": "（演示数值）",
    "(same size as embedding)": "（与嵌入向量同维）",
    "+ residual": "+ 残差",
    "128 tokens merged into 1; keeps only the gist": "128 个 token 合成 1 条，只留大意",
    "3 tokens at once (parallel)": "3 个 token 同时进入（并行）",
    "4 tokens merged into 1; an indexer picks only the relevant entries": "4 个 token 合成 1 条，由索引器只挑相关条目",
    "All 3 tokens enter the decoder at the same time (parallel). Mask: each token sees only itself and the tokens to its left.":
      "3 个 token 同时进入解码器（并行）。掩码：每个 token 只看得到自己和左边的 token。",
    "All identical": "全部相同",
    "Attention mask": "注意力掩码",
    "Cache hit": "缓存命中",
    "Cache hit is cheaper than miss by (×)": "命中比未命中便宜（倍）",
    "Concat heads · W_O": "拼接各头 · W_O",
    "Concurrent users": "并发用户",
    "Context length": "上下文长度",
    DECODER: "解码器",
    "DECODER × N": "解码器 × N",
    Decoder: "解码器",
    "Decoder ⋮": "解码器 ⋮",
    Documents: "文档",
    "Each token becomes a vector x: its embedding (in later layers: the previous layer’s output).":
      "每个 token 变成一个向量 x：它的嵌入向量（往后的层里是上一层的输出）。",
    Embedding: "嵌入",
    "Every token’s K and V are written into the KV Cache.": "每个 token 的 K 和 V 都写进 KV Cache。",
    "Feed-Forward": "前馈",
    "Feed-Forward Network": "前馈网络",
    "GPU memory (illustrative: 100 units)": "显存（演示：100 格）",
    "Haiku 5.5 (≤100K tokens)": "Haiku 5.5（≤100K token）",
    History: "历史",
    Hit: "命中",
    Input: "输入",
    "Input (prompt)": "输入（提示词）",
    "K (Key)": "K（键）",
    "K and V are needed again at every later step → store them (KV Cache)": "K 和 V 之后每一步都要再用 → 存起来（KV Cache）",
    "K, V computed": "计算的 K、V",
    "KV Cache (does not fit)": "KV Cache（放不下）",
    Key: "键",
    Keys: "键",
    "Large language model": "大语言模型",
    "Masked Self-Attention": "掩码自注意力",
    "Masked self-attention + feed-forward": "掩码自注意力 + 前馈",
    "Model weights (fixed)": "模型权重（固定）",
    "OOM: out of GPU memory": "OOM：显存不足",
    Output: "输出",
    "Output (response)": "输出（回答）",
    "Output ÷ Input (×)": "输出 ÷ 输入（倍）",
    Queries: "查询",
    Query: "查询",
    Question: "问题",
    "✎ Question": "✎ 问题",
    "Request A (cached)": "请求 A（已缓存）",
    "Request B (click a block to toggle “changed”)": "请求 B（点方块切换“已改动”）",
    "Score q₃·kᵢ": "打分 q₃·kᵢ",
    "Self-Attention: paths exchange information here": "自注意力：各位置在这里交换信息",
    "Start from the tokens.": "从 token 开始。",
    "Sum → z₃": "求和 → z₃",
    "System prompt": "系统提示词",
    "The last position produces the first output token. Prefill is done.": "最后一个位置产出第一个输出 token。Prefill 结束。",
    "The prompt arrives: 3 tokens, all known in advance.": "提示词到达：3 个 token，事先全部已知。",
    "Three learned weight matrices W_Q, W_K, W_V. They are fixed at inference and shared by every token.":
      "三个训练好的权重矩阵 W_Q、W_K、W_V。推理时固定不变，所有 token 共用。",
    Timestamp: "时间戳",
    "✎ Timestamp": "✎ 时间戳",
    "Timestamp first": "时间戳在前",
    "Timestamp last": "时间戳在后",
    Tools: "工具",
    "Total K, V computed over 3 steps:": "3 步共计算 K、V：",
    "V (Value)": "V（值）",
    "V4 Flash (peak)": "V4 Flash（高峰）",
    "V4 Pro (peak)": "V4 Pro（高峰）",
    Value: "值",
    Values: "值",
    // On a phone, two lines like the English label there, which leaves room for the ×0.13 multiplier beside it.
    "Weights × Value": "权重 ×\n值",
    "attention output": "注意力输出",
    "big matrix multiplies · compute-bound": "大矩阵乘法 · 受限于算力",
    "blocks · Miss": "块 · 未命中",
    "blocks · Relative cost": "块 · 相对成本",
    cached: "已缓存",
    "current token only": "只有当前 token",
    "discarded after use ✕": "用完即丢 ✕",
    "every input token:": "每个输入 token：",
    "every output token: about": "每个输出 token：约",
    price: "价格",
    "k = x · W_K — the label other tokens use to find this one.": "k = x · W_K：别的 token 靠它找到这一个",
    "k and v are kept in the KV Cache. q is used for this step’s attention, then thrown away.":
      "k 和 v 留在 KV Cache 里。q 只用于这一步的注意力，用完就丢。",
    "kept in KV Cache ✓": "留在 KV Cache ✓",
    "last position only": "只取最后一个位置",
    "last-layer vector": "最后一层的向量",
    "linear: d → vocab size": "线性层：d → 词表大小",
    "looks left only": "只看左边",
    "moves all weights + KV": "搬运全部权重 + KV",
    new: "新",
    "one entry per token, thickest entries": "每个 token 一条，条目最粗",
    "one score per vocabulary word": "词表里每个词一个分数",
    "per-position MLP": "逐位置 MLP",
    "pick: greedy / temperature / top-p": "选词：贪心 / 温度 / top-p",
    probability: "概率",
    "q = x · W_Q — the question this token asks.": "q = x · W_Q：这个 token 提出的问题",
    "reads the prompt": "读提示词",
    "row = asking token · column = token it may look at": "行 = 提问的 token · 列 = 它能看的 token",
    "thinner entries, still one per token": "条目更细，仍是每个 token 一条",
    "time →": "时间 →",
    tokens: "token",
    "tokens (every step recomputes all previous tokens)": "token（每步都重算之前所有 token）",
    "tokens (only new tokens)": "token（只算新 token）",
    "v = x · W_V — the content this token offers.": "v = x · W_V：这个 token 提供的内容",
    "write K, V ▶": "写入 K、V ▶",
    "write “.”": "写出“.”",
    "write “apples”": "写出“apples”",
    "write “fresh”": "写出“fresh”",
    "× N layers": "× N 层",
    "× N layers · the same weights in both phases": "× N 层 · 两个阶段用同一套权重",

    "Attention mask (new token)": "注意力掩码（新 token）",
    "it may look at every token so far": "它能看到目前为止的每个 token",
    "✎ System prompt": "✎ 系统提示词",
    "Decode: only the newest token goes in. One token per step.": "Decode：只有最新的 token 进入。每步一个 token。",
    "It appends its own K and V, and outputs the next token. Repeat.": "它追加自己的 K 和 V，输出下一个 token。如此重复。",
    "It reads the cached K and V instead of recomputing them.": "它读取缓存的 K 和 V，不再重新计算。",
    "KV uses": "KV 占用",
    "◀ read K, V": "◀ 读取 K、V",

    // prefix-caching
    "+ New request": "+ 新请求",
    "Decode: one token per step, exactly as without caching.": "Decode：每步一个 token，和没有缓存时完全一样。",
    "The new full blocks get registered under their hashes, so the next turn can hit them. Blocks in use are pinned; idle ones become LRU candidates.":
      "新的整块按哈希登记，下一轮就能命中。正在用的块会被钉住，闲置的成为 LRU 淘汰候选。",
    "Request 1 has no breakpoint, so nothing is written and request 2 has nothing to hit.": "请求 1 没有断点，什么也没写入，请求 2 也就无从命中。",
    "No checkpoint inside the shared prefix reaches the minimum cacheable length.": "共享前缀里没有一个检查点达到最短可缓存长度。",
    "Request 1 wrote the cache, but request 2 has no breakpoint at a written position, so it misses. A shared prefix is not automatically a cached prefix.":
      "请求 1 写了缓存，但请求 2 在写入的位置上没有断点，所以未命中。共享前缀不等于已缓存的前缀。",
    "Request 1 has no breakpoint, so nothing was written.": "请求 1 没有断点，什么也没写入。",
    "it has its own explicit breakpoint here": "它自己在这里有显式断点",
    "its implicit breakpoint is here (end of its latest message)": "它的隐式断点在这里（最新一条消息的末尾）",
    "implicit lookup: end of the initial developer block": "隐式查找：开头 developer 块的末尾",
    "implicit lookup: end of an earlier message": "隐式查找：更早消息的末尾",
    "a lookup position": "查找位置",
    "its explicit breakpoint": "它的显式断点",
    "valid, but a later one is used": "有效，但用的是更靠后的那个",
    skipped: "跳过",
    "Lookup rules · earlier models": "查找规则 · 早期模型",
    "Customer tokens": "可见 token",
    "round down": "向下取整",
    "to a multiple of 128 →": "到 128 的倍数 →",
    "Earlier models have no manual breakpoints": "早期模型没有手动断点",
    "Checkpoint spacing": "检查点间隔",
    "Spacing used by the official simulator (illustrative)": "官方模拟器用的间隔（演示）",
    "The guide gives GPT-5.5 a breakpoint every 2,048 tokens": "指南里 GPT-5.5 每 2,048 个 token 一个断点",
    "Illustrative, finer spacing": "演示用的更细间隔",
    "Implicit breakpoint: placed at the end of the latest eligible message (here the last user message). When request 2 looks up the cache it also checks earlier message endings, shown as dotted lines. Drag ⋮ to resize a block.":
      "隐式断点：放在最新一条可用消息的末尾（这里是最后一条用户消息）。请求 2 查缓存时还会查更早消息的末尾，用虚线表示。拖动 ⋮ 调整块的长度。",
    "Breakpoint limit reached": "断点数已达上限",
    "Drag to move the explicit breakpoint, or click to remove it": "拖动可移动显式断点，点击可移除",
    "Drag to resize": "拖动调整长度",
    "developer block, midpoint": "developer 块中点",
    "developer block, end": "developer 块末尾",
    "user message, midpoint": "用户消息中点",
    "user message, end": "用户消息末尾",
    ", it also looks up: its own implicit breakpoint (end of its latest message), up to 20 earlier message endings, and the end of the initial developer block.":
      "，它还会查：自己的隐式断点（最新一条消息的末尾）、最多 20 个更早消息的末尾，以及开头 developer 块的末尾。",
    ", tokens of block i )": "，第 i 块的 token )",
    "1 token's KV each": "各存 1 token 的 KV",
    "10,000 tokens ≈ 625 blocks · stored once": "10,000 token ≈ 625 块 · 只存一份",
    "10,000 tokens: cache hit": "10,000 token：缓存命中",
    "10,050 ÷ 16 = 628 full blocks + 2 leftover tokens. Hash chain h₁ … h₆₂₈ (the 2 leftover tokens form no full block).":
      "10,050 ÷ 16 = 628 个整块 + 剩 2 个 token。哈希链 h₁ … h₆₂₈（剩下的 2 个 token 凑不成整块）。",
    ": a request looks up its own first 2 and its latest 50 explicit breakpoints.": "：请求会查自己最前面 2 个和最近 50 个显式断点。",
    "Among the positions that match, the longest one is used. A position must be at least 1,024 visible tokens in.":
      "满足条件的位置里取最长的一个。位置至少要在第 1,024 个可见 token 之后。",
    "Blocks reused:": "复用的块：",
    "Cached input": "缓存输入",
    "Caching mode": "缓存模式",
    "Change one token in block 2": "改动第 2 块里的一个 token",
    "Click a token to change it (click again to undo)": "点一个 token 改动它（再点撤销）",
    "Context history": "上下文历史",
    "D (new): You are helpful . Fix that": "D（新）：You are helpful . Fix that",
    "Earlier models": "早期模型",
    "Evict LRU leaf": "淘汰 LRU 叶子",
    Explicit: "显式",
    "Explicit breakpoints": "显式断点",
    "Follow-up": "追问",
    HIT: "命中",
    MISS: "未命中",
    "Hidden system": "隐藏的系统提示",
    "Hidden tokens": "隐藏 token",
    "Hit check · request 1 wrote these positions; request 2 reads one only if both tests pass":
      "命中检查 · 请求 1 写入了这些位置；两项检查都通过，请求 2 才会读",
    "Illustrative model: prefill speed 5,000 tokens/s, cache-hit input priced at 1/10.":
      "演示模型：Prefill 速度 5,000 token/s，命中的输入按 1/10 计价。",
    "Illustrative numbers and positions. Field names follow the official guide (Responses API); this is a re-implementation, not the official simulator.":
      "数值和位置为演示。字段名沿用官方指南（Responses API）；这是复刻，不是官方模拟器。",
    "Input cost": "输入成本",
    "Input tokens (including illustrative hidden tokens)": "输入 token（含演示用的隐藏 token）",
    "KV stored per edge": "每条边存的 KV",
    "Last matched breakpoint": "最后命中的断点",
    "Look up the longest cached prefix": "查找最长的已缓存前缀",
    "Lookup rules · GPT-5.6+ (from the official guide)": "查找规则 · GPT-5.6+（据官方指南）",
    "Minimum cacheable length (varies by model)": "最短可缓存长度（因模型而异）",
    "Model generation": "模型代际",
    "New request D: edge 1 matches in full. On the edge “Fix this”, only “Fix” matches: “this” ≠ “that”.":
      "新请求 D：第 1 条边完全匹配。在“Fix this”这条边上只有“Fix”匹配：“this” ≠ “that”。",
    "Nothing else is searched (my reading: the guide lists only these lookup positions). A shared prefix that ends between them is not read.":
      "别的位置都不查（我的理解：指南只列了这些查找位置）。共享前缀若结束在它们之间，就读不到。",
    "Pick a prompt length, then drag the hit rate": "选一个提示词长度，再拖动命中率",
    Position: "位置",
    "Prefill only the new tail": "只对新的尾部做 Prefill",
    "Prefill runs only on the remaining 50 tokens. Their attention reads the 10,000 cached K,V as if just computed.":
      "Prefill 只跑剩下的 50 个 token。它们的注意力读那 10,000 个缓存的 K、V，就像刚算出来一样。",
    "Prefill tokens computed so far:": "至此 Prefill 计算的 token：",
    "Prompt length:": "提示词长度：",
    "Prompt text → 10,050 tokens.": "提示词文本 → 10,050 个 token。",
    "R1: nothing is cached yet, every block goes through Prefill. (Each request resends the whole conversation; numbers are token counts.)":
      "R1：还什么都没缓存，每一块都要过 Prefill。（每次请求都重发整段对话；数字是 token 数。）",
    "R2: System, Tools and Q1 are identical to R1. Only A1 and Q2 are new.": "R2：系统、工具和 Q1 与 R1 完全相同，只有 A1 和 Q2 是新的。",
    "R3: same again, only the tail is new. The shared prefix keeps growing.": "R3：同样只有尾部是新的。共享前缀越来越长。",
    "Radix tree: a run of tokens with no branching becomes ONE edge. 5 edges, each stores the KV of its tokens.":
      "基数树：一串没有分叉的 token 合成一条边。5 条边，每条存自己那些 token 的 KV。",
    "Register new blocks": "登记新块",
    Reply: "回复",
    "Reported cached tokens": "报告的缓存 token",
    "Request 1 · Response usage": "请求 1 · 响应 usage",
    "Request 1 · Responses API request": "请求 1 · Responses API 请求",
    "Request 2 · Response usage": "请求 2 · 响应 usage",
    "Request 2 · Responses API request": "请求 2 · Responses API 请求",
    "Request 2 looks up these positions right now": "请求 2 此刻查这些位置",
    "Request 2 reads the cache up to 15,000; everything after it is ordinary input, and 3,000 tokens are written for next time.":
      "请求 2 读缓存读到 15,000；之后都是普通输入，另有 3,000 个 token 写入缓存留给下次。",
    "Request A (already cached)": "请求 A（已缓存）",
    "Request B (click a token to change it)": "请求 B（点 token 改动它）",
    "Request parameters and response usage": "请求参数与响应 usage",
    "Reusable K,V:": "可复用的 K、V：",
    "Split into blocks + hash chain": "切块 + 哈希链",
    "Stored with sharing:": "共享时存储：",
    System: "系统",
    "System prompt + Tools": "系统提示词 + 工具",
    "Test 1 · same content up to here?": "检查 1 · 到这里为止内容相同？",
    "Test 2 · does request 2 look here?": "检查 2 · 请求 2 会查这里？",
    "The edge is split in two: “Fix” stays shared; “this” and “that” become two branches. Only “that” needs Prefill.":
      "这条边劈成两半：“Fix”仍然共享；“this”和“that”成了两个分支。只有“that”需要 Prefill。",
    "Three requests start with the same tokens (You are helpful .). A plain prefix tree (trie): one node per token, 11 nodes, each holds the KV of one token.":
      "三个请求开头的 token 相同（You are helpful .）。普通前缀树（trie）：每个 token 一个节点，共 11 个节点，每个存 1 个 token 的 KV。",
    "Time to first token": "首 token 时间",
    Tokenize: "分词",
    "Uncached input": "未缓存输入",
    User: "用户",
    "User history": "用户历史",
    "Walk h₁, h₂, … in the cache table: h₁ … h₆₂₅ are found, h₆₂₆ is not. Hit = 625 blocks = 10,000 tokens.":
      "在缓存表里依次查 h₁、h₂、…：h₁ … h₆₂₅ 都找到，h₆₂₆ 没有。命中 = 625 块 = 10,000 token。",
    "With Implicit on": "开启隐式时",
    "With prefix cache": "有前缀缓存",
    "Without prefix cache": "无前缀缓存",
    "Drag to resize developer content": "拖动调整 developer 内容长度",
    "Drag to resize tools content": "拖动调整工具内容长度",
    "Drag to resize user content": "拖动调整用户内容长度",
    "Drag to resize user history content": "拖动调整用户历史长度",
    "Implicit breakpoint: end of the latest message": "隐式断点：最新一条消息的末尾",
    "Implicit breakpoint: end of the latest message · read by request 2": "隐式断点：最新一条消息的末尾 · 请求 2 读取",
    "Lookup candidate: end of the earlier user message": "查找候选：更早那条用户消息的末尾",
    "Lookup candidate: end of the initial developer block": "查找候选：开头 developer 块的末尾",
    "The system places a breakpoint at the end of the latest user message": "系统在最新一条用户消息末尾放断点",
    "You place breakpoints yourself": "你自己放断点",
    blocks: "块",
    "blocks · without sharing:": "块 · 不共享时：",
    "cache hit": "缓存命中",
    computed: "已计算",
    "computed: “that”": "计算：“that”",
    "end of an earlier message": "更早消息的末尾",
    "end of the initial developer block": "开头 developer 块的末尾",
    "hidden · illustrative": "隐藏 · 演示",
    "implicit breakpoint": "隐式断点",
    "its implicit breakpoint (end of its latest message)": "它的隐式断点（最新一条消息的末尾）",
    "lookup candidate": "查找候选",
    "not cached": "未缓存",
    "partial block": "不满的块",
    read: "读取",
    recompute: "重算",
    reuse: "复用",
    root: "根",
    "written, not read": "写入，未读取",
    "· shared-prefix hit rate:": "· 共享前缀命中率：",
    "◀ read from cache": "◀ 从缓存读",
    "✓ Implicit": "✓ 隐式",
    "✓ request 2 looks up here (implicit lookup: end of an earlier message)": "✓ 请求 2 会查这里（隐式查找：更早消息的末尾）",
    "✓ the content before it is identical (the requests share their first 15,000 tokens)":
      "✓ 它之前的内容完全相同（两个请求前 15,000 个 token 一致）",

    // vllm
    "(GPU runs the model, samples) →": "（GPU 跑模型、采样）→",
    "(append tokens, check stop, free blocks)": "（追加 token、检查停止、释放块）",
    "(who runs, how many tokens each) →": "（谁跑、各算几个 token）→",
    "/ 8 · each block = 4 token slots here (a real block holds 16)": "/ 8 · 这里每块 = 4 个 token 槽（真实的块装 16 个）",
    "96.3% real tokens": "96.3% 是真实 token",
    "A and B continue and take 5 blocks each. 2 free.": "A 和 B 继续，各占 5 块。剩 2 块空闲。",
    "A and B sit down": "A、B 入座",
    "A decodes 2 more tokens. They fill the empty slots of its last block (logical 1, physical 1): nothing new is allocated.":
      "A 再解码 2 个 token，填进它最后一块的空槽（逻辑块 1，物理块 1）：不分配新块。",
    "A finishes": "A 结束",
    "A finishes (EOS): its 5 blocks go back to the pool. 7 free.": "A 结束（EOS）：它的 5 块还回池子。7 块空闲。",
    "A leaves, E sits, B stays": "A 离开，E 入座，B 留下",
    "A finishes. Its 3 blocks go back to the free pool at once (dashed), ready for the next request. B keeps its blocks.":
      "A 结束。它的 3 块立刻还回空闲池（虚线），留给下一个请求。B 保留自己的块。",
    "Say hi": "打招呼",
    "Write essay": "写长文",
    "Weather?": "查天气",
    "Say OK": "回一声好",
    "A needs a 9th slot but its last block is full. Exactly ONE new block is allocated: logical block 2 → physical block 3 (a new arrow).":
      "A 需要第 9 个槽，但最后一块已满。只分配一个新块：逻辑块 2 → 物理块 3（多一条箭头）。",
    "A · Say hi": "A · 打招呼",
    "B · Write essay": "B · 写长文",
    "C · Weather?": "C · 查天气",
    "D · Summarize": "D · 写摘要",
    "E · Translate": "E · 翻译",
    "F · Say OK": "F · 回一声好",
    "API server": "API 服务器",
    "All 6 done at step": "6 个全部完成于第",
    "· batch utilization": "步 · batch 利用率",
    "Average real length (prompt + output)": "平均真实长度（提示词 + 输出）",
    "Batch full (4 of 4)": "batch 已满（4/4）",
    "Batch size = 4. A–D sit down; E and F wait. Each colored cell = one decode step (one token). A needs 3 steps, B needs 8.":
      "batch size = 4。A–D 入座；E、F 等待。每个色格 = 一个解码步（一个 token）。A 要 3 步，B 要 8 步。",
    "C is re-admitted. Its prompt and the tokens it had produced are prefilled again (recompute preemption). Back to full speed.":
      "C 重新入场。它的提示词和已生成的 token 重新 Prefill（重算式抢占）。恢复满速。",
    "C leaves, F sits": "C 离开，F 入座",
    "Concurrent requests that fit in 12 GB of KV Cache (0.8 MB per token) ·": "12 GB KV Cache（每 token 0.8 MB）能装下的并发请求 · 多出",
    more: "",
    "Continuous batching — refill a row the moment it frees": "连续批处理：一行空出来立刻补上",
    "Decode step": "解码步",
    "Decoding: every request fills its last block and grabs a new one. The pool is empty (0 free).":
      "解码中：每个请求填满最后一块，再拿一块新的。池子空了（0 块空闲）。",
    "E enters (continuous only)": "E 进入（仅连续批处理）",
    "F enters (continuous only)": "F 进入（仅连续批处理）",
    "E waits": "E 等待",
    "F waits": "F 等待",
    "Earlier systems: pre-allocate the maximum length": "早期系统：按最大长度预分配",
    "Every step():": "每次 step()：",
    Forward: "前向计算",
    "Free blocks:": "空闲块：",
    "GPU memory": "显存",
    "HTTP in / out": "HTTP 进 / 出",
    "Inside the KV Cache region: how much holds real tokens? (paper, Figure 2)": "KV Cache 区域里，多少装的是真实 token？（论文图 2）",
    "KV block pool (12 blocks)": "KV 块池（12 块）",
    "KV cache manager": "KV Cache 管理器",
    "Model weights · 26 GB (65%)": "模型权重 · 26 GB（65%）",
    "New prompt prefilled in": "新提示词的 Prefill 分",
    "step · the 3 decoders still get a token": "步完成 · 3 个解码中的请求",
    "steps · the 3 decoders still get a token": "步完成 · 3 个解码中的请求",
    "every step": "每一步",
    "Next step all three need another block, but 0 are free → preempt C (the latest arrival): free its 4 blocks and push it back to waiting.":
      "下一步三个请求都要再拿一块，但 0 块空闲 → 抢占 C（最晚到的）：释放它的 4 块，把它推回 waiting。",
    "One A100 40GB GPU serving a 13B-parameter model (FP16) — paper’s example": "一张 A100 40GB 跑 13B 参数模型（FP16），论文的例子",
    Other: "其他",
    "Parallel sampling: two samples (S1, S2) of one prompt. Both block tables point at the SAME physical blocks — the prompt’s K,V are stored once. Each block keeps a reference count.":
      "并行采样：同一提示词的两个样本（S1、S2）。两张块表指向同一批物理块，提示词的 K、V 只存一份。每块记一个引用计数。",
    "Physical blocks (token count shown inside, ref = how many tables point here)": "物理块（格内是 token 数，ref = 有几张表指向它）",
    Postprocess: "后处理",
    Queue: "队列",
    "Request A arrives with a 6-token prompt. It sees two logical blocks, 0 and 1, side by side. The block table (the arrows) maps them to physical blocks 7 and 1. Only 2 blocks are allocated, not room for the 2048-token maximum.":
      "请求 A 带着 6 个 token 的提示词到达。它看到两个并排的逻辑块 0 和 1。块表（箭头）把它们映射到物理块 7 和 1。只分配 2 块，而不是预留 2048 token 的最大长度。",
    "Request A sees": "请求 A 看到",
    "Request B sees": "请求 B 看到",
    "Request B arrives with 5 tokens and gets physical blocks 4 and 6. Both requests see a tidy row of blocks; in GPU memory A and B are interleaved. Nobody needs a contiguous region.":
      "请求 B 带 5 个 token 到达，拿到物理块 4 和 6。两个请求看到的都是整齐的一排块；在显存里 A 和 B 交错摆放。谁都不需要一段连续空间。",
    "Reserve 2048 tokens each": "每个预留 2048 token",
    "S1 wants to write its next token into block P1, but P1 is shared (ref = 2). Copy-on-write: copy P1 into a new block P2, point S1 at it, write there. P1’s ref drops to 1.":
      "S1 想把下一个 token 写进块 P1，但 P1 是共享的（ref = 2）。写时复制：把 P1 复制成新块 P2，让 S1 指向它，再写进去。P1 的 ref 降到 1。",
    "S2 writes into P1. Its ref is now 1, so S2 is the only user: write in place, no copy. Only the one block that diverged was ever duplicated.":
      "S2 写进 P1。它的 ref 已是 1，S2 是唯一用户：原地写，不复制。只有分叉的那一块被复制过。",
    "Same 6 requests. Static: 12 steps · 58% busy. Continuous: 8 steps · 88% busy. Pink-gray = GPU sitting idle.":
      "同样 6 个请求。静态：12 步 · 58% 忙碌。连续：8 步 · 88% 忙碌。粉灰 = GPU 闲着。",
    "Sample S1 · block table": "样本 S1 · 块表",
    "Sample S2 · block table": "样本 S2 · 块表",
    Schedule: "调度",
    Scheduler: "调度器",
    "Short ones leave · B stays through step 8": "短的先走 · B 一直留到第 8 步",
    "Static batching — wait for the whole batch": "静态批处理：等整批结束",
    "Static’s batch finally ends": "静态的这一批终于结束",
    'Step 1. A ("Say hi", 3 steps) and B ("Write essay", 8 steps) arrive and take two rows of the batch. Two rows are still empty.':
      "第 1 步：A（打招呼，3 步）和 B（写长文，8 步）到达，占了 batch 的两行。还有两行空着。",
    "Step 1: admit A, B, C (prefill). Each needs 3 blocks → 9 used, 3 free.": "第 1 步：接纳 A、B、C（Prefill）。各要 3 块 → 用了 9 块，剩 3 块。",
    'Step 2. C ("Weather?", 4 steps) and D ("Summarize", 6 steps) arrive and take the last two rows. The batch is full: 4 of 4.':
      "第 2 步：C（查天气，4 步）和 D（写摘要，6 步）到达，占满最后两行。batch 已满：4/4。",
    'Step 3. E ("Translate") arrives. The batch is full, so E waits in the queue row. A is on its last step.':
      "第 3 步：E（翻译）到达。batch 已满，E 在排队行等待。A 在走最后一步。",
    "Step 3: A is done. Look at the top row — Static leaves that row empty (pink-gray = waste). Continuous is about to refill it.":
      "第 3 步：A 完成。看最上面一行：静态让这行空着（粉灰 = 浪费），连续马上就要补上。",
    "Step 4. A is done after 3 steps and frees row 1. E sits down. B, the long essay, is only half done and keeps row 2.":
      "第 4 步：A 走完 3 步，空出第 1 行，E 入座。写长文的 B 才做了一半，继续占着第 2 行。",
    "Step 4: Continuous puts waiting E into A’s freed row. Static still has an empty seat — it is waiting for slow B to finish the whole batch.":
      "第 4 步：连续批处理让等待中的 E 坐进 A 空出的行。静态仍空着一个位子，它在等慢吞吞的 B 结束整批。",
    'Step 5. F ("Say OK") arrives while the batch is full, so F waits. C is on its last step.':
      "第 5 步：F（回一声好）到达时 batch 已满，F 等待。C 在走最后一步。",
    "Step 5: C finished too; Continuous admits F into that row. Static’s idle “bubbles” keep growing while B still runs.":
      "第 5 步：C 也完成了；连续批处理让 F 坐进那一行。B 还在跑，静态的空闲“气泡”越来越多。",
    "Step 6. C is done and frees a row. F sits down. B keeps running.": "第 6 步：C 完成，空出一行，F 入座。B 继续跑。",
    "Step 8: B (slowest) finally ends → Static’s first batch is over, so E and F may start. Continuous already finished all 6.":
      "第 8 步：最慢的 B 终于结束 → 静态的第一批结束，E、F 才能开始。连续批处理已经跑完全部 6 个。",
    "Three requests wait. The block pool has 12 free blocks. Each engine step starts with the scheduler.":
      "三个请求在等。块池有 12 个空闲块。引擎每一步都从调度器开始。",
    "Through step": "截至第",
    "· idle cells so far": "步 · 累计空闲格",
    "Token budget per step": "每步 token 预算",
    "Whole picture: short requests finish early and free their rows; B holds one row for all 8 steps. E and F each waited one step.":
      "全貌：短请求早早结束、空出行；B 8 步全程占着一行。E 和 F 各等了一步。",
    "Workers (GPUs)": "Worker（GPU）",
    "block pool": "块池",
    "block tables": "块表",
    "decode tokens (3 running requests)": "解码 token（3 个运行中的请求）",
    empty: "空",
    "holds a token’s K,V": "存一个 token 的 K、V",
    "idle / waste": "空闲 / 浪费",
    logical: "逻辑",
    "model runner": "模型执行器",
    "one busy loop: step()": "一个忙循环：step()",
    physical: "物理",
    "prefill tokens (a new 20-token prompt)": "Prefill token（一个 20 token 的新提示词）",
    "reserved / fragmented / unused": "预留 / 碎片 / 未用",
    "running queue": "running 队列",
    "token budget": "token 预算",
    "tokenize, detokenize": "分词、反分词",
    "up to 38.2%": "最高 38.2%",
    "vLLM: allocate small blocks on demand": "vLLM：按需分配小块",
    "vLLM: blocks of 16, on demand": "vLLM：16 个一块，按需分配",
    "waiting queue (FCFS)": "waiting 队列（先到先服务）",
    "waiting · empty": "waiting · 空",
    "wasted (range = the earlier systems measured in the paper)": "浪费（范围 = 论文实测的早期系统）",
    "without chunking: one step of 20+3 = 23 tokens, the decoders wait for it": "不分块：一步算 20+3 = 23 个 token，解码中的请求都得等它",
    "· each cell = 1 decode step = 1 token · longer bar = longer answer": "· 每格 = 1 个解码步 = 1 个 token · 条越长回答越长",
    "· logical blocks in a row": "· 逻辑块排成一行",
    "· physical blocks, in any order · lines = block table": "· 物理块，顺序任意 · 连线 = 块表",

    // batch-api
    "1 Write JSONL": "1 写 JSONL",
    "2 Upload file": "2 上传文件",
    "3 Create batch": "3 创建批次",
    "4 Wait in queue": "4 排队等待",
    "5 Download results": "5 下载结果",
    "Amazon Bedrock (S3 bucket)": "Amazon Bedrock（S3 bucket）",
    "Azure OpenAI (Global Batch)": "Azure OpenAI（Global Batch）",
    "Vertex AI (GCS bucket)": "Vertex AI（GCS bucket）",
    "Batch price (Claude) / off-peak price (DeepSeek)": "批处理价（Claude）/ 错峰价（DeepSeek）",
    "Batch ÷ standard": "批处理 ÷ 标准",
    "DeepSeek peak hours": "DeepSeek 高峰时段",
    "GPU capacity": "GPU 容量",
    "Hour of day, UTC (weekdays)": "一天中的时刻，UTC（工作日）",
    "Idle GPU time for batch jobs": "空闲的 GPU 时间留给批处理",
    "Input · $ per 1M tokens": "输入 · 每 1M token 美元",
    "Output · $ per 1M tokens": "输出 · 每 1M token 美元",
    Model: "模型",
    "Provider that actually runs the batch": "实际执行批次的服务商",
    "Real-time requests (schematic)": "实时请求（示意）",
    "Standard (real-time) price": "标准（实时）价",
    "Your code": "你的代码",
    "Your script": "你的脚本",
    "api_key = virtual key": "api_key = 虚拟 key",
    "base_url = proxy": "base_url = 代理",
    "batch API": "批处理 API",
    "check file, count tokens against TPM / RPM": "检查文件，按 TPM / RPM 计 token",
    "check key / team owns the batch": "检查 key / 团队是否拥有该批次",
    "minutes to hours (up to 24h)": "几分钟到几小时（最长 24h）",
    native: "原生",
    peak: "高峰",
    "route by": "路由依据",
    seconds: "几秒",
    "store a managed file id (needs Postgres)": "存托管的 file id（需要 Postgres）",
    "time spent on this step:": "这一步耗时：",
  };

  var RX = [
    [/^([\d,]+) tokens$/, "$1 token"],
    [/^([\d,]+) input tokens$/, "$1 输入 token"],
    [/^\/ ([\d,]+) tokens$/, "/ $1 个 token"],
    [/^of ([\d,]+) sent ·$/, "/ 共发送 $1 ·"],
    [/^\/ (\d+) · Rule:$/, "/ $1 · 规则："],
    [/^(\d+) nodes,$/, "$1 个节点，"],
    [/^(\d+) edges,$/, "$1 条边，"],
    [/^≈ ([\d,]+) blocks( ·)?$/, "≈ $1 块$2"],
    [/^reused: ([\d,]+) tokens$/, "复用：$1 个 token"],
    [/^computed: ([\d,]+) tokens ▶$/, "计算：$1 个 token ▶"],
    [/^\(one step = (\d+) tokens of work\)$/, "都拿到 token（一步 = $1 个 token 的工作量）"],
    [/^User ([A-Z])$/, "用户 $1"],
    [/^Request (\d)$/, "请求 $1"],
    [/^([A-F]) · (\d+) blocks$/, "$1 · $2 块"],
    [/^P(\d+) · free$/, "P$1 · 空闲"],
    [/^Row (\d+)$/, "第 $1 行"],
    [/^step (\d+)$/, "第 $1 步"],
    [/^arrives step (\d+)$/, "第 $1 步到达"],
    [/^needs (\d+) steps$/, "要 $1 步"],
    [/^logical (\d+)$/, "逻辑 $1"],
    [/^writes output (\d+)$/, "写出第 $1 个输出"],
    [/^· (\d+) entr(y|ies)$/, "· $1 条"],
    [/^of (\d+) units$/, "/ $1 格"],
    [/^write “(.+)”$/, "写出“$1”"],
    [/^Tool definitions, ([\d,]+) tokens$/, "工具定义，$1 token"],
    [
      /^Request 2 reads the cache up to ([\d,]+); everything after it is ordinary input(?:, and ([\d,]+) tokens are written for next time)?\.$/,
      function (_, upTo, written) {
        return "请求 2 读缓存读到 " + upTo + "；之后都是普通输入" + (written ? "，另有 " + written + " 个 token 写入缓存留给下次" : "") + "。";
      },
    ],
    [
      /^Request 1 wrote (?:breakpoints|a breakpoint) at (.+?), inside the part both requests share \(up to ([\d,]+)\)\. The content there is identical, but request 2 has no breakpoint at (?:those positions|that position), so it never looks (?:them|it) up\. A cache entry is only read at positions the request itself asks about\.( Drag a ▼ in request 2 onto the same position\.)?$/,
      function (_, at, upTo, drag) {
        return (
          "请求 1 在 " +
          at.replace(/ and /g, "、") +
          " 写了断点，位于两个请求共享的部分里（到 " +
          upTo +
          " 为止）。那里的内容完全相同，但请求 2 在这个位置没有断点，所以从不去查。缓存只在请求自己查的位置上被读取。" +
          (drag ? "把请求 2 的一个 ▼ 拖到同一位置试试。" : "")
        );
      },
    ],
    [
      /^The two requests only share their first ([\d,]+) tokens \(up to ([\d,]+)\), and no breakpoint written by request 1 falls inside that shared part, so request 2 misses\. Edit request 1 instead and request 2 stays in sync\.$/,
      "两个请求只有前 $1 个 token 相同（到 $2 为止），请求 1 写下的断点没有一个落在这段共享部分里，所以请求 2 未命中。改请求 1 的话，请求 2 会跟着同步。",
    ],
    [
      /^✓ the content before it is identical \(the requests share their first ([\d,]+) tokens\)$/,
      "✓ 它之前的内容完全相同（两个请求前 $1 个 token 一致）",
    ],
    [
      /^✗ it lies beyond where the requests diverge \(they share only the first ([\d,]+) tokens\)$/,
      "✗ 它在两个请求分叉之后（只有前 $1 个 token 相同）",
    ],
    [
      /^✓ request 2 looks up here \((.+)\)$/,
      function (_, why) {
        return "✓ 请求 2 会查这里（" + (translate(why) || why) + "）";
      },
    ],
    [
      /^✗ request 2 does not look up here \(no breakpoint of its own at this position(, and it is not an implicit lookup position)?\)$/,
      function (_, implicit) {
        return "✗ 请求 2 不查这里（它在这个位置没有自己的断点" + (implicit ? "，也不是隐式查找位置" : "") + "）";
      },
    ],
    [
      /^No manual breakpoints: the system places checkpoints at model-dependent intervals \(drawn every ([\d,]+) tokens here; change it with the spacing control\)\.$/,
      "没有手动断点：系统按模型决定的间隔放检查点（这里每 $1 个 token 画一个，可用间隔控件调整）。",
    ],
    [
      /^Request 2 reads the last checkpoint that lies inside the shared prefix and is at least ([\d,]+) visible tokens in; the reported count is rounded down to a multiple of 128\.$/,
      "请求 2 读取共享前缀内、且至少在第 $1 个可见 token 之后的最后一个检查点；报告的数字向下取整到 128 的倍数。",
    ],
    [
      /^Cache breakpoint spacing is illustrative and varies by model \(the guide gives GPT-5\.5 one every 2,048 tokens\)\. Spacing now: every ([\d,]+) tokens, with ([\d,]+) visible tokens as the minimum\. Drag ⋮ to resize a block\.$/,
      "缓存断点间隔为演示，因模型而异（指南里 GPT-5.5 每 2,048 个 token 一个）。当前间隔：每 $1 个 token，最短 $2 个可见 token。拖动 ⋮ 调整块的长度。",
    ],
    [
      /^Select up to (\d+) manual breakpoints per request\. Select triangles at eligible content-block boundaries; drag a ▼ to move it, click it to remove it\. Drag ⋮ to resize a block\.$/,
      "每个请求最多选 $1 个手动断点。在可用的内容块边界上点三角形；拖动 ▼ 可移动，点击可移除。拖动 ⋮ 调整块的长度。",
    ],
    [
      /^Add an explicit breakpoint \((.+)\)$/,
      function (_, slot) {
        return "加一个显式断点（" + (translate(slot) || slot) + "）";
      },
    ],
    // Breakpoint tooltips: a base text plus what request 2 does with it.
    [
      /^(.+?) · (read by request 2|written, but request 2 never looks here|beyond the shared prefix)$/,
      function (_, head, tail) {
        var zhTail = {
          "read by request 2": "请求 2 读取",
          "written, but request 2 never looks here": "已写入，但请求 2 从不查这里",
          "beyond the shared prefix": "超出共享前缀",
        }[tail];
        return (translate(head) || head) + " · " + zhTail;
      },
    ],
  ];

  // Prose inside code panels (<pre>), replaced as substrings; the code itself stays.
  var IN_CODE = [
    ["You are not holding a connection. The provider runs it when capacity is free.", "你不用一直挂着连接，服务商有空闲算力时才处理。"],
    ["<- order NOT guaranteed", "<- 顺序不保证"],
    ["<- match results by custom_id", "<- 用 custom_id 匹配结果"],
  ];

  function translate(text) {
    var key = text.replace(/\s+/g, " ").trim();
    if (!key) return null;
    var zh = Object.prototype.hasOwnProperty.call(ZH, key) ? ZH[key] : null;
    for (var i = 0; zh === null && i < RX.length; i++) if (RX[i][0].test(key)) zh = key.replace(RX[i][0], RX[i][1]);
    if (zh === null) return null;
    return text.match(/^\s*/)[0] + zh + text.match(/\s*$/)[0];
  }

  function translateCode(node) {
    var text = node.nodeValue;
    for (var i = 0; i < IN_CODE.length; i++) text = text.split(IN_CODE[i][0]).join(IN_CODE[i][1]);
    if (text !== node.nodeValue) node.nodeValue = text;
  }

  var ATTRS = ["title", "placeholder", "aria-label"];
  var SKIP = { SCRIPT: 1, STYLE: 1, PRE: 1, CODE: 1, TEXTAREA: 1 };

  function translateText(node) {
    var zh = translate(node.nodeValue);
    if (zh === null || zh === node.nodeValue) return;
    node.nodeValue = zh;
    if (zh.indexOf("\n") < 0 || !node.parentNode) return;
    if (innerWidth >= 600) node.nodeValue = zh.replace(/\n/g, " ");
    else node.parentNode.style.whiteSpace = "pre-line";
  }

  function translateAttrs(el) {
    for (var i = 0; i < ATTRS.length; i++) {
      var value = el.getAttribute(ATTRS[i]);
      if (!value) continue;
      var zh = translate(value);
      if (zh !== null && zh !== value) el.setAttribute(ATTRS[i], zh);
    }
  }

  function walk(node) {
    if (node.nodeType === 3) {
      var parent = node.parentNode && node.parentNode.nodeName;
      if (parent === "PRE") translateCode(node);
      else if (!SKIP[parent]) translateText(node);
      return;
    }
    if (node.nodeType !== 1) return;
    if (node.nodeName === "PRE") {
      for (var c = node.firstChild; c; c = c.nextSibling) if (c.nodeType === 3) translateCode(c);
      return;
    }
    if (SKIP[node.nodeName]) return;
    translateAttrs(node);
    for (var child = node.firstChild; child; child = child.nextSibling) walk(child);
  }

  walk(document.body);
  new MutationObserver(function (records) {
    records.forEach(function (record) {
      if (record.type === "characterData") walk(record.target);
      else if (record.type === "attributes") translateAttrs(record.target);
      else record.addedNodes.forEach(walk);
    });
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
})();
