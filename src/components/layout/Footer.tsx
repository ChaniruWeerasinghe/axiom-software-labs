"use client";

import Link from "next/link";
import React from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { SITE_CONFIG } from "@/config/site";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Before & After", href: "#before-after-heading" },
  { label: "Pricing", href: "#pricing" },
  { label: "Work", href: "#work" },
  { label: "Collective", href: "#team" },
  { label: "Contact", href: "#contact" },
] as const;

const BUILD_STACK = [
  "Next.js 16",
  "TypeScript",
  "Tailwind CSS v4",
  "Lenis Smooth Scroll",
  "Static-Edge CDN",
] as const;

/**
 * Modern architectural footer with an editorial CTA banner, 3-column studio grid,
 * and oversized subtle watermark wordmark.
 */
export function Footer() {
  const { scrollToTarget } = useSmoothScroll();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target instanceof HTMLElement) {
      scrollToTarget(target, { offset: -72 });
    }
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#ECEEF4] bg-[#161822] text-white">
      <div className="mx-auto max-w-[1260px] px-5 pb-10 pt-20 sm:px-8 sm:pt-24">
        {/* Top Editorial CTA Row */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.24em] text-[#86EFAC]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#86EFAC]" aria-hidden="true" />
              <span>Available for new builds</span>
            </span>
            <h2 className="mt-4 text-[2.2rem] font-normal leading-[1.06] tracking-[-0.03em] sm:text-[3.25rem]">
              Ready to look{" "}
              <em className="font-serif italic text-[#86EFAC]">unmistakable</em>?
            </h2>
          </div>

          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="inline-flex w-fit items-center gap-3 rounded-full bg-[#347455] px-7 py-4 text-[14px] font-medium text-white shadow-[0_12px_32px_rgba(52,116,85,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#285C43]"
          >
            <span>Start a project</span>
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>

        {/* 3-Column Architectural Grid */}
        <div className="grid grid-cols-1 gap-10 py-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.26em] text-white/90">
              {SITE_CONFIG.shortBrand}
            </span>
            <p className="mt-4 max-w-sm text-[14.5px] leading-[1.65] text-white/65">
              A 5-founder software &amp; web collective in Colombo crafting fast,
              mobile-first digital storefronts for local businesses.
            </p>
            <p className="mt-5 font-mono text-[12.5px] text-[#86EFAC]">
              hello@cstacks.app
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">
              Navigation
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 text-[14px] md:grid-cols-1">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="text-white/75 transition-colors hover:text-[#86EFAC]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">
              Build Stack
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {BUILD_STACK.map((tech) => (
                <li
                  key={tech}
                  className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11.5px] text-white/80"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Oversized Subtle Watermark Wordmark (stretches to exact footer max width) */}
        <div
          aria-hidden="true"
          className="select-none overflow-hidden border-t border-white/10 pt-8"
        >
          <svg
            viewBox="0 0 1200 100"
            className="h-auto w-full fill-white/[0.045]"
            preserveAspectRatio="xMidYMid meet"
          >
            <text
              x="600"
              y="82"
              textAnchor="middle"
              textLength="1190"
              lengthAdjust="spacingAndGlyphs"
              className="font-mono text-[84px] font-bold uppercase"
            >
              AXIOM SOFTWARE LABS
            </text>
          </svg>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="mt-8 flex flex-col items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-white/40 sm:flex-row">
          <span>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} · Part of{" "}
            <a
              href="https://cstacks.app"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/75 underline decoration-white/25 underline-offset-4 transition-colors hover:text-[#86EFAC]"
            >
              C-Stacks
            </a>
          </span>
          <div className="flex items-center gap-5">
            <Link href="/privacy" className="transition-colors hover:text-[#86EFAC]">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-[#86EFAC]">
              Terms
            </Link>
          </div>
          <span>Colombo, Sri Lanka · Engineered In-House</span>
        </div>
      </div>
    </footer>
  );
}
