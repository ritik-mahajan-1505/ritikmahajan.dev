# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Personal portfolio site for ritikmahajan.dev: React 19 + TypeScript + Vite, plain CSS, no backend, CMS, router, or state library. Built in staged "phases" (currently Phase 3: homepage narrative plus per-project draft pages). `docs/creative-direction.md` is the approved design spec and holds the content rules. Read it before making visual or copy changes.

## Commands

```bash
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b (type check, strict, noUnusedLocals/Parameters) then vite build -> dist/
npm run preview   # serve the built dist/
npx wrangler@4 dev  # serve dist/ exactly as production does (SPA fallback + _headers), port 8787
npm run deploy    # build, then `npx wrangler@4 deploy`: this goes live on ritikmahajan.dev immediately
```

Deployment, local setup and installer hosting are documented in `docs/DEPLOYMENT.md`, `docs/LOCAL-DEVELOPMENT.md`, `docs/INSTALLER-HOSTING.md` (Open-Pane) and `docs/INSTALLER-HOSTING-INTERVIEW-PILOT-AI.md`. Never deploy unless asked.

The project has no linter and no test suite. `npm run build` is the only correctness check, because `tsc -b` fails on type errors and unused variables.

## Architecture

- **Routing is hand-rolled** in `src/App.tsx`: it matches `window.location.pathname` against `/^\/work\/([^/]+)\/?$/`. A known slug renders `ProjectPage`, an unknown slug renders an inline 404, and every other path renders the single-page homepage (sections reached by `#work`, `#approach`, etc.). Deep links to `/work/<slug>` only work in production because of SPA fallback (`not_found_handling: "single-page-application"` in `wrangler.jsonc`, which serves `dist/` as Cloudflare static assets).
- **Content is separate from presentation.** `src/content/projects.ts` is the single source for project records (`ProjectSummary`: name, slug, status, kind, summary, positioning, `sections`, `detailsToConfirm`, optional `downloads` for desktop installers, optional `tryIt` for run-from-source projects). The homepage project list and `src/pages/ProjectPage.tsx` both render from it. To add a project, add a record here. Do not add a new page. `contentSource: "draft"` shows the WORKING DRAFT banner. `"repository"` means the copy was written from the project's own source (Open-Pane: the private repo at `/home/rails/open-pane`). Download entries without an `href`, and a `tryIt.source` without one, show "not yet published", so never point them at a URL that doesn't exist. `tryIt.sample` must be real captured output (AgentOps: `uv run agentops-toolkit demo` in `/home/rails/work/agentops-toolkit`). Section numbers on the page are computed, and empty `detailsToConfirm` hides that section.
- **Styles** live in one file, `src/styles.css`. Design tokens are CSS custom properties in `:root` (paper/ink/green/rust/gold palette, DM Serif Display / DM Sans / DM Mono). Phase-specific blocks are appended with comment headers, each with its own breakpoints (900px / 680px / 380px). Fonts load from Google Fonts in `index.html`.
- The hero artwork (`WorkshopStudy` in `App.tsx`) is hand-written inline SVG.

## Gotchas

- Static files served as-is (`favicon.svg`, `robots.txt`, `sitemap.xml`, `_headers`) live in `public/`, and Vite copies them to the root of `dist/`. `sitemap.xml` lists only `/`, so update it when you add a project route.
- `index.html` references an `og:image` (`/social-preview.svg`) that does not exist yet.
- `IMPLEMENTATION-STATUS.md` and parts of `README.md` describe earlier phases. For example, the README says project routes are "not implemented yet", but they are implemented.
- Hosting is a Cloudflare **Worker** with static assets, not Pages. Wrangler runs through `npx wrangler@4` and is not a dependency. `account_id` is pinned in `wrangler.jsonc` because this machine's Wrangler login may belong to a different account (the one used for Open-Pane's signaling Worker). The custom domain is attached in the Cloudflare dashboard, not in config.

## Content rules (from docs/creative-direction.md and README)

- Never invent facts about the owner or the projects: no metrics, testimonials, logos, adoption or performance claims, years of experience, email addresses, or profile links beyond the confirmed GitHub (`github.com/ritik-mahajan-1505`).
- Long-form copy for `draft` projects is illustrative placeholder text and must stay visibly marked as a draft. Only name, summary and status are supplied facts. `repository` copy must stay true to that repo's README and docs. Keep it generic: no workplace or employee/employer framing, and no company names. "Work in progress" projects must never be described as shipped.
- Visual prohibitions: no gradients, glows, blobs, glass panels, dark/neon themes, skill clouds or badge grids, stock photos, invented screenshots, motion libraries, scroll hijacking, or hover-only content. Keep square-edged, flat, paper-like surfaces.
- Keep the accessibility baseline: semantic landmarks, the skip link to `#main`, visible `:focus-visible` outlines, `prefers-reduced-motion` handling, and mobile layouts that are recomposed rather than shrunk.
