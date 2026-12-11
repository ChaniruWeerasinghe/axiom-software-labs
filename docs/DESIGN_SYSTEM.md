# Design System & Engineering Standards

All pages and sections for Axiom Software Labs must match the editorial luxury aesthetic defined in `docs/assets/theme-reference.jpg`.

## 1. Visual Theme (Light Mode Only)

- **Mode:** Light theme only. Do not add dark-mode toggles or `prefers-color-scheme: dark` overrides.
- **Primary Surface Background:** Pure crisp white (`#FFFFFF`).
- **Secondary / Elevated Card Surface:** Crisp white (`#FFFFFF`) with subtle border (`#E6E8F0`) and soft shadow (`0 20px 50px -12px rgba(24, 28, 50, 0.16)`).
- **No Grey Backgrounds:** Do not use grey fills (`bg-zinc-*`, `bg-gray-*`, `bg-slate-*`) for cards, overlays, or light-mode section backgrounds. Use crisp white (`#FFFFFF`), subtle indigo-tinted hover states (`#F2FAF6`), or clean structural hairlines (`#ECEEF4`).
- **Primary Typography Color:** Very dark charcoal (`#1E202B`) for headings and primary text, muted slate-indigo (`#4A4E63` / `#5A5E73`) for supporting copy. Never use pure `#000000`.
- **Primary Brand Accent:** Botanical green (`#347455`), hover (`#285C43`), soft badge surface (`#EDF7F2` with `#285C43` text).
- **Hero / Photo Overlay Typography:** Crisp white (`#FFFFFF` and `rgba(255,255,255,0.9)`) over a controlled atmospheric gradient scrim so contrast stays high across all screen sizes.

## 2. Typography

- **Primary Sans:** `Inter` (`--font-inter`) with OpenType stylistic features `cv02`, `cv03`, `cv04`, `cv11`.
- **Monospace:** `JetBrains Mono` (`--font-jetbrains-mono`) for technical metrics or code badges.
- **Headlines:** Tight negative letter-spacing (`-0.025em` to `-0.03em`), clean regular-to-medium weights (`400`–`500`) for a calm, high-trust editorial feel rather than heavy bold blocks.

## 3. UI Component Standards

- **Custom Dropdowns Only:** Never use native HTML `<select>` elements or browser-default dropdowns. Build custom React dropdowns styled after `src/components/ui/NavDropdown.tsx` with keyboard support (`Escape` to close), outside-click handling, and `#FFFFFF` floating cards.
- **System-Generated Toast Notifications:** Never use `window.alert()`, `confirm()`, or browser-native popups. Use `useToast()` from `src/components/ui/Toast.tsx`. Only one toast renders at a time; combine related feedback into a single notification when needed.
- **Full Responsiveness:** Every section must adapt cleanly across mobile (`375px+`), tablet (`768px+`), and desktop (`1280px+`) viewports without horizontal overflow.

## 4. Form & Validation Rules

All forms must include real-time validation warnings (during or after typing) and safe exception handling via `src/lib/validation.ts`:

- **Names:** Must not contain numeric digits.
- **Email:** Must match standard email formatting (`validateEmail` in `src/lib/validation.ts`).
- **Phone Numbers:** Must validate Sri Lankan formats (10 digits starting with `0`, 9 digits without leading `0`, or `+94` prefix) as well as standard international phone numbers.
- **Error Handling:** Wrap interactive handlers, storage access, and submission logic in `try/catch` blocks so UI failures degrade gracefully with clear toast messages.

## 5. Next.js 16 & SEO Conventions

- Use Next.js `Metadata` API (`src/app/layout.tsx`) for Open Graph, canonical titles, and descriptions.
- Keep Server Components as the default; add `"use client"` only to interactive leaf components.
- Configure any custom `next/image` `quality` values in `next.config.ts` (`images.qualities`).
- Prefer semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<footer>`) and clean heading hierarchy (single `<h1>` on the landing page).

## 6. Motion, Scroll & Loading Standards

- **Lenis Smooth Scrolling:** Global smooth scrolling is managed by `SmoothScrollProvider` (`src/components/providers/SmoothScrollProvider.tsx`). Do not add `scroll-behavior: smooth;` in CSS; use `useSmoothScroll().scrollToTarget(...)` for programmatic anchor scrolling.
- **Hidden Browser Scrollbar:** Default scrollbars are hidden cleanly in `globals.css`; spatial feedback is provided via the fixed `2px` botanical green scroll-progress hairline at the top of the viewport.
- **Section Alignment Transitions:** Wrap section headers and card grids in `<Reveal>` (`src/components/ui/Reveal.tsx`) or per-element `useInView` (`src/lib/useInView.ts`) so animations replay cleanly on forward and backward scroll. See [docs/MOTION_AND_TRANSITIONS.md](docs/MOTION_AND_TRANSITIONS.md) for full choreography, parallax, grid dissolve, and cursor rules.
- **Loading States:** Route-level loading uses `src/app/loading.tsx` with the `.animate-axiom-shimmer` `#F2FAF6` / `#DDF1E7` gradient (never grey). Keep initial hero `<h1>` visible without blocking overlays to protect LCP and SEO.
