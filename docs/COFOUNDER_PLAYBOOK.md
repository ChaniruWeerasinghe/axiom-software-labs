# Co-Founder Collaboration Playbook

This guide explains how the co-founding team can work together smoothly on this codebase using Google's AI-assisted IDE and AI coding agents while keeping the design and code quality consistent.

## 1. Before Writing Any Code

1. Pull the latest `main` branch and create a descriptive feature branch (for example, `feat/services-section` or `feat/demo-showcase`).
2. Review these four files first:
   - `docs/assets/theme-reference.jpg` (visual north star)
   - `docs/DESIGN_SYSTEM.md` (strict theme, dropdown, validation, and toast rules)
   - `docs/MOTION_AND_TRANSITIONS.md` (scroll parallax, per-element replayable load choreography, and cursor rules)
   - `docs/ROADMAP.md` (current task status and acceptance criteria)
3. Check `src/config/site.ts` before hardcoding copy or navigation items—keep shared brand copy centralized there.

## 2. Working With Your AI Coding Agent

When assigning a section or task to your AI agent inside the IDE, always point it to the reference image and the design system doc so it does not drift from our theme.

### Recommended Prompt Template

Use a prompt structured like this when starting a new section:

```text
Read docs/DESIGN_SYSTEM.md, docs/MOTION_AND_TRANSITIONS.md, docs/ROADMAP.md, and inspect docs/assets/theme-reference.jpg.
Also inspect src/config/site.ts, src/app/globals.css, src/lib/useInView.ts, and src/components/sections/HeroSection.tsx
to match our exact light-mode aesthetic, typography, per-element scroll animations, and component patterns.

Build [TASK NAME / SECTION NAME] in src/components/sections/[ComponentName].tsx and wire it into src/app/page.tsx.

Requirements:
- Light theme only (#ffffff backgrounds, #1e202b dark charcoal text, #347455 accent, no grey card backgrounds).
- Custom React dropdowns if any selection UI is needed (never native <select>).
- Real-time validation and try/catch error handling for any inputs, using useToast() for notifications.
- Fully responsive across mobile, tablet, and desktop.
- Run npx tsc --noEmit, npm run lint, and npm run build after changes to verify zero errors.
```

## 3. Code Quality Checklist

Before opening a PR or merging into `main`:

- **No Duplication:** Reuse `src/lib/validation.ts`, `src/components/ui/Toast.tsx`, and `src/config/site.ts` instead of duplicating logic.
- **Strict TypeScript:** Avoid `any`; export clean interfaces for section data and props.
- **Accessible & Semantic:** Ensure interactive elements have `aria-label` / `aria-expanded` attributes and clean keyboard focus states.
- **No Unverified Claims:** Run all three checks cleanly before committing:
  - `npx tsc --noEmit`
  - `npm run lint`
  - `npm run build`

## 4. Commit & Review Protocol

- Work task-by-task per `docs/ROADMAP.md`.
- Keep commits small and focused on one task/section at a time.
- Keep commit messages concise (2 lines max: summary on line 1, brief UI/Logic note on line 2).
- Never commit `.env` files, build artifacts (`.next/`), or temporary scratch files.
