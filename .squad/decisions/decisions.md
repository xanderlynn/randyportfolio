# Decisions Log

## Decision: Pre-commit Toolchain

**Date:** 2026-05-14  
**Author:** Basher (DevOps Agent)  
**Status:** Implemented

### Context

The project had no devDependencies — no linting, formatting, or security scanning. Adding a pre-commit gate prevents bad commits from entering the repo.

### Decision

Adopted **Husky + lint-staged** as the pre-commit framework with the following tools:

| Tool                                                                 | Purpose                                             |
| -------------------------------------------------------------------- | --------------------------------------------------- |
| `prettier` + `prettier-plugin-astro` + `prettier-plugin-tailwindcss` | Consistent code formatting, Tailwind class ordering |
| `eslint` v10 + `typescript-eslint` + `eslint-plugin-astro`           | TypeScript and Astro-aware linting with flat config |
| `secretlint` + `@secretlint/secretlint-rule-preset-recommend`        | Secret/credential leak detection on staged files    |
| `husky`                                                              | Git hook management                                 |
| `lint-staged`                                                        | Scoped tool execution (staged files only)           |

### Key Choices

- **ESLint flat config** (`eslint.config.mjs`) — required for ESM projects with `"type": "module"`. Used `typescript-eslint`'s combined package (replaces separate `@typescript-eslint/parser` + `@typescript-eslint/eslint-plugin` for ESLint v9+).
- **`.prettierrc.mjs`** — ESM config file to match project's module type.
- **`typescript-eslint` combined package** — ESLint v9/v10 dropped legacy config; combined package provides `tseslint.config()` helper and wraps `@eslint/js` internally.
- **secretlint on `"*"`** — runs on all staged files regardless of extension to catch secrets in any file type.

### Consequences

- Every commit will auto-format and lint staged files before accepting the commit.
- 3 pre-existing ESLint errors remain in the codebase (not fixed as part of this task): `contact.astro` (JSX parent element), `home.astro` and `Layout.astro` (unused vars). These will need to be resolved before `eslint --fix` can auto-fix them during staged commits.
- `npm run check` (astro type-check), `npm run lint`, and `npm run format:check` are all available as standalone scripts.

---

## Decision: Nav Pill — Switch from Width Animation to Padding-Inset Animation

**Date:** 2026-05-14  
**Author:** Rusty (Frontend Dev)  
**File affected:** `src/components/nav.astro`

### Context

The scroll-morphing nav pill animated its `width` from `80vw` down to a hardcoded `620px` minimum. With 6 nav items and `w-full justify-between` on the `<ul>`, the text labels had zero clearance from the pill edges at `620px`. On narrow viewports (~900px wide) the animation range was nearly zero; on very wide screens `620px` was too narrow for the labels.

### Decision

Replace the JS `width` animation with a **padding-inset approach**:

- `width` is now fully static — set by the Tailwind `w-[80%]` class and never touched by JS.
- On scroll, JS animates `padding-left` and `padding-right` on the `nav` element (0 → 48px each side), giving the pill a visual "pinch" effect without ever reducing usable label space below `p-3` (the inner container's existing padding).
- CSS transition changed from `width 0.4s ease` → `padding 0.4s ease` so the smooth ease still applies.
- Guard (`window.innerWidth >= 768`) ensures mobile bottom-bar nav is unaffected.

### Rationale

- Text never clips: the inner `p-3` clearance is always preserved regardless of viewport width or number of items.
- Animation range is relative (padding grows from 0 to 48px) rather than absolute (fixed minWidth), so it looks correct on all screen sizes.
- Fewer JS variables; no dependency on `window.innerWidth * 0.8` math for width calculation.

### Alternatives Considered

- **Increase minWidth** — still fragile; any label copy change or font size change could re-break it.
- **CSS `clamp()` on width** — declarative but still a width approach; same root problem.
