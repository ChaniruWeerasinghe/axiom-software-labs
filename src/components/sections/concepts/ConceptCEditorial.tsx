"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface PillarRow {
  id: string;
  title: string;
  summary: string;
  metric: string;
  cardEyebrow: string;
  cardHeadline: string;
  cardDetail: string;
}

const PILLARS: PillarRow[] = [
  {
    id: "maps",
    title: "Businesses with no website yet",
    summary:
      "Turn passive Google Maps views into high-trust storefronts with menus, hours, and instant booking links.",
    metric: "Launch in 5–7 days",
    cardEyebrow: "GOOGLE MAPS → WEB STOREFRONT",
    cardHeadline: "Verified digital presence",
    cardDetail: "Direct menu, directions, and WhatsApp/email inquiries on one crisp page.",
  },
  {
    id: "mobile",
    title: "Outdated or non-mobile websites",
    summary:
      "Replace desktop-era layouts and heavy PDF menus with calm typography engineered for mobile speed.",
    metric: "99+ Mobile Lighthouse",
    cardEyebrow: "MOBILE-FIRST REDESIGN",
    cardHeadline: "Zero pinch-to-zoom friction",
    cardDetail: "Fluid typography and thumb-friendly actions tuned for diners on the go.",
  },
  {
    id: "recovery",
    title: "Broken, slow, or offline domains",
    summary:
      "Fix expired SSL warnings and unreliable hosting by migrating to zero-maintenance global edge delivery.",
    metric: "99.99% Edge Uptime",
    cardEyebrow: "DOMAIN & EDGE RECOVERY",
    cardHeadline: "HTTPS locked & sub-second",
    cardDetail: "Automatic TLS renewal and instant CDN caching with zero server upkeep.",
  },
  {
    id: "custom",
    title: "Custom software & workflows",
    summary:
      "Go beyond static pages with reservation flows, digital catalogs, and tailored software built by five engineers.",
    metric: "Built with Next.js",
    cardEyebrow: "TAILORED ENGINEERING",
    cardHeadline: "Software built around you",
    cardDetail: "Clean TypeScript architecture that scales smoothly as your business grows.",
  },
];

/**
 * Concept C: Calm editorial two-column layout using 1px hairlines (zero card clutter)
 * paired with atmospheric photography and floating glass UI cards.
 */
export function ConceptCEditorial() {
  const [activeId, setActiveId] = useState<string>(PILLARS[0].id);
  const activePillar = PILLARS.find((p) => p.id === activeId) ?? PILLARS[0];

  return (
    <section
      aria-labelledby="concept-c-heading"
      className="border-t border-[#ECEEF4] bg-white"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-8 flex items-center justify-center">
          <span className="rounded-full border border-[#E6E8F0] bg-white px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#5266EB]">
            Concept C · Editorial Hairline List + Atmospheric Photography
          </span>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Pure Hairline Selector List (No Card Boxes, No Pill Clutter) */}
          <Reveal direction="up" distancePx={18} className="lg:col-span-6">
            <h2
              id="concept-c-heading"
              className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
            >
              Quiet craft for businesses that care how they show up
            </h2>

            <div className="mt-10 divide-y divide-[#ECEEF4] border-y border-[#ECEEF4]">
              {PILLARS.map((pillar) => {
                const isActive = pillar.id === activeId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActiveId(pillar.id)}
                    className={`w-full cursor-pointer py-5 text-left transition-all ${
                      isActive
                        ? "border-l-2 border-l-[#5266EB] pl-5"
                        : "pl-0 hover:pl-2"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-[18px] font-medium tracking-[-0.015em] transition-colors ${
                          isActive ? "text-[#5266EB]" : "text-[#1E202B]"
                        }`}
                      >
                        {pillar.title}
                      </span>
                      <span className="shrink-0 font-mono text-[12px] text-[#5A5E73]">
                        {pillar.metric}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2.5 max-w-lg text-[14.5px] leading-[1.6] text-[#4A4E63]">
                        {pillar.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Atmospheric Photography + Floating Glass UI Card */}
          <Reveal
            direction="left"
            distancePx={20}
            delayMs={90}
            className="lg:col-span-6"
          >
            <div className="relative h-[430px] overflow-hidden rounded-[28px] border border-[#E6E8F0] bg-[#1D2330] sm:h-[480px]">
              <Image
                src="/images/hero-landscape.jpg"
                alt="Calm atmospheric studio backdrop"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover object-bottom"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#161925]/70 via-[#1E2436]/25 to-transparent"
              />

              {/* Floating Translucent UI Preview Card */}
              <div className="absolute inset-x-5 bottom-5 rounded-2xl border border-white/25 bg-white/95 p-6 shadow-[0_24px_48px_-12px_rgba(16,20,32,0.28)] backdrop-blur-md sm:inset-x-7 sm:bottom-7">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#5266EB]">
                    {activePillar.cardEyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                    {activePillar.metric}
                  </span>
                </div>
                <h3 className="mt-2 text-[20px] font-medium tracking-[-0.015em] text-[#1E202B]">
                  {activePillar.cardHeadline}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4A4E63]">
                  {activePillar.cardDetail}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
