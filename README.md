# Axiom Software Labs

Official web platform for **Axiom Software Labs**, an independent software and web collective building fast, mobile-first websites and custom digital solutions for local businesses.

## Purpose

This repository serves as the shared codebase for the co-founding team. Every section is engineered for high SEO performance, fast Core Web Vitals, clean responsive layout, and a cohesive light-mode editorial luxury aesthetic.

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS v4
- **Fonts:** Inter & JetBrains Mono via `next/font/google`

## Repository Structure

```text
.
├── docs/
│   ├── assets/
│   │   └── theme-reference.jpg     # Target visual & layout theme reference
│   ├── BUSINESS_CONTEXT.md         # Company positioning, outreach angles, NDA strategy
│   ├── COFOUNDER_PLAYBOOK.md       # Collaboration guide & AI-assisted IDE workflow
│   ├── DESIGN_SYSTEM.md            # Strict light-theme tokens, typography & UI rules
│   └── ROADMAP.md                  # Task-by-task implementation plan & status
├── public/
│   └── images/
│       └── hero-landscape.jpg      # Optimized hero backdrop
├── src/
│   ├── app/
│   │   ├── globals.css             # Light theme tokens & base typography
│   │   ├── layout.tsx              # Root metadata, fonts & ToastProvider
│   │   └── page.tsx                # Main landing page entry
│   ├── components/
│   │   ├── layout/                 # AnnouncementBar, Navbar
│   │   ├── sections/               # Page sections (HeroSection, etc.)
│   │   └── ui/                     # Reusable primitives (NavDropdown, Toast)
│   ├── config/
│   │   └── site.ts                 # Centralized brand copy & navigation config
│   └── lib/
│       └── validation.ts           # Real-time, exception-safe input validators
├── next.config.ts
├── package.json
└── tsconfig.json
```

## Quick Start

```bash
git clone https://github.com/ChaniruWeerasinghe/axiom-software-labs.git
cd axiom-software-labs
npm install
npm run dev
```

Open `http://localhost:3000` in your browser to preview the application.

## Quality & Build Checks

Run these before committing any feature branch or push to `main`:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Key Documentation

- Read [docs/COFOUNDER_PLAYBOOK.md](docs/COFOUNDER_PLAYBOOK.md) before starting work with your AI coding agent.
- Read [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md) for non-negotiable UI, color, dropdown, and validation standards.
- Read [docs/MOTION_AND_TRANSITIONS.md](docs/MOTION_AND_TRANSITIONS.md) for scroll parallax, per-element replayable animations, grid dissolve, and cursor rules.
- Read [docs/ROADMAP.md](docs/ROADMAP.md) to see what is completed and what task comes next.
- Read [docs/BUSINESS_CONTEXT.md](docs/BUSINESS_CONTEXT.md) for client pitch context and NDA-safe demo work guidelines.
