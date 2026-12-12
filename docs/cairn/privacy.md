---
title: Exposure & privacy
description: Who actually holds your data in a cognitive exoskeleton — the custody spectrum from local-only files to cloud agents, and how to choose your layer.
---

# Exposure & privacy

Before you build an exoskeleton for your own life, there's a question
worth sitting with: **who holds your data?**

The pattern is just files and an agent — but every layer of the stack
can hold a copy of your life, and the layers don't all have the same
owner. This page maps the spectrum so you can choose deliberately
instead of discovering it later.

## The custody spectrum

**Layer 1 — Your disk.** The repository is plain files in a folder.
Git, if you use it, is local: `git init` creates a repository on your
machine with no account, no server, no third party. An agent that runs
locally reads and writes those files on your hardware. At this layer,
you are the sole custodian. The cost: no automatic backup, no
multi-device sync — you arrange those yourself if you want them.

**Layer 2 — A git host.** Pushing to GitHub (or GitLab, Codeberg, a
server you own) adds sync, backup, and collaboration — and adds a
custodian. "Private repository" is worth understanding precisely:
it means *access-restricted*, not *you-only*. Your files live on the
host's servers, encrypted in transit and at rest, governed by their
terms and subject to their breaches, subpoenas, and policy changes.
For most people that's a fine trade — GitHub Free gives unlimited
private repos — but it's a trade, and a layperson hearing "private"
should know it doesn't mean "only on my machine."

**Layer 3 — The agent runtime.** If your agent is a cloud service —
a web chat, a hosted CLI, a subscription assistant — your
conversations are already at the model provider before any repository
enters the picture. The repo can be perfectly local and private while
the thinking happens on someone else's infrastructure. Local agent
runtimes (tools that run on your machine) keep this layer yours, at
the cost of needing hardware that can run them.

**Layer 4 — The model itself, and the part that's easy to miss.**
A hosted LLM is not a tool you own — it's a *service you rent*, and
the terms are contractual, not possessive. Your inputs go to their
servers; what happens to them is governed by a privacy policy you
accepted by clicking "agree," which can change, which varies by tier
and jurisdiction, and which almost never amounts to "we keep nothing
and it's all yours." Retention windows, training opt-outs, abuse
monitoring, subpoena exposure — all real, all theirs to set.

The layperson version of this: *the assistant feels like yours
because it talks to you, but it isn't.* It's a counter at a shop
that knows your name — friendly, useful, and not your furniture. The
exoskeleton pattern quietly routes around this: the durable part —
your memory, your records, your constitution — lives in files on
your disk that no provider can see, revoke, or repurpose. The model
is a visitor in your repo, not the other way around.

## What this means in practice

- **Be honest about today's baseline.** Right now, most people can't
  run a capable model locally — the hardware and the model quality
  both price most of us out. So the realistic exoskeleton today is a
  *hybrid*: your memory, your files, your authority stay local and
  owned; the reasoning happens on rented compute. That's not a
  failure of the pattern — it's the current state of the art. The
  design already assumes it: that's why memory lives in files you own
  rather than in the conversation.
- **You don't need the biggest model.** Exoskeleton work rewards
  *reliable, speedy, gated* action more than raw intelligence —
  reading files, following a constitution, asking before writing.
  Fast, cheap hosted tiers often suffice, which lowers cost and
  narrows what's worth sending to a provider in the first place.
  Match the model to the task; don't rent a genius for filing.
- **Add hosting when you need it.** Multi-device? Backup? Then pick a
  git host knowingly — private repo, understand what "private" means,
  and remember the host is a custodian you're choosing.
- **Read the manifests.** Any pattern you adopt — here or elsewhere —
  should state what data it touches and what permissions it requests.
  On this site, that's not optional: promoted cairn patterns ship a
  manifest for exactly this reason.
- **The public/private line is yours to draw.** This website is
  public; your exoskeleton almost certainly shouldn't be. The cairn's
  own rule — no client names, no family specifics, nothing identifying
  anyone who didn't choose to be — applies to anything you publish,
  including patterns you contribute back.

## The honest summary

Sovereignty isn't a product you buy — it's a set of choices about
where each layer lives. Today the honest split is: keep the *memory*
local and owned, expect the *mind* to be rented — and that's okay,
because the pattern was designed for exactly that arrangement. It
requires that the part making the system yours stays in files you
own and can read; the model is a guest, never the house.
