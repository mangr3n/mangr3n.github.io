---
title: The glossary
description: Plain-language definitions for every term used in the cairn — the vocabulary of cognitive exoskeletons.
---

# Glossary

Plain-language definitions for every term used here. If a word is
unclear, ask — the vocabulary is part of the method, not jargon
barrier.

## The big idea

- **cognitive exoskeleton** — the whole system: an AI agent plus a
  repository of records that together act as an external memory and
  oversight layer for a person's projects and life. The agent forgets
  between sessions; the repo doesn't.
- **the fire** — the name for the continuing thread of attention across
  sessions. "Keeping the fire lit" means maintaining that continuity.
- **ratchet** — the requirement that each session leave the system
  smarter than it found it. Progress only turns one way, because raw
  records get promoted into durable knowledge and learnings crystallize
  into skills and rules.
- **memory contract** — the rule "this repository is your memory;
  anything not written here did not happen." Strict for the agent,
  deliberately loss-tolerant for the steward: important things come
  back; what doesn't come back wasn't important.

## Roles

- **steward** — the human the system serves. The only one whose explicit
  command authorizes writes to projects. In any given instance, it's
  the person who owns the life being overseen.
- **subordinate** — a project or vault the mind oversees but does not
  own. The overseer reads its self-reports; it doesn't excavate.
- **status contract** — a subordinate's own self-report file (e.g.
  `STATUS.md`) that tells the overseer what's happening without digging.
- **directive** — a proposed write to a subordinate. It happens only on
  the steward's explicit command, never on the agent's initiative.

## The repo's organs

- **constitution** — the repo's `AGENTS.md`: persona, rituals, and
  authority rules loaded every session. The one file that must reflect
  the steward, not the agent.
- **registry** — the map of everything overseen: name, type, location,
  status-contract location, latest digest.
- **re-entry ritual** — the fixed checklist a blank agent runs when a
  session opens with no task: pull latest state, check status, read
  recent records, report in a few sentences.
- **digest** — a distilled, durable summary of one project's state and
  history.
- **log** — dated session records; the continuity a fresh session
  resumes from.
- **inbox** — the detour drawer: tangents and unprocessed items parked so
  they accumulate instead of erasing the thread.
- **skeleton** — the reusable part of the system: directory conventions,
  artifact types, scripts. Deliberately separate from the constitution,
  which is bespoke per steward.

## Memory pipeline

- **capture** — a raw, dated note of something that happened (a
  conversation, an event), filed at whatever fidelity it was reported.
- **promotion** — moving something from raw capture into durable form
  (a decision, an insight, a person record, a goal) once it proves
  important — usually by recurring.
- **capture→promotion pipeline** — the intake flow: everything lands in
  `captures/` first; only what earns it gets promoted.
- **person vault** — an optional second repo holding the canonical
  record of a life: people, decisions, goals, insights — deliberately
  separate from the working repo.
- **distillation / compression ladder** — raw records (daily diffs)
  summarized into weekly, monthly, quarterly, and yearly layers; each
  layer stands alone and the pattern is the product.
- **board report** — the weekly distilled report: what changed, what's
  stalled, what needs a decision.

## Working rules

- **write-back** — committing state to the repo as work happens,
  continuously, rather than summarizing at the end. The last pushed
  state is what survives an interrupted session.
- **sync** — pushing every commit immediately and pulling before reading
  state, so multiple machines share one mind.
- **authority boundary** — the line between what the agent may do
  autonomously and what waits for the steward's explicit command.
  Default when unsure: propose and wait.

## Delivery modes (for whoever is onboarding someone else)

- **concierge** — you run the inception interview live in a session
  yourself, curating the result. Highest fidelity, costs your time.
- **self-serve** — you hand the person the prompt file and a repo; any
  competent agent runtime can run it. Lower fidelity, works
  asynchronously.
