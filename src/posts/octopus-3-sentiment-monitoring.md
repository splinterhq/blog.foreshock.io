---
eyebrow: "-- Releasing Octopus-3"
title: Did you ever wish for a "Cacti-Style" way to observe communities?
subtitle: "One cell per source, three Rust collectors, a Deno control plane, and SQLite. The technical shape of an affective fleet monitor that is sized around the embedder instead of the data center."
author: Tim Post
date: 2026-12-11
draft: false
tags:
  - Octopus-3
  - Infrastructure
  - Collectors
  - SQLite
  - Splinter
  - SemSage
---

When it comes to community management we lack systems that effectively measure 
intent over topology. We understand communities as _structures_, but have difficulty
understanding the currents within their uniqueness and very dynamic nature.

We can measure influencer levels, follower counts, stars, likes, MAUs, MEUs, how well
we can poke in one place to get a somewhat deterministic outcome somewhere else, and 
many other things. We struggle to understand what we can't always see from where we 
are, or from our life experience, or both.

**Here is a very beta, probably buggy early research release of something that can help:**

<div style="min-height: 1em; margin: 1em 0 1em 0;">

[![Octopus 3 Creative Visualization](/assets/posts/octopus-3/octopus-3.jpeg)](/posts/octopus-3-sentiment-monitoring/)

</div>

[Aldous 2-0](https://foreshock.io/concepts/aldous/) fills the observation gap in creative
ways using deterministic and privacy-respecting Geometric Deep Learning techniques 
to break down the "spectrum" in ways it can be integrated with more precise estimation.

<!--more-->

Aldous is novel, has a lot of features including a linear concept erasure API and works in O(1)
time across huge volumes. You might want to spend some time checking it out, and its 
[associated technical paper](https://codeberg.org/timthepost/semsage/src/branch/main/docs/Aldous_2-0.pdf).

It was initially positioned for Trust & Safety as an inline component, but was born out of a need
for something that could observe a variety of sources on the same scale without string matching
or LLM guessing, which also satisfied the EU AI Act. Aldous brings a lot of insight to the community
game - this is the very first harness that has put it to use for that aimed at eventual production
deployments. 

I'm the former Director Of Community Strategy and also elected Community Moderator for a little site
known as Stack Overflow - a role I held for over a decade; the heart of what I wished I had back then
is baked into the base contract of this design.

## Distributed And Polite By Nature

Octopus 3 lets you read the vibe with zero comprehension, meaning or any other kind of retention
except for around 125 4-bit floats, and works _politely_ across the following platforms:

 - RSS (Anywhere)
 - Telegram (Public Channels)
 - Slack
 - Discord
 - Code Forges that support Webhooks
 - Bluesky / Mastodon
 - Other socials (easy to extend) 

Feeds come together in a "Garden" of sorts - this one is just a balanced feed of news sources that
the author uses to see what's happening in the world without listening to the news cycles:

<div style="min-height: 1em; margin: 1em 0 1em 0;">

![Feed Garden Overview](/assets/posts/octopus-3/garden-overview.png)

</div>

We're also excruciatingly polite about how we poll remote hosts (plenty of budget-based throttling)
and self-leveling as well as mechanical sympathy with the host OS to not try and grind the embedder
while other CPU-intense workloads are running.

<div style="min-height: 1em; margin: 1em 0 1em 0;">

![Feed Garden Backing Off](/assets/posts/octopus-3/garden-failure.png)

</div>

This is designed to eventually run nicely on every CM or DevRel's laptop in the background without 
issue. 

## What it watches

Octopus-3 does not "Query The hinternet (TM)" to understand what's driving things in any given 
cohort - It watches a named list of sources that you provide, presumably with a definition for 
what you think you can learn from them.

Ech of which has a kind and a cadence, and it reports per source rather than in aggregate. There 
are three kinds currently:

| Kind       | What it polls                                 | Head            |
| ---------- | --------------------------------------------- | --------------- |
| `rss`      | ordinary feeds, conditional on `ETag`         | `dssm-rss`      |
| `social`   | Mastodon accounts and the Bluesky AppView     | `dssm-social`   |
| `telegram` | public channel previews at `t.me/s/<channel>` | `dssm-telegram` |

You get a nice data-driven dashboard of what's going on, up-to-date:

<div style="min-height: 1em; margin: 1em 0 1em 0;">

![Feed Data Top View](/assets/posts/octopus-3/data-top.png)

</div>

The first seed is 41 RSS sources transcribed from the legacy Octopus-2
catalogue. A social sensor names an account; a Telegram sensor names a channel.
The fleet is whatever an operator has added, not a scrape of a whole platform.

Additional kinds can be added as long as they can be modeled in roughly the same
way with different input semantics. Chat like Slack and Discord, for instance, are 
easily added (but not included because it's too easily deployed without getting 
appropriate consent, so we leave that as a deliberate block for orgs to implement 
themselves).

Every fetched item becomes an observation: a timestamp, a stable item key, and a
vector of per-sensor scores. **No monitored text is stored in the fleet store.**
The text lives long enough to be embedded and scored; what survives is the
geometry — which is what makes the aggregate surfaces safe to leave open on a
loopback port.

<div style="min-height: 1em; margin: 1em 0 1em 0;">

![Feed Data Bottom View](/assets/posts/octopus-3/data-bottom.png)

</div>

Nothing here calls a generative model at request time. A score is a similarity
between the item's embedding and a sensor's stored population of phrases; the
model is a set of centroids and variances, not a generator. That is why the
system can report a spectrum without storing the message it came from. Octopus-3
is not a new classifier — it is the plumbing that keeps a DECE model fed, and
the geometry behind a score is the same centroid-and-diagonal machinery described
in [A diagonal is a matrix promise](/posts/a-diagonal-is-a-promise-you-can-keep/).

It's not just a promise as far as being able to _return_ because you have it
pre-computed the same way; it's also a promise because you can honor your privacy 
policy without any additional carve-outs.

<br />

::: note
A spectrum is not a 'verdict'. It says how close an item sits to a named population
of phrases; it does not say whether the item is true, important, or
representative. The rest is interpretation just like any other spectrum style analysis.
:::

One terminology note: the project says _affective_ rather than _sentiment_. A
sensor is a named population of phrases, so a spectrum can carry intensity and
stance that a single positive/negative score cannot. The slug says sentiment
because that is the searchable word; the measurement is the geometry.

## The shape of the system

```
┌── collectors/ (Rust)  ── polls third parties, scores through the plane ─────┐
│  rss · social(mastodon,bluesky) · telegram                                  │
│         │  POST /api/v1/{sensors,score,observations,checkins}               │
│         ▼  Bearer $DSSM_COLLECTOR_TOKEN                                     │
│  app/o3 (Deno + Hono, :7271)  ← the control plane and the fleet instrument  │
│         │  batch scoring, re-chunking, work-unit rate limiting              │
│         │  POST /api/v1/score  (raw text body)                              │
│         ▼  reads dece/<model>/scorer.port                                   │
│  spectrad (C++, one port per model) :3271…                                  │
│         │  writes a 768-float query vector                                  │
│         ▼                                                                   │
│  splinference (embedder@<model>.service) — the box's scarce resource        │
└─────────────────────────────────────────────────────────────────────────────┘
```

The collector's job ends when it has posted observations. It never opens the
database and never talks to the scorer directly. That boundary is what lets the
same head run on a different box later without carrying the store with it.

Two port conventions make the rest of the system legible:

<br />

| File                       | Writer    | Readers                                                                 |
| -------------------------- | --------- | ----------------------------------------------------------------------- |
| `dece/<model>/scorer.port` | `semsage` | `scorer@.service`, `score.ts`, `semsage visualize`, `check_sensors.py` |
| `app/o3/o3.port`           | `semsage` | `score.ts`, `o3_is_up`, `verb_octo` (URLs only)                        |

`o3.port` is **7271** and lives outside the `3271–4272` band on purpose. That
band is swept per model on every `ensure_scorer_ports` run, so an app port inside
it would eventually be handed to a model and two things would share a listener.

The model is resolved by **port**, never by a URL path: `O3_MODEL` →
`SEMSAGE_MODEL` → the model whose port file holds `3271` → nothing. There is no
`/api/v1/score/<model>` alias here because semsage's convention is one port per
model. A discovered model that is merely _down_ is an outage, not a fallback.
The lexical stand-in engages only when no model is resolved at all, or when
`O3_STANDIN=1` says so. Swapping in `classify()` because the gateway timed out
would return a confident, entirely wrong spectrum.

## More on rate-intelligence 

The design does not make the hardware cheap by doing less work, but by giving the 
embedder a simple system load constraint to observe as requests trickle in over the
bus.

Polling forty-odd sources is I/O-bound and cheap; scoring them is the only
CPU-heavy step, and it is one process. That is the whole reason the fleet fits on
a laptop: the collectors mostly wait, and the embedder is the only thing that
must be sized.

The embedder is the scarce resource, and every other layer is sized around it:

- **The limiter is measured in work units, not requests.** One unit is roughly
  one embed. The default is 60 units/minute for the collector token — the whole
  head fleet is one budget — and 600 globally, with a rolling window stored in
  SQLite. A batch is charged for the embeds it will actually cost.
- **A first contact is deliberately a burst.** Every RSS sensor scores its
  newest 10 items on first contact, so a 41-sensor seed asks for roughly 410
  embeds at once. The limiter sheds, the heads wait on the control plane's
  `Retry-After`, and the fleet converges over minutes with every cell green
  throughout. That is the system protecting the embedder, not a stuck queue.
- **429 is capacity, not a source failure.** The heads raise a typed
  `RateLimited { retry_after_s }` and do not increment the failure run. The
  control plane's hint _is_ the next delay, floored at 60 seconds and passed
  through the normal jittered backoff so a shed fleet does not return as one
  volley.
- **Oversized text is re-chunked only at a real ceiling.** The scorer answers
  413 for a context-window overflow and 502 for a physical-batch overflow; the
  bridge splits and retries only then, rather than paying the chunking cost on
  every message. A 502 from a configured but wedged gateway is reported, never
  papered over with the lexical stand-in.
- **The store is built in.** `node:sqlite`'s `DatabaseSync` ships with Deno
  2.2+, so there is no FFI permission, no native addon, and no database server.
  The whole store is one file — plus its WAL — on the same cheap disk.
- **The fleet page reads the store, never the scorer.** Asking the gateway what
  it already scored would double the embedder's CPU cost to draw a picture, and
  would make the fleet page fail exactly when the thing being monitored is
  broken. The single exception is one bounded `GET /healthz` (1.5 s) on the
  resolved gateway, because "the embedder is wedged" is a first-class reading.
- **The collectors are small per-kind processes.** One head pulls the whole work
  list for its kind, keeps its cursors in `DSSM_STATE_DIR`, and writes nothing
  it cannot rebuild. There is no broker, no queue, and no cloud dependency in
  the polling path.

### The "politeness" is per-host, not per-sensor

Each head runs one independent task per sensor, each on its own timer. Nothing in
that design knows that ten of those sensors point at the same host, so ten tasks
whose jitter happens to align can send ten simultaneous requests to one
publisher. The per-sensor cadence bounds how often we ask about _one source_; it
says nothing about how hard we lean on _one host_.

`HostGate` is the missing half. Requests to one host are **serialized**, not
merely spaced: the gate holds that host's slot for the duration of the request,
so two sensors on the same host can never be in flight together. Different hosts
never contend. A `429` or `503` carrying `Retry-After` parks that host until the
time it asked for, capped at an hour so a publisher cannot silently take a sensor
offline for a day.

The gate is process-wide, which is also its scaling caveat: ten Telegram channels
on `t.me` in one process serialize at roughly five seconds each. Split them per
host, or the invariant that protects the platform is defeated by scale.

## The Telegram head

`collectors/telegram/` is the newest head, and it is where the "read the room,
never the message" rule meets a platform with no feed.

Telegram publishes no RSS for channels. The Bot API needs admin rights on every
channel, which defeats the purpose of a registry the user names channels into.
MTProto needs a real user session and carries a ban risk. The public preview at
`t.me/s/<channel>` needs **no credential at all** — no `config.token`, no
credential path, no vault entry, and no change to the work list's redaction set.

The preview is brittle to markup, shows roughly 20 posts a page, and pages
backwards only. The head accounts for all three: backward paging is bounded by
`MAX_PAGES_PER_POLL` and reports `truncated` rather than implying a clean drain;
a newest-id short-circuit discards page one before any parsing when nothing is
new; and a broken parser is an alarm, not a quiet channel.

That last one is the important design rule. A scraper that silently yields zero
posts is indistinguishable from a source that went quiet, and would report
_healthy_ forever while blind. `detect_markup_change()` keys on the channel
header — the subscribers counter and `tgme_channel_info` render regardless of
post markup — so "header present, zero posts" is surfaced as a **parser
failure**, naming the parser version. Every successful checkin also carries
`parser_version`, so a fleet-wide change in it is visible even for perfectly
healthy sensors.

Which head it decomposes from matters too: `chat`, not `rss`. A channel post is
often far too small to score — _"BTC +3%"_ is a real specimen and a useless one.
Text accrues until it is a definite sample (`sampleWords`), but never sits
unreported longer than `maxReportSeconds` (default 900). A quiet channel reports
rarely, a busy one often, and neither is starved. The one thing borrowed from
RSS is the first-contact rule: score the newest 5, seed the cursor, read no
backlog.

<br />

::: warning
Telegram is the highest-risk kind for synthetic content. Read a channel's
spectrum as _what was published_, never as the channel's own voice, and default
to human-gated channels.
:::

## Running it

```sh
cd app/o3
deno task migrate     # create/upgrade octopus.db — a release step
deno task seed        # 41 RSS sources from the legacy Octopus-2 catalogue
deno task dev         # http://127.0.0.1:7271/fleet.html
deno task start       # same, without the watcher
```

`deno task start` on an unmigrated store refuses to start, in one line:

```
octopus-3: refusing to start — schema not migrated — run: semsage octo --migrate
  db: /home/…/app/o3/octopus.db
```

That is deliberate. `node:sqlite` creates the database file on open, so a first
run leaves a valid-looking 4 KB file with zero tables; the alternative is to bind
anyway and answer every page with `500 no such table: override`.

To poll:

```sh
semsage collect install   # writes collectors.env from app/o3/o3.port, mints a token
semsage collect build     # cargo build --release for the three heads
semsage collect start     # needs octopus-3 answering on its port — start it first
```

There is no systemd unit for the web service, and that is deliberate. It used to
have one, and the unit was the source of a genuinely confusing failure: it ran
for 20+ hours across an editing session, so a change to `templates.ts` appeared
to do nothing on every page _including the two that never cache_ — the signature
of a cache bug, not a stale process. `deno task dev` could not bind :7271
because the unit still held it, and nothing in the browser said which process it
was talking to. Two supervisors and one port is a worse default than zero
supervisors.

The collectors are still systemd units. Only the web service was removed.


## Next steps (needed before production ready)

 - Finalize the collectors and eliminate the background TypeScript - move it all to Rust.
 - Make a better UI with more extensible reporting (HTML/JS)
 - Make collectors remote-locateable 
 - Add some kind of auth
 - OpenBao integration for commerical API key and remote postgres strings
 
I estimate sometime early next year, especially if someone wants to help. 

If you want to run it, the source is on [Codeberg](https://codeberg.org/timthepost/semsage)!

Open something there or 
