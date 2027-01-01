# Motion Guidelines — Our Memory Logbook

> **Status**: Provisional (Design Foundation — Step 5.1)
> Motion should serve atmosphere and spatial clarity—never distract from reading or compromise frame rates.

---

## 1. Motion Philosophy

Every animation in **Our Memory Logbook** follows three rules:
1. **Physical Believability**: Movement should reflect paper weight, bookbinding resistance, and calm candlelight—not bouncy UI springs.
2. **Narrative Pacing**: Transitions mark meaningful shifts (entering the archive, opening the cover, turning a chapter) rather than firing on every minor hover.
3. **Accessibility First**: All non-essential motion must gracefully degrade when `prefers-reduced-motion: reduce` is active.

---

## 2. Motion Choreography by Scene

### Entrance (`EntranceScene`, `midnight` mode)
- **Initial Load**: Subtle opacity fade-in (`0 -> 1`) of the `--bg-stage` backdrop and warm radial spotlight over `800ms`.
- **Book Cover Presence**: Gentle resting elevation with minimal hover/focus feedback (`180–240ms`, e.g., subtle `--accent-primary` rim glow or `2px`–`4px` lift—never aggressive scaling).

### Ambient Effects (`AnimationLayer`)
- **Ownership**: `AnimationLayer` owns all ambient atmospheric effects (`ambient-fx` layer, `z-40`, `pointer-events: none`).
- **Warm Vignette / Light Drift**: Slow, low-contrast warm glow drift cycling over `6–12s`.
- **Optional Particles (Petals / Dust Motes)**: Strictly optional, capped at a small element count, cycling over `6–12s`, and disabled automatically under `prefers-reduced-motion`.

### Book Opening (`BookCover` -> `BookViewer`)
- **Sequence**:
  1. Cover subtly lifts and rotates open (or cross-fades cleanly on reduced motion / narrow mobile viewports).
  2. Inner `--bg-page` (`petals` mode) spread settles into view with spine shadow emerging.
  3. First `BookPage` content fades in slightly after the spread stabilizes (`150ms` stagger).
- **Duration**: `850ms` total (provisional); must remain interruptible or skippable.

### Page Flip (`BookViewer` / Book Engine)
- **Ownership**: `BookViewer` (Book Engine) owns page-turn state and the active `page-flip` layer (`z-30`).
- **Desktop Spread**: Tactile page-turn feel using GPU-composited 3D transforms (`rotateY`, `perspective`, `backface-visibility: hidden`) with a pre-rendered crease shadow whose `opacity` animates over `650ms`.
- **Mobile Single-Page**: Clean horizontal slide + subtle opacity cross-fade over `320ms` so narrow screens never suffer clipped 3D geometry.
- **Touch & Rapid Navigation**: Support tap buttons and optional horizontal swipe (minimum `48px` drag threshold to avoid accidental turns during vertical scroll); debounce or fast-forward queued flips so rapid clicks remain responsive.

### Micro-Interactions (`MemoryMedia` & Controls)
- **Polaroid Photos**: Subtle `1deg`–`2deg` natural resting tilt; on hover/focus, gently levels or lifts over `180–240ms`.
- **Buttons & Navigation**: Soft opacity and border-color transitions over `180–240ms`.

---

## 3. Canonical Timing & Easing Standards (Provisional)

| Interaction | Duration | Easing Curve |
| --- | --- | --- |
| Micro-interactions (hover / focus / Polaroid lift) | `180–240ms` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| Mobile Page Slide | `320ms` | `cubic-bezier(0.25, 0.8, 0.25, 1)` |
| Desktop Page Flip | `650ms` | `cubic-bezier(0.4, 0.0, 0.2, 1)` |
| Entrance Fade | `800ms` | `ease-out` |
| Book Opening | `850ms` | `cubic-bezier(0.33, 1, 0.68, 1)` |
| Ambient Effects (glow drift / petals) | `6–12s` (loop) | `ease-in-out` |

---

## 4. Reduced Motion (`prefers-reduced-motion`)

When `@media (prefers-reduced-motion: reduce)` is enabled:
- Disable 3D page-flip rotations, cover swings, and all `AnimationLayer` ambient loops.
- Replace spatial transitions with instant state changes or ultra-brief opacity cross-fades (`<= 150ms`).
- Ensure `EntranceScene` -> `BookViewer` navigation and focus handoff remain 100% functional without waiting on animation timers.

---

## 5. Performance Guardrails & Verification

- **Compositor-Only Properties**: Animate `transform` and `opacity` only. Avoid animating `width`, `height`, `top`, `left`, `margin`, or `box-shadow` directly on every frame (use pre-rendered shadow layers with animated `opacity`).
- **Zero Layout Shift**: Lock `MemoryMedia` containers to `4:3`, `1:1`, or `3:4` aspect ratios before images load (target CLS `<= 0.01`).
- **Offscreen Pause**: Pause `AnimationLayer` loops when `document.hidden` is true (`visibilitychange`).
- **Measurable Verification**:
  - Record a Chrome DevTools Performance trace during book opening and page turns on desktop (`1280x800`) and throttled mobile (`375x812`, 4x CPU slowdown); verify no main-thread long tasks `> 50ms` during transitions and no layout thrashing.
  - Verify compositor-only layers in DevTools Rendering / Layers panel and test `prefers-reduced-motion: reduce` emulation.
