# Creative Roadmap — Our Memory Logbook

> **Status**: Provisional (Design Foundation — Step 5.1)
> Sequence of development phases, dependencies, deliverables, measurable acceptance criteria, and review checkpoints.

---

## Phase Overview

| Phase | Focus | Primary Dependency |
| --- | --- | --- |
| **Phase 1** | Project & Design Foundation | Step 4 Next.js setup (Complete) |
| **Phase 2** | Theme Tokens & Content Schema | Phase 1 documentation |
| **Phase 3** | Entrance & Book Cover | Phase 2 tokens & types |
| **Phase 4** | Book Viewer & Page Engine | Phase 3 open/close flow |
| **Phase 5** | Memory Entries & Polaroid Media | Phase 4 `BookPage` container |
| **Phase 6** | Motion Polish & Page-Flip | Phase 5 static spreads |
| **Phase 7** | Templates & Public Productization | Phase 6 stable engine |

---

## Phase 1 — Project & Design Foundation (Current)
- **Deliverables**:
  - Clean Next.js + TypeScript + Tailwind CSS starter (`main` / `chore/nextjs-initialization`).
  - Core design and architecture docs in `docs/` defining **Midnight & Petals** (`midnight` + `petals` modes).
- **Acceptance Criteria**:
  - `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build` pass.
  - All five `docs/*.md` files are complete, internally consistent, and free of private data.
- **Review Checkpoint**: Approve design direction, provisional palette, data contracts, and component boundaries before writing UI code.

---

## Phase 2 — Theme Tokens & Content Schema
- **Dependencies**: Phase 1 approval.
- **Deliverables**:
  - Semantic CSS custom properties and Tailwind `@theme inline` tokens in `src/app/globals.css`.
  - TypeScript interfaces in `src/types/` (`BookData`, `ChapterData`, `BookPageData`, `MemoryEntryData`, `MemoryMediaItem`).
  - Fictional/abstract sample `BookData` in `src/content/` with `4:3`, `1:1`, and `3:4` media placeholders.
- **Acceptance Criteria**:
  - Zero hardcoded theme hex values in component files; `npm.cmd run lint`, `npm.cmd run typecheck`, and `npm.cmd run build` pass.
- **Review Checkpoint**: Validate content schema flexibility for all four `PageLayoutVariant` options.

---

## Phase 3 — Entrance Scene & Book Cover
- **Dependencies**: Phase 2 theme tokens and `BookData` metadata types.
- **Deliverables**:
  - `EntranceScene` (`midnight` mode backdrop + warm ambient lighting).
  - `BookCover` (Walnut + Antique Gold embossed cover, accessible open trigger).
- **Acceptance Criteria**:
  - Keyboard (`Enter`/`Space`) and pointer/touch open the book; WCAG AA contrast verified; zero horizontal overflow on `375x812` mobile and `1280x800` desktop.
- **Review Checkpoint**: Visual, contrast, and focus-ring review of the entrance scene.

---

## Phase 4 — Book Viewer & Page Engine
- **Dependencies**: Phase 3 `EntranceScene` -> `BookViewer` handoff.
- **Deliverables**:
  - `BookViewer` state management, optional safe URL deep-linking (`?chapter=...&page=...`), keyboard navigation (`ArrowLeft`/`ArrowRight`/`Escape`), focus handoff, and `aria-live="polite"` announcements.
  - `BookPage` (`petals` mode spread: 2-page on desktop `>= 1024px`, 1-page on mobile).
- **Acceptance Criteria**:
  - Focus transfers cleanly on open/close; screen reader region announces spread updates; zero React hydration warnings or console errors.
- **Review Checkpoint**: Verify pagination logic, deep-link fallback handling, and responsive spread switching.

---

## Phase 5 — Memory Entries & Polaroid Media
- **Dependencies**: Phase 4 `BookPage` layout.
- **Deliverables**:
  - `MemoryEntry` editorial blocks (date/location metadata, heading, narrative notes).
  - `MemoryMedia` Polaroid-style frames with `4:3`, `1:1`, and `3:4` aspect-ratio locks, required `alt` text, and fictional placeholder rendering.
- **Acceptance Criteria**:
  - Lighthouse / DevTools CLS `<= 0.01` across sample spreads; prose line lengths `<= 65ch`; all media items render valid `alt` attributes.
- **Review Checkpoint**: Typography, spacing, and WCAG AA contrast audit on `--bg-page`.

---

## Phase 6 — Motion Polish & Page-Flip Experience
- **Dependencies**: Phase 5 static spreads working cleanly.
- **Deliverables**:
  - `AnimationLayer` (`ambient-fx`, `z-40`) with `6–12s` subtle ambient loops and `visibilitychange` pause.
  - Canonical transitions: `800ms` entrance fade, `850ms` book opening, `650ms` desktop 3D page flip, `320ms` mobile slide, and `180–240ms` micro-interactions.
  - Full `prefers-reduced-motion: reduce` fallback (`<= 150ms` cross-fade or instant switch).
- **Acceptance Criteria**:
  - Chrome DevTools Performance trace on desktop (`1280x800`) and throttled mobile (`375x812`, 4x CPU slowdown) shows compositor-only `transform`/`opacity` animations and no main-thread long tasks `> 50ms` during page turns; reduced-motion emulation verified.
- **Review Checkpoint**: Motion-comfort, battery/idle behavior, and performance trace review.

---

## Phase 7 — Reusable Templates & Future Productization
- **Dependencies**: Phase 6 stable Book Engine + Theme separation.
- **Deliverables**:
  - Theme preset registry supporting **Midnight & Petals** plus future standalone themes (e.g., *Midnight Archive*, *Paper & Petals* daylight).
  - Multi-volume shelf or template starter structure.
- **Acceptance Criteria**:
  - Switching `themeId` or `BookData` requires zero changes to `src/components/book/` or `src/lib/book/`.
- **Review Checkpoint**: Architecture audit for public template release readiness.
