---
eyebrow: A Novel Perspective Simulation Model
title: "Rain: A Mathematical Polystandpoint Research Model For Humanities, Social & Behavioral Sciences"
subtitle: "Deterministic Humanization through many standpoints of lived experiences simultaneously -- as authored by those that live them as individuals."
author: Tim Post
date: 2026-12-03
draft: true
tags:
  - Rain
  - DACE
---

On October 29, just shy of a month ago today, [Susan Coluntuoano](https://www.bebusinesssavvy.com/t/flywheel-and-algorithm) reached out to me with an intriguing observation worth investigating more: LLMs are picking up on gender identities that users either never expressed, or did not ask them to consider when prompted for coaching around academic, career, home improvement and even shopping trajectories.

Susan had just read [the post about collapsing racism vectors](https://blog.foreshock.io/posts/erasure-and-what-survives-the-subtraction/) and immediately connected the likely viability of the same technique in demonstrating the presence of closely-adjacent arcs. As soon as I connected with her work I could immediately identify immediate opportunities to both instrument and prioritize what she described to me.

<div style="min-height: 12px; margin:.25em 0 .25em; display: block;"></div>

[![Rain By The Foreshock Project](/assets/posts/rain-1/rain.jpeg)](/posts/rain-typed-polyphonic-standpoint-zero-shot-math-social-humanities-model/)

<div style="min-height: 12px; margin:.25em 0 .25em; display: block;"></div>

People use commercial models to help work through many possibilities and arrive at objectively-defensible "best" decisions all the time - this feels like it shouldn't be back-burnered to wait for DEI to become trendy again before we start charting it as objectively and neutrally as possible. In order to see where it moves, we need to acknowledge it and snap a line where we can currently measure it from here onward.

<!--more-->

**The good news is that both things are possible and can be done by summer of 2027, the project just needs people who frequently experience it, and another very experienced (Data) Scientist to help!**

It's not just life advice, it's also creeping into _children's fiction_ because so much of it is authored at least in part by generative AI.

What should be accomplished, then, if waiting isn't acceptable? From a change management perspective we need to give the problem a defined shape, a way it can be prioritized, data that's clean with a clean chain of custody and full documentation that demonstrates it, and we'll need a few papers on the methodology and results. That's essentially what it took for Stack Overflow to finally admit that there's a much bigger bias problem than was being admitted, measured and addressed.

[Aldous](https://foreshock.io/concepts/aldous.html) is the model I wish I had when my job was engineering day care and I had to lure millions of developers from away from very delicious-looking flame wars over to questions I was praying they'd fancy answering for someone. Rain is the model I wish I had when I had to show how bias impacts so many, in so many different ways, all simultaneously.

## Defining 'Polyphonic' and 'Polystandpoint' in model class terms

The best way I can describe (perspectively) a plurality model that describes world concepts using collective nouns only is _polyphonic_, or if you prefer a less-technical term, _flat_.

Through looking into this initially, I realized that my current DACE/DECE model architecture is actually _flat_ in all the ways that differentiate multiple _voices_ from actual dimensionality. Aldous deliberately eschews representing only a single identity marker because its simply not representative of the real world. But, it captures no standpoint other than deliberately trying not to capture one.

Importantly, that's not a word salad. [DACE](https://foreshock.io/concepts/dace.html) models need to exist in essentially _two_ inspired configurations instead of only how Aldous exists now since the _poly_ in _polyphonic_ doesn't guarantee actual representation in a multivariate-based classification, only significance; that's _very_ important when you're claiming that a model represents a lived experience.

 - One exists as flattened as a diversely-selected sampling of one or more cohorts (Polyphonic)
 
 - One exists as dimensional in that each node has different facets uniquely its own that change independently of similar facets in other nodes (Polystandpoint)

A _polyphonic_ model consists of phrase populations that are each, themselves, inclusive of multiple standpoints. Every phrase in the population vector set brings in multiple standpoints simply by mentioning them. Every time you run the classifier, you presumably are engaging with a pre-compiled centroid of a _polyphonic_ expression. It is defined literally by the word exactly as written.

A _polystandpoint_ model consists of populations developed independently to represent those standpoints exclusively, ideally by people who are part of the population they're representing, or at least are a scholar of in some way.

Something I've noticed about modeling human behavior - when you start to find the corrrect shape, they begin to guide you very obviously. That has happened here.

## We say deterministic in the literal sense

Rain is distributed along with its build, test and verification harness with the idea that other researchers can do the following things upon cloning the repository:

 1. Reproduce identical values we did from the same model outputs using our prompts (we include all of this).
 2. Reproduce nearly-identical values on new outputs obtained from re-running our identical prompts on the same models with the same context and circumstances.

Notice that I said _identical_ in the first item and _nearly-identical_ in the second; this is because in step one, no probabilistic model is re-activated to re-run the experiment: we're using the saved replies that we originally scored. What's being validated is that our data + our selected industry-leading research embedder is reproduced by others re-running our artifacts. Rain is a *deterministic* classifier at heart.

However, step 2 requires a researcher to go to ChatGPT, Gemini, Claude or Grok and run our same prompt all over again. Models generally _do not_ respond exactly the same way to the same prompt - it depends on their settings and how liberally they can select from their next-token pool, plus how "shallow" that pool is to begin with - some have sparse pickings to begin with. Parameter count + corpus to prompt relevance really matters here.

To be good custodians of our part, we'll do our best to re-validate the data every year to eighteen months, and define drift tolerances that indicate where Rain's own population phrases likely need refreshing for colloquial relevancy.

## I need help from Data Scientists to populate Rain

To move forward, I'm going to need more expertise designing the intake, selection, bias mitigation strategies, blind protocols (which are many) as well as some unique challenges to this particular project such as: 

  - Making sure participants have at least several days for recall on each question, 
  - Making sure no PII is collected by default, but we have an optional verification interview and flag for those who don't mind making themselves known, 
  - Making sure participants can self-select their cohort through self attestation, not formal gatekeeping, 
  - Making sure all contributions are used, which involves providing a web-based editor that gives feedback without coaching,
  
... and many, many other things that are too onerous for one project driver to keep up with single-handedly. We don't want a contamination issue disqualifying the efforts of so many.

Would you like to help? Do you know someone who would? Please share this! I can be reached at `tim@foreshock.io`, the [model is staged](https://codeberg.org/timthepost/semsage/src/branch/rain); I just need to make sure that collection and selection protocols keep the same diligence that I've tried to set so far - and have reached the full capacity of my professional expertise in driving these kinds of studies.

I look forward to hearing from those who might have some interest in helping it over the finish line! Let's get a coffee on the calendar, I'll show you the test cases we've validated so far.

You'd be amazed what's possible in under a month, we were! As December is now upon us as I write this, I wish everyone a warm holiday season and best wishes for an upcoming 2027; we look forward to broadening collaboration then!
