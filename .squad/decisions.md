# Squad Decisions

## Implemented Decisions (2026-05-14)

### Decision: Remove Skill Level Indicators

**Date:** 2026-05-14  
**Author:** Rusty (Frontend Dev)  
**Status:** Implemented

**Decision:** Remove the `level` field from all skill entries in `tech.json` and remove all level-related UI from `tech.astro` (legend box + per-card star badges).

**Rationale:** Skill level self-ratings can feel subjective or invite scrutiny. Presenting skills without a proficiency rating keeps the Tech Stack section clean and lets the work history speak to depth instead. The star-badge UI also added visual noise to each card.

**Changes Made:**
- `src/data/tech.json` — removed `"level"` from all 17 skill entries
- `src/components/tech.astro` — removed `level: number` from `Skill` interface, removed legend `<div>`, removed per-card star badge `<div>`
- `src/data/career.json` — removed University of Illinois entry (education does not belong in the work history array)

---

### Decision: Rusty Tasks 4, 5, 7 — GitHub Copilot Theme, Agentic Skills, Career Bullets

**Date:** 2026-05-14

#### Task 4 — GitHub Copilot Theme
- **Decision:** Replace original purple/indigo palette with GitHub Copilot brand colors.
- **Rationale:** Portfolio should visually align with the GitHub Copilot brand identity.
- **Impact:** `--color-accent` changes from `#a476ff` to `#2F81F7`; background/container/border/gray tones all shift to GitHub dark theme values. Body gradient updated accordingly.

#### Task 5 — Agentic AI Skills
- **Decision:** Added two new categories ("AI Agents & Agentic Tools" and "AI Engineering") to `tech.json`.
- **Duplication guard:** "Copilot Studio" already existed in the "Microsoft Power Platform" category. It was **not** added to "AI Engineering" to prevent duplication per task instructions.

#### Task 7 — Career Bullets
- **Decision:** Migrated `career.json` from `description: string` to `bullets: string[]` on all entries.
- **Component update:** `career.astro` updated in both mobile and desktop view sections to render `<ul>/<li>` instead of `<p>`. Tailwind classes `list-disc list-inside space-y-1` applied for clean bullet rendering.
- **Content:** All original facts preserved; only formatting changed (prose → bullets).

---

### Decision: Task 6 — Agentic Transformation Section

**Author:** Danny (Lead Dev)  
**Date:** 2026-05-14  
**Status:** Implemented

**Summary:** Added a new `#agentic` section to the portfolio showcasing the agentic transformation philosophy, tools, and impact.

**What Was Done:**
- Created `src/data/agentic.json` with title, subtitle, description, 4 principles (each with icon/title/description), and a tools list.
- Created `src/components/agentic.astro` following the IntersectionObserver reveal pattern used across the codebase (`.agentic-header`, `.agentic-card`, `.agentic-tools` with staggered 100ms delays).
- Inserted `<Agentic />` in `src/pages/index.astro` between `<Career />` and `<Projects />`.
- Added an "AI" nav link (`href="#agentic"`, icon `mdi:robot-outline`) to `src/components/nav.astro` after the Career entry.

**Decisions Made:**
1. **Nav label is "AI" not "Agentic"** — "Agentic" is 8 characters and crowded on mobile; "AI" is concise and universally understood.
2. **Placed after Career, before Projects** — thematically, agentic philosophy flows from career context and sets up the projects that demonstrate it.
3. **Used `mdi:robot-outline` icon** — consistent with existing mdi: icon set; robot-outline reads cleanly at small nav sizes.
4. **Component uses local IntersectionObserver** (not shared) — matches the pattern of career.astro and avoids cross-component observer conflicts.

**No Breaking Changes:** All existing sections, nav links, and animations remain unchanged.

## Governance

- All meaningful changes require team consensus
- Document architectural decisions here
- Keep history focused on work, decisions focused on direction
