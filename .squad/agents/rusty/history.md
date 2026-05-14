# Project Context

- **Owner:** xanderlynn
- **Project:** career-portfolio-template — Astro + Tailwind CSS v4 portfolio/resume site
- **Stack:** Astro, Tailwind CSS v4, TypeScript, JSON data files in src/data/
- **Created:** 2026-05-14

## Learnings

<!-- Append new learnings below. Each entry is something lasting about the project. -->

### 2026-05-14 — Task 1 & 2
- **`src/data/tech.json`** — Each skill entry has `name` and `icon` fields (no `level`). Skills are grouped under `categories[].skills[]`.
- **`src/components/tech.astro`** — Skill interface matches data shape; uses `astro-icon/components` `<Icon>` for rendering skill icons. Reveal animation controlled via IntersectionObserver adding `.reveal` class to `.skill-card` and `.tech-header`.
### 2026-05-14 — Tasks 4, 5, 7
- **Theme (global.css):** Replaced purple/dark-indigo palette with GitHub Copilot brand colors. `--color-accent` is now `#2F81F7`. Body gradient updated to match new dark background values.
- **tech.json duplication guard:** "Copilot Studio" was already in the Power Platform category, so it was NOT added to the new "AI Engineering" category to avoid duplication.
- **career.json schema change:** `description: string` → `bullets: string[]`. All three career entries now use bullet arrays instead of prose descriptions.
- **career.astro:** Both the mobile (`md:hidden`) and desktop (`hidden md:block`) sections use `<ul>/<li>` with `list-disc list-inside space-y-1` instead of `<p>` for career bullets.

### 2026-05-14 — Nav pill shrink fix
- **Never animate `width` on a pill nav** — shrinking to a fixed `minWidth` in JS causes text to clip against pill edges on any viewport where label count × min-label-width > minWidth.
- **Padding-inset approach is the right pattern:** keep `width` static (CSS `w-[80%]`), animate `padding-left`/`padding-right` in JS to visually narrow the pill. Text always retains inner clearance from the pill wall.
- **Transition property must match:** changed `width 0.4s ease` → `padding 0.4s ease` in the `nav {}` CSS block so the smooth animation still fires.
- **Guard mobile with `window.innerWidth >= 768`** before setting padding; mobile nav is full-width bottom bar and must not be affected.

### 2026-05-14 — Nav pill morph animation restored
- **Combine width + padding for true pill morph:** padding-only was not enough — the nav stayed at 80% width. Both must animate together: `width` transitions the pill boundary, `padding` keeps text clear of the edge.
- **Measure content dynamically:** use `ul.scrollWidth + 64` as the minimum width floor — never clip content regardless of viewport or label count. Static `minWidth` percentages are fragile.
- **CSS transition list must include `width`:** adding `width 0.4s ease` back alongside `padding 0.4s ease` in the `nav {}` block is required for the CSS transition to fire when JS sets the width property.
- **Reset with `removeProperty("width")` not `setProperty("width", "")`:** on scroll-to-top, removing the inline width lets the CSS `w-[80%]` class take back control cleanly.

