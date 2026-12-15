---
layout: post
title: "A Visual Guide to Muse Product Design"
date: 2026-12-07 12:00:00 +0000
description: "The user hands Muse a long to-do list. Over one week, every new thing it can do brings a new problem."
tags: [agent, personal-agent, product-design]
categories: illustrations
lang: en
canonical_id: muse-product-design
permalink: /en/muse-product-design/
alternate: /zh/muse-product-design/
toc_style: dashes
related_posts: false
listed: true
cover: assets/img/posts/muse-product-design/cover.png
summary: "Meta's personal agent Muse, told through the user's first week: each new ability brings a new problem, and each problem gets a design answer."
card_tags: ["Muse", "Personal Agent", "Product Design"]
---

_The user hands Muse a long to-do list. Over one week, every new thing it can do brings a new problem._

In the previous guide, [_A Visual Guide to Muse Security Architecture_]({{ '/en/muse-security-architecture/' | relative_url }}), the user gave her email and credit card to **Muse**, Meta's personal agent, and a scammer spent a week trying to talk them out of it. That one was about how Muse keeps bad actors out.

This one is about the other half: on days with no bad actors, how Muse gets the user's work done, and why it looks the way it does.

Say the user is a freelance designer. She has lots of clients and lots of email, her expense claims always slip to the end of the month, and the dinner she promised her parents keeps getting pushed back. She carries a to-do list in her head that keeps growing, and she runs through it at night when she can't sleep.

On Monday evening she installs Muse, picks an avatar, and then stares at the empty input box: what should I have it do?

Over the next seven days, each time Muse shows off a new ability, a new problem comes with it. Muse's design is a series of fixes for those problems, one after another.

## Meta's idea: let it do the work, not make more work {#idea}

The original post says the magic of Muse is watching it actually get things done for you. The first line of its system prompt is ([source](https://muse.ai/blog/how-we-designed-muse)):

> _Your purpose is to make your user’s life better._

But an assistant that can really get things done, and that speaks up on its own, can easily become a different kind of burden. So the whole design comes down to one line: **let it work on its own, speak up only when it's worth it, and ask first before anything hard to undo.**

Give the same sentence, "keep an eye on things for me this week", to four kinds of AI, with one typical example in each square. In the top row, it moves only when the user speaks; in the bottom row, it moves on its own. The left column only talks; the right column acts:

![Four kinds of AI assistant reacting to the same request: chatbot, turn-by-turn agent, proactive briefing and Muse]({{ '/assets/img/posts/muse-product-design/fig01-four-assistants.svg' | relative_url }}){: .fig-light loading="lazy"}![Four kinds of AI assistant reacting to the same request: chatbot, turn-by-turn agent, proactive briefing and Muse]({{ '/assets/img/posts/muse-product-design/fig01-four-assistants-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **Chatbot (e.g. ChatGPT): one reply, then it waits.** It gives you five time-management tips, and you still have to do the work.
- **Turn-by-turn agent (e.g. Manus): one task, then it waits.** It can act, but if you don't send the next message, it stops there.
- **Proactive briefing (e.g. ChatGPT Pulse): it speaks up, but doesn't act.** It pushes a set of update cards every morning; after reading them, the user still does the work herself.
- **Muse: works quietly, speaks up once.** Expenses, the dinner booking and the contract all get handled in the background. Only one thing really needs her: client A is late paying.

The example in each square is my own classification, based on how each product is most typically used, and their replies in the figure are illustrative. The boundaries are moving too: ChatGPT, for example, can also run scheduled tasks, and everyone is heading for the bottom-right corner. The original post's own comparison is a single sentence: "Unlike other AI apps, Muse isn't a turn-by-turn experience."

## Where Muse lives: a computer of its own, and the user's phone {#anatomy}

Anyone who has had a personal assistant knows that a good assistant has their own desk and computer, and all you need is a phone: to hand over tasks, check progress and sign off. Muse is split the same way:

![On the left, Muse's own computer with a file system, terminal and browser; on the right, the screens on the user's phone]({{ '/assets/img/posts/muse-product-design/fig02-anatomy.svg' | relative_url }}){: .fig-light loading="lazy"}![On the left, Muse's own computer with a file system, terminal and browser; on the right, the screens on the user's phone]({{ '/assets/img/posts/muse-product-design/fig02-anatomy-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **On the left is Muse's own computer:** it has a file system and a terminal, so it can write code and build tools for the task at hand; and a full browser, so it can search, browse websites, fill in forms, and complete bookings and purchases ([source](https://muse.ai/blog/how-we-designed-muse)). It can produce documents, PDFs and web pages.
- **It is always working:** once you set a goal or a task, it keeps going and follows up, both on schedule and when something relevant happens. All of this runs alongside whatever you mention in passing in the conversation.
- **On the right is the user's phone:** each panel is a screen, and each one matches one of the days that follow.

Giving it an avatar and a personality was, in the original post's words, "the most natural choice". In a long conversation, talking to a company logo feels strange, and everyone on the team pictured someone different. So Muse lets each person create their own: avatar, name and style. It became one of users' favourite features. The author's Muse is called Veda, a Sanskrit name meaning wisdom.

## Monday: not knowing what to ask {#monday}

The user stares at "Ask me anything…" in the input box, types a few words, and deletes them. She knows it is capable; she just can't think of the first thing to hand over.

Most AI apps give you exactly this: an empty box, which assumes you already know what it can do. The original post says early testing turned up this problem unexpectedly: Muse could do so much that people didn't know where to start ([source](https://muse.ai/blog/how-we-designed-muse)).

So Muse is designed to keep thinking about "what can I do for you". It generates ideas from your goals, your habits and what it has learned in conversation:

![Muse generates ideas from goals, habits and conversation]({{ '/assets/img/posts/muse-product-design/fig03-ideas.svg' | relative_url }}){: .fig-light loading="lazy"}![Muse generates ideas from goals, habits and conversation]({{ '/assets/img/posts/muse-product-design/fig03-ideas-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

The ideas show up in three ways: small tips in the first few days; suggestions in the **Ideas** tab; and, once it knows your goals, new ideas or changes to existing plans that it proposes on its own, based on what it observes and what you talk about.

A good assistant doesn't sit waiting for instructions on day one. They look through your calendar and ask: "Want me to chase these unpaid invoices?" (That line in the figure is illustrative.)

## Tuesday: three things at once {#tuesday}

On Tuesday morning, before walking into a meeting, the user sends three messages in a row: sort out this month's expenses; book a restaurant for Saturday dinner with my parents; when does that contract expire? Then she closes the app.

Many chat AIs work one question at a time: you can only say the next thing after it answers the last one, so you have to stay at the chat box. Muse doesn't work that way:

![Three requests in one long conversation, handled in parallel in the background, plus a side chat about moving house]({{ '/assets/img/posts/muse-product-design/fig04-one-conversation.svg' | relative_url }}){: .fig-light loading="lazy"}![Three requests in one long conversation, handled in parallel in the background, plus a side chat about moving house]({{ '/assets/img/posts/muse-product-design/fig04-one-conversation-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Muse has **one long conversation**, like chatting with a real person. You can interrupt it, or drop several things at once without waiting for it to finish replying. It works on multiple tasks in the background at the same time, and keeps going when the app is closed. Its memory carries across conversations and holds a lot of context ([source](https://muse.ai/blog/how-we-designed-muse)).

But in early testing, some people still wanted separate context for certain topics, more so as projects got more complex. Hence **side chats**. The user opens one just for moving house, so it doesn't get mixed up with the expenses and the dinner booking.

It's what you'd do with a human assistant too: you mention three things in the corridor, they note them down, you go to your meeting and they go and do them. For something as big as moving house, you'd book a separate time to talk it through.

## Wednesday: it speaks first {#wednesday}

On Wednesday afternoon, the user's phone lights up. Muse says: client A's payment is 15 days late; want me to draft a reminder email? It's the first message Muse has sent her on its own this week.

An AI that messages you on its own can easily turn into spam. The original post is blunt about it: since Muse can message you without being prompted, the bar for sending a message has to be high, and every message has to be genuinely helpful and worth the interruption ([source](https://muse.ai/blog/how-we-designed-muse)).

![Of five things finished in the background, only one is worth notifying the user about; the rest go to the activity log]({{ '/assets/img/posts/muse-product-design/fig05-proactive.svg' | relative_url }}){: .fig-light loading="lazy"}![Of five things finished in the background, only one is worth notifying the user about; the rest go to the activity log]({{ '/assets/img/posts/muse-product-design/fig05-proactive-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

When background work is done, Muse first judges whether the result is worth showing you, and notifies you only when there is something genuinely new or a decision you need to make. The other four things from that day, the user would only see in the activity log.

The original post reckons the default level is right for most people. You can also tell your Muse at any time to turn messages off, send fewer, or send more. The four-step dial in the figure is my illustration; in practice you adjust it by telling it in one sentence.

Speaking up first also forced a small decision. When the message arrives, the user replies three times in a row: "OK", "and book Saturday's dinner while you're at it", "what about the contract?"

![A flat transcript compared with chat bubbles]({{ '/assets/img/posts/muse-product-design/fig06-bubbles.svg' | relative_url }}){: .fig-light loading="lazy"}![A flat transcript compared with chat bubbles]({{ '/assets/img/posts/muse-product-design/fig06-bubbles-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Once messages no longer go back and forth in turns, and users love to send several in a row (the author jokes, "like me"), a flat, unbroken transcript becomes unreadable. So Muse uses **chat bubbles**: they mark where one thought ends and the next begins.

A good assistant's notes to you come one card at a time too, not as one long roll of paper.

## Thursday: what is it actually doing? {#thursday}

The user is in meetings all Thursday. Muse is busy in the background all day, and that makes her a little uneasy: what is it actually doing?

The original post puts it this way: "You can't trust what you can't see." Being able to do several things in the background at once is great, but it also made the team worry: what exactly is it doing? So they added more and more transparency to the interface ([source](https://muse.ai/blog/how-we-designed-muse)):

![Avatar status, activity log, permissions and an editable Memory]({{ '/assets/img/posts/muse-product-design/fig07-transparency.svg' | relative_url }}){: .fig-light loading="lazy"}![Avatar status, activity log, permissions and an editable Memory]({{ '/assets/img/posts/muse-product-design/fig07-transparency-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **A line of text under the avatar:** shows a snippet of what it is working on right now.
- **Tap the avatar:** see the full activity log, and the permissions you have approved.
- **The Memory file:** what it remembers about you, which you can read and edit directly. The permissions screen and settings are laid open to you in the same way.

Looking through Memory, the user finds that Muse has the wrong city for where her parents live, and fixes it on the spot (illustrative).

A good assistant leaves their work log open on the desk so you can flip through it whenever you pass; and if something in their notebook is wrong, you can pick up a pen and correct it.

## Friday: a three-month goal {#friday}

On Friday, the user says: "Help me save ¥30,000 by March." This isn't something that can be done today.

The original post says the team themselves started giving the agent several long-running tasks, mostly tied to goals they wanted to reach. A single activity tab was no longer enough; they needed to see at a glance everything Muse was following up on, and how it planned to get there ([source](https://muse.ai/blog/how-we-designed-muse)).

![The Goals tab: a goal broken into actionable steps]({{ '/assets/img/posts/muse-product-design/fig08-goals.svg' | relative_url }}){: .fig-light loading="lazy"}![The Goals tab: a goal broken into actionable steps]({{ '/assets/img/posts/muse-product-design/fig08-goals-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Muse is good at breaking a goal down into a plan it can carry out. The **Goals** tab keeps track of all of it. You can work with it there directly, or talk about these tasks in the chat. The amounts and steps in the figure are illustrative.

It's like the whiteboard on the wall of an assistant's office: the goal written at the top, and the steps crossed off one by one below.

## Saturday: where did the money go? {#saturday}

On Saturday, the user asks: "Where did all my money go this month?"

If the answer were a block of text, it would be long. The original post's example: if you ask someone to plan a trip, you don't want a 2,000-word reply, you want an itinerary; to track spending over time, you might want a live dashboard rather than a message every day ([source](https://muse.ai/blog/how-we-designed-muse)).

![A long block of text compared with a spending dashboard artifact]({{ '/assets/img/posts/muse-product-design/fig09-artifacts.svg' | relative_url }}){: .fig-light loading="lazy"}![A long block of text compared with a spending dashboard artifact]({{ '/assets/img/posts/muse-product-design/fig09-artifacts-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Muse can make rich, interactive outputs that it sends you in the chat, and that can also exist on their own outside the chat. They're called **Artifacts**. The examples in the original post include a spending tracker, an interactive study guide, and a dashboard for finding sleep patterns. The team thinks people will increasingly want interfaces made for them, rather than the block of text a chat gives you today.

<details class="callout" markdown="1">
<summary><strong>Technical detail: how Spaces relate to Artifacts</strong></summary>

The design post doesn't break this part down. What follows is paraphrased from a Muse internal document circulating online ([system_prompts_leaks](https://github.com/asgeirtj/system_prompts_leaks/tree/main/Meta/muse-agent)); it is unofficial and unverified.

- **A Space isn't a separate thing; it's a new name for one kind of Artifact.** There are three kinds of Artifact: Documents (generated files; once downloaded they're ordinary files with no live state), Pages (static web pages hosted on the user's computer), and Interactive apps (also hosted, but with their own database, so they keep state and survive a restart). Only Pages and Interactive apps are called **Spaces**; Documents are not.
- **The difference is whether it goes in the sidebar.** All Artifacts live in the Library; a Space can additionally be placed in the sidebar (in the navigation bar, or the spaces area below it), and moving it around doesn't change whether it's a Space.
- **Public sharing follows the same line.** Only static Pages can be published as a public link; Interactive apps can't be made public. What gets published is only a static snapshot, so data in the app's own database doesn't leak out with it, and every publish or update needs the user to approve it there and then. There is no "auto-publish".

</details>

The "track spending" step in Friday's plan is this dashboard. The numbers in the figure are illustrative.

When you ask an assistant to arrange a trip, what they hand you is an itinerary, not a long letter.

## Sunday: booking a table, paying a deposit {#sunday}

On Sunday, Muse books Saturday's dinner with the user's parents: it searches for restaurants, reads menus, compares prices and fills in the booking form, all without bothering her. When it's time to pay a ¥500 deposit, a card pops up on her phone.

There are two bad ways to handle this. Ask at every step, and the user will soon tap "Allow" on everything just to make the pop-ups go away; the original post calls this **banner blindness**. Ask about nothing, and one mistake costs real money.

Muse's default is to let ordinary web browsing through, and to stop and ask you when it reaches anything hard to undo ([source](https://muse.ai/blog/how-we-designed-muse)):

![Browsing, comparing prices and filling in forms go straight through; a hard-to-undo action like paying a deposit brings up an approval card]({{ '/assets/img/posts/muse-product-design/fig10-irreversible.svg' | relative_url }}){: .fig-light loading="lazy"}![Browsing, comparing prices and filling in forms go straight through; a hard-to-undo action like paying a deposit brings up an approval card]({{ '/assets/img/posts/muse-product-design/fig10-irreversible-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

- **It comes to you only for key actions:** the original post's examples are writing emails and buying things. This is human-in-the-loop.
- **Deterministic UI, not chat:** the original post says Muse can handle a lot in conversation, but in a few places conversation isn't enough, and the UI has to be deterministic with no room for negotiation: structured approval cards with a clear "accept / decline", and secure storage for your account passwords.
- **The line can move:** beyond the defaults, you can make it more cautious or more relaxed.

Which side of the line each action falls on in the figure is my own illustration, drawn from "stops for anything hard to undo"; the original post doesn't give a full list. Why "approval" has to go through a card rather than chat is covered in [the Wednesday section]({{ '/en/muse-security-architecture/#wednesday' | relative_url }}) of the previous guide, _A Visual Guide to Muse Security Architecture_.

An assistant can compare prices and fill in forms for you, but before charging your card, they have to hand you the bill to sign.

## The week in review: every ability brings a problem {#recap}

After seven days, Muse's design reads as a chain: each time Muse gains an ability, the user gets a new problem, and the design gets a new answer.

![The week in review: each day's new ability, the problem it brought, and the design that answers it]({{ '/assets/img/posts/muse-product-design/fig11-recap.svg' | relative_url }}){: .fig-light loading="lazy"}![The week in review: each day's new ability, the problem it brought, and the design that answers it]({{ '/assets/img/posts/muse-product-design/fig11-recap-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Notice that the right-hand column is almost entirely interface; none of it is "train the model to be smarter". The model makes it capable; the interface makes the user comfortable.

| Day       | Muse's new ability                         | the user's problem                    | Muse's design                                             | The original post's reason                            |
| --------- | ------------------------------------------ | ------------------------------------- | --------------------------------------------------------- | ----------------------------------------------------- |
| Monday    | Can do anything                            | Doesn't know where to start           | Onboarding tips, Ideas tab, proactive ideas               | In early testing, people didn't know where to start   |
| Tuesday   | One long conversation, parallel background | Too many topics in one conversation   | Side chats                                                | As projects got complex, some wanted separate context |
| Wednesday | Messages on its own                        | Too many interruptions                | A high bar, plus telling it to send fewer or more         | Proactive messages must be worth the interruption     |
| Wednesday | Messages no longer in turns                | The transcript becomes unreadable     | Chat bubbles                                              | Mark where one thought ends                           |
| Thursday  | Keeps working with the app closed          | Doesn't know what it's doing          | Avatar status, activity log, permissions, editable Memory | You can't trust what you can't see                    |
| Friday    | Runs long-term tasks                       | Loses track of what it's following up | Goals tab                                                 | Need to see everything it's following, and the plan   |
| Saturday  | Can make rich outputs                      | A block of text is the wrong shape    | Artifacts                                                 | An itinerary, not 2,000 words                         |
| Sunday    | Gets things done on the web for you        | Taps at random, or "Allow" blindly    | Approval cards only for hard-to-undo actions              | Avoid banner blindness                                |

## In the real world: the tryout that nearly got missed {#real-world}

The user here is fictional. What follows is the author Mona's own story ([source](https://muse.ai/blog/how-we-designed-muse)).

In the week before launch, she had her own Muse (Veda) handle her children's back-to-school preparation: keep an eye on the flood of school emails and the school district website, put key dates in the family calendar, add the school supplies to a shopping cart, find the hoodie her son wanted (still on sale), and book a dinner to celebrate the first day of school.

Buried in that pile of emails was the sign-up for her son's sports tryout, closing in 12 hours. She says herself that she would definitely have missed it.

![Veda reminds the author, before she boards a plane, that tryout sign-up is about to close]({{ '/assets/img/posts/muse-product-design/fig12-tryout.svg' | relative_url }}){: .fig-light loading="lazy"}![Veda reminds the author, before she boards a plane, that tryout sign-up is about to close]({{ '/assets/img/posts/muse-product-design/fig12-tryout-dark.svg' | relative_url }}){: .fig-dark loading="lazy"}
{: .post-fig}

Veda messaged her before she boarded her flight. She called her husband, who submitted the form 4 hours before the deadline. She writes that without that reminder, her son would have missed the tryout.

That moment drew on several days' worth of design from earlier: watching the email in the background all along (Tuesday), speaking up only when it really mattered (Wednesday), and speaking up just in time, before she got on the plane.

## Closing {#closing}

That week, the user received only one message Muse sent on its own, and tapped one approval card. Everything else, she only found out was done by looking back through the activity log. On Saturday evening, she finally had that long-postponed dinner with her parents.

At the start of the original post, the author says what Muse wants to give back is the scarcest thing of all: **time with the people you love**. The whole design also comes down to one line: **let it do more of the work, but keep every step visible to you, adjustable by you, and stoppable by you.**

## Sources {#sources}

- Original post: Mona Sarantakos with Christine Awad, [How We Designed Muse](https://muse.ai/blog/how-we-designed-muse), Muse blog, 2026-09-08
- Further reading recommended by the original post: Tarek Sheasha, [Security and Safety for AI Agents: Our Approach with Muse](https://muse.ai/blog/security-and-safety-for-ai-agents-our-approach-with-muse), 2026-09-08; a [demo video](https://www.youtube.com/watch?v=wHn0hTjvFoo) by Alex, head of product design (not watched)
