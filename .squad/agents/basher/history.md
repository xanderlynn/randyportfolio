# Project Context

- **Owner:** xanderlynn
- **Project:** career-portfolio-template — Astro + Tailwind CSS v4 portfolio/resume site
- **Stack:** Astro, Tailwind CSS v4, TypeScript, JSON data files in src/data/
- **Created:** 2026-05-14

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

### 2026-05-14 — Pre-commit toolchain setup

- **ESLint v10 + flat config**: Project uses `eslint.config.mjs` with `typescript-eslint` (combined package) and `eslint-plugin-astro`'s `flat/recommended` config. `@eslint/js` not needed separately.
- **Prettier**: Uses `.prettierrc.mjs` (ESM) with `prettier-plugin-astro` and `prettier-plugin-tailwindcss`. `.prettierignore` excludes `dist/`, `.astro/`, `public/`, `node_modules/`.
- **Husky + lint-staged**: `.husky/pre-commit` runs `npx lint-staged`. Lint-staged runs ESLint+Prettier on staged JS/TS/Astro, Prettier on CSS/JSON/MD, secretlint on all files.
- **Pre-existing lint errors**: 3 pre-existing ESLint errors (`contact.astro` JSX parent element, `home.astro` + `Layout.astro` unused vars) — intentionally left unfixed.
- **astro check**: Passes with 0 errors (pre-existing hints only).
- **secretlint v13**: Configured via `.secretlintrc.json` with `@secretlint/secretlint-rule-preset-recommend`.
- **Decision merged to decisions.md**: Pre-commit toolchain decision and nav pill fix (from Rusty) moved from inbox to `.squad/decisions/decisions.md`.
- **Session logged**: Pre-commit DevSecOps work documented in `.squad/log/2026-05-14-precommit-devsecops.md`.

### 2026-05-14 — Pre-push hook: Playwright E2E

- **Pre-push strategy**: Pre-commit stays fast (lint-staged only); pre-push runs Playwright E2E (Chromium only) for speed. Full browser matrix (Chromium + Firefox) belongs in CI.
- **Chromium-only flag**: `--project=chromium` cuts hook runtime to ~30-60s vs 2+ min for all browsers.
- **webServer auto-start**: `playwright.config.ts` uses `webServer` config — Astro dev server starts/stops automatically; no manual server management in the hook.
- **Husky deprecation notice**: Husky v9 warns about `#!/usr/bin/env sh` + `. husky.sh` shebang lines being removed in v10. Will need migration when upgrading Husky.
- **Hook verified**: Manual `bash .husky/pre-push` confirmed tests run correctly (20 tests, Chromium).
