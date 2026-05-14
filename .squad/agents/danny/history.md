# Project Context

- **Owner:** xanderlynn
- **Project:** career-portfolio-template — Astro + Tailwind CSS v4 portfolio/resume site
- **Stack:** Astro, Tailwind CSS v4, TypeScript, JSON data files in src/data/
- **Created:** 2026-05-14

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

### Task 6 — Agentic Transformation Section (2026-05-14)

**Files created/modified:**
- `src/data/agentic.json` — data file with title, subtitle, description, principles array, and tools array
- `src/components/agentic.astro` — new section component
- `src/pages/index.astro` — imported `<Agentic />`, placed after `<Career />` and before `<Projects />`
- `src/components/nav.astro` — added AI nav link (`href="#agentic"`, icon `mdi:robot-outline`, label `AI`) after Career

**Patterns observed:**
- All section components use `id="<section-name>"` on `<section>` for nav scroll-spy targeting
- Section data lives in `src/data/*.json`; components import directly (no API fetch needed in component files)
- Scroll reveal uses IntersectionObserver pattern: elements start `opacity-0 translateY(20px)`, get `.reveal` class on intersect
- `section-container` utility class from `global.css` handles consistent padding (`py-12 md:py-20 px-4 md:px-0`)
- Nav items use `mdi:` icon names from astro-icon; mobile shows icon+label, desktop shows text only
- Color variables: `--color-accent: #a476ff`, `--color-background: #1d1a3c`, `--color-gray: #ffffffaf`
