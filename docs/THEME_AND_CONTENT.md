# Theme Tokens, Scoped Modes & Demo Content

This technical note documents the Step 5.2A foundation implemented in code. It complements (and does not replace) the design docs in `docs/`.

---

## 1. Design Tokens (`src/app/globals.css`)

- **Palette & Semantic Tokens (`:root`)**:
  - Raw palette: `--palette-midnight`, `--palette-walnut`, `--palette-walnut-deep`, `--palette-walnut-muted`, `--palette-antique-gold`, `--palette-ivory`, `--palette-dusty-rose`.
  - Semantic roles: `--bg-stage`, `--bg-cover`, `--bg-page`, `--text-on-dark`, `--text-on-page`, `--text-muted`, `--border-subtle`, `--accent-primary`, `--accent-secondary`.
  - Typography roles: `--font-display`, `--font-body`, `--font-caption`.
  - Shadows & radii: `--shadow-book`, `--shadow-spine`, `--shadow-polaroid`, `--radius-cover-outer`, `--radius-cover-spine`, `--radius-polaroid`, `--radius-control`.
  - Canonical motion timings: `--duration-micro` (`200ms`), `--duration-mobile-page` (`320ms`), `--duration-desktop-page` (`650ms`), `--duration-entrance` (`800ms`), `--duration-book-open` (`850ms`), `--duration-ambient` (`9s`), plus easing curves.
- **Tailwind v4 Integration (`@theme inline`)**:
  - Maps semantic tokens to Tailwind utilities (e.g., `bg-stage`, `bg-page`, `text-on-page`, `text-primary`, `shadow-polaroid`, `font-display`).
  - Preserves `--background`, `--foreground`, `--font-sans`, and `--font-mono` for the starter homepage.

---

## 2. Scoped Modes & Theme Helpers (`src/lib/theme/`)

- `MIDNIGHT_PETALS_THEME` defines the default `"midnight-petals"` theme with `"midnight"` (entrance) and `"petals"` (reading) modes.
- Scoped CSS selectors (`[data-logbook-mode="midnight"]` and `[data-logbook-mode="petals"]`) allow both modes to coexist on the same page without global state or React Context providers.
- Use `getThemeModeAttributes(mode)` from `@/lib/theme` to apply `data-logbook-theme` and `data-logbook-mode` attributes to any container.

---

## 3. Content Types (`src/types/`) & Demo Data (`src/content/`)

- **Interfaces (`src/types/memory.ts`)**: `BookData`, `ChapterData`, `BookPageData`, `MemoryEntryData`, `MemoryMediaItem`, `PageLayoutVariant`, `MediaAspectRatio`, `PlaceholderTone`.
- **Fictional Sample (`src/content/demo-book.ts`)**: `DEMO_MEMORY_BOOK` (validated with `satisfies BookData`) provides 1 fictional book, 2 chapters (`ch-01`, `ch-02`), 5 pages (`pg-01`–`pg-05`), all 4 `PageLayoutVariant`s, ISO dates, and `4:3` / `1:1` / `3:4` fictional media placeholders with descriptive `alt` text and no private data or remote URLs.
