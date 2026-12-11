"use client";

import React from "react";
import { useInView } from "@/lib/useInView";

type TabId = "no-site" | "outdated" | "broken" | "custom";

interface SolutionCardSpec {
  id: TabId;
  label: string;
  domain: string;
  metric: string;
  eyebrow: string;
  title: string;
  description: string;
}

const SOLUTION_CARDS: SolutionCardSpec[] = [
  {
    id: "no-site",
    label: "No Website Yet",
    domain: "https://coastal-kitchen.lk",
    metric: "6-Day Launch",
    eyebrow: "Google Maps Pin → Web Storefront",
    title: "Your customers search you before they visit",
    description:
      "We transform a bare Google Maps listing into a fast, trustworthy storefront with live hours, menu highlights, and one-tap directions.",
  },
  {
    id: "outdated",
    label: "Outdated & Slow",
    domain: "https://coastal-kitchen.lk",
    metric: "0.4s LCP · 99 Score",
    eyebrow: "Mobile-First Architecture",
    title: "Designed for thumbs, not zoom gestures",
    description:
      "Replace pinching-and-zooming PDFs and slow desktop templates with crisp, thumb-friendly navigation tuned for 4G mobile visitors.",
  },
  {
    id: "broken",
    label: "Broken or Offline",
    domain: "https://coastal-kitchen.lk",
    metric: "HTTPS · 38ms Edge",
    eyebrow: "Site Recovery & Edge CDN",
    title: "Zero expired SSL warnings or offline afternoons",
    description:
      "We migrate broken domains onto modern static-edge infrastructure with automated SSL renewal, clean redirects, and predictable speed.",
  },
  {
    id: "custom",
    label: "Custom Software",
    domain: "https://coastal-kitchen.lk",
    metric: "Zero Plugin Fees",
    eyebrow: "Tailored Software",
    title: "Interactive booking & order flows built to fit",
    description:
      "Custom reservation widgets, quote calculators, and client portals engineered specifically for your workflow—no bloated third-party embeds.",
  },
];

/**
 * Solutions Showcase (#services / 01 / 07) featuring a wavy gold-ribbon top,
 * botanical green diagonal tape, and a seamless 120FPS right-to-left infinite
 * marquee of all 4 solution cards.
 */
export function SolutionsShowcase() {
  const { ref: headerRef, inView: isHeaderInView } = useInView<HTMLDivElement>({
    threshold: 0.14,
    rootMargin: "-64px 0px -32px 0px",
  });
  const { ref: marqueeRef, inView: isMarqueeInView } = useInView<HTMLDivElement>({
    threshold: 0.12,
    rootMargin: "-64px 0px -32px 0px",
  });

  const headingWords =
    "Everything a local business needs to look unmistakable online".split(" ");

  return (
    <section
      id="services"
      aria-labelledby="solutions-heading"
      className="relative z-20 -mt-12 sm:-mt-20 lg:-mt-24"
    >
      {/* Wavy Top Cutout: transparent above (shows Hero), gold wave ribbon, solid #FFFFFF below */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 130"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none block h-16 w-full sm:h-24 lg:h-28"
      >
        <defs>
          <linearGradient
            id="sol-top-gold"
            x1="0"
            y1="0"
            x2="1440"
            y2="110"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#C88E5B" />
            <stop offset="35%" stopColor="#F0C79B" />
            <stop offset="70%" stopColor="#C88E5B" />
            <stop offset="100%" stopColor="#F0C79B" />
          </linearGradient>
        </defs>
        <path
          d="M0 64C110 22 240 51 420 78C620 108 760 66 940 48C1120 30 1280 92 1440 54V130H0V64Z"
          fill="#FFFFFF"
        />
        <path
          d="M0 64C110 22 240 51 420 78C620 108 760 66 940 48C1120 30 1280 92 1440 54V64C1280 104 1120 42 940 60C760 78 620 120 420 90C240 63 110 34 0 76V64Z"
          fill="url(#sol-top-gold)"
        />
      </svg>

      <div className="relative -mt-px overflow-hidden bg-white">
        {/* Subtle Diagonal Botanical Green Tape behind the marquee */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[62%] z-0 w-[120vw] -translate-x-1/2 -translate-y-1/2 rotate-1 bg-[#347455] py-2.5 text-white shadow-sm"
        >
          <p className="whitespace-nowrap font-mono text-[11.5px] font-medium uppercase tracking-[0.24em] text-white/95">
            MOBILE-FIRST CRAFT · SUB-SECOND SPEED · GOOGLE MAPS SYNC · ZERO BLOATED TEMPLATES · MOBILE-FIRST CRAFT · SUB-SECOND SPEED · GOOGLE MAPS SYNC · ZERO BLOATED TEMPLATES · MOBILE-FIRST CRAFT · SUB-SECOND SPEED
          </p>
        </div>

        <div className="relative z-10 mx-auto max-w-[1260px] px-5 pb-20 pt-10 sm:px-8 sm:pb-24 sm:pt-14 lg:pb-28 lg:pt-16">
          <div ref={headerRef} className="mx-auto max-w-2xl text-center">
            <h2
              id="solutions-heading"
              className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
            >
              {headingWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-block overflow-hidden align-bottom pb-1"
                >
                  <span
                    className={
                      isHeaderInView
                        ? "animate-axiom-word-up inline-block"
                        : "inline-block translate-y-[115%] opacity-0"
                    }
                    style={
                      isHeaderInView
                        ? { animationDelay: `${60 + index * 55}ms` }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                  {index < headingWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>
            <p
              className={`mt-4 text-[16px] leading-[1.6] text-[#4A4E63] ${
                isHeaderInView
                  ? "animate-axiom-rise"
                  : "translate-y-3 opacity-0"
              }`}
              style={isHeaderInView ? { animationDelay: "360ms" } : undefined}
            >
              From a bare Google Maps pin to a fast, mobile-first digital storefront—built cleanly for businesses that care how they show up.
            </p>
          </div>

          {/* Seamless Infinite Right-to-Left 120FPS Marquee tilted along the green tape */}
          <div
            ref={marqueeRef}
            className="relative left-1/2 mt-6 w-screen -translate-x-1/2 rotate-1 overflow-hidden py-16"
            style={{
              opacity: isMarqueeInView ? 1 : 0,
              transform: isMarqueeInView
                ? "translate3d(0, 0, 0) scale(1)"
                : "translate3d(0, 28px, 0) scale(0.96)",
              transition: isMarqueeInView
                ? "opacity 1000ms cubic-bezier(0.19, 1, 0.22, 1) 120ms, transform 1000ms cubic-bezier(0.19, 1, 0.22, 1) 120ms"
                : "opacity 220ms ease, transform 220ms ease",
            }}
          >
            <div className="animate-axiom-marquee-rtl flex w-max gap-10 px-5 sm:gap-14">
              {[...SOLUTION_CARDS, ...SOLUTION_CARDS].map((card, idx) => (
                <article
                  key={`${card.id}-${idx}`}
                  className="flex w-[88vw] max-w-[896px] shrink-0 flex-col overflow-hidden rounded-2xl border border-[#E6E8F0] bg-white shadow-[0_24px_64px_-16px_rgba(24,28,50,0.12)]"
                >
                  {/* Browser Top Chrome */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#ECEEF4] px-5 py-3.5 sm:px-6">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0]" />
                    </div>
                    <div className="flex items-center gap-2 rounded-full border border-[#E6E8F0] bg-white px-4 py-1 font-mono text-[12px] text-[#4A4E63]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#347455]" />
                      <span>{card.domain}</span>
                    </div>
                    <span className="font-mono text-[11.5px] text-[#347455]">
                      {card.metric}
                    </span>
                  </div>

                  {/* Exact 12-Column Browser Content Layout */}
                  <div className="grid flex-1 grid-cols-1 gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-6">
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#347455]">
                        {card.eyebrow}
                      </p>
                      <h3 className="mt-2.5 text-[22px] font-medium leading-snug tracking-[-0.02em] text-[#1E202B] sm:text-[26px]">
                        {card.title}
                      </h3>
                      <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4A4E63]">
                        {card.description}
                      </p>
                    </div>

                    <div className="lg:col-span-6">
                      {card.id === "no-site" && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl border border-[#E6E8F0] bg-white p-5">
                            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5A5E73]">
                              Before · Maps Only
                            </p>
                            <p className="mt-2 text-[16px] font-medium text-[#1E202B]">
                              Marine Drive Bistro
                            </p>
                            <p className="mt-1 text-[13px] text-[#5A5E73]">
                              4.7 ★ (318 reviews)
                            </p>
                            <div className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-[12px] text-[#B91C1C]">
                              Website: Not listed
                            </div>
                          </div>
                          <div className="rounded-2xl border border-[#B8DEC9] bg-white p-5 shadow-[0_14px_36px_-14px_rgba(52,116,85,0.22)]">
                            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#347455]">
                              After · Axiom Build
                            </p>
                            <p className="mt-2 text-[16px] font-medium text-[#1E202B]">
                              Coastal Dining
                            </p>
                            <p className="mt-1 text-[13px] text-[#5A5E73]">
                              Menu · Reservations · Maps
                            </p>
                            <div className="mt-4 rounded-xl bg-[#347455] px-3 py-2 text-center text-[12.5px] font-medium text-white">
                              Live in 6 days
                            </div>
                          </div>
                        </div>
                      )}

                      {card.id === "outdated" && (
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="rounded-2xl border border-[#E6E8F0] bg-white p-5">
                            <p className="font-mono text-[11px] uppercase text-[#5A5E73]">
                              Legacy Load
                            </p>
                            <p className="mt-2 font-mono text-2xl font-medium text-[#1E202B]">
                              4.8s
                            </p>
                            <p className="mt-1 text-[13px] text-[#5A5E73]">
                              40% bounce before paint
                            </p>
                          </div>
                          <div className="rounded-2xl border border-[#B8DEC9] bg-white p-5 shadow-[0_14px_36px_-14px_rgba(52,116,85,0.22)]">
                            <p className="font-mono text-[11px] uppercase text-[#347455]">
                              Axiom Edge
                            </p>
                            <p className="mt-2 font-mono text-2xl font-medium text-[#347455]">
                              0.4s
                            </p>
                            <p className="mt-1 text-[13px] text-[#4A4E63]">
                              99 Lighthouse Performance
                            </p>
                          </div>
                        </div>
                      )}

                      {card.id === "broken" && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between rounded-2xl border border-[#E6E8F0] bg-white px-5 py-4">
                            <span className="text-[14px] font-medium text-[#1E202B]">
                              TLS / HTTPS Certificate
                            </span>
                            <span className="font-mono text-[12px] text-[#347455]">
                              ● Auto-Renewing
                            </span>
                          </div>
                          <div className="flex items-center justify-between rounded-2xl border border-[#E6E8F0] bg-white px-5 py-4">
                            <span className="text-[14px] font-medium text-[#1E202B]">
                              Global Edge Cache
                            </span>
                            <span className="font-mono text-[12px] text-[#347455]">
                              ● 38ms Response
                            </span>
                          </div>
                          <div className="flex items-center justify-between rounded-2xl border border-[#E6E8F0] bg-white px-5 py-4">
                            <span className="text-[14px] font-medium text-[#1E202B]">
                              Legacy Broken Routes
                            </span>
                            <span className="font-mono text-[12px] text-[#347455]">
                              ● Cleanly Redirected
                            </span>
                          </div>
                        </div>
                      )}

                      {card.id === "custom" && (
                        <div className="rounded-2xl border border-[#E6E8F0] bg-white p-5">
                          <div className="flex items-center justify-between">
                            <span className="text-[13.5px] font-medium text-[#1E202B]">
                              Party Size
                            </span>
                            <div className="flex items-center gap-2">
                              {[2, 4, 6].map((size) => (
                                <span
                                  key={size}
                                  className={`flex h-8 w-8 items-center justify-center rounded-full text-[13px] font-medium ${
                                    size === 4
                                      ? "bg-[#347455] text-white"
                                      : "border border-[#E6E8F0] bg-white text-[#4A4E63]"
                                  }`}
                                >
                                  {size}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                            {["6:30 PM", "7:00 PM", "7:30 PM", "8:15 PM"].map((slot) => (
                              <span
                                key={slot}
                                className={`rounded-xl border px-2.5 py-2 text-center font-mono text-[12px] ${
                                  slot === "7:30 PM"
                                    ? "border-[#347455] bg-[#EDF7F2] font-medium text-[#285C43]"
                                    : "border-[#E6E8F0] bg-white text-[#4A4E63]"
                                }`}
                              >
                                {slot}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex items-center justify-between rounded-xl bg-[#347455] px-4 py-2.5 text-[13px] font-medium text-white">
                            <span>Table for 4 · 7:30 PM</span>
                            <span>Ready &rarr;</span>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="mt-8 flex justify-end font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E73]">
            <span>01 / 07</span>
          </div>
        </div>
      </div>
    </section>
  );
}
