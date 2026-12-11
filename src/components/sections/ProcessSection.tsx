"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

interface ProcessStep {
  id: string;
  title: string;
  summary: string;
  metric: string;
  cardEyebrow: string;
  cardHeadline: string;
  cardDetail: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "audit",
    title: "Google Maps & Speed Audit",
    summary:
      "We review your Google Business listing, mobile readability, and domain health upfront so every improvement is grounded in real customer behavior.",
    metric: "24-hour review",
    cardEyebrow: "01 · DISCOVERY & AUDIT",
    cardHeadline: "Pinpoint every lost click",
    cardDetail:
      "Clear breakdown of mobile friction, load speed, and local search visibility before any build starts.",
  },
  {
    id: "preview",
    title: "Interactive Preview First",
    summary:
      "Review a live, clickable concept tailored to your actual brand, menu, and location before committing to full launch.",
    metric: "See it live first",
    cardEyebrow: "02 · CONCEPT PREVIEW",
    cardHeadline: "Confidence before commitment",
    cardDetail:
      "Inspect real typography, mobile navigation, and photography direction on your own phone.",
  },
  {
    id: "engineering",
    title: "Engineered for SEO & Speed",
    summary:
      "Every site is built on Next.js static-edge architecture with clean semantic HTML, Open Graph metadata, and sub-second page delivery.",
    metric: "99+ Lighthouse",
    cardEyebrow: "03 · PERFORMANCE & SEO",
    cardHeadline: "Fast on every connection",
    cardDetail:
      "Zero bloated templates—tuned for local Google rankings and instant mobile browsing.",
  },
  {
    id: "collective",
    title: "Direct Co-Founder Access",
    summary:
      "Work directly with the five engineers and designers crafting your site—transparent timelines, flexible starter pricing, and zero agency handoffs.",
    metric: "5 co-founders",
    cardEyebrow: "04 · DIRECT PARTNERSHIP",
    cardHeadline: "Built alongside the builders",
    cardDetail:
      "Fast iteration, clean code ownership, and ongoing support as your business grows.",
  },
];

/**
 * Editorial Process & Collective Edge section using 1px hairlines paired with
 * atmospheric photography and a floating translucent UI preview card.
 */
export function ProcessSection() {
  const [activeId, setActiveId] = useState<string>(PROCESS_STEPS[0].id);
  const activeStep =
    PROCESS_STEPS.find((step) => step.id === activeId) ?? PROCESS_STEPS[0];

  return (
    <section
      aria-labelledby="process-heading"
      className="border-t border-[#ECEEF4] bg-white"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Editorial Hairline Selector List */}
          <Reveal direction="up" distancePx={18} className="lg:col-span-6">
            <h2
              id="process-heading"
              className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
            >
              Quiet craft for businesses that care how they show up
            </h2>

            <div className="mt-10 divide-y divide-[#ECEEF4] border-y border-[#ECEEF4]">
              {PROCESS_STEPS.map((step) => {
                const isActive = step.id === activeId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveId(step.id)}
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
                        {step.title}
                      </span>
                      <span className="shrink-0 font-mono text-[12px] text-[#5A5E73]">
                        {step.metric}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2.5 max-w-lg text-[14.5px] leading-[1.6] text-[#4A4E63]">
                        {step.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* Right: Atmospheric Photography + Floating Translucent UI Card */}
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
                    {activeStep.cardEyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                    {activeStep.metric}
                  </span>
                </div>
                <h3 className="mt-2 text-[20px] font-medium tracking-[-0.015em] text-[#1E202B]">
                  {activeStep.cardHeadline}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#4A4E63]">
                  {activeStep.cardDetail}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
