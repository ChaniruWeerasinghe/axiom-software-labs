# Motion, Scroll & Transition Rules

This document defines the exact animation, scroll, and visual transition patterns used across Axiom Software Labs so every co-founder and AI coding agent builds new sections consistently.

---

## 1. Per-Element Bi-Directional Scroll Reveals (`useInView`)

Never trigger an entire tall section's animations from one parent observer—otherwise headlines animate off-screen when a user scrolls slowly backward from below.

- **Hook:** Use `useInView` from `src/lib/useInView.ts` on **each distinct visual block** (`headerRef`, `tabsRef`, `contentRef`, individual cards).
- **Sticky Navbar Margin:** Default `rootMargin` is `"-64px 0px -32px 0px"` so elements wait until they clear the `~64px` sticky header before animating.
- **Bi-Directional Replay:** Do not `unobserve` on first entry. Toggle `inView` from `entry.isIntersecting` so animations reset off-screen and replay smoothly when scrolling both **forward and backward**.
- **Shared Primitive:** For standard cards and blocks, use `<Reveal>` (`src/components/ui/Reveal.tsx`), which uses `durationMs = 1100` and `cubic-bezier(0.19, 1, 0.22, 1)` with bi-directional replay built in.

---

## 2. Multi-Style Section Entrance Choreography

Combine varied, calm motion styles (`cubic-bezier(0.19, 1, 0.22, 1)`, `1050ms`–`1200ms`) rather than applying the same fade-up everywhere:

- **Headlines (`h1`, `h2`):** Split into words inside `overflow-hidden inline-block align-bottom` masks and animate upward using `.animate-axiom-word-up` (`65ms`–`150ms` stagger per word).
- **Subheadlines & Captions:** Use `.animate-axiom-blur-settle` (`blur(6px)` to `0` + `12px` upward settle).
- **Paired Actions / Split Columns:** Use opposing horizontal glides (`.animate-axiom-from-left` and `.animate-axiom-from-right`).
- **Tab Groups & Cards:** Use `.animate-axiom-rise` with `80ms`–`100ms` stagger or scale-and-settle (`scale(0.96)` to `scale(1)`).
- **Backdrop Settle:** Hero backdrops use `.animate-axiom-backdrop-settle` (`scale(1.07)` to `scale(1)` over `2200ms`).

---

## 3. Hero Curtain Parallax Transition

To make Section 2 rise smoothly over the Hero while the Hero also moves up at a slower pace:

- **Hero (`#hero-section`):** Uses `relative z-10` (not `sticky`, so it still scrolls up) and applies `translate3d(0, scroll * 0.42, 0)` (~`0.58x` upward speed).
- **Dual Listener:** Attach both `useLenis(({ scroll }) => ...)` and native `window.addEventListener("scroll", ...)` so parallax still runs if Lenis is disabled.
- **Lower Page Wrapper (`z-20`):** Wrap all sections below the Hero in `relative z-20 bg-white` with `rounded-t-[28px] sm:rounded-t-[36px]` and upward shadow on the first section (`#services`) so it glides cleanly over the Hero at `1.0x` speed.

---

## 4. Hero Background On-the-Spot Grid Dissolve (`PixelWaveBackdrop`)

Implemented in `src/components/ui/PixelWaveBackdrop.tsx`:

- **Pre-Decoded Layers:** Keep all slide `<Image>` components mounted in the DOM (`opacity-100` vs `opacity-0`) to prevent network/decode flicker when swapping.
- **Exact Dimension Match:** Size the transition `<canvas>` using `container.offsetWidth` and `container.offsetHeight` (never `getBoundingClientRect()`, which double-applies parent `scale()` transforms and causes a post-transition jump).
- **On-the-Spot Transparent Grid:** Snapshot the outgoing image with `drawObjectCover`, swap the active `<Image>` underneath, then fade `14x8` randomized cells from `alpha: 1` to `0` in place—making cells transparent to reveal the next image behind them with zero colored overlay boxes.

---

## 5. Auto-Stepping Comparison Panel (`BeforeAfterSection`)

Implemented in `src/components/sections/BeforeAfterSection.tsx`:

- **Robotic Step Cadence:** Cycles continuously (`560ms` interval, `160ms` transition) across tight `12%` stops (`[50, 62, 74, 86, 74, 62, 50, 38, 26, 14, 26, 38]`) with no manual drag and no hover pause.
- **Stacking Isolation:** Keep the base *After* layer at `z-0`, the clipped *Before* layer at `z-10` with solid `bg-white`, and the vertical green divider badge at `z-20` so layers never bleed through each other.

---

## 6. Scroll-Aware Transparent Header & Dropdowns (`Navbar`)

Implemented in `src/components/layout/Navbar.tsx` and `src/components/ui/NavDropdown.tsx`:

- **Mutually Exclusive Modes:** Compute a single `mode` (`"hero"` when `scrollY <= 40`; `"sticky"` when `scrollY > 150` and `#hero-section` or `#services` has crossed `64px`; `"hidden"` in between). Sync with `useLenis`, `scroll`, `pageshow`, `load`, and `resize` so browser scroll restoration never shows both headers.
- **Transparent Sticky Surface:** Uses `bg-white/40 backdrop-blur-xl border-b border-[#1E202B]/5` with instant exit (`transition-none` when hiding).
- **Zero Dropdown Overlap:** Lift `activeDropdown` state into `Navbar` with one shared `90ms` close timer and a transparent `pt-2` hover bridge on dropdown panels.

---

## 7. Smooth Scroll, Hidden Scrollbar & Custom Cursor

- **Hidden Scrollbar + Lenis:** `globals.css` hides native scrollbars (`scrollbar-width: none`, `::-webkit-scrollbar { display: none }`). `SmoothScrollProvider.tsx` wraps the app in `<ReactLenis root>` and renders a `2px` botanical green top scroll-progress hairline.
- **Custom Cursor & Dust Trail:** `globals.css` applies `url("/cursors/cursor-valley-gold.svg") 7 3` globally (preserving `cursor: text` on inputs/textareas). `CursorDustTrail.tsx` renders distance-throttled Valley Gold pixels on a fixed `pointer-events-none` `<canvas>` that linger ~1.2s before fading out.
