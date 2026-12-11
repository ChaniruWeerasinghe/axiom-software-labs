# Implementation Roadmap

Tasks are built sequentially and reviewed after each milestone before moving to the next.

## Completed

- [x] **Task 1: Repository & Next.js Setup**
  - Initialized Next.js 16 (App Router, TypeScript, Tailwind CSS v4) and GitHub repository.
  - Added centralized brand/nav configuration in `src/config/site.ts`.
  - Built top `AnnouncementBar`, transparent `Navbar` with custom `NavDropdown` panels, `ToastProvider`, and real-time email validation in `HeroSection`.

## Upcoming Tasks

- [x] **Task 2: Solutions, Before/After Proof, Process & Starter Pricing** (`#services` / `#pricing`)
  - Interactive 4-tab solutions showcase (`SolutionsShowcase.tsx`) for No Website, Outdated & Slow, Broken or Offline, and Custom Software.
  - Draggable Before/After audit slider (`BeforeAfterSection.tsx`) contrasting legacy broken sites with Axiom builds.
  - Editorial process & collective edge section (`ProcessSection.tsx`) detailing Audit, Interactive Preview, SEO/Speed, and Direct Co-Founder Access.
  - Flexible starter pricing tiers (`ServicesSection.tsx`) on pure `#FFFFFF` surfaces with subtle `#E6E8F0` borders.
  - Scroll-aware header transition: fades out inside the hero and returns as a light-mode sticky bar once past the hero section.

- [ ] **Task 3: Demo & Concept Projects Showcase** (`#work`)
  - Interactive concept gallery showcasing restaurant, cafe, and local storefront builds (NDA-safe demo work).
  - Include a **custom-designed category filter dropdown** (no native `<select>`).
  - Include live concept details, target business metrics, and performance highlights.

- [ ] **Task 4: Team Section** (`#team`)
  - Modular co-founder showcase grid (initially built with clean placeholders for the founding members, ready to swap in final bios/photos).

- [ ] **Task 5: Contact & Project Inquiry Form** (`#contact`)
  - Full project inquiry form with real-time validation:
    - Name (no numbers allowed)
    - Email (standard format)
    - Phone (Sri Lankan `0XXXXXXXXX`, 9-digit `XXXXXXXXX`, `+94XXXXXXXXX`, and international formats)
    - Custom service/tier selector dropdown
  - Single-toast submission feedback and direct company contact placeholders.

- [ ] **Task 6: Footer, SEO & Final Polish**
  - Footer with Navigation links, Build Stack summary, and company info.
  - Add `sitemap.ts`, `robots.ts`, JSON-LD structured data (`Organization` / `LocalBusiness`), and final Lighthouse / responsive verification.
