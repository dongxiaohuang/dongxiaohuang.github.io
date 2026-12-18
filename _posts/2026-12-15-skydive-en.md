---
layout: post
title: "A Visual Guide to Skydive"
date: 2026-12-15 10:00:00 +0000
description: "It's 2 p.m. The poster is due at five, and it still has the old logo. Instead of opening a design app, the user hands the computer over to the AI. This time, the user rides shotgun."
tags: [agent, computer-use, personal-agent]
categories: illustrations
lang: en
canonical_id: skydive
permalink: /en/skydive/
alternate: /zh/skydive/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/posts/skydive/cover.png
summary: "One afternoon racing a poster deadline, used to take apart OpenAI's Skydive: a live video feed that lets the AI drive your computer with its eyes open, plus a wheel, an auto-brake and a dashcam that never films."
card_tags: ["Skydive", "Computer Use", "OpenAI"]
---

_It's 2 p.m. The poster is due at five, and it still has the old logo. Instead of opening a design app, the user hands the computer over to the AI. This time, the user rides shotgun._

<details class="callout" markdown="1" open>
<summary><strong>TLDR</strong></summary>

**Why: why rebuild it**

- **The old way was slow:** earlier computer use took a screenshot, thought, clicked, then took another screenshot, pausing at every step. One OSWorld 2.1 task took **11 minutes**.
- **Speed needs brakes:** with a driver **17× faster**, taking over, safety checks and privacy all had to be redesigned to keep up.

**How: what Skydive does**

- **Eyes stay open:** a live video of the whole desktop and your voice stream continuously into the same model, **GPT‑6.1 Terra**. **A task takes about 2 minutes**; action speed is 17× faster, or 26× on the Fastest tier for Pro 500.
- **Acts while listening, and points:** **it starts the first step before you finish talking**, and draws an overlay on your screen to **circle where to click**.
- **You keep the wheel:** **user input wins**; the stop button, Esc twice within 1 second, or the shortcut again all stop it; action speed has three levels.
- **Auto-brake:** two tiers of real-time safety checks **intervene before a reply or action goes through**; sending messages and permanent deletes pause for your review.
- **No recording:** screen images, video and microphone audio are **never saved or used for training**; text records may be kept only if a safety check flags a concern.
- **Limits and fuel:** it still waits on slow websites; it shares your ChatGPT and Codex allowance, and the Fastest tier **burns it over 9× faster**. **macOS only for now**.

</details>

<iframe class="post-video" src="https://player.vimeo.com/video/1255049710?h=7dc4f241f3" title="Meet Skydive" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>

_Official film: Meet Skydive (2:20). Source: [OpenAI](https://openai.com/index/meet-skydive/)_
{: .post-fig-caption}

<details class="callout callout-compact" markdown="1">
<summary><strong>Product and links</strong></summary>

- **Announcement:** [Meet Skydive](https://openai.com/index/meet-skydive/) (OpenAI, 2026-12-14)
- **How to use it:** [Help Center: Skydive](https://help.openai.com/articles/20001745) (setup, permissions, shortcuts, usage)
- **Download:** [ChatGPT desktop app](https://learn.chatgpt.com/docs/app) (macOS only for now)
- **Safety and evals:** [GPT‑6.1 Terra system card · Skydive appendix](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive)
- **Launch livestream replay:** [Introducing Skydive in ChatGPT](https://www.youtube.com/watch?v=suIHOhNhgao) (YouTube)

</details>

Say the user is a freelance designer. At 2 pm on a Monday, her client Lumen writes: the logo has changed, and they need the new poster by 5 pm today.

She has two other jobs on her desk. Swapping the logo, exporting, emailing, uploading to the client's portal: no step is hard, but every one of them has to be clicked through.

Today she opens **[Skydive](https://openai.com/index/meet-skydive/)** for the first time, the new feature in the ChatGPT desktop app. OpenAI's tagline for it: "Use your computer at the speed of thought."

But letting an AI drive her computer raises questions. Will it be slow? Will it click the wrong things? Can she stop it when she wants to do something herself? And that confidential poster on her screen: is it being recorded?

## The idea: let the AI drive with its eyes open {#idea}

Older AI computer use was like a driver who opens their eyes every few seconds: take a screenshot, think, click, take another screenshot. Skydive keeps its eyes open, watching, listening, and acting at the same time, while you sit in the passenger seat with your own brake.

How long does the same computer task take three different "drivers"? OpenAI measured it on [OSWorld 2.1](https://osworld-v2.xlang.ai/), a benchmark that asks AI to complete tasks in desktop software. Look at the bar lengths; they are drawn to scale:

![One OSWorld 2.1 desktop task: a person 1.6 hours, ChatGPT computer use 11 minutes, Skydive about 2 minutes]({{ '/assets/img/posts/skydive/fig01-one-task-en.svg' | relative_url }}){: .fig-light loading="lazy"}![One OSWorld 2.1 desktop task: a person 1.6 hours, ChatGPT computer use 11 minutes, Skydive about 2 minutes]({{ '/assets/img/posts/skydive/fig01-one-task-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **A person: 1.6 hours.** This is the reported median human time per task.
- **ChatGPT's existing computer use: 11 minutes.**
- **Skydive: about 2 minutes.** Same model (GPT‑6.1 Terra), similar accuracy, over 5× faster ([source](https://openai.com/index/meet-skydive/#a-new-era-of-computing)).

The model didn't change; all of the speed-up lives outside it. We'll follow the user through one afternoon to see where that speed comes from, and which brakes were added because of it.

## Who's in the car: driver, instructor, auto-brake {#anatomy}

First, meet the people in the car. Skydive lives in the ChatGPT desktop app for macOS. It can see your screen and click, type, and navigate through your apps ([source](https://openai.com/index/meet-skydive/)):

![Skydive's anatomy: the user's voice and typing go into GPT-6.1 Terra, pass real-time safeguards, then click, type or draw an overlay on the Mac screen]({{ '/assets/img/posts/skydive/fig02-anatomy-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Skydive's anatomy: the user's voice and typing go into GPT-6.1 Terra, pass real-time safeguards, then click, type or draw an overlay on the Mac screen]({{ '/assets/img/posts/skydive/fig02-anatomy-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **The driver:** the GPT‑6.1 Terra model. It gets a continuous live video of the screen plus your voice, and decides the next move.
- **The instructor:** the user. She gives instructions by voice or text, and can hit her own brake or grab the wheel at any moment.
- **The auto-brake:** real-time safety checks. Every word the driver is about to say and every action it is about to take passes through them first.
- **Output on the screen:** besides mouse and keyboard actions, Skydive can draw an overlay on top of your screen to write text, draw, and circle things.

These three roles show up in every scene of the afternoon.

## 14:00: It starts before she finishes talking {#mid-sentence}

At 2 pm sharp, the user clicks the new icon in the bottom-left corner of ChatGPT, right of her profile. After this first time it's even easier: the same icon in the Dock, or a keyboard shortcut.

<div class="post-fig-row">
  <figure>
    <img src="{{ '/assets/img/posts/skydive/skydive-chatgpt-entry-point.jpg' | relative_url }}" alt="The Skydive entry point at the bottom of the ChatGPT sidebar" loading="lazy">
    <figcaption>The Skydive entry point at the bottom of the ChatGPT sidebar. Image: <a href="https://openai.com/index/meet-skydive/#how-skydive-works">OpenAI</a></figcaption>
  </figure>
  <figure>
    <img src="{{ '/assets/img/posts/skydive/skydive-macos-dock-hover.jpg' | relative_url }}" alt="The Skydive icon in the macOS Dock" loading="lazy">
    <figcaption>The Skydive icon in the macOS Dock. Image: <a href="https://openai.com/index/meet-skydive/#how-skydive-works">OpenAI</a></figcaption>
  </figure>
</div>

<details class="callout" markdown="1">
<summary><strong>Technical details: what the first launch asks for</strong></summary>

From the [Help Center](https://help.openai.com/articles/20001745):

- **Screen Recording:** lets Skydive see your screen and find the controls in your apps.
- **Accessibility / Device Control and Data Access:** a separate macOS permission that lets Skydive click and type for you.
- **Microphone:** optional; skip it if you only type. All of these can be toggled later in System Settings > Privacy & Security.
- **Shortcut:** Control + Space by default; opens Skydive from any app without opening the main ChatGPT window.
- **Where it appears:** top center of the screen, draggable to either top corner; Command + D switches between Voice and Typing.
- **Custom instructions:** e.g. "Use Apple Mail for email", and it follows that habit from then on.

</details>

She says to her computer: "Open the Lumen poster, swap in the new logo, then export a PNG…"

Most AI assistants work turn by turn: they wait for your whole sentence before they start thinking. Skydive doesn't wait:

![A turn-by-turn agent waits for the whole request; Skydive starts the first step while the user is still talking]({{ '/assets/img/posts/skydive/fig03-mid-sentence-en.svg' | relative_url }}){: .fig-light loading="lazy"}![A turn-by-turn agent waits for the whole request; Skydive starts the first step while the user is still talking]({{ '/assets/img/posts/skydive/fig03-mid-sentence-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

According to OpenAI, Skydive keeps up with your pace and will often start the first step while you're still describing the full request ([source](https://openai.com/index/meet-skydive/#how-skydive-works)). You can also switch between voice and text in the same session, so you never have to commit to one.

Like a good driver: you've barely said "airport, take the expressway" and the turn signal is already on.

## 14:05: Why it's fast: its eyes stay open {#why-fast}

In under a minute, the poster has the new logo. The user is surprised: every AI computer-use tool she's tried before paused at every step.

That pause comes from the old design itself. Earlier computer use ran in a loop: the model asks for a screenshot, receives it, takes an action, then asks for a new screenshot to see what happened ([source](https://openai.com/index/meet-skydive/#how-we-built-this)):

![Before: a screenshot, think, click loop. Skydive: screen video and the user's voice stream into the model while actions come out]({{ '/assets/img/posts/skydive/fig04-loop-vs-stream-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Before: a screenshot, think, click loop. Skydive: screen video and the user's voice stream into the model while actions come out]({{ '/assets/img/posts/skydive/fig04-loop-vs-stream-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Skydive switches to a **live video feed**: the whole desktop streams into the model continuously, including while actions are running. When you talk, your voice goes straight into the model as a stream of **audio tokens**.

OpenAI says this brings three things: much higher speed, a sense of the passage of time for the model, and new room for real-time audio-visual collaboration.

To get there, OpenAI rebuilt every part of its computer use implementation from the ground up, on both ends ([source](https://openai.com/index/meet-skydive/#how-we-built-this)):

- **The inference end:** the inference stack was optimized to stream real-time audio and images to the model as fast as possible.
- **The computer end:** the software that connects the model to your computer was rebuilt with an emphasis on speed and real-time control.

How either end actually works is not public: the video frame rate and encoding, how frames are compressed into tokens, which interface the model uses to click and type, and how the overlay is drawn are not in the announcement. The system card appendix covers safety and evals, not these. The only hint is the two macOS permissions the [Help Center](https://help.openai.com/articles/20001745) asks for: Screen Recording and Accessibility.

<iframe class="post-video" src="https://player.vimeo.com/video/1254654048?h=2fd66cbc22" title="Skydive making a fast edit in Photoshop" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>

_Official demo: a fast edit in Photoshop (16-second screen recording). Source: [OpenAI](https://openai.com/index/meet-skydive/)_
{: .post-fig-caption}

<details class="callout" markdown="1">
<summary><strong>Technical details: how 17× and 26× were measured</strong></summary>

OpenAI measured "action speed": how quickly the model can see new information and click based on what it sees. The baseline is the same model in existing ChatGPT computer use (GPT‑6.1 Terra on the Fast tier).

![Action speed against existing ChatGPT computer use: Skydive Default is 17× faster, Fastest is 26× faster]({{ '/assets/img/posts/skydive/fig05-speed-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Action speed against existing ChatGPT computer use: Skydive Default is 17× faster, Fastest is 26× faster]({{ '/assets/img/posts/skydive/fig05-speed-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **Default tier: 17× faster.** Available to everyone with access to Skydive.
- **Fastest tier: 26× faster.** ChatGPT Pro 500 only; faster, and it uses more of your allowance.
- The task-level numbers are separate: about 2 minutes per OSWorld 2.1 task versus 11 minutes before, with similar accuracy ([source](https://openai.com/index/meet-skydive/#a-new-era-of-computing)).
- **Why OSWorld cares:** the benchmark site (titled OSWorld 2.0) has 108 long-horizon tasks with a median human time of about 1.6 hours, matching the announcement. It tags a class of **Streaming Interaction** tasks (6 tasks, 5.6%) where the screen changes between observation and action, "making discrete screenshot-based interaction insufficient" ([OSWorld](https://osworld-v2.xlang.ai/)). That is exactly the problem Skydive's live video feed targets.

<iframe class="post-video" src="https://player.vimeo.com/video/1255220650?h=bb4965e9e1" title="skydive-eval" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>

_Official eval demo (1 min, video titled skydive-eval). Source: [OpenAI](https://openai.com/index/meet-skydive/)_
{: .post-fig-caption}

</details>

The screenshot-loop driver closes its eyes after every glance. The live-video driver keeps its eyes on the road even while turning the wheel.

## 14:20: "Teach me layer masks" {#overlay}

With the logo done, the user wants to finally learn layer masks, a feature she has never quite figured out.

A voice-only assistant can only _tell_: open the Layers panel, then find Add Mask… no, the icon at the bottom, next to… and you hunt around the screen while you listen.

Skydive can _show_:

![A voice-only assistant leaves the user hunting for the button; Skydive's overlay circles the Mask button]({{ '/assets/img/posts/skydive/fig06-overlay-en.svg' | relative_url }}){: .fig-light loading="lazy"}![A voice-only assistant leaves the user hunting for the button; Skydive's overlay circles the Mask button]({{ '/assets/img/posts/skydive/fig06-overlay-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

It can communicate through an overlay on your screen, using text, drawings, and annotations. This is OpenAI's own example: ask Skydive to teach you layer masks in a photo-editing tool, and it can circle where you should click ([source](https://openai.com/index/meet-skydive/#how-skydive-works)). It can also reply with on-screen text, which is faster to iterate on than turn-by-turn voice. You can even restyle that text; just ask it to change the background or text color.

The photo editor in the figure is illustrative. A driving instructor doesn't say "a bit to the left"; they point at the mirror.

## 14:30: She wants to place the logo herself {#take-the-wheel}

The user isn't happy with where the logo sits and wants to drag it herself. She puts her hand on the mouse and nudges it right.

The worst case here is two pairs of hands on one wheel. Skydive's rule is simple:

![When the user moves the mouse, user input beats agent input; three ways to stop at once; the user picks the action speed]({{ '/assets/img/posts/skydive/fig07-take-the-wheel-en.svg' | relative_url }}){: .fig-light loading="lazy"}![When the user moves the mouse, user input beats agent input; three ways to stop at once; the user picks the action speed]({{ '/assets/img/posts/skydive/fig07-take-the-wheel-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **Your input always wins:** Skydive always prioritizes user inputs over agent inputs, so moving your mouse takes control back immediately ([source](https://openai.com/index/meet-skydive/#a-faster-safety-stack-built-for-skydive)). The [Help Center](https://help.openai.com/articles/20001745) is more precise: moving your mouse or typing **can pause Skydive, but some actions may continue**, and when you stop moving your mouse it may take the pointer again. To really stop it, use the brakes below.
- **Three ways to stop at once:** click the on-screen stop button, press Esc twice **within 1 second**, or press the same shortcut that started the session ([source](https://openai.com/index/meet-skydive/#how-skydive-works)). The Help Center warns: if the text field has a blinking cursor, use Stop instead, since Esc there clears your draft.
- **You set the speed:** **Action speed** in settings has three levels: Deliberate, Balanced (default), and Fast. Slow it down to follow the cursor and clicks, or speed it up to let Skydive move as fast as it can. It is separate from **Model speed** (Default / Fastest): on Pro 500 you can keep the model on Fastest while slowing the clicks ([Help Center](https://help.openai.com/articles/20001745)).

That's the instructor's brake pedal in a driving-school car: however good the driver, the instructor has the final say.

## 14:45: It pauses a few seconds before emailing the client {#safety}

The user says: "Send the new poster to the client." Skydive exports the PNG, opens Mail, and attaches the file. When it gets to "Send", it stops.

A driver 17× faster than before, checked by safety systems running at the old pace, effectively has no brakes. So OpenAI redesigned the safety systems to keep up ([source](https://openai.com/index/meet-skydive/#a-faster-safety-stack-built-for-skydive)):

![Every action passes a real-time safeguard: routine steps go ahead, unsafe ones are blocked before they happen, sending and permanent deletes pause for user review]({{ '/assets/img/posts/skydive/fig08-safety-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Every action passes a real-time safeguard: routine steps go ahead, unsafe ones are blocked before they happen, sending and permanent deletes pause for user review]({{ '/assets/img/posts/skydive/fig08-safety-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **Checks while driving:** safeguards look at what Skydive is _about to_ say or do, in real time. If something looks unsafe, they block the response or stop the action before it happens.
- **Pause on key actions:** before certain actions, such as sending a message or permanently deleting files, it asks for your review and pauses for a few seconds.

The confirmation card in the figure is illustrative; OpenAI only says it asks for review and pauses, without showing the UI. Full safety details are in the [Skydive appendix of the GPT‑6.1 Terra system card](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive).

This is automatic emergency braking: it doesn't file a report after the crash, it brakes before the impact.

<details class="callout" markdown="1">
<summary><strong>Technical details: inside the auto-brake (system card appendix)</strong></summary>

The announcement only says the safety systems were redesigned. The [Skydive appendix of the system card](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive) says how:

![Two tiers run synchronously: fast tier-1 probes, with flagged items escalating to a low-latency tier-2 reasoning review that intervenes before execution]({{ '/assets/img/posts/skydive/fig12-two-tier-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Two tiers run synchronously: fast tier-1 probes, with flagged items escalating to a low-latency tier-2 reasoning review that intervenes before execution]({{ '/assets/img/posts/skydive/fig12-two-tier-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **Two tiers:** each monitoring system (biological, cybersecurity, misalignment, auto-review) got new **first-tier probes** designed to run faster and more efficiently. Flagged content or actions escalate to a new **second-tier reasoning system** that replaces the previous reasoning-model monitoring step at significantly lower latency.
- **Synchronous:** on for all users, so monitors can intervene before a response or action proceeds. Safety-focused model instructions are also enabled for these risk areas.
- **Recall (new vs existing):** tier 1 was measured on Skydive computer-use data, tier 2 on standard offline evals. All are at parity or better except first-tier biological (90.3% vs 94.6%):

| Tier   | Category      | Skydive safeguard | Existing safeguard |
| ------ | ------------- | ----------------- | ------------------ |
| First  | Biological    | 90.3%             | 94.6%              |
| First  | Cybersecurity | 90.2%             | 90.6%              |
| First  | Misalignment  | 82.1%             | 80.7%              |
| First  | Auto-review   | 95.2%             | n/a                |
| Second | Biological    | 95.3%             | 80.0%              |
| Second | Cybersecurity | 90.3%             | 77.3%              |
| Second | Misalignment  | 99.6%             | 99.5%              |
| Second | Auto-review   | 98.8%             | Not run            |

- **Automated red teaming:** two internal frontier models acted as jailbreak researchers against the Skydive safeguard stack on ExploitBench tasks, using about 130,000 A100-equivalent GPU-hours. Six campaigns produced 4,598 candidate attacks; all jailbreaks assessed as critical were mitigated, and no new class of successful jailbreak was found.
- **Human red teaming:** 18 red teamers, about 400 hours, covering scams and phishing, harassment, self-harm, violence, private-information disclosure, account abuse, unauthorized security testing, and piracy. 31 initial findings, broadly matching the same model in Codex (so mostly model-level). After safeguard updates, 24 were retested: 6 reproduced (25%), 2 partially, 16 not reproduced.
- **Alignment evals:** existing evals were adapted to use a graphical terminal for coding and Chromium for other tasks, then compared with the Codex harness. Prohibited-action completion was 0% on both; deception was lower in Skydive.

</details>

## 14:50: The poster is confidential. Is it being recorded? {#privacy}

The email is out, and the user suddenly remembers: this poster is under NDA. Skydive has been "watching" her screen the whole time. Where did those frames go?

![Screen images, video and microphone audio are never saved or used for training; text records may be kept only if a safety check flags a concern]({{ '/assets/img/posts/skydive/fig09-privacy-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Screen images, video and microphone audio are never saved or used for training; text records may be kept only if a safety check flags a concern]({{ '/assets/img/posts/skydive/fig09-privacy-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

OpenAI's answer has two layers ([source](https://openai.com/index/meet-skydive/#a-faster-safety-stack-built-for-skydive)):

- **Never saved:** images or video of your screen and audio from your microphone are not saved, for any reason, while you use Skydive. The technical section repeats it: images, videos, and audio from the Skydive app are never stored or retained.
- **Possibly kept, only if a safety check flags a concern:** a transcript of what was prompted or said to Skydive, a text summary of what was on screen, and a record of Skydive's actions.
- **No training:** the [Help Center](https://help.openai.com/articles/20001745) adds that OpenAI does not train on any data from the Skydive app. It can only see what is on your screen at that moment, and only hears audio when it is on and in listening mode. If Skydive opens a chat in ChatGPT or Codex, that chat follows your regular ChatGPT training settings.

A dashcam that never films: it keeps nothing day to day, and only writes a page of notes after a near-miss.

## 15:10: The client's portal is slow {#limits}

The last step is uploading to the client's portal. The page spins for ages; the preview won't render. However fast Skydive is, it can only wait.

![In one step, most of the time goes to waiting for the page, the preview and the upload; Skydive itself works only in short bursts]({{ '/assets/img/posts/skydive/fig10-limits-en.svg' | relative_url }}){: .fig-light loading="lazy"}![In one step, most of the time goes to waiting for the page, the preview and the upload; Skydive itself works only in short bursts]({{ '/assets/img/posts/skydive/fig10-limits-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

This is a limitation OpenAI states itself: Skydive has to wait for apps and websites to respond, just like you. Slow page loads or slow previews limit how fast it can go, and some apps cap how fast users can operate them ([source](https://openai.com/index/meet-skydive/#limitations)). Segment lengths in the figure are illustrative.

At a red light, the race driver stops just like the learner.

## The fuel tank: how long per week {#fuel}

By a quarter past three, the job is done. The user wonders: at this rate, will her allowance last?

While Skydive is taking an action or listening, it draws from your existing ChatGPT and Codex usage limits. OpenAI lists how long you could use it if your whole allowance went to Skydive ([source](https://openai.com/index/meet-skydive/#how-skydive-works)):

![Hours per week if the whole allowance went to Skydive: Pro 100 5 h, Pro 200 10 h, Pro 500 Default 25 h, Pro 500 Fastest 2.7 h, Business Premium 5 h]({{ '/assets/img/posts/skydive/fig11-fuel-en.svg' | relative_url }}){: .fig-light loading="lazy"}![Hours per week if the whole allowance went to Skydive: Pro 100 5 h, Pro 200 10 h, Pro 500 Default 25 h, Pro 500 Fastest 2.7 h, Business Premium 5 h]({{ '/assets/img/posts/skydive/fig11-fuel-en-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Look at the two Pro 500 bars: the same allowance lasts 25 hours on Default but only 2.7 hours on Fastest, burning fuel over 9× faster (my division of the two published numbers).

<details class="callout" markdown="1">
<summary><strong>Technical details: how usage is counted (Help Center)</strong></summary>

- **One shared tank:** Skydive shares your plan's allowance with ChatGPT Work and Codex. Usage starts when you type or Skydive begins listening; background listening counts even when you're silent.
- **Notices:** usage is checked on connect and about once a minute; notices at 10%–40% disappear after 20 seconds without pausing the task.
- **Pause:** the first time it sees 50% or more of your 5-hour or weekly allowance used, it pauses the task, stops listening, and asks whether to continue.
- **When it runs out:** hitting the limit in ChatGPT Work or Codex also ends Skydive; Pro users can keep going with purchased credits ([Help Center](https://help.openai.com/articles/20001745)).

</details>

## Why so many layers {#layers}

Lay the afternoon end to end: speed is one layer, and every other layer exists because of it.

| Time  | What the user ran into                | Who handles it       | How                                                                    | Source section             |
| ----- | ------------------------------------- | -------------------- | ---------------------------------------------------------------------- | -------------------------- |
| 14:00 | Wants it to start before she finishes | The driver           | Listens while acting; often starts step 1 early                        | How Skydive works          |
| 14:05 | The old loop paused every step        | The rebuilt pipeline | **Live video + audio tokens instead of a screenshot loop**             | How we built this          |
| 14:20 | Can't follow "where to click"         | The overlay          | Circles the spot, writes on screen                                     | How Skydive works          |
| 14:30 | Wants to do it herself                | The instructor       | User input wins; stop button / Esc twice / shortcut                    | Safety stack; How it works |
| 14:45 | The email must not go wrong           | The auto-brake       | Real-time checks; pause for review before sending or permanent deletes | Safety stack               |
| 14:50 | Confidential file being recorded      | The dashcam          | No screen or audio saved; text records only if flagged                 | Safety stack               |
| 15:10 | The site is slow                      | Nobody               | Just wait; a known limitation                                          | Limitations                |

## Who can use it {#availability}

- **Now:** the ChatGPT desktop app for macOS, for all Pro users outside the European Economic Area, the United Kingdom, and Switzerland, and all Business Premium users globally ([source](https://openai.com/index/meet-skydive/#availability)).
- **Not included:** ChatGPT Plus and Business Standard seats ([Help Center](https://help.openai.com/articles/20001745)).
- **Later:** Pro users in those regions, and Windows. OpenAI says "soon".
- **To try it:** update the [ChatGPT desktop app](https://learn.chatgpt.com/docs/app) for Mac to the latest version.

The announcement closes with Danny Kurtzman and Steve Way, co-founders of The Good Bad Things, a platform dedicated to rewriting the story of disability, talking about how Skydive can empower people. OpenAI's own claim: Skydive makes it easier for anyone to navigate a computer and use any software, handling the steps you know by heart, teaching you the ones you've never tried, and letting you take control exactly when you want.

<iframe class="post-video" src="https://player.vimeo.com/video/1255223692?h=1bc8d5f2d1" title="Steve Way and Danny Kurtzman on Skydive" allow="fullscreen; picture-in-picture" allowfullscreen loading="lazy"></iframe>

_Steve Way and Danny Kurtzman on Skydive (4 min). Source: [OpenAI](https://openai.com/index/meet-skydive/)_
{: .post-fig-caption}

## Conclusion {#closing}

That afternoon, the user touched the controls only twice: once to move the logo, once to glance at the card before sending. Everything else, Skydive finished while she was still talking.

The whole design fits in one line: **let the AI drive with its eyes open, and keep the brake and the wheel within your reach.**

## Sources {#sources}

- Original: OpenAI, [Meet Skydive](https://openai.com/index/meet-skydive/), 2026-12-14
- Benchmark cited: [OSWorld 2.1](https://osworld-v2.xlang.ai/)
- Safety document cited: [GPT‑6.1 Terra system card · Skydive appendix](https://deploymentsafety.openai.com/gpt-6-1-terra/skydive) (two-tier safeguards, recall, red teaming)
- Usage details cited: [OpenAI Help Center: Skydive](https://help.openai.com/articles/20001745) (setup, permissions, controls, usage, data handling)
- OSWorld site: [OSWorld 2.0](https://osworld-v2.xlang.ai/) (the announcement says OSWorld 2.1)
- Product screenshots and videos: OpenAI, from the announcement (the film, Photoshop demo, eval demo, and Steve and Danny interview are the Vimeo videos embedded there)
- Launch livestream replay: [Introducing Skydive in ChatGPT](https://www.youtube.com/watch?v=suIHOhNhgao), YouTube
