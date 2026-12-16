---
layout: post
title: "The Illustrated Decision Model: Picking One for Your Pipeline"
date: 2026-12-01 12:00:00 +0000
description: "Send the same ticket to Jev, Microsoft, OpenAI and Gemini decision models and compare requests, price, latency, scores and usage side by side."
tags: [ai-infra, agent, decision-model]
categories: illustrations
lang: en
canonical_id: decision-model
permalink: /en/decision-model/
alternate: /zh/decision-model/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/essays/decision-model/cover.png
summary: "Send the same ticket to different decision models and you get different requests, prices, latencies and leaderboard scores. This post puts them side by side."
card_tags: ["AI Infra", "Agent", "Decision Model"]
---

<script src="{{ '/assets/js/figure-frames.js' | relative_url }}?v=3a6c78ad6b"></script>

> ##### TLDR
>
> Send the same ticket to different decision models and you get different requests, prices, latencies and leaderboard scores. This post puts them side by side.
>
> - **Request**
>   - All four have choice questions; yes/no is noul at Jev, Microsoft and Google, and predicate at OpenAI.
>   - Microsoft’s request body is almost the same as Jev’s; OpenAI puts questions in an array.
>   - OpenAI allows up to 400 questions per request; Google up to 1,000.
> - **Price**
>   - Input: Jev 1.14 and Microsoft Decision-1.1 at $0.042 each; OpenAI and Google at $0.10 (per million tokens). Output is free.
> - **Latency**
>   - Jev’s vendor range is 70–500 ms; Google Gemini Decision 2’s official end-to-end is 120–170 ms (first generation, third-party: 150–250).
>   - Microsoft’s first model claimed 85 ms; JevBench measured 459 ms. No millisecond figure found for OpenAI.
> - **Quality**
>   - Artificial Analysis v2 #1 is Drex Max v1.1 at 73; the top three are within 1 point.
>   - LeanMCP JevBench’s top five sit at 75.6–78.0; Microsoft is 75.6. The two boards are not interchangeable.
>   - Google says Gemini Decision 2 ties for #1 on Artificial Analysis at 79; the index version is not stated.
> - **Evidence**
>   - Request shapes were checked against TypeSafe, OpenAI and Google docs; prices, latency and scores mostly come from third-party write-ups and host pages and were not re-checked item by item against vendor docs.
>     {: .block-tip }

<script src="{{ '/assets/js/figure-frames.js' | relative_url }}?v=3a6c78ad6b"></script>

Not every decision model is the same. Jev, Microsoft’s Decision-1.1, OpenAI’s Decisions API, and Google’s Gemini Decision 2 each have their own interface, price, and quirks. Which one you pick changes your program, and it is less simple than it looks.

In fact, if you send the **same ticket** to each of them, you get different request shapes, different prices, and sets of latency numbers that barely compare.

These models move fast, so I only look at a fixed snapshot: public material available on **2026-12-01** (on 12-16 I added Gemini Decision 2, shipped on 12-15, and the new usage numbers). That also makes it easier to update this post a year from now ;)

I went through docs, write-ups, and leaderboards and drew them into five figures. One caveat up front: I checked request bodies against the three vendors’ official docs, but prices, latency, and scores mostly come from third-party reporting and host pages and were not re-checked item by item. Wherever something is uncertain, I say so where it appears.

So, start with the most basic question.

## What is a decision model?

Large language models are good at writing; decision models are good at choosing. You give them evidence and a question; they do not write a reply—they pick one of the answers you allowed and tell you how sure they are.

Take customer support. A message comes in: “I was charged twice this month, order A1023.” How to write the reply still belongs to a large language model. Whether the ticket should go to billing or tech_support needs no prose—just a choice. That is where a decision model sits:

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-where"
  style="height:375px;background-image:url('{{ '/assets/img/essays/decision-model/fig-where.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="where"
></iframe>

_A decision model is a component in your program: evidence in, an answer and a probability out; if p clears the threshold τ, enqueue directly, otherwise hand back to a large language model or a human. The three APIs inside the dashed boxes are interchangeable._

Notice **τ** in the figure. The model only produces a probability; whether to trust it is up to your program. High enough and you act; too low and the ticket goes back to a large language model or a person.

The four dashed boxes on the right are what this post compares.

## Request

Start with the most visible difference: the same question, asked three ways.

Below is the same ticket and the same multiple-choice question (three candidate queues) as a request. The stem and each candidate’s description are unchanged. One thing all four share: **every candidate carries a one-line description**—that is how the model tells them apart, so the descriptions must actually separate the options.

Look at the packaging and they split into two camps. TypeSafe Jev, Microsoft Decision-1.1, and Google use the **same shape**: the question lives in an object, candidates are `criteria` (a candidate name maps to a description). Microsoft’s own docs say the request style is “similar to the System One API”; Google’s difference is that the evidence field is called `input` rather than `state`. OpenAI is the other camp: questions go in an **array**, each named with `name`, and candidates are `choices` (each with `value` and `description`).

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-req"
  style="height:810px;background-image:url('{{ '/assets/img/essays/decision-model/fig-req.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="req"
></iframe>

_Request bodies for the same multiple-choice question. Top: the shared shape for Jev, Microsoft, and Google, with a table of vendor differences (Google’s row already uses `gemini-decision-2`; the endpoint is unchanged). Bottom: OpenAI. Shapes follow each vendor’s docs; options and descriptions are ours, and only one question is shown._

Microsoft differs in two places: `model` is the name of your own deployment, not the base model name; the endpoint sits under your Foundry resource, and auth uses Microsoft Entra ID or an `api-key`.

Beyond packaging, the type names differ too: yes/no is noul at Jev and Google, and predicate at OpenAI (see the Decision Model summary). For yes/no, descriptions of “what counts as true / false” sit in `criteria.true / false` at Jev, and as `true_description / false_description` in Google’s examples. How many questions fit in one request differs more: OpenAI up to **400**, Google up to **1,000**; Jev’s docs only say multiple questions can run in parallel on the same state. All three question types can mix in one request; Google’s score questions put levels in an **ordered array** (low to high), while choice is a name→description object ([Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) video example, [docs · Ask multiple questions](https://aistudio.google.com/docs/decisions-api#multiple-questions)).

So switching vendors is not hard: Jev, Microsoft, and Google almost copy-paste; OpenAI needs the object rewritten as an array.

## Price

All three bill only on input; output is free.

Jev is **$0.042** on TypeSafe’s official pricing page (2026-11-03; see Illustrated Jev); Microsoft Decision-1.1 is also **$0.042** on Foundry’s global standard deployment, $0.046 in the US data zone, and $0.05 in EU and Asia-Pacific ([Microsoft launch post](https://commandline.microsoft.com/microsoft-decision-model-ga)); OpenAI and Google are both **$0.10**, per million tokens (OpenAI’s price is retold inconsistently elsewhere—prefer the official Decisions guide).

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-price"
  style="height:330px;background-image:url('{{ '/assets/img/essays/decision-model/fig-price.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="price"
></iframe>

_List input prices for the four, per million tokens. Gemini Decision 2 matches Decision 1 ([Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/))._

Token unit price becomes per-question cost only once you know how long each question is. Assume a ticket plus stem totals 300 tokens (my assumption, not a measurement): roughly $13 for Jev and Microsoft, about $30 for OpenAI and Google, per million questions. That is an estimate; I did not verify it item by item.

**Why is output free?** Because it does not generate text. Google’s docs say it “generates zero text tokens, so output token usage is always 0”; [eesel’s write-up](https://www.eesel.ai/blog/gemini-decisions-api) reads that as one forward pass that scores every allowed answer after reading the input once, rather than emitting tokens one by one—hence free output and latency that does not grow with question count. That second half is third-party interpretation; the vendor only stated the first half.

## Latency

Latency is harder to compare. Only two vendors give milliseconds, and both are vendor-framed.

Jev’s **70–500 ms** is TypeSafe’s own claim; the host page OrcaRouter separately gives a **179 ms** median time-to-first-token. Google’s Gemini Decision 2 is **120–170 ms** end-to-end—the first official number Google published in the [launch blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/). The first generation’s **150–250 ms** (end-to-end) and **50–100 ms** (model compute) come from [eesel](https://www.eesel.ai/blog/gemini-decisions-api) (the compute figure was measured with inputs ≤16K tokens and 1–100 questions, nearly flat). Nothing found for OpenAI this time.

Microsoft’s numbers are the most interesting. First-generation Decision-1 claimed a median **85 ms** (second-hand reporting), but JevBench measured a median **459 ms** on a 124-request speed subset. Official notes for 1.1 only say “more than twice as fast as the first generation,” with no milliseconds.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-latency"
  style="height:385px;background-image:url('{{ '/assets/img/essays/decision-model/fig-latency.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="latency"
></iframe>

_Light boxes are end-to-end ranges; purple marks narrower metrics: Jev’s red dot is the host-page p50 time-to-first-token, Gemini’s purple box is model compute, Microsoft’s purple dot is the vendor figure and the red dot is JevBench. Gemini Decision 2’s 120–170 ms is the end-to-end range from [Google’s official blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/); the Decision 1 row is third-party. Different definitions—do not compare box lengths directly._

Also remember these are single small-request latencies, without your retries and fallbacks. To compare tail latency, measure p95 on your own load.

## Quality

Finally, quality. There are many boards, and each has its own ruler.

**Artificial Analysis Decision Index v2** (2026-11-08) is 45% private data (v1 was 25%), so its scores must not be mixed with v1.0 or v2.1. Liquid’s own citation of d1.2-ultra at 75 comes from v2.1, so it is not drawn below. **LeanMCP JevBench**’s composite averages within each of six dataset classes, then across classes; some models cover only some classes.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-score"
  style="height:545px;background-image:url('{{ '/assets/img/essays/decision-model/fig-score.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="score"
></iframe>

_Top: Artificial Analysis v2; dashed dots are approximate scores within 1 point of #1. Middle: LeanMCP JevBench snapshot. Bottom: Artificial Analysis scores from the [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/), version unstated, on its own axis; Decision 1’s 66 is backed out from “13 points higher,” so it is dashed. The three axes have different ranges—do not compare positions across panels._

Jev on JevBench is **1.13**, not 1.14, so that row is not a 1.14 result. Microsoft’s row is labeled “Microsoft Decision 1” with no 1.1 mark. Microsoft’s own launch post says Decision-1.1 scores 68 on Artificial Analysis v2.1, six points above the first generation; that is v2.1 and also not drawn.

Google says Gemini Decision 2 **ties for #1 at 79** on the Artificial Analysis Decision Index, 13 points above the first generation ([Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)). The blog does not say v2 or v2.1, and v2’s #1 was only 73 on 12-01, so 79 is likely another version or a later snapshot; the figure puts it alone on the bottom axis.

## Usage

Boards tell you who is more accurate, not who is being used. The [OpenRouter Decisions ranking](https://openrouter.ai/rankings/decisions) ranks by **real request volume** (data through 2026-12-15, read on 2026-12-16; the previous snapshot went through 11-30).

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-usage"
  style="height:400px;background-image:url('{{ '/assets/img/essays/decision-model/fig-usage.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="usage"
></iframe>

_Top ten decision models by request volume on OpenRouter (through 2026-12-15). Dark bars are TypeSafe’s two Jev versions. The right column is the board’s own change markers. Gemini Decision 2 shipped on 12-15 and is not yet in the top ten._

Still on top: Jev 1.13 (**1.03 billion** requests, first time past a billion) and Jev 1.14 (911 million). By author, in the week of December 7 TypeSafe held **65.8%** of requests, Perplexity 18.8%, Liquid 6.5%, Microsoft 2.8%, Google 2.7%, OpenAI 1.6%, Cloudflare 0.7% ([OpenRouter Decisions ranking](https://openrouter.ai/rankings/decisions)).

Against the 11-30 snapshot, three changes stand out:

1. **Microsoft and Google are catching up.** Weekly request volume rose **121%** and **114%** week over week; share moved from 1.2% and 1.0% to 2.8% and 2.7%, both ahead of OpenAI. Gemini Decision 1 climbed from #8 to #6 (81.1 million, +90%); Microsoft-Decision-1.1 from #10 to #7 (75.2 million, +170%).
2. **Perplexity’s free tier cooled.** Decider V1.3 (free) fell from 318 million to 225 million and was overtaken by paid V1.2 (272 million), which supports the “free tier includes trial traffic” point below.
3. **Liquid refreshed.** d1.3-ultra entered the top ten (30.1 million) and pushed out d1.2-ultra.

The two snapshots may use different windows (the “change” column is the board’s own math, without naming the comparison period), so read ranks and magnitudes—do not subtract the percentages across snapshots.

These counts only cover OpenRouter requests, not direct calls on each vendor’s own platform, so they look more like “what developers are willing to try on a third-party router” than whole-market share (my inference; the board does not say). Decider V1.3 is marked free, so trial traffic may inflate volume. Usage is also not quality: Jev leads here but only ranks third on JevBench above.

## Capabilities

Beyond price and scores, a practical question: can it read the evidence you have? For audio and video, only Google clearly documents support; Microsoft takes text, JSON, and images; open-weight models need a per-checkpoint check.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-modal"
  style="height:350px;background-image:url('{{ '/assets/img/essays/decision-model/fig-modal.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="modal"
></iframe>

_Visual comparison: filled = supported, yellow = experimental, gray = unsupported or undocumented. Jev images need an extra header and are experimental; Microsoft’s docs say no audio or video; OpenAI’s docs say no files or audio; PDF and video are unmentioned in Jev, Microsoft, and OpenAI docs, so they are gray too. Both Gemini rows were checked against [Google’s docs](https://aistudio.google.com/docs/decisions-api#input) (Decision 1 read on 2026-12-01, Decision 2 on 2026-12-16: input types, 1,000 questions, and the 262,144-token limit are the same across generations). Features move fast—prefer official docs._

| Model                                               | Types                                                      | Modalities                                               | Questions / request                                                                               | Deploy                                                                                                                            |
| --------------------------------------------------- | ---------------------------------------------------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Jev 1.14                                            | Choice / Noul / Score                                      | Text; image and Box experimental                         | Multiple questions in parallel on the same state                                                  | Hosted                                                                                                                            |
| OpenAI gpt-6-luna                                   | predicate / choice / score (2–10 levels)                   | Text, images, JSON, chat history                         | Up to 400                                                                                         | Hosted, prompt caching supported                                                                                                  |
| Microsoft Decision-1.1                              | noul / choice / score                                      | Text, JSON, images (base64 in assets); no audio or video | —, ~32K token input cap per request                                                               | Foundry, GA                                                                                                                       |
| Gemini Decision 1                                   | Yes/no / choice / score (2–255 items)                      | Text, images, audio, video, PDF                          | Up to 1,000; context 262,144 tokens                                                               | Hosted, v1beta                                                                                                                    |
| Gemini Decision 2 (12-15)                           | Same                                                       | Same, stronger long context and vision                   | Same (up to 1,000, 262,144 tokens; [docs](https://aistudio.google.com/docs/decisions-api#limits)) | Hosted, v1beta; [Gemini for business](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions) public preview |
| Liquid d1.2 / ultra                                 | Includes multi-select, numeric ranges, single or multi box | Includes audio, span localization                        | —                                                                                                 | Hosted                                                                                                                            |
| Perplexity Decider / Flash v1.3                     | Ordered or unordered labels                                | Text and vision                                          | —                                                                                                 | Hosted and open weights                                                                                                           |
| Open weights (HF, Liquid Open d1, AgentDecision-4B) | Per checkpoint                                             | Per checkpoint                                           | —                                                                                                 | Local; 4B is attribution-noncommercial                                                                                            |

This table is compiled from vendor docs cited in the Decision Model summary. Whether OpenAI’s ZDR (zero data retention) and HIPAA needs are met, I have not checked.

Versus Jev and OpenAI, Gemini Decision’s clearest difference (same across both generations) is **input types**. One request can read text, images, audio, video, and PDF together, with a 262,144-token context. [eesel](https://www.eesel.ai/blog/gemini-decisions-api) says most rivals take text only, or text plus images, with windows between 24K and 65K (that was their 2026-10-11 read of rival pages and may have changed). Google’s own examples are “call recording plus account info” and “scanned PDF claim plus damage photos,” with no separate transcription or OCR fee.

Decision 2 adds no new input types; demos and use cases are on the [Google launch page](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/).

On price and hosting, three points:

1. **Same price as OpenAI—about 2.4× Jev per token.** The premium buys multimodal input and a large window.
2. **Narrower hosting.** No open weights, no self-host. On Vertex AI, eesel wrote “coming soon” on November 12; I could not verify the current state. What I can confirm is the Gemini Developer API v1beta, plus availability on OpenRouter and Vercel AI Gateway. With Decision 2, Google Cloud’s [Gemini for business](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions) arrived (public preview, [Google blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/)), so enterprise hosting loosened a bit.
3. **No discounts.** Google’s official [limitations](https://aistudio.google.com/docs/decisions-api#limitations) (read 2026-12-01; rechecked after Decision 2 on 12-16, unchanged) say no context caching, no Batch API, and no Flex/Priority inference—repeated system context is billed at full price every request; OpenAI supports prompt caching. The upside: shared input is counted once per request no matter how many questions you ask; eesel’s take is that ten questions on the same ticket cost far less than ten separate calls.

So the rough pick: pure-text tickets favor Jev and Microsoft per token; if the input has audio, images, or PDFs, needs more than 32K context, or must run dozens of checks on one input, Gemini fits better. Decision 2 keeps the price and is faster, so that trade looks better than Generation 1.

## Why is output free?

Bottom line: **because it does not generate text—not because output is somehow cheap.**

A large language model writes token by token; each new token means another model pass, so output is expensive. TypeSafe’s [launch post](https://typesafe.ai/blog/introducing-system-one-models-and-jev) puts the contrast in one table: LLM output tokens cost about 5× input; Jev’s output is free (“too cheap to meter”) because it “generates all outputs in parallel in one query.” Google’s [docs](https://aistudio.google.com/docs/decisions-api.md) are blunter: zero text tokens, so output token usage is always 0.

The survey [The Hitchhiker's Guide to System 1 Models](https://arxiv.org/abs/2610.33775) puts it in a complexity table: autoregressive LLMs run as many serial forwards as output tokens; decision models need one parallel forward. The billable work left is “read the input once.”

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-passes"
  style="height:300px;background-image:url('{{ '/assets/img/essays/decision-model/fig-passes.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="passes"
></iframe>

_A large language model reruns the model for every output token; a decision model runs once and emits probabilities, not text. The ~5× output/input price ratio is TypeSafe’s launch comparison._

## If I were designing one: architecture, training, inference

No need to invent from scratch—plenty of open practice already. Below is what public sources say. Jev’s own architecture is unpublished; the launch post only calls it a “new model architecture.” The survey calls it a bidirectional encoder; that is the survey’s claim, and I could not verify it.

**Architecture: two tracks.**

- **Small encoders:** Laya (421M, ModernBERT), Julia-1 (144M), [Verdict-MQ](https://arxiv.org/abs/2610.20778) (395M, ModernBERT). Julia-1 and Laya median single-question latency on llama.cpp is 3 and 5 ms (RTX PRO 6000, from the [HF blog](https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp)).
- **Adapted LLMs:** [Perplexity Decider](https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider) (Qwen3.8-27B; small is Qwen3.5-4B), [Clef](https://blog.cloudflare.com/clef-decision-models/) (Qwen3.8-27B and Qwen3.5-9B), Microsoft (first gen Qwen3.5-9B; 1.1 is Gemma 4 26B A4B), [GLiDE](https://arxiv.org/abs/2611.26509) (Qwen hybrid). In the same table, 4B–27B models sit at 12–43 ms.

**Readout.** Take Perplexity: after each question, a special `<|marker|>` token; each option gets a label token (A, B, C). At the marker, keep **only the rows of the base LM head that correspond to those labels**, train it to turn the hidden state into option scores, then softmax. Verdict is the encoder version: a marker before each option, read that hidden state, add a type vector, run a two-layer MLP to one logit. Clef freezes the backbone and adds a routing head plus a rank-256 LoRA.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-readout"
  style="height:450px;background-image:url('{{ '/assets/img/essays/decision-model/fig-readout.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="readout"
></iframe>

_How one forward becomes probabilities: take the answer at the readout position (Perplexity uses a dedicated marker; Inner Jev reads the last prompt position), the decision head turns the hidden state into per-option scores, then into probabilities by question type. Numbers in the figure are demo values._

**Where did the vocabulary go?** A base LM head emits a logit for every token in a huge vocabulary (hundreds of thousands). Decision models only score option labels, two ways: (1) compute the full vocabulary logits, keep only A/B/C, softmax among those (HF Transformers and Inner Jev); (2) like Perplexity, shrink the head to those rows and train cross-entropy only on them. Result: probability mass lives only over K options and sums to 1; other vocabulary tokens are dropped. That is why “the answer is always one of the options you gave.” Two notes: options use **label tokens** (A, B, C), not the option text, so tokenization length does not bias them; the text and descriptions sit in the input for the model to read. Google allows 2–255 options per question—letters run out. Inner Jev’s letter readout only supports A–P, at most 16 options; how other vendors label more, I did not find. Verdict takes another path: a marker per option, read that hidden state, a small MLP to one score—option count is independent of the vocabulary.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-vocab"
  style="height:330px;background-image:url('{{ '/assets/img/essays/decision-model/fig-vocab.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="vocab"
></iframe>

_Inner Jev’s letter readout: the last prompt position’s hidden state goes through the LM head to full-vocabulary logits; keep only rows A–P, softmax among them, drop the rest. Bar counts and heights are schematic._

**The simplest start.** [Releasing the Inner Jev](https://arxiv.org/abs/2610.17205) spells this path out. The prompt is JSON with state, questions, and options labeled A, B, C… using the model’s chat template with thinking off. Do not generate an answer—take logits for letters A–P at the **last prompt position**, softmax among them (so this readout caps at 16 options). No training: Gemma 4 31B already scores 79.6 on OpenDecisions vs Jev’s 80.1. Next step: freeze the LM, add rank-32 LoRA and a decision head. Initialize the head from those letter rows of the LM head, plus a small correction learned from scratch. Train on DecisionBank (261,561 decisions) toward probability distributions, shuffle option order, average three random seeds; use bidirectional attention except on Gemma 4 31B. Result: Gemma 4 31B rises to 89.0. Ablations say the lift is mostly LoRA—training the head alone barely helps; no RL, no reward model, no extra losses. Calibration is temperature scaling only: fit a temperature ≥1 per question type on unseen task families—confidence only drops, answers never change. If one-forward confidence is below threshold, let the base model write a short rationale ≤512 tokens, re-read with the decision model, and average the two probability vectors.

**Bidirectional attention.** Perplexity and [GLiDE](https://arxiv.org/abs/2611.26509) both flip full-attention layers in the backbone from causal to bidirectional so evidence, question, and candidates see each other. Perplexity’s ablations say that helps.

**Training.**

1. **Unified format:** turn hundreds of public datasets (sentiment, NLI, intent, entity matching, moderation, fact-check, scoring…) into “one state, several questions, their options, one target.” The target can be a gold option or a probability distribution ([Perplexity](https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider)).
2. **Stages:** general full fine-tune first (cross-entropy), then domain LoRA (merge with weights to limit drift), then another LoRA for vision; for text, average three random seeds.
3. **Distillation:** small models take a large model’s distribution as the target and minimize KL. Perplexity says this generalizes better than hard CE, perhaps because it carries the teacher’s confidence on non-gold options. [GLiDE](https://arxiv.org/abs/2611.26509) uses multiple teachers, including reasoning models, to “distill reasoning into” one forward. Inner Jev’s training data follows the same idea: mix gold labels half-and-half with soft labels from Qwen3.8-27B (thinking on, two samples averaged).
4. **Calibration:** proper scoring rules (Brier, log loss; CRPS for ordinal). Cloudflare published [Clef](https://blog.cloudflare.com/clef-decision-models/): label-smoothed CE plus Brier, then RLCD (RL for calibrated decisions) as a second objective—partial credit for adjacent ordinal options, plus a reference-model penalty against drift. TypeSafe’s RLCD details are unpublished beyond principles; the open reproduction OpenJev-RLCD is supervised fine-tuning plus temperature scaling, not real RL (both from the [survey](https://arxiv.org/abs/2610.33775)).
5. **Augmentation and invariance:** Clef shuffles field order, prompts, and schema structure with synthetic data. A [compact-encoder paper](https://arxiv.org/abs/2610.30970) found that models that read all options together flip 12%–23% of answers when option order changes; scoring options one by one does not.

**Inference:** one Prefill, take logits at the marker, softmax over options—no decode. For choice, confidence is (max prob − 1/K) / (1 − 1/K) (from the [HF blog](https://huggingface.co/blog/decision)).

**Limits.** With no intermediate steps, questions that need mid-chain reasoning suffer. [What Can't Jev Decide?](https://arxiv.org/abs/2610.24929) measured 97.5% when one forward is enough, only 74% when you must think first. It also does not know its own limits: confidence does not catch errors like “the state in the input is already stale.”

## Multiple questions in one request—how does inference work?

Start with promised behavior. Google’s [docs](https://aistudio.google.com/docs/decisions-api.md) say each question gets one forward on the shared input; questions cannot see each other; latency stays nearly flat as question count grows. Jev’s docs say questions are evaluated in parallel. The llama.cpp [HF blog](https://huggingface.co/blog/ggml-org/decision-models-in-llamacpp) says questions are answered independently, and that Kev-4B, lev, and OpenJev “process state only once”; others are unspecified.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-pack"
  style="height:290px;background-image:url('{{ '/assets/img/essays/decision-model/fig-pack.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="pack"
></iframe>

_One request packed into a sequence: shared state is encoded once; each question is a block that reads out at its own marker._

In implementation, the core is an **attention mask**: pack state and all questions into one sequence and decide who can see whom. Perplexity tried three schemes:

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-mask"
  style="height:300px;background-image:url('{{ '/assets/img/essays/decision-model/fig-mask.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="mask"
></iframe>

_Three attention schemes for state (S) and two questions (Q1, Q2). Rows are the reader, columns the read target; a check means visible. Perplexity settled on the middle one._

- **Everyone sees everyone** (v1.2): state compute is shared, but one question’s answer can shift with other questions present.
- **Questions isolated** (v1.3, final choice): state can see all questions; each question sees only state and itself. Cross-question effects are only via state—more stable.
- **Fully cacheable:** state sees only itself; each question sees state and itself. State is question-agnostic and cacheable across requests. Not the default, because letting state see questions matters for many tasks—but a small fine-tune can switch.

[Verdict](https://arxiv.org/abs/2610.20778) writes the rules most carefully (open source, encoder). Four rules:

1. **State sees only state.** State encoding is question-agnostic and cacheable.
2. **Each question block sees only state and itself, and every block’s positions restart after state.** So answers do not depend on which other questions share the request or their order—batch and solo match.
3. **Inside a block: question tokens see all options; each option sees state, the question, and itself.** Options communicate only through question tokens.
4. **All options of one question share position ids.** Permuting options changes nothing.

Rule 3 is not optional. If options can also see each other, their marker tokens share position and visibility and collapse to one representation: the model outputs a uniform distribution and fails to learn, while invariance tests still pass.

The gain: one forward over the whole case is 2.7–2.8× faster than one pass per question (batch 8; batch 1 is 1.3–1.8×). The cost: giving each question a “state copy that can see that question” gains 0.9–3.5 points on RACE and MultiRC but is 1.4–2.5× slower, with no measurable gain on its own decision bench.

<iframe
  class="figure-frame"
  src="{{ '/assets/figures/decision-model.en.html' | relative_url }}?v=72c920cd5f#only-cost"
  style="height:230px;background-image:url('{{ '/assets/img/essays/decision-model/fig-cost.png' | relative_url }}')"
  sandbox="allow-scripts allow-same-origin"
  loading="lazy"
  title="cost"
></iframe>

_Same three questions: separate calls read 1,980 tokens; one packed request reads 780. Numbers are demo assumptions (600-token ticket, three 60-token questions), not measurements._

What about decoder versions? Cloudflare says [Clef](https://blog.cloudflare.com/clef-decision-models/) does one Prefill-only forward, then scores valid schema options in parallel. Causal masking already looks like scheme three above: state first, seeing only itself. My inference: commercial APIs mostly look like this too, but Google, Jev, and OpenAI publish behavior (mutual invisibility, one forward), not the implementation.

One more number to handle carefully: the survey says “10 decisions ≈ 1.3× a single,” but in the Verdict paper I only found the multiples above—no 1.3—so I did not use it.

**Implications for use:** put every question about the same evidence in one request; one question’s answer cannot feed another, because they cannot see each other; speculative extra questions barely add latency—only their own instruction tokens.

## How to choose

Put together, picking is four steps:

1. **Filter by type and modality.** Text-only multiple choice: all four work. Need audio or video: only Google.
2. **Send the same tickets and the same candidates to the shortlisted two or three.** Rewrite request bodies per the packaging above; leave stems and candidates untouched.
3. **Track end-to-end metrics.** Accept coverage, accept accuracy, deferral rate, cost per successful task, and p95 latency (definitions in the Decision Model summary).
4. **Pin versions and retest.** Record model version, option order, and thresholds—leaderboard scores are not comparable across versions. Same within one vendor: Gemini Decision 1 → 2’s [official migration notes](https://aistudio.google.com/docs/decisions-api#calibration-migration) say you cannot just change the model name—
   - noul probabilities widen from 0.01–0.99 to 0–1; client checks that clamp that band must go;
   - probability distributions and score confidence algorithms both changed; retune τ per question type on your labeled data;
   - adding or removing sibling questions in the same request causes tiny numeric drift—if thresholds are tight, calibrate with the same question mix as production.

That is it—not complicated. The hard part is running steps 2 and 3 on your own data.

**Note: Anthropic.** I did not find an Anthropic-owned decision model or Decisions API (only that this search did not find one—not proof none exists). Vercel’s [AI SDK](https://ai-sdk.dev/docs/ai-sdk-core/decisions) offers `anthropic.decisionModel(...)`, but that is a wrapper over Claude: yes/no probabilities are estimated from prompting, not calibrated one-forward probabilities. To use Claude as a baseline, treat Claude Haiku as a general LLM baseline the way papers do, e.g. [Commit or Abstain?](https://arxiv.org/pdf/2610.29961).

## Further reading

- [The Hitchhiker's Guide to System 1 Models](https://arxiv.org/abs/2610.33775): survey of decision models—five architecture families, RLCD, and calibration theory (note: its picture of Jev’s internals and API disagrees with official docs; treat it as a survey only).
- [Verdict: Encode Once, Decide Many](https://arxiv.org/abs/2610.20778): structured attention masks that read state and all questions once; open source.
- [Perplexity Decider v1.3](https://www.perplexity.ai/en-GB/hub/blog/perplexity-decider): three attention schemes, marker readout, three-stage training.
- [Cloudflare Clef](https://blog.cloudflare.com/clef-decision-models/): Clef’s training and inference practice.
- [Releasing the Inner Jev](https://arxiv.org/abs/2610.17205), [GLiDE](https://arxiv.org/abs/2611.26509), [What Can't Jev Decide?](https://arxiv.org/abs/2610.24929): zero-training baseline, distillation from reasoning teachers, and one-forward capability limits.
- [Gemini Decision 2 launch blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) (Google, 2026-12-15): 79 score, 120–170 ms, same price, mixed three-type examples, and Google internal use cases.
- [Gemini Decisions API: how Google's decision model works, costs, and compares](https://www.eesel.ai/blog/gemini-decisions-api) (eesel, 2026-11-24): clear write-up of Gemini Decision 1’s mechanism, cost, limits, and comparison with Jev and OpenAI.

## Sources and acknowledgments

Data looked up on 2026-12-01, mostly third-party reporting and host pages: [Artificial Analysis Decision Index v2](https://artificialanalysis.ai/articles/decision-index-v2), [Gemini Decisions API coverage](https://aiweekly.co/alerts/google-launches-gemini-decisions-api-at-010-per-1m-tokens), [eesel: Gemini Decisions API](https://www.eesel.ai/blog/gemini-decisions-api), [OpenAI Decisions API pricing coverage](https://fourweekmba.com/ai-openai-prices-decisions-api-0-10-m-input-no-output-fees/), [Jev 1.14 on OrcaRouter](https://www.orcarouter.ai/models/typesafe/jev-1.14); usage from [OpenRouter Decisions ranking](https://openrouter.ai/rankings/decisions) (CC BY 4.0; updated 2026-12-16 to data through 2026-12-15; first edition through 2026-11-30); leaderboard snapshots from the Decision Model summary. Official docs were not re-checked item by item.

**Gemini Decision 2 sources** (added 2026-12-16): scores, latency, price, usage, and use cases from the [Google launch blog](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-decision-2/) (2026-12-15); migration, confidence, input types, question/context limits, and limitations from [Google Decisions API docs](https://aistudio.google.com/docs/decisions-api) (read 2026-12-16); enterprise hosting in [Gemini for business docs](https://docs.cloud.google.com/gemini/platform/models/capabilities/decisions); third-party hosting on [OpenRouter](https://openrouter.ai/google/gemini-decision-2). All vendor-stated; no independent retest.

Request bodies from these three official docs: [TypeSafe Choice](https://docs.typesafe.ai/primitives/choice), [OpenAI Decisions API](https://developers.openai.com/api/docs/guides/decisions), [Google Decisions API](https://aistudio.google.com/docs/decisions-api.md). Microsoft’s request body and pricing from [Microsoft-Decision-1.1 GA](https://commandline.microsoft.com/microsoft-decision-model-ga) and [Foundry docs](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/how-to/use-foundry-models-microsoft-decision); 85 ms and 32K tokens from third-party [wilsonwu.me](https://wilsonwu.me/blog/2026/microsoft-decision-1/) and [innfactory.ai](https://innfactory.ai/en/ai-models/microsoft-decision-1/). Figures and tone draw on Maarten Grootendorst’s [A Visual Guide to Agent Harnesses](https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-agent-harnesses): thick black outlines, flat fills, progressive unpacking, conversational explanation. Prose and figures were rewritten and redrawn.
