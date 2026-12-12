import type { DropdownOption } from "@/components/ui/NavDropdown";

/**
 * Single source of truth for the deployed site origin.
 * Override via NEXT_PUBLIC_SITE_URL when hosting on a custom domain or subdomain
 * (e.g. https://axiom.cstacks.app) so canonicals, sitemap, and robots stay synced.
 */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://axiomsoftwarelabs.cstacks.app";

export interface NavGroup {
  label: string;
  items: DropdownOption[];
}

export interface ServiceItem {
  id: string;
  step: string;
  badge: string;
  title: string;
  problem: string;
  solution: string;
  outcome: string;
}

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  audience: string;
  timeline: string;
  priceLabel: string;
  description: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export const SITE_CONFIG = {
  brandName: "Axiom Software Labs",
  shortBrand: "AXIOM SOFTWARE LABS",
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

export const SERVICES_SECTION = {
  eyebrow: "What we solve",
  headline: "Built for businesses ready to look the part online",
  subheadline:
    "Whether prospects find you on Google Maps with no site at all or click an outdated link that fails on mobile, we turn first impressions into customers.",
  items: [
    {
      id: "new-website",
      step: "01",
      badge: "No Website Yet",
      title: "New Website Launch",
      problem:
        "Customers search your name on Google Maps, only to leave when there is no official site to check your menu, hours, or credibility.",
      solution:
        "We design and launch a crisp, mobile-first web storefront in days—aligned with your Google Business profile and clear customer actions.",
      outcome: "Starter Launch",
    },
    {
      id: "modern-redesign",
      step: "02",
      badge: "Outdated & Slow",
      title: "Modern Mobile Redesign",
      problem:
        "Desktop-era layouts, pinch-to-zoom menus, and slow pages quietly turn away mobile visitors before they ever book or visit.",
      solution:
        "We rebuild your visual presence with calm luxury typography, thumb-friendly navigation, and sub-second page transitions.",
      outcome: "Mobile-First Refresh",
    },
    {
      id: "site-recovery",
      step: "03",
      badge: "Broken or Offline",
      title: "Site Recovery & Edge Hosting",
      problem:
        "Expired SSL warnings, broken links, or down hosting cost you immediate trust whenever someone clicks your link.",
      solution:
        "We rescue your domain, migrate you onto reliable global edge hosting with automatic HTTPS, and eliminate recurring server headaches.",
      outcome: "Zero-Downtime Edge",
    },
    {
      id: "custom-software",
      step: "04",
      badge: "Tailored Systems",
      title: "Custom Web & Software",
      problem:
        "Generic templates hit a wall when you need interactive digital menus, table inquiry flows, or custom business dashboards.",
      solution:
        "Our five-engineer collective builds clean, maintainable Next.js applications tailored around how your business actually operates.",
      outcome: "Bespoke Engineering",
    },
  ] satisfies ServiceItem[],
};

export const PRICING_SECTION = {
  eyebrow: "Flexible starter pricing",
  headline: "Transparent starting points, scoped to your stage",
  subheadline:
    "Start lean with a high-craft landing presence or scale into custom software—every tier is built for speed, SEO, and long-term ownership.",
  tiers: [
    {
      id: "starter-launch",
      name: "Starter Presence",
      audience: "Ideal for businesses with no website yet",
      timeline: "5–7 days turnaround",
      priceLabel: "Flexible Starter",
      description:
        "Everything a restaurant, cafe, or local service needs to look credible from a Google Maps or social link.",
      features: [
        "Custom single-page or core storefront design",
        "Mobile-first responsive layout & fast load speed",
        "Menu, services, hours & Google Maps integration",
        "Core SEO metadata, Open Graph & SSL setup",
      ],
      ctaLabel: "Choose Starter",
    },
    {
      id: "modern-redesign",
      name: "Modern Redesign",
      badge: "Most Popular",
      audience: "Ideal for outdated or broken/down websites",
      timeline: "7–10 days turnaround",
      priceLabel: "Tailored Upgrade",
      description:
        "A complete visual and technical overhaul that replaces slow legacy pages with high-converting modern architecture.",
      features: [
        "Full UI/UX refresh tailored to your brand",
        "Broken link, SSL & domain recovery included",
        "Multi-section showcase & validated inquiry forms",
        "Edge CDN deployment & 30-day launch support",
      ],
      ctaLabel: "Choose Redesign",
      featured: true,
    },
    {
      id: "custom-build",
      name: "Custom Web & Software",
      audience: "Ideal for growing teams needing custom workflows",
      timeline: "Scoped by milestone",
      priceLabel: "Custom Quote",
      description:
        "Bespoke web applications, booking or reservation flows, and custom tooling engineered directly with our collective.",
      features: [
        "Custom Next.js architecture & interactive features",
        "Tailored reservation, ordering, or portal flows",
        "Structured data SEO & analytics instrumentation",
        "Direct collaboration with our engineering team",
      ],
      ctaLabel: "Discuss Scope",
    },
  ] satisfies PricingTier[],
};
