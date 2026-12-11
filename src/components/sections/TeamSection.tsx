"use client";

import React, { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { RoboticTypeText } from "@/components/ui/RoboticTypeText";
import { useInView } from "@/lib/useInView";

interface FounderRow {
  index: string;
  name: string;
  role: string;
  focus: string;
}

const FOUNDERS: FounderRow[] = [
  {
    index: "01",
    name: "Chaniru Weerasinghe",
    role: "Co-Founder · Lead Architect",
    focus: "Next.js & Motion Systems",
  },
  {
    index: "02",
    name: "Co-Founder 02",
    role: "Co-Founder · Frontend Craft",
    focus: "Responsive UI & Design",
  },
  {
    index: "03",
    name: "Co-Founder 03",
    role: "Co-Founder · Backend & Edge",
    focus: "APIs, Auth & Databases",
  },
  {
    index: "04",
    name: "Co-Founder 04",
    role: "Co-Founder · SEO & Growth",
    focus: "Google Maps & Core Vitals",
  },
  {
    index: "05",
    name: "Co-Founder 05",
    role: "Co-Founder · Product & QA",
    focus: "Client Onboarding & Launch",
  },
];

/**
 * Editorial Studio & Co-Founders Section (#team) featuring tilted studio/roster
 * cards, crossing diagonal ticker ribbons, and a circular collective stamp.
 */
export function TeamSection() {
  const [mobileFrontCard, setMobileFrontCard] = useState<"studio" | "roster">(
    "studio"
  );
  const { ref: rosterRef, inView: isRosterInView } =
    useInView<HTMLDivElement>({
      threshold: 0.14,
      rootMargin: "-40px 0px -24px 0px",
    });

  return (
    <section
      id="team"
      aria-labelledby="team-heading"
      className="relative overflow-hidden border-t border-[#ECEEF4] bg-white text-[#1E202B]"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-12 sm:px-8 sm:py-24 lg:py-28">
        {/* Top Micro-Header Bar */}
        <Reveal direction="up" distancePx={14}>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5A5E73]">
            <span className="inline-flex items-center gap-2 text-[#1E202B]">
              <span className="h-2 w-2 rounded-full bg-[#347455]" aria-hidden="true" />
              <span>Axiom Software Labs — Studio</span>
            </span>
            <span>04 · Collective &amp; Founders</span>
            <span className="hidden sm:inline">Colombo, Sri Lanka</span>
          </div>
        </Reveal>

        {/* Main Editorial Collage Stage */}
        <div className="relative mt-10 py-6 sm:mt-14 sm:py-10">
          {/* Diagonal Crossing Ticker Ribbons */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-0 w-[120vw] -translate-x-1/2 -translate-y-1/2 space-y-4"
          >
            <div className="-rotate-3 overflow-hidden bg-[#1E202B] py-2.5 text-white shadow-md">
              <p className="whitespace-nowrap font-mono text-[12px] font-semibold uppercase tracking-[0.22em]">
                NEXT.JS · EDGE ARCHITECTURE · LOCAL SEO · CUSTOM SOFTWARE · MOBILE-FIRST CRAFT · NEXT.JS · EDGE ARCHITECTURE · LOCAL SEO
              </p>
            </div>
            <div className="rotate-2 overflow-hidden bg-[#347455] py-2.5 text-white shadow-md">
              <p className="whitespace-nowrap font-mono text-[12px] font-semibold uppercase tracking-[0.22em]">
                DIRECT CO-FOUNDER ACCESS ✦ ZERO AGENCY BLOAT ✦ BUILT TO BE NOTICED ✦ DIRECT CO-FOUNDER ACCESS ✦ ZERO AGENCY BLOAT
              </p>
            </div>
          </div>

          {/* Mobile Stacked Card Deck (tap to bring either card to front) */}
          <div className="relative z-10 lg:hidden">
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#5A5E73]">
              <span>Tap card to switch</span>
              <span className="text-[#347455]">
                {mobileFrontCard === "studio" ? "01 / Studio" : "02 / Founders"}
              </span>
            </div>

            <div className="relative pb-24">
              {/* White Studio Card */}
              <div
                onClick={() => setMobileFrontCard("studio")}
                className={`cursor-pointer rounded-2xl border border-[#E6E8F0] bg-white p-6 shadow-[0_24px_56px_-16px_rgba(24,28,50,0.16)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileFrontCard === "studio"
                    ? "relative z-20 translate-x-0 translate-y-0 scale-100 opacity-100"
                    : "absolute inset-x-0 top-0 z-10 translate-x-2 translate-y-24 scale-[0.95] opacity-95"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5A5E73]">
                  <span>The Studio</span>
                  <span>Colombo, LK</span>
                </div>
                <p className="mt-5 text-[1.25rem] font-normal leading-[1.35] tracking-[-0.02em] text-[#1E202B]">
                  Axiom Software Labs is a 5-founder collective making software for businesses that notice things—fast first, calm always, and{" "}
                  <em className="font-serif italic text-[#347455]">unmistakable</em> on purpose.
                </p>
                <div className="mt-6 space-y-3 border-t border-[#ECEEF4] pt-4 text-[12px]">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5A5E73]">What We Do</p>
                    <p className="mt-0.5 text-[#1E202B]">Web storefronts, custom portals, local SEO &amp; edge hosting.</p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5A5E73]">How We Work</p>
                    <p className="mt-0.5 text-[#1E202B]">Small team, short loops, live previews before full launch.</p>
                  </div>
                </div>
              </div>

              {/* Dark Roster Card */}
              <div
                onClick={() => setMobileFrontCard("roster")}
                className={`cursor-pointer rounded-2xl bg-[#161822] p-6 text-white shadow-[0_28px_64px_-16px_rgba(16,20,32,0.35)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  mobileFrontCard === "roster"
                    ? "relative z-20 translate-x-0 translate-y-0 scale-100 opacity-100"
                    : "absolute inset-x-0 top-0 z-10 translate-x-2 translate-y-24 scale-[0.95] opacity-95"
                }`}
              >
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                  <span>Collective</span>
                  <span>Five Builders</span>
                </div>
                <h3 className="mt-4 text-[1.85rem] font-normal leading-[1.05] tracking-[-0.03em]">
                  People who <em className="font-serif italic text-[#86EFAC]">build.</em>
                </h3>
                <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
                  {FOUNDERS.map((founder) => (
                    <div key={founder.index} className="flex items-center justify-between gap-2 py-2.5 text-[12.5px]">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-[10px] text-white/40">{founder.index}</span>
                        <span className="font-medium text-white">{founder.name}</span>
                      </div>
                      <span className="text-[11px] text-[#86EFAC]/85">{founder.role.replace("Co-Founder · ", "")}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Cards Grid (untouched) */}
          <div className="relative z-10 hidden grid-cols-1 items-start gap-8 lg:grid lg:grid-cols-12">
            {/* Top-Left Tilted White Studio Manifesto Card */}
            <Reveal direction="left" distancePx={80} durationMs={900} className="lg:col-span-6">
              <div className="rounded-2xl border border-[#E6E8F0] bg-white p-7 shadow-[0_28px_64px_-16px_rgba(24,28,50,0.14)] sm:p-9 lg:-rotate-1">
                <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5A5E73]">
                  <span>The Studio</span>
                  <span>Who We Are, Roughly</span>
                  <span>Colombo, LK</span>
                </div>

                <h2
                  id="team-heading"
                  className="mt-6 text-[1.45rem] font-normal leading-[1.3] tracking-[-0.025em] text-[#1E202B] sm:text-[1.75rem]"
                >
                  <RoboticTypeText
                    text="Axiom Software Labs is a 5-founder collective making software for businesses that notice things. The easing on a panel. The weight of a click. The mobile speed nobody else bothered to tune. We build storefronts that are fast first, calm always, and unmistakable on purpose."
                    speedMs={9}
                    delayMs={100}
                  />
                </h2>

                <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#ECEEF4] pt-5 sm:grid-cols-3">
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5A5E73]">
                      What We Do
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#1E202B]">
                      <RoboticTypeText
                        text="Web storefronts, custom portals, local SEO & edge hosting."
                        speedMs={11}
                        delayMs={180}
                      />
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5A5E73]">
                      How We Work
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#1E202B]">
                      <RoboticTypeText
                        text="Small team, short loops, live previews before full launch."
                        speedMs={11}
                        delayMs={320}
                      />
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-[#5A5E73]">
                      Where We Build
                    </p>
                    <p className="mt-1 text-[12px] leading-relaxed text-[#1E202B]">
                      <RoboticTypeText
                        text="Colombo, Sri Lanka — serving ambitious local businesses."
                        speedMs={11}
                        delayMs={460}
                      />
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right Column: Circular Stamp + Tilted Dark Roster Card */}
            <div className="flex flex-col items-end gap-6 lg:col-span-6">
              {/* Circular Stamp Badge */}
              <Reveal direction="scale" distancePx={36} durationMs={850} delayMs={120}>
                <div className="mr-4 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-[#1E202B] text-center text-white shadow-[0_18px_40px_-10px_rgba(24,28,50,0.3)] sm:mr-10 sm:h-32 sm:w-32">
                  <span className="text-3xl font-bold leading-none text-[#86EFAC]">
                    05
                  </span>
                  <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80">
                    Co-Founders
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/60">
                    In-House
                  </span>
                </div>
              </Reveal>

              {/* Tilted Dark Roster Card */}
              <Reveal direction="right" distancePx={80} durationMs={900} delayMs={140} className="w-full">
                <div className="w-full rounded-2xl bg-[#161822] p-7 text-white shadow-[0_32px_72px_-16px_rgba(16,20,32,0.35)] sm:p-9 lg:rotate-1">
                  <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                    <span>Collective</span>
                    <span>Direct Access</span>
                    <span>Five Builders</span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
                    <h3 className="text-[2.1rem] font-normal leading-[1.02] tracking-[-0.03em] sm:text-[2.6rem]">
                      People who
                      <br />
                      <em className="font-serif italic text-[#86EFAC]">build.</em>
                    </h3>
                    <span className="rounded-full border border-white/15 bg-white/10 px-3.5 py-1 font-mono text-[11px] text-[#86EFAC]">
                      Zero Handoffs
                    </span>
                  </div>

                  {/* 5 Co-Founder Rows (staggered rise) */}
                  <div
                    ref={rosterRef}
                    className="mt-6 divide-y divide-white/10 border-t border-white/10"
                  >
                    {FOUNDERS.map((founder, idx) => (
                      <div
                        key={founder.index}
                        style={
                          isRosterInView
                            ? { animationDelay: `${140 + idx * 80}ms` }
                            : undefined
                        }
                        className={`${
                          isRosterInView
                            ? "animate-axiom-rise"
                            : "translate-y-2 opacity-0"
                        } flex flex-wrap items-center justify-between gap-2 py-3 text-[13px]`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[10.5px] text-white/40">
                            {founder.index}
                          </span>
                          <span className="font-medium text-white">
                            {founder.name}
                          </span>
                        </div>
                        <span className="text-[12px] text-white/65">
                          {founder.role}
                        </span>
                        <span className="hidden font-mono text-[11px] text-[#86EFAC]/85 sm:inline">
                          {founder.focus}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>

        {/* Bottom Editorial Tagline */}
        <Reveal direction="up" distancePx={16} delayMs={120}>
          <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
            <p className="text-[1.75rem] font-normal leading-[1.15] tracking-[-0.028em] text-[#1E202B] sm:text-[2.25rem]">
              Software for businesses that{" "}
              <em className="font-serif italic text-[#347455]">notice</em> things.
            </p>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E73]">
              06 / 07
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
