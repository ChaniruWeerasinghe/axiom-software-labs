"use client";

import Image from "next/image";
import React, { useState } from "react";
import { useInView } from "@/lib/useInView";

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
 * Editorial Process & Collective Edge section featuring the transparent-background
 * dual-monitor engineering cutout resting directly on #FFFFFF.
 */
export function ProcessSection() {
  const [activeId, setActiveId] = useState<string>(PROCESS_STEPS[0].id);
  const activeStep =
    PROCESS_STEPS.find((step) => step.id === activeId) ?? PROCESS_STEPS[0];

  const { ref: leftRef, inView: isLeftInView } = useInView<HTMLDivElement>({
    threshold: 0.14,
    rootMargin: "-64px 0px -32px 0px",
  });
  const { ref: visualRef, inView: isVisualInView } = useInView<HTMLDivElement>({
    threshold: 0.14,
    rootMargin: "-64px 0px -32px 0px",
  });

  const headingWords =
    "Quiet craft for businesses that care how they show up".split(" ");

  return (
    <section
      aria-labelledby="process-heading"
      className="relative overflow-hidden border-t border-[#ECEEF4] bg-white"
    >
      {/* Top-Left Botanical Green & Gold Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 260"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 top-0 z-0 h-20 w-44 sm:h-44 sm:w-[440px] lg:h-52 lg:w-[540px]"
      >
        <defs>
          <linearGradient id="proc-tl-green" x1="0" y1="0" x2="520" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#24593E" />
            <stop offset="100%" stopColor="#347455" />
          </linearGradient>
          <linearGradient id="proc-tl-gold" x1="0" y1="0" x2="520" y2="220" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C88E5B" />
            <stop offset="50%" stopColor="#F0C79B" />
            <stop offset="100%" stopColor="#C88E5B" />
          </linearGradient>
        </defs>
        <path
          d="M0 0H540C460 55 390 70 295 82C185 95 105 160 0 210V0Z"
          fill="url(#proc-tl-green)"
          fillOpacity="0.92"
        />
        <path
          d="M0 202C102 152 182 88 295 75C390 63 458 48 536 0H556C472 56 402 74 300 86C188 100 108 166 0 218V202Z"
          fill="url(#proc-tl-gold)"
        />
        <path
          d="M0 105C85 75 165 40 285 28C365 20 420 10 465 0H485C432 14 375 26 290 35C170 48 88 85 0 118V105Z"
          fill="url(#proc-tl-gold)"
          fillOpacity="0.85"
        />
      </svg>

      {/* Bottom-Right Botanical Green & Gold Wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 260"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 right-0 z-20 h-32 w-[85%] max-w-[720px] sm:h-40 lg:h-48"
      >
        <defs>
          <linearGradient id="proc-br-green" x1="600" y1="260" x2="80" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#24593E" />
            <stop offset="100%" stopColor="#347455" />
          </linearGradient>
          <linearGradient id="proc-br-gold" x1="600" y1="260" x2="80" y2="40" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C88E5B" />
            <stop offset="50%" stopColor="#F0C79B" />
            <stop offset="100%" stopColor="#C88E5B" />
          </linearGradient>
        </defs>
        <path
          d="M600 260H60C140 205 210 190 305 178C415 165 495 100 600 50V260Z"
          fill="url(#proc-br-green)"
          fillOpacity="0.92"
        />
        <path
          d="M600 58C498 108 418 172 305 185C210 197 142 212 64 260H44C128 204 198 186 300 174C412 160 492 94 600 42V58Z"
          fill="url(#proc-br-gold)"
        />
        <path
          d="M600 155C515 185 435 220 315 232C235 240 180 250 135 260H115C168 246 225 234 310 225C430 212 512 175 600 142V155Z"
          fill="url(#proc-br-gold)"
          fillOpacity="0.85"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-[1260px] px-5 pb-0 pt-24 sm:px-8 sm:pt-24 lg:pt-28">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-10">
          {/* Left: Editorial Hairline Selector List */}
          <div ref={leftRef} className="pb-4 lg:col-span-5 lg:pb-24">
            <h2
              id="process-heading"
              className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.55rem]"
            >
              {headingWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-block overflow-hidden align-bottom pb-1"
                >
                  <span
                    className={
                      isLeftInView
                        ? "animate-axiom-word-up inline-block"
                        : "inline-block translate-y-[115%] opacity-0"
                    }
                    style={
                      isLeftInView
                        ? { animationDelay: `${60 + index * 60}ms` }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                  {index < headingWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>

            <div className="mt-9 space-y-2.5">
              {PROCESS_STEPS.map((step, index) => {
                const isActive = step.id === activeId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveId(step.id)}
                    style={
                      isLeftInView
                        ? { animationDelay: `${380 + index * 90}ms` }
                        : undefined
                    }
                    className={`${
                      isLeftInView
                        ? "animate-axiom-rise"
                        : "translate-y-3 opacity-0"
                    } w-full cursor-pointer rounded-2xl border px-5 py-4 text-left transition-all duration-200 ${
                      isActive
                        ? "border-[#B8DEC9] bg-[#EDF7F2]/65"
                        : "border-transparent bg-white hover:border-[#E6E8F0] hover:bg-[#F2FAF6]/40"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <span
                        className={`text-[17px] font-medium tracking-[-0.015em] transition-colors ${
                          isActive ? "text-[#347455]" : "text-[#1E202B]"
                        }`}
                      >
                        {step.title}
                      </span>
                      <span className="shrink-0 font-mono text-[11.5px] text-[#5A5E73]">
                        {step.metric}
                      </span>
                    </div>
                    {isActive && (
                      <p className="mt-2 min-h-[68px] max-w-lg text-[14px] leading-[1.6] text-[#4A4E63]">
                        {step.summary}
                      </p>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Wide 16:9 Transparent Cutout + Floating Step Card */}
          <div ref={visualRef} className="lg:col-span-7">
            <div className="relative flex flex-col justify-end pt-4 sm:pt-8">
              {/* Floating Active Step Card positioned cleanly in upper-right/left white space */}
              <div
                style={
                  isVisualInView ? { animationDelay: "260ms" } : undefined
                }
                className={`${
                  isVisualInView
                    ? "animate-axiom-rise"
                    : "translate-y-4 opacity-0"
                } relative z-10 mb-6 flex min-h-[148px] flex-col justify-between rounded-2xl border border-[#E6E8F0] bg-white p-5 shadow-[0_20px_50px_-14px_rgba(24,28,50,0.1)] lg:ml-auto lg:max-w-sm`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#347455]">
                    {activeStep.cardEyebrow}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#15803D]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                    {activeStep.metric}
                  </span>
                </div>
                <h3 className="mt-1.5 text-[18px] font-medium tracking-[-0.015em] text-[#1E202B]">
                  {activeStep.cardHeadline}
                </h3>
                <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A4E63]">
                  {activeStep.cardDetail}
                </p>
              </div>

              {/* Wide Transparent PNG Cutout resting on a subtle hairline */}
              <div
                style={
                  isVisualInView ? { animationDelay: "140ms" } : undefined
                }
                className={`${
                  isVisualInView ? "animate-axiom-from-right" : "opacity-0"
                } relative aspect-[16/9] w-full overflow-hidden`}
              >
                <Image
                  src="/images/process-engineer.png"
                  alt="Axiom Software Labs engineer building and reviewing code on dual monitors"
                  fill
                  sizes="(max-width: 1024px) 100vw, 720px"
                  className="object-contain object-bottom"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="relative z-20 mt-8 flex justify-end font-mono text-[11px] uppercase tracking-[0.2em] text-white">
          <span>03 / 07</span>
        </div>
      </div>
    </section>
  );
}
