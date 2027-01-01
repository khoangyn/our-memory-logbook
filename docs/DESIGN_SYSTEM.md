# Design System — Our Memory Logbook

> **Status**: Provisional (Design Foundation — Step 5.1)
> All tokens, scales, and visual pairings below are provisional and designed to be swapped or refined via CSS variables and Tailwind theme tokens.

---

## 1. Default Theme: Midnight & Petals

The default combined theme is **Midnight & Petals**, organized into two coordinated visual modes:

- **Entrance Mode (`midnight`)**: Deep charcoal-midnight backdrop, warm walnut cover, antique gold accents, and soft vignette lighting.
- **Reading Mode (`petals`)**: Warm ivory paper surfaces, subtle organic shadows, dusty rose floral/editorial accents, Polaroid-inspired media frames (`4:3`, `1:1`, `3:4`), and crisp ink-like typography.

Future standalone themes (such as *Midnight Archive* or *Paper & Petals* daylight) will implement the same semantic token interface without modifying Book Engine components.

---

## 2. Provisional Color Palette

| Token Name | Hex | Role |
| --- | --- | --- |
| **Midnight** | `#191B1C` | Entrance backdrop, outer reading environment, deep shadow base |
| **Walnut** | `#473A32` | Book cover leather/cloth base, warm borders, decorative ink |
| **Antique Gold** | `#B79A70` | Foil embossing, chapter dividers, active indicators, subtle highlights |
| **Ivory** | `#EFE6D7` | Inner book page surface, light-mode card backgrounds, soft highlight text on dark |
| **Dusty Rose** | `#D5B4AC` | Secondary editorial accents, petal/ribbon details, muted badges, hover warmth |

### Semantic Token Mapping (Provisional)

- `--bg-stage`: `#191B1C` (Midnight)
- `--bg-cover`: `#473A32` (Walnut)
- `--bg-page`: `#EFE6D7` (Ivory)
- `--text-on-dark`: `#EFE6D7` (Ivory)
- `--text-on-page`: `#2A221D` (Deepened Walnut / warm ink for high-contrast body copy)
- `--text-muted`: `#6E5E53` (Muted Walnut)
- `--border-subtle`: `rgba(71, 58, 50, 0.22)` (Soft Walnut divider)
- `--accent-primary`: `#B79A70` (Antique Gold)
- `--accent-secondary`: `#D5B4AC` (Dusty Rose)

> **Contrast Note**: Body text on Ivory (`#EFE6D7`) must use darkened ink (`--text-on-page`: `#2A221D` or `#191B1C`) rather than raw Walnut (`#473A32`) to maintain WCAG AA contrast (`>= 4.5:1`).

---

## 3. Typography

- **Display / Chapter Headings**: Refined editorial serif (provisional candidates: *Cormorant Garamond*, *Playfair Display*, or *Newsreader*) for titles, chapter numerals, and cover embossing.
- **Body / Narrative Copy**: Clean, legible serif or humanist sans-serif (`Geist`, *Lora*, or *Source Serif 4* — provisional) with generous line height (`1.65`–`1.75`).
- **Metadata / Dates / Captions**: Monospace or small-caps tracking (`Geist Mono` / uppercase tracking `0.15em`–`0.2em`) for timestamps, locations, and Polaroid captions.
- **Handwritten Notes (Optional Accent)**: Restraint-first script or italic serif for short margin notes only—never for long paragraphs.
- **Font Loading Strategy**: Prefer self-hosted `.woff2` assets via `next/font/local` once final font files are selected so production builds remain offline-resilient; `Geist` / `Geist Mono` via `next/font/google` remains the interim starter setup.

### Provisional Type Scale

| Role | Mobile | Desktop | Line Height |
| --- | --- | --- | --- |
| Cover Title | `1.875rem` (`30px`) | `2.75rem` (`44px`) | `1.15` |
| Chapter Heading | `1.5rem` (`24px`) | `2rem` (`32px`) | `1.25` |
| Body Copy | `1rem` (`16px`) | `1.0625rem` (`17px`) | `1.7` |
| Caption / Date | `0.8125rem` (`13px`) | `0.875rem` (`14px`) | `1.5` |
| Eyebrow / Label | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `1.4` |

---

## 4. Spacing & Layout Rhythm

- **Base Unit**: `4px` (`0.25rem`) Tailwind spacing scale.
- **Page Internal Padding**: `24px` (`p-6`) on mobile, `40px`–`56px` (`p-10` to `p-14`) on desktop spreads.
- **Section Gaps**: `24px`–`32px` between `MemoryEntry` blocks; `12px`–`16px` between media and captions.
- **Max Reading Width**: `65ch` for prose blocks inside `BookPage` to preserve comfortable eye tracking.

---

## 5. Shadows, Radius & Elevation

### Shadows (Warm-Tinted, Provisional Values)
- `--shadow-book`: `0 24px 60px rgba(25, 27, 28, 0.55)` (closed cover and open book elevation on `--bg-stage`).
- `--shadow-spine`: `inset 0 0 28px rgba(71, 58, 50, 0.16)` (soft inner center-crease gradient along the gutter).
- `--shadow-polaroid`: `0 6px 18px rgba(25, 27, 28, 0.14)` (photo frames resting on `--bg-page`).

### Border Radius
- **Book Cover Outer Corners**: `12px`–`16px` (`rounded-xl` / `rounded-2xl`) on the outer fore-edge, `2px`–`4px` near the spine.
- **Polaroid Frames**: `2px`–`4px` (`rounded-sm`) for authentic print-like edges.
- **Interactive Controls / Pills**: `9999px` (`rounded-full`) or `8px` (`rounded-lg`) for quiet navigation controls.

---

## 6. Visual Layers (Z-Index Architecture)

| Layer | Z-Index | Owner | Contents |
| --- | --- | --- | --- |
| `stage` | `0` | `EntranceScene` | `--bg-stage` backdrop, subtle radial warm glow |
| `book-base` | `10` | `BookCover` / `BookViewer` | Cover backing, open spread base, spine shadow |
| `page-content` | `20` | `BookPage` | `MemoryEntry`, `MemoryMedia` (Polaroids, notes) |
| `page-flip` | `30` | `BookViewer` (Book Engine) | Active turning page layer during transitions |
| `ambient-fx` | `40` | `AnimationLayer` | Non-blocking ambient glow/petal overlays (`pointer-events: none`) |
| `controls` | `50` | `BookViewer` | Page navigation, chapter index, close button, reduced-motion toggles |

---

## 7. Responsive Design & Media Ratios

- **Mobile (`< 768px`)**: Single-page spread (`BookPage` full width within `px-4`–`px-6` stage margins), touch-friendly previous/next controls at bottom, stacked Polaroid + note layout.
- **Tablet (`768px`–`1023px`)**: Centered single spread with generous stage framing or compact two-page view depending on orientation.
- **Desktop (`>= 1024px`)**: Classic two-page open book spread (`left` + `right` `BookPage` with central spine gutter), keyboard arrow navigation, and hover/focus states.
- **Fictional Media Placeholders**: Until real photography is added by a user privately, `MemoryMedia` renders abstract/fictional placeholder frames locked to `4:3`, `1:1`, or `3:4` aspect ratios to prevent layout shift.

---

## 8. Theme Tokens Strategy

All colors, fonts, shadows, and paper textures will be exposed via CSS custom properties in `src/app/globals.css` and mapped into Tailwind v4 `@theme inline` tokens. Components must reference semantic tokens (e.g., `bg-page`, `text-on-page`, `accent-primary`) rather than raw hex values, preserving clean separation between **Theme** and **Book Engine**.
