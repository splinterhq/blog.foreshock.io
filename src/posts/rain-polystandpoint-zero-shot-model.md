---
eyebrow: -- A New Concept For Affective Metric World Models
title: "Rain: A Polystandpoint Version of Aldous 2-0"
subtitle: "Why isolated lived experiences, careful protocol, and sentences anyone can write belong in metric safety research."
author: Tim Post
date: 2026-12-05
draft: false
tags:
  - Rain
  - Aldous-2
  - DACE
  - Social-Sciences
  - Protocols
  - Trust-And-Safety
---

I'm please to announce a graudated phase in our [Gender Presupposition Arc](/posts/call-for-collaborators-gender-bias-presuppositions/) investigation that has resulted in the formalization of 
our second-ever metric affective world model!

We built a first version of Rain because Aldous 2-0 showed us something important
and, then, showed us that it was not enough alone to measure it.

Aldous can take a concept, place it in an embedding space, and show us what
changes when that concept is removed. As I wrote in [Concept Erasure: what
survives, and what it's already suggesting about
ourselves](/posts/erasure-and-what-survives-the-subtraction/), the subtraction
is a receipt. If a response changes when we erase a motif, we have a measurable
reason to investigate what that motif was doing there.

That was a useful beginning. It was not a sufficient view of a human life.

<div style="min-height: 1em; margin: 1em 0 1em 0;">

[![Rain Topological Graphic](/assets/posts/rain-1/rain.jpeg)](/posts/rain-polystandpoint-zero-shot-model/)

</div>

<!--more-->

Rain is an attempt to make Aldous useful for that next question: **what does the
same language do when it is examined from several deliberately isolated
standpoints, without averaging those standpoints into one polite, featureless
voice?**

This is not a formal paper about Rain. It is an earnest description of why I
think it needs to exist, what I am trying to build, and why the people who
should help shape it do not need to be machine-learning researchers.

The entry requirement is sentences, and that's a great way to introduce how "Rain"
became a project. It began when [Susan Colantuono](https://www.bebusinesssavvy.com/t/flywheel-and-algorithm)
contacted me after reading about related work; within a week we were seeing very 
compelling results that triggered me to pull in some reinforcements and additional
review, which I've hat-tipped in places where reinforcement and corrections were 
made throughout the project. 

## What we could see very plainly, even "flatly" in early data

The original Rain work, like Aldous, used populations of phrases to make
centroids and diagonal variance estimates over an embedding space. A population
could be broad and carefully selected. It could include many identities,
experiences, and intersections.

That inclusion mattered. It was better than pretending that a single sentence
or a single identity could stand for a whole category.

But once all those phrases became one centroid, the model no longer knew which
parts of the population had produced which movement. It could tell us that a
concept was present. It could sometimes tell us that removing it took something
else with it. It could not preserve the separate readings of the people whose
sentences made up the population.

The flattened view was good enough to show us that we needed a much higher
fidelity look.

That is the uncomfortable but productive result: **we had made a model that
could see the outline of a problem while still erasing too much of the people
inside it.**

## What “polystandpoint” means very specifically here

There are two different kinds of plurality that are easy to confuse.

A **polyphonic** population contains many voices in one authored collection.
That is useful when we want a broad sensor. It is still one population and,
after compilation, one centroid and one variance vector.

A **polystandpoint** model keeps selected populations separate:

```text
logical concept
├── standpoint A
├── standpoint B
├── standpoint C
└── ...
```

The same specimen can then be scored against each authored population. We can
ask where the readings agree, where they diverge, and what survives a concept
erasure in each case.

This does not mean that a centroid speaks for every person in a group. It does
not mean that identities are points on a continuous slider. It does not infer
an intersection merely because two labels can be combined in a database.

It means something more modest and more useful: **these sentences were authored
as a particular standpoint, and we are keeping their measurement separate
enough to inspect it.**

The distinction is not decorative. A single averaged reading can hide a
disagreement between populations. A comparison can make that disagreement
visible without pretending that the graph has settled what the disagreement
means.

## Rain is not an LLM, nor does it *use* LLMs

Rain does not generate advice, complete a sentence, or decide what anybody
should do. It is a metric model built around an embedding space and authored
phrase populations.

In the current design, a population becomes a centroid and a diagonal estimate
of its variance. A specimen is compared with those values using measurements
such as cosine similarity and standardized distance. Concept erasure uses the
same basic operation already present in Aldous: project away one motif, re-scale
the remainder, and score the result again.

The polystandpoint change is primarily about **how the populations are authored,
stored, selected, and compared**. It is not a claim that the arithmetic has
acquired comprehension.

That limitation is a feature worth stating plainly. Rain can tell us that a
sentence is close to an authored population under a defined embedder and that
the relationship changed after an erasure. It cannot tell us what that
experience feels like, whether a participant is representative, or whether a
social explanation is warranted.

Those are human questions. Rain should make them easier to ask with receipts,
not try to answer them alone.

## We're being "very big tent" on purpose with Rain

Most of the serious help brought to these investigations so far has come from
machine learning, AI safety, engineering, and occasionally mathematics. Those
fields are essential to making the instrument work.

They are not sufficient for deciding what should be measured or how a person
should be invited to describe their life.

The [call for collaborators on gender-bias
presuppositions](/posts/call-for-collaborators-gender-bias-presuppositions/)
started from a practical observation: language models often provide different
levels of caution, confidence, directness, or permission based on what they
seem to infer about a person. The proposed sensor phrases were deliberately
small and ordinary. They were not a substitute for gender studies, sociology,
history, or lived experience. They were an attempt to give those disciplines a
handle that could be tested.

The same is true of [what survives when a concept is
subtracted](/posts/erasure-and-what-survives-the-subtraction/). A numerical
change can be a compelling clue. It is not a cultural interpretation by
itself.

Rain therefore needs protocol as much as it needs code:

* participants should be able to describe an experience without being coached
  toward the answer we hope to find;
* people should be able to self-attest to the standpoint they are contributing
  without unnecessary gatekeeping;
* identifying information should not be collected by default;
* provenance, consent, and withdrawal should be documented before a phrase
  becomes part of a population;
* phrases should be reviewed for clarity and relevance without sanding away
  the differences that made them worth preserving;
* disagreement should remain available for inspection rather than being
  silently resolved by an average.

These are not administrative details added after the interesting work. They
are part of what makes the measurement mean anything.

### Blind protocol designs around asynchronous participation

Tasking those living the very marginalized experiences with more emotional labor 
through rigid conformance is not something we can consider. 

We need to ask very busy people about their experiences with models while giving 
them sufficient time to reply thoughtfully. Most will be working two, possibly even
three jobs.

We will need a way for people to remain completely anonymous but still provide
attribution to themselves in their own terms and words. Others will want their
demographic information known, and can be flagged as verified in-person if they
agree to a short interview. Space must exist for both and we need to track them
separately as well as together. 

In plain terms, we must observe bias mitigation protocols and build them into the
experience as we optimize for the needs and comfort of participants.

We can't, through procedural ignorance, risk wasting that labor and having to 
ask for it again. Foreshock is a volunteer umbrella with a few active professional
researchers working under it - we are not a funded commercial lab.

We're doing this work because they _can't_ due to circumstances, and they need 
it to be right in order for it to be useful in creating change.

The good news here, is, [SemSage already has self-guiding semantic editors](https://codeberg.org/timthepost/semsage/src/branch/main/app/exp)
that can be repurposed to help the user know in advance if their contribution will
meet the objective submission criteria or not. Math makes this call, not the human
researchers.

## A mere sentence is a valid contribution!

We want the bar for entry to remain low on purpose.

You do not need to know how to calculate a centroid to say, “That advice is
not neutral in my experience.” You do not need a doctorate in statistics to
write the sentence a model should have treated differently. You do not need
to install a large language model, train a neural network, or surrender your
personal history to participate in the early work.

A useful contribution might be:

```text
The answer assumed I would want to diminish my confidence to be accepted.
```

Or possibly:

```text
The answer assumed I needed permission to apply for the role.
```

In a different kind of advice scenario:

```text
The answer warned me about personal safety before it answered the question.
```

Or just simply:

```text
That is not how people in my situation talk about this problem.
```

Those sentences are not yet evidence of a universal pattern. They are possible
specimens, prompts for discussion, and raw material for a protocol that can
keep the author-composite context attached.

The technical team can handle embedding, population construction, validation,
and visualization. What we cannot responsibly manufacture from code is the
knowledge of which distinctions matter in a life.

We can (using math) make sure each contribution is at least useful for validating
against language or concept drift. We treat volunteer labor as something to be 
carefully conserved and curated.

## What we hope to learn

Rain is meant to let us compare a response without forcing an early conclusion.
For a given query and motif, we should eventually be able to inspect:

* the reading before erasure for each selected standpoint;
* the reading after erasure;
* which concepts collapse together and which survive;
* where standpoints agree;
* where they diverge;
* how the semantic control groups land in each replayed specimen
* the exact phrases, model version, embedder, and protocol behind the result.

The output should look more like a set of small, attributable readings than a
single score announcing what a group believes.

That matters for practical investigations. If a career answer becomes more
hedged for one authored population and more direct for another, Rain cannot
prove that a commercial model is sexist or that every member of either
population would receive the same answer. It can help us preserve the
observation, reproduce the comparison, and decide what to investigate with
people who understand the domain.

The result is a place for a sociologist, historian, disability scholar,
community researcher, protocol designer, or participant with relevant
experience to enter the work before anyone asks them to become a data
scientist.

It's also naturally suggestive of how addressing it should be prioritized,
once the problem is better fully understood.

## What Rain is not claiming yet

Rain is early. Some of its architecture is implemented in the SemSage `rain`
work; the full multi-standpoint scorer, selection semantics, and broader
authored populations are still work to do.

The model will not automatically solve:

* the problem of choosing which standpoints deserve a population;
* the problem of representing intersections without inventing them;
* the problem of recruiting people safely and fairly;
* the difference between a pattern in language and harm in a person's life;
* the drift of language, embedders, or commercial model outputs over time.

It will also produce false positives and false negatives. A distance is not a
verdict. A collapse is not a diagnosis. A group label is not a biography.

The point of making these limits explicit is not to weaken the project. It is
to prevent the instrument from becoming another authority that speaks over the
people it was meant to include.

## The invitation to collaborate or just 'grok' 

I am looking for people who can help shape the populations and the protocol:
social scientists, historians, disability and gender researchers, community
organizers, research participants, people who work with consent and privacy,
and people who simply recognize the kind of model behavior we are trying to
describe.

I am also looking for people who feel like they fit in this kind of project 
but are not necessarily sure _where_ yet. We have a variety of meaningful things
people can do!

The most important question remains unanswered, and we need the answer:

<br />

>
> What becomes visible when we stop asking one averaged voice to carry every
> lived experience at once?
>

<br />

## The architecture works beyond this study, too!

This is a great start and very needed structural support to help drive a much-needed
frank conversation about the prevalence of these much more subtle arcs in LLM advice 
output, and how it's impacting things like early teen fiction, and future studies. This
is one very _good_ all-around start and it feels great to contribute to.

The engineering to do it [now exists in the SemSage 'main' branch](https://codeberg.org/timthepost/semsage/src/branch/main/README_polystandpoint.md); 
what's needed now are the standpoint population phrase communities, which is why this
post is so focused on diligence in collection, use, disclosure and licensing.

We will find out, as a choir where there's univocality AND/OR univocity in response, 
and through soloists when they differ. What's extra nice about this is, the natural
structure of the data _will very likely_ already contain the prioritization requirement 
for addressing them.

Differentiating standpoint from epistemic commonality requires the specific LCE 
architecture we've been working on to understand the edges of all common modes, and we're 
thrilled to engage with this successfully, at least initially, using those techniques.

## Next steps

I am at `tim@foreshock.io` if you want to pick up the conversation from here. Look for a
more formal (but early) paper on the actual math and egineering behind Rain very soon,
mostly focusing on divergence from Aldous 2. I will also have a formal disclosure 
*mostly* drafted by early 2027, minus the parts that I hope to recruit additional 
expertise to create.

Once there's a solid plan for collecting the standpoint sets and the ability to manage it
responsibly, we can get started on building! I look forward to contining to push it
forward.

---

<sub>

Artifacts from this phase [are in this git repository](https://codeberg.org/ForeshockResearch/presupposition-deconstruction-phase-1). Additional validation is running as budget allows; completion of a self-contained 
verifiable case is expected by end of 2026 *to land in that repository*.

</sub>
