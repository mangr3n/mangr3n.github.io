---
title: Tools & environments
description: Which agent runtimes can carry a cognitive exoskeleton — the compatibility checklist, and an honest, untested map of the territory.
---

# Tools & environments

The exoskeleton pattern is runtime-agnostic by design — the
[inception prompt](/cairn/inception) says so explicitly. But
"agnostic" isn't "anything goes." An agent can only carry the pattern
if it meets a short list of requirements. Everything else is preference.

*This page is a starting map, not a tested review. The cairn's whole
point is gathering what works under real conditions — if you run the
pattern on a tool listed here (or one that isn't), tell us how it went.
Issues and pull requests are the inbox.*

## The compatibility checklist

An agent runtime can carry an exoskeleton if it can:

1. **Read and write files** in a directory you point it at — the repo
   is the memory, so file access is non-negotiable.
2. **Run shell commands** — git operations, scripts, builds. Without
   this, the history layer doesn't exist.
3. **Return to the same repo across sessions** — the pattern assumes
   continuity of *place*, even though the agent itself is stateless.
4. **Follow a constitution** — load `AGENTS.md` (or equivalent
   instructions file) and hold authority boundaries across a session.

Nice-to-haves: scheduled/unattended runs (for status snapshots),
multi-machine access via git remote, and a cost model that makes
frequent small sessions affordable — the pattern rewards many short
sessions over few long ones.

## The territory, honestly mapped

**Known to fit (in daily use):**

- **Devin** — the runtime this cairn's author uses. Full file/shell
  access, sessions resume from repo state, scheduled sessions
  possible. Cloud-hosted agent; repo stays local-yours via git.

**Likely fits, category by category:**

- **CLI coding agents** — Claude Code, Gemini CLI, Aider, OpenCode,
  Grok CLI and similar. These are the natural habitat: terminal-native,
  file+shell access, repo-centric, scriptable for schedules. This is
  probably the largest and cheapest category.
- **IDE-embedded agents** — Cursor, GitHub Copilot (agent mode),
  Windsurf, Cline/Roo Code and similar extensions. They satisfy the
  checklist inside an editor; whether they handle *cross-session
  continuity* as smoothly as a dedicated agent runtime varies.
- **Desktop/chat agents with local file access** — ChatGPT's desktop
  agent mode and similar. Capable of file ops when granted, but the
  session model and custody story differ — see
  [Exposure & privacy](/cairn/privacy) for why that matters.
- **Anything else that can touch a filesystem and run commands** —
  the pattern doesn't care what it's called. If it can do the four
  things above, it can carry the pattern.

## What "works" actually means here

A runtime *runs* the pattern if it completes inception and a few
sessions. Whether it *carries* the pattern well is a different,
longer question — that's the context-stamped evidence the cairn wants:
*this worked under these conditions, with this model, this runtime,
this much attention.* If you've run an exoskeleton on a tool not
listed here, or hit a wall on one that is, that's a contribution —
file it as an issue and it becomes cairn data.
