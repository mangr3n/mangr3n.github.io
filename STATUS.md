# Status — mangr3n.github.io

Append-only operational log for this repository. Add a dated entry
(`YYYY-MM-DD — what changed / what was verified`) when you complete a
migration or structural change, verify a deploy on the live site, or
make a content change a future session would want context on.

Newest entries first. Repo-scoped facts only.

## Entries

### 2026-12-12 (later still)

- Cairn expanded from single page to a section: `docs/cairn/` now has
  `index.md` (landing + in-section TOC), `exoskeleton.md`,
  `symbiosis.md`, `inception.md` (annotated prompt + copyable block,
  moved off the landing page), `glossary.md` (sanitized — steward
  reference removed). Sidebar added for `/cairn/` in
  `.vitepress/config.ts`. All pages verified live (200s).
- Homepage gained a Projects table with Cairn as first entry; cairn
  feature card also links to `/cairn/`.

### 2026-12-12 (later)

- Cairn landing page added at `docs/cairn/index.md` — public-safe
  framing of the cairn (waypoint, stone soup, what belongs, human-gated
  promotion, how to contribute). Nav entry "Cairn" added to
  `.vitepress/config.ts`. Deploy verified live:
  https://mangr3n.github.io/cairn/ returns 200.

### 2026-12-12

- `AGENTS.md` added — site constitution covering layout, content
  conventions, build/deploy discipline, and public-repo privacy rules.
- `STATUS.md` seeded (this file).
- Planned next: migration from Hugo/PaperMod to VitePress — remove
  `hugo.toml`, `archetypes/`, `themes/`, committed `public/`, and the
  Hugo deploy workflow; scaffold VitePress with content under `docs/`;
  new Pages workflow building `dist/`; fix branch (`master` → `main`)
  so push-to-deploy triggers; verify https://mangr3n.github.io/.
- Hugo site removed entirely — decided nothing was worth porting;
  fresh VitePress scaffold per official tutorial instead of migrating.
  Deleted `hugo.toml`, `archetypes/`, `content/`, `themes/` submodule,
  committed `public/` output, `.gitmodules`, `.hugo_build.lock`, and
  the Hugo deploy workflow.
- VitePress 1.6.4 scaffolded: `docs/index.md` (home layout with hero),
  `.vitepress/config.ts` (title, nav, GitHub social link), npm scripts
  `dev`/`build`/`preview`. `.gitignore` covers `node_modules` and
  `docs/.vitepress/{dist,cache}`.
- Deploy workflow rewritten for VitePress: `npm ci` → `vitepress build`
  → Pages artifact from `docs/.vitepress/dist`. Branch renamed
  `master` → `main` locally; deploy triggers on push to `main`.
- `npm run build` verified locally (v1.6.4, build complete).
- Deployed to https://mangr3n.github.io/ — VitePress site live on
  GitHub Pages. Required fixes along the way: `main` pushed to origin,
  repo default branch changed `master` → `main` on GitHub, and `main`
  added to the `github-pages` environment's deployment branch policy
  (it previously allowed `master` only). First deploy attempt failed
  on that policy; rerun succeeded.
- Note: GitHub Actions annotations warn that checkout/setup-node/etc.
  target Node.js 20 (deprecated on runners, force-run on 24). Warning
  only — consider bumping action majors in a future pass.
- Solarized theme applied via `.vitepress/theme/custom.css` (CSS-var
  overrides for both light and dark palettes). Important gotcha:
  `.vitepress/` must live **inside `docs/`** (`docs/.vitepress/`) —
  VitePress treats the `docs` arg as root, so a root-level `.vitepress/`
  is silently ignored. Theme entry `theme/index.ts` extends the default
  theme and imports `custom.css`. Verified via `npm run build` and
  local dev server.
- Solarized theme deployed and verified live on
  https://mangr3n.github.io/ (deploy run succeeded). GitHub Dependabot
  reports 9 vulnerabilities in the dependency tree — accepted for now
  given the static deploy; revisit if the toolchain changes.

- 2026-12-15 — Fixed calculator 404: moved `public/` to `docs/public/`
  (VitePress only copies publicDir from the source root `docs/`).
  Verified `docs/.vitepress/dist/manors/pricing-calculator.html` in
  local build. AGENTS.md layout corrected to match reality.
- Verified live: https://mangr3n.github.io/manors/pricing-calculator.html
  returns 200 (deploy run 49586374319 succeeded).
- 2026-12-15 — Removed `docs/public/manors/pricing-calculator.html`.
  Calculator is moving to `/manors/proposal-calculator/` (deployed from
  the carolyn-calc repo's deploy.sh); old flat URL will 404 until the
  new build lands.
- 2026-12-15 — Deployed proposal calculator to
  `/manors/proposal-calculator/` via carolyn-calc `deploy.sh`
  (site commit 95f7813). Verified live: new URL returns 200,
  old `/manors/pricing-calculator.html` returns 404.
