import type { DropdownOption } from "@/components/ui/NavDropdown";

export interface NavGroup {
  label: string;
  items: DropdownOption[];
}

export const SITE_CONFIG = {
  brandName: "Axiom Software Labs",
  shortBrand: "AXIOM LABS",
  tagline:
    "Fast, mobile-first websites crafted for local businesses ready to earn instant trust online.",
  announcement: {
    highlight: "Axiom Starter Packages",
    text: "fast, mobile-first websites crafted for Sri Lankan local businesses",
    href: "#services",
  },
  hero: {
    headline: "Radically modern websites",
    subheadline:
      "Launch in days with fast, mobile-first craft built for local businesses ready to earn instant trust online.",
    primaryCta: "Start a project",
    secondaryCta: "Launch demo",
    trustNote:
      "Axiom Software Labs is an independent software & web collective. Built for speed, mobile UX, and flexible starter pricing for local businesses.",
  },
} as const;

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Services",
    items: [
      {
        label: "New Website Launch",
        description: "Turn zero online presence into a high-trust storefront.",
        href: "#services",
        badge: "Popular",
      },
      {
        label: "Modern Redesign",
        description: "Upgrade outdated sites for mobile speed and clarity.",
        href: "#services",
      },
      {
        label: "Site Recovery & Hosting",
        description: "Fix broken, slow, or offline business websites fast.",
        href: "#services",
      },
      {
        label: "Custom Web Software",
        description: "Booking systems, menus, and tailored client workflows.",
        href: "#services",
      },
    ],
  },
  {
    label: "Solutions",
    items: [
      {
        label: "Restaurants & Dining",
        description: "Digital menus, reservations, and Google Maps visibility.",
        href: "#work",
        badge: "Marine Drive",
      },
      {
        label: "Hospitality & Cafes",
        description: "Atmospheric landing pages built to drive walk-ins.",
        href: "#work",
      },
      {
        label: "Local Retail & Services",
        description: "Clean, credible web presence with flexible starter tiers.",
        href: "#services",
      },
    ],
  },
  {
    label: "Work",
    items: [
      {
        label: "Concept Showcase",
        description: "Explore bespoke demo builds across dining and retail.",
        href: "#work",
      },
      {
        label: "Performance Benchmarks",
        description: "Built with Next.js for instant mobile page loads.",
        href: "#work",
      },
    ],
  },
  {
    label: "About",
    items: [
      {
        label: "Our Collective",
        description: "Five software engineers & designers building from Sri Lanka.",
        href: "#team",
      },
      {
        label: "How We Work",
        description: "Transparent milestones from concept preview to launch.",
        href: "#contact",
      },
    ],
  },
];
