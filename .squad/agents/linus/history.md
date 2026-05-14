# Project Context

- **Owner:** xanderlynn
- **Project:** career-portfolio-template — Astro + Tailwind CSS v4 portfolio/resume site
- **Stack:** Astro, Tailwind CSS v4, TypeScript, JSON data files in src/data/
- **Created:** 2026-05-14

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

### 2026-05-14 — Playwright bootstrap

- **Dev server URL:** `http://localhost:4321` (Astro default via `npm run dev`).
- **Nav structure:** Single `#main-nav` element serves both desktop (top, pill morph) and mobile (bottom bar). Desktop labels use `span.hidden.md:inline-block`; mobile uses icons + small text. The `.scrolling` class is added by JS when `window.scrollY > 0`.
- **Career data:** 3 entries in `src/data/career.json`. Each entry has a `bullets` array rendered as `<ul>/<li>` — not a plain string. Confirmed correct via DOM assertions.
- **Agentic data:** Title is "Agentic Transformation"; tools list includes "GitHub Copilot" and "Claude Code" as first entries — safe stable anchors for tool-pill tests.
- **Tech categories:** 7 categories; two explicitly mention "AI" — "AI Agents & Agentic Tools" and "AI Engineering". No proficiency stars present.
- **Scroll-reveal animations:** Career cards (`.scroll-stat`) and agentic elements start `opacity: 0`. Tests use `toBeAttached()` (not `toBeVisible()`) for off-screen sections, avoiding false failures from CSS animation state.
- **20/20 tests pass** on Chromium in 5.6 s with `reuseExistingServer: true`.
