# Status — mangr3n.github.io

Append-only operational log for this repository. Add a dated entry
(`YYYY-MM-DD — what changed / what was verified`) when you complete a
migration or structural change, verify a deploy on the live site, or
make a content change a future session would want context on.

Newest entries first. Repo-scoped facts only.

## Entries

### 2026-12-12

- `AGENTS.md` added — site constitution covering layout, content
  conventions, build/deploy discipline, and public-repo privacy rules.
- `STATUS.md` seeded (this file).
- Planned next: migration from Hugo/PaperMod to VitePress — remove
  `hugo.toml`, `archetypes/`, `themes/`, committed `public/`, and the
  Hugo deploy workflow; scaffold VitePress with content under `docs/`;
  new Pages workflow building `dist/`; fix branch (`master` → `main`)
  so push-to-deploy triggers; verify https://mangr3n.github.io/.
