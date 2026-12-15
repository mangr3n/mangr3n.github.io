# AGENTS.md — mangr3n.github.io

Personal website for David Boyer. A fully static site built with
[VitePress](https://vitepress.dev/) and deployed to GitHub Pages via
GitHub Actions. This is a user-site repository: pushes to `main`
trigger a build, and the resulting `dist/` output is what
https://mangr3n.github.io/ serves.

This file is the constitution for any agent session working in this
repo. Read it before making changes.

## Layout

```
docs/                  Markdown content — the site itself (VitePress srcDir)
  index.md             Homepage
  cairn/               Cairn pages
  .vitepress/
    config.ts          Site config: nav, sidebar, theme, search
  public/              Static assets copied verbatim into dist/
package.json           VitePress toolchain (npm)
STATUS.md              Append-only operational log
```

- All site content lives in `docs/` as Markdown with YAML frontmatter.
- `docs/.vitepress/config.ts` owns navigation, sidebar structure, theme
  options (dark mode, search, social links), and site metadata.
- `docs/public/` is for assets that need no processing (images, fonts,
  robots.txt, standalone HTML pages). It must live inside `docs/` —
  VitePress only copies `public/` from the source root; a repo-root
  `public/` is silently ignored (this caused the 2026-12-14 calculator
  404). Everything else is Markdown or config.

## Content conventions

- Write in plain, direct prose. This is a personal site, not a
  marketing page.
- Frontmatter: `title` and `description` on every page; `head` or
  other VitePress fields only when needed.
- Posts go in `docs/posts/`; standalone pages at the `docs/` root.
- When adding a page, wire it into `.vitepress/config.ts` (nav or
  sidebar) — unlinked pages are invisible to readers.

## Build & deploy

- Toolchain: Node.js + npm. Install with `npm ci`; build with
  `vitepress build`; preview locally with `vitepress dev`.
- `dist/` is build output — it is gitignored and must never be
  committed.
- Deploy is push-to-`main`: the workflow in `.github/workflows/`
  builds and publishes `dist/` to GitHub Pages. There is no manual
  deploy step and no server to manage.
- After pushing a change that should appear on the live site, verify
  https://mangr3n.github.io/ reflects it once the Action completes.
  If the Action fails, the site keeps serving the last good deploy —
  say so rather than assuming the push worked.

## Privacy

This repository is public, and everything in it is published or
readable by anyone. Never commit:

- Client or employer names, project details, or work-in-progress
  references that aren't already public.
- Personal, family, health, or financial details.
- References to private notes, vaults, or other private repositories.

If content might be sensitive, it does not belong here — a personal
site publishes what its owner intends the world to read.

## STATUS.md

`STATUS.md` is an append-only operational log for this repo. Add a
dated entry (`YYYY-MM-DD — what changed / what was verified`) when
you:

- complete a migration or structural change,
- verify a deploy on the live site,
- make a content change a future session would want context on.

Keep entries repo-scoped: state about this site only, nothing about
other projects or private context.
