# Component Architecture — Our Memory Logbook

> **Status**: Provisional (Design Foundation — Step 5.1)
> Defines planned component boundaries, typed data contracts, accessibility flows, and separation of concerns before interactive implementation begins.

---

## 1. Architectural Principle: Three-Layer Separation

To keep **Our Memory Logbook** maintainable and ready for future reusable journal templates, the codebase is organized into three decoupled concerns:

1. **Book Engine (`src/components/book/` + `src/lib/book/`)**
   - Owns book mechanics: current spread/page state, forward/backward navigation, keyboard/touch gestures, cover open/close transitions, and `page-flip` orchestration (`z-30`).
   - Agnostic to specific memory stories or visual themes.

2. **Theme (`src/app/globals.css` + theme token definitions)**
   - Owns visual identity: semantic tokens for **Midnight & Petals** (`midnight` entrance mode and `petals` reading mode), typography tokens, paper grain textures, shadow definitions, and motion presets.
   - Components consume semantic theme tokens (e.g., `--bg-stage`, `--bg-cover`, `--bg-page`, `--text-on-page`, `--accent-primary`) rather than hardcoded hex values.

3. **Content (`src/content/` + `src/types/`)**
   - Typed, fictional/abstract memory data (`BookData`, `ChapterData`, `BookPageData`, `MemoryEntryData`, `MemoryMediaItem`).
   - Contains zero UI layout logic; easily swapped for different collections or future external data sources.

---

## 2. Core Components

### `EntranceScene`
- **Role**: Owns the entrance composition (`midnight` mode) for the initial arrival experience.
- **Responsibilities**:
  - Renders the `--bg-stage` backdrop and warm ambient lighting.
  - Houses `BookCover` in its closed state and coordinates the `850ms` transition into `BookViewer` when opened.
  - Manages focus handoff to `BookViewer` on open and restores focus to the cover trigger on close.

### `BookCover`
- **Role**: Interactive closed cover of the memory book.
- **Responsibilities**:
  - Displays volume title, subtitle, optional edition/date stamp, and `--bg-cover` / `--accent-primary` styling.
  - Exposes an accessible button trigger (`Enter`/`Space` and click/tap) with clear focus-visible ring.

### `BookViewer`
- **Role**: Main interactive reading container (`petals` mode) and Book Engine coordinator.
- **Responsibilities**:
  - Manages internal spread/page state, optional non-sensitive URL deep-linking, keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape` to close), touch swipe/tap controls, and the `page-flip` layer (`z-30`).
  - Renders left/right `BookPage` slots (desktop `>= 1024px`) or single `BookPage` (mobile/tablet), plus an `aria-live="polite"` region announcing chapter and page changes.

### `BookPage`
- **Role**: Represents a single physical page surface (`--bg-page`).
- **Responsibilities**:
  - Applies paper surface styling, safe internal margins, optional page number, and `--shadow-spine` edge shading.
  - Renders `MemoryEntry` items according to the page's layout variant.

### `MemoryEntry`
- **Role**: A single memory unit on a page (note, milestone, or photo + story).
- **Responsibilities**:
  - Displays optional date/location eyebrow, heading, narrative text (`<= 65ch`), and associated `MemoryMedia`.

### `MemoryMedia`
- **Role**: Visual media container (Polaroid frame or fictional placeholder).
- **Responsibilities**:
  - Enforces fixed `4:3`, `1:1`, or `3:4` aspect ratios to prevent layout shift (`CLS <= 0.01`).
  - Renders Polaroid border, `--shadow-polaroid`, optional subtle tilt, required `alt` text, and caption.
  - Supports fictional/abstract placeholder frames before private media is supplied.

### `AnimationLayer`
- **Role**: Dedicated non-blocking overlay (`ambient-fx`, `z-40`, `pointer-events: none`) that owns ambient atmospheric effects only.
- **Responsibilities**:
  - Renders subtle ambient glow drift or optional petal/dust particles (`6–12s` loops).
  - Does not own page-flip state or block pointer/keyboard interactions; disables loops under `prefers-reduced-motion` and when `document.hidden` is true.

---

## 3. Typed Data Contracts (Documentation Only — Provisional)

The following TypeScript-compatible contracts define the **Content** layer (`src/types/`):

```ts
export type MediaAspectRatio = "4:3" | "1:1" | "3:4";

export type PageLayoutVariant = "single" | "feature" | "split" | "note-only";

export interface MemoryMediaItem {
  id: string;
  src?: string; // Optional until real media is provided; renders placeholder when omitted
  alt: string; // Required descriptive alt text for accessibility
  caption?: string;
  aspectRatio: MediaAspectRatio;
  placeholderTone?: "ivory" | "rose" | "gold";
}

export interface MemoryEntryData {
  id: string;
  title: string;
  dateLabel?: string; // Display date string (e.g., "Autumn • Chapter One")
  locationLabel?: string;
  body: string;
  media?: MemoryMediaItem;
}

export interface BookPageData {
  id: string;
  pageNumber: number;
  layout: PageLayoutVariant;
  entries: MemoryEntryData[];
}

export interface ChapterData {
  id: string; // Non-sensitive slug/ID (e.g., "ch-01")
  title: string;
  subtitle?: string;
  pages: BookPageData[];
}

export interface BookData {
  id: string;
  title: string;
  subtitle: string;
  editionLabel?: string;
  themeId: string; // e.g., "midnight-petals"
  chapters: ChapterData[];
}
```

---

## 4. State, URL Deep-Linking & Accessibility

- **Internal State + Optional URL Deep-Linking**:
  - `BookViewer` holds the canonical `currentPageIndex` in React state.
  - Optional URL deep-linking syncs only non-sensitive structural parameters (e.g., `?chapter=ch-01&page=2`), never personal names, notes, or dates. Invalid or out-of-range parameters safely fall back to the closed cover or page `1`.
- **Keyboard, Focus & Screen Reader Flow**:
  - Opening `BookCover` (`Enter`/`Space`/click) moves focus to the `BookViewer` heading or primary navigation landmark once open.
  - `ArrowRight` / `ArrowLeft` advance or rewind spreads; `Escape` closes the book and returns focus to the `BookCover` open button.
  - An `aria-live="polite"` status region announces updates such as `"Chapter 1, Page 2 of 8"`.
- **Touch Interactions**:
  - Explicit Previous/Next buttons (`>= 44x44px` tap targets) plus optional horizontal swipe (`>= 48px` threshold) on mobile.

---

## 5. Planned Directory Structure (Provisional)

```text
src/
├── app/                  # Next.js App Router pages & global layout
├── components/
│   ├── book/             # EntranceScene, BookCover, BookViewer, BookPage
│   ├── memory/           # MemoryEntry, MemoryMedia
│   └── motion/           # AnimationLayer (ambient-fx only)
├── content/              # Typed fictional/abstract sample BookData
├── lib/                  # Book pagination, deep-link parsing & a11y helpers
└── types/                # BookData, ChapterData, BookPageData, MemoryEntryData, MemoryMediaItem
```
