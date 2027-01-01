# Project Vision — Our Memory Logbook

> **Status**: Provisional (Design Foundation — Step 5.1)
> All creative and architectural choices in this document are intentionally customizable as the project evolves.

---

## 1. Purpose

**Our Memory Logbook** is an interactive digital memory book web application built to preserve shared memories, milestones, photographs, and personal notes in a tactile, keepsake-inspired experience. Rather than functioning as a generic photo gallery or social feed, it treats digital storytelling with the intimacy and care of a physical heirloom album.

---

## 2. Target Experience

The default experience uses the combined **"Midnight & Petals"** theme, pairing two distinct visual modes across a two-act narrative arc:

1. **Act I — Entrance Mode (`midnight`)**
   - Users arrive in a quiet, dark cinematic space (`--bg-stage`) lit by warm, subtle ambient highlights.
   - An embossed book cover rests at the center, inviting the reader to pause and open the volume.
   - The transition from cover to open pages feels deliberate and unhurried.

2. **Act II — Reading Mode (`petals`)**
   - Opening the book reveals warm ivory spreads (`--bg-page`) with soft paper grain, Polaroid-framed moments, handwritten-style annotations, and refined editorial typography.
   - Readers turn pages sequentially or jump to chapters, experiencing each memory as a composed spread rather than an endless scroll.

---

## 3. Emotional Goals

- **Intimate & Nostalgic**: Evoke the quiet warmth of opening a cherished keepsake box late at night.
- **Tactile & Grounded**: Give digital elements—paper edges, Polaroid borders, gold foil accents—a believable physical presence without clutter.
- **Calm & Unhurried**: Prioritize readability, breathing room, and gentle pacing over flashy UI chrome.
- **Personal & Timeless**: Avoid trendy, short-lived visual gimmicks so memories feel enduring.

---

## 4. Scope

### In Scope (Foundation & Near-Term Phases)
- Static and client-driven interactive book reading experience built with Next.js (App Router), TypeScript, and Tailwind CSS.
- Modular separation between the **Book Engine** (navigation, layout, page-turning), **Theme** (tokens, textures, typography), and **Content** (structured memory entries and chapters).
- Responsive layouts supporting both desktop two-page spreads and mobile single-page reading.
- Accessibility-first motion (`prefers-reduced-motion` support), keyboard navigation, focus handoff, and screen reader announcements.

### Out of Scope (Current Foundation Phase)
- User authentication, multi-tenant accounts, or social sharing feeds.
- Backend databases, cloud media pipelines, or real-time collaborative editing.
- Real personal photographs, private names, or sensitive personal data in the repository.

---

## 5. Privacy Principles

- **Zero Private Data in Source Control**: Sample and placeholder content must remain strictly fictional or abstract; real personal photos and private notes must never be committed to public repositories.
- **Safe URLs**: Optional URL deep-linking may reference only non-sensitive structural IDs (e.g., `?chapter=ch-01&page=2`), never private titles, dates, or personal notes.
- **Local-First & Portable Content**: Memory content schemas should be cleanly decoupled from UI components so users or future deployments can store content privately (local files, encrypted storage, or private backends).
- **Minimal Telemetry & Tracking**: No invasive analytics or third-party trackers inside the reading experience.

---

## 6. Future Public Product Vision

Once the core Book Engine, Theme system, and Content schema are proven:

- **Reusable Digital Journal Templates**: Package **Midnight & Petals** alongside future standalone themes (e.g., *Midnight Archive* monochrome edition, *Paper & Petals* daylight edition, seasonal editions) so creators can instantiate their own memory books.
- **Multiple Memory Collections**: Support a shelf or archive of distinct volumes (anniversaries, travel journals, family milestones).
- **Optional Export & Sharing**: Printable keepsake layouts, offline-friendly bundles, or passphrase-protected private editions.
