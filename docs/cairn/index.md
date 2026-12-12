---
title: The Cairn
description: A public commons for cognitive exoskeletons — what worked, what failed, and the patterns worth passing on.
---

# The Cairn

<div align="center">
<svg width="88" height="72" viewBox="0 0 88 72" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Cairn mark — three stacked stones">
  <rect x="14" y="52" width="60" height="15" rx="7.5" fill="currentColor" opacity="0.95"/>
  <rect x="22" y="34" width="46" height="14" rx="7" fill="currentColor" opacity="0.7"/>
  <rect x="31" y="17" width="30" height="13" rx="6.5" fill="currentColor" opacity="0.45"/>
  <circle cx="70" cy="14" r="3" fill="currentColor" opacity="0.6"/>
</svg>
</div>

A **cairn** is a pile of stones marking a path — a waypoint left by
whoever passed before you, so the next traveler knows the way is
walkable. This page is that waypoint for a particular kind of path:
building a **cognitive exoskeleton** — a stateless agent plus a
committed repository that together act as memory across sessions and
machines.

The cairn is not a system. It is the *place* the system points
toward: where the method, the patterns, and the lessons are deposited
for anyone to pick up and build their own.

## In this section

- [The cognitive exoskeleton](/cairn/exoskeleton) — what the thing
  actually is, and why the name fits.
- [Parasitic or symbiotic?](/cairn/symbiosis) — two ways AI can
  integrate into a life, with examples and the test that tells them
  apart.
- [The inception prompt](/cairn/inception) — the first stone:
  copyable prompt that interviews you and writes your own
  constitution, annotated section by section.
- [Exposure & privacy](/cairn/privacy) — who actually holds your data:
  the custody spectrum from local-only files to cloud agents.
- [What a repo is](/cairn/repo) — folder vs. git repository: the
  tradeoffs in complexity and affordance, and the problems each can
  hand you.
- [Tools & environments](/cairn/tools) — which agent runtimes can
  carry the pattern, the compatibility checklist, and an honest
  untested map.
- [The glossary](/cairn/glossary) — every term on these pages,
  in plain language.

## My journey

I'm not a researcher and this isn't a product. It's a personal
practice that grew past me.

I built **HearthKeeper** — my own cognitive exoskeleton — because I
kept losing the thread between sessions: what I was doing, why it
mattered, what I decided last time. The fix turned out to be
unfashionably simple: a stateless agent, a set of plain-text files,
and the discipline to write things down. No framework, no platform,
no subscription — just a repository that refuses to forget.

That one practice now underwrites everything I do: client work,
writing, a personal philosophy practice, even this website. The
exoskeleton isn't the point, though. The point is that it worked —
for me, under my conditions, with my attention and my temperament.
Your life is different. Your exoskeleton will be too.

That's why this cairn exists. I can't hand you my system — it's
grown into the shape of my particular life, and copying it would
import my constraints along with my solutions. But I can show you
that it's possible, deposit the pieces that proved durable, and be
honest about the ones that broke. You build your own. The cairn is
just where we leave the markers.

## Stone soup

The community model is **stone soup**. The seed provides the pot and
the first ingredients; every traveler adds what they carry; the soup
belongs to everyone who stirred it. There is no owner and no roadmap —
where it goes is not up to any one person. That is the recipe, not
modesty.

## What belongs here

- **Patterns that work** — skills, agent constitutions, vaulting
  patterns, scripts, processes. Always with their context: *works*
  means *worked under these conditions* — the person, the model, the
  runtime, the attention available.
- **Postmortems** — biographical accounts of what failed and what it
  cost. "My agent committed without asking and I lost a week." Wisdom
  about *living with* these systems, not abstract breakage.
- **The first stone** — a starter kit for standing up your own
  exoskeleton, sanitized for public use.

## The first stone

The cairn's first deposit is the **[inception prompt](/cairn/inception)**
— a copyable prompt you paste into a fresh agent session in an empty
repository. The agent interviews you, then encodes your answers into a
constitution (`AGENTS.md`) that lets a future, blank instance of it
resume your work. The page walks through what each part of the prompt
does and why it's there.

## How promotion works

Contributed material is wide open at intake — issues, pull requests,
and discussions on this repository are the cairn's inbox. But
promoted patterns are *instructions to agents*, and instructions are
an attack surface. So promotion is human-gated: a maintainer reviews
every submission for hidden instruction payloads, credential or
network access, obfuscation, and quiet authority expansion — and only
a human moves something into the canonical sections. Every promoted
pattern ships a manifest: what it does, what permissions it requests,
what data it touches.

## How to contribute

Open an issue or pull request describing what you're offering — a
pattern, a postmortem, a question, a correction. Anonymous
contributions are welcome; name yourself in your provenance or don't.

*This site is one person's instance of the pattern. The cairn itself
belongs to everyone who adds to it.*
