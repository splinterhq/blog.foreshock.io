---
title: 'Welcome to "Not The LinkedIn Newsletter!"'
subtitle: This is a research log with a comments section. Everything here is CC-0, nothing is tracked, and the feed is the point. 
author: Tim Post
date: 2026-09-22
tags:
  - Meta
  - Governance
---

The obvious way to run a project blog is to bolt a newsletter onto the marketing
site and let someone else send it. This is not that, and the differences are the
purpose of doing it in the first place. Open research is supposed to mean bringing 
something to the hallway when you think it might be worth something. Our hallways
are virtual, and they become silos if we aren't proactive about sharing our work
and our thinking behind it frequently.

<div style="min-height: 1em; margin: 1em 0 1em 0;">

[![Not A LinkedIn Newsletter](/assets/posts/welcome/not-a-newsletter.jpeg)](/posts/why-this-blog-is-not-a-newsletter/)

</div>

Somehow, that turned into publishing only when you're ready to prove something,
way before you asked anyone else what they thought of it. We can't be shocked 
if we add sunlight as the last ingredient and people say it tastes funny.

<!--more-->

## High-signal, modestly-paced updates

While we do publish some tutorial-style content that we hope helps some of the
math necessary to grok the code easier to digest, we don't ask for people's 
attention unless we actually have something meaningful to say.

At least, ***we think it's meaningful at the time*** even if it later turns out
to be us chasing our own tail foolishly.

We also try to tag consistently and faithfully. 

## The feed is the subscription

There is no email list. There is an Atom feed and a JSON feed, both generated
from the same source as the pages:

<div class="btn-row" style="margin-top: .5em;">
  <a class="btn btn--primary" href="/feed.xml">Atom</a>
  <a class="btn btn--ghost" href="/feed.json">JSON</a>
</div>

A reader can take the feed, filter it, read it in whatever they already use, and
cancel by not reading. That is a smaller promise than an email list, and it is
one the project can actually keep.

We only send people email during disclosed surveys and don't want to do anything 
that would make it harder for our email notifications to be delivered. You won't 
hear from us via email unless you sign up to hear from us and are expecting 
something.

## Posts say when they are wrong

The rule for everything published here: if a number is measured, it says how,
and if it is not measured, it says **provisional**. Here are some examples of that
from some recent posts, so the pattern is visible rather than promised:

- The corpus-drag figure from
  [erasure](/posts/erasure-and-what-survives-the-subtraction/) was wrong, was
  corrected, and both numbers are printed.
- The vision alignment harness under-reads because its labels were inferred from
  a search query and never verified. Every number from it is provisional.
- Trip thresholds are parsed and stored but **not** enforced server-side yet.
  The studio says "would trip" for exactly that reason.

Our in-progress papers are kept under version control (public) for just this 
reason. Unfortunately, notifying anyone interested on every change would not
be feasible for us right now. 

## Everything is CC-0

Posts here are dedicated to the public domain. The site's code is Apache-2.0.
Translating a post, quoting it in an argument, or lifting a worked example into
your own documentation requires no permission and no attribution, though
attribution is welcome.

The distinction matters because the hardest part of a project like this is not
the code — it is the prose, the example phrases and the explanations. Those are
the parts that should travel furthest.

Code is Apache-2. See [licensing](/licensing).

## We don't host comments

If you have ideas, [please head to Codeberg](https://codeberg.org/timthepost/semsage)
and open a ticket, or send an email to `tim@foreshock.io` if you'd rather collaborate
that way, or to schedule a call.
