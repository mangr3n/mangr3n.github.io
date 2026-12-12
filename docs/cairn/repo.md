---
title: What a repo is
description: Folder vs. git repository — the tradeoffs in complexity and affordance, and the problems each choice can hand you.
---

# What a repo is

"Repo" is short for **repository**, and the word hides a ladder. Most
people meet it at the top rung and assume it's one thing. It's actually
a scale — and where you stand on it is a real choice with real
tradeoffs, not a requirement.

## Rung one: a folder

A project starts as a folder of files on your computer. You write,
save, close. Tomorrow it's whatever you last saved — the current
state, full stop.

This is the simplest possible substrate, and simplicity is the point.
No concepts to learn, no failure modes you can't understand, no
account, no server. The exoskeleton pattern works on a plain folder —
the agent reads files, writes files, and the folder *is* the memory.

What you give up: **history**. A folder knows *what is*; it has no
record of *what was*. Save over the good version and it's gone.
There's no safe way to try a risky change, no way to see how the
project got here, and — critically for an exoskeleton — no clean way
to reconcile two copies that have drifted apart (two machines, two
sessions, both writing). Mistakes are permanent, and "recover the
state from Tuesday" isn't a question a folder can answer.

## Rung two: a git repository

A **git repository** is a folder with a memory. The tool — `git`,
free, open-source — takes snapshots of everything on request, and
stacks them into a durable history: every change kept, reversible,
diffable, attributable.

What it offers that a folder can't:

- **Nothing is lost by accident** — every snapshot is permanent until
  you deliberately delete it.
- **Safe experimentation** — branches let you try things that might
  fail without touching the working state.
- **Shared history** — two machines or two agents can work one record
  and reconcile, which is what lets an exoskeleton survive
  session-to-session and machine-to-machine.

What it costs — and this is the part worth being honest about — is a
class of **problems a layperson cannot diagnose**:

- **Merge and sync conflicts.** Two copies drifted; git can't decide
  which version wins. The error messages are cryptic, and the fix
  requires understanding what diverged and why.
- **Recovering historical state.** "Go back to how it was" sounds
  simple; in git it's navigating commits, branches, and reflogs —
  operations with real ways to make things worse if done wrong.
- **The vocabulary itself.** Commit, push, pull, branch, remote,
  detached HEAD — a dozen concepts that exist only to describe the
  tool. A folder requires none of them.

In an exoskeleton the saving grace is structural: **the agent runs
git, never the human.** The human never needs to execute a git
command — but they do need to *trust the agent's explanations* when
something goes wrong, because "your histories diverged, let me walk
you through it" is only useful if the explanation lands. If it
doesn't, the fallback is always the same: the files are still there,
and the agent can usually reconstruct state from them.

## The honest framing

This isn't "folders bad, git good." It's a trade:

- **Choose a folder** when you want zero concepts and zero
  incomprehensible failure modes — and you accept that history,
  recovery, and multi-device sync are your problem now, manually.
- **Choose git** when durable history is worth the complexity — and
  you accept that when it breaks, the fix lives in the agent's hands,
  not yours.

Most exoskeletons end up on git not because it's required, but
because *memory that accumulates* wants history — sessions stack,
machines sync, and the record compounds instead of overwriting
itself. And history gives the agent something crucial: a vector for
informing you. "What changed since last time," "what's stalled," "what
needs a decision" — those aren't questions the system exists to
answer, they're how the agent briefs the human and keeps the thread
alive between sessions. And asking "what has changed" is where
reflexive improvement lives: each session can see what the last one
left behind and leave the system smarter than it found it — the
ratchet turning on durable history. The agent carries the complexity;
the human carries the judgment about when the trade is worth it.
