"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Concept B: Interactive draggable Before/After comparison slider contrasting
 * a broken legacy local business website with an Axiom modern build.
 */
export function ConceptBComparison() {
  const [splitPercent, setSplitPercent] = useState<number>(52);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const frameRef = useRef<HTMLDivElement>(null);

  const updateSplitFromClientX = (clientX: number) => {
    try {
      const rect = frameRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const raw = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(8, Math.min(92, Math.round(raw)));
      setSplitPercent(clamped);
    } catch {
      // Safe fallback
    }
  };

  return (
    <section
      aria-labelledby="concept-b-heading"
      className="border-t border-[#ECEEF4] bg-white"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="mb-8 flex items-center justify-center">
          <span className="rounded-full border border-[#E6E8F0] bg-white px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#5266EB]">
            Concept B · Draggable Before / After Audit Slider
          </span>
        </div>

        <Reveal direction="up" distancePx={18}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                id="concept-b-heading"
                className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
              >
                See the difference in one drag
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#4A4E63]">
                Drag the divider to compare a typical broken or non-mobile local business site against a modern Axiom Software Labs build.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSplitPercent(86)}
                className="cursor-pointer rounded-full border border-[#E6E8F0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A4E63] transition-colors hover:border-[#5266EB] hover:text-[#5266EB]"
              >
                View Before
              </button>
              <button
                type="button"
                onClick={() => setSplitPercent(14)}
                className="cursor-pointer rounded-full bg-[#5266EB] px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-[#4357D8]"
              >
                View After
              </button>
            </div>
          </div>
        </Reveal>

        <Reveal direction="scale" distancePx={18} delayMs={90}>
          <div
            ref={frameRef}
            onPointerDown={(e) => {
              setIsDragging(true);
              updateSplitFromClientX(e.clientX);
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (isDragging) {
                updateSplitFromClientX(e.clientX);
              }
            }}
            onPointerUp={() => setIsDragging(false)}
            onPointerCancel={() => setIsDragging(false)}
            className="relative mt-10 h-[430px] w-full cursor-ew-resize select-none overflow-hidden rounded-[28px] border border-[#E6E8F0] bg-white shadow-[0_24px_64px_-16px_rgba(24,28,50,0.12)] sm:h-[460px]"
          >
            {/* RIGHT (Full Underneath Layer): Modern Axiom Build */}
            <div className="absolute inset-0 flex flex-col justify-between bg-[#1D2330] text-white">
              <Image
                src="/images/hero-landscape.jpg"
                alt="Modern Axiom luxury business website preview"
                fill
                sizes="(max-width: 1260px) 100vw, 1260px"
                className="object-cover opacity-80"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#1A2030]/55 via-[#1E2436]/30 to-[#141720]/65"
              />
              <div className="relative z-10 flex items-center justify-between border-b border-white/15 px-6 py-4">
                <span className="text-[12px] font-semibold tracking-[0.18em]">
                  OCEAN TERRACE · COLOMBO
                </span>
                <div className="flex items-center gap-3">
                  <span className="hidden text-[12.5px] text-white/85 sm:inline">
                    Menu · Reservations · Location
                  </span>
                  <span className="rounded-full bg-[#5266EB] px-3.5 py-1.5 text-[12px] font-medium">
                    Book Table
                  </span>
                </div>
              </div>
              <div className="relative z-10 mx-auto max-w-xl px-6 text-center">
                <h3 className="text-[1.9rem] font-normal tracking-[-0.025em] sm:text-[2.6rem]">
                  Coastal dining, effortlessly booked
                </h3>
                <p className="mt-2.5 text-[14px] text-white/85 sm:text-[15.5px]">
                  Instant mobile menu, Google Maps sync, and sub-second page loads.
                </p>
              </div>
              <div className="relative z-10 flex items-center justify-between px-6 py-4">
                <span className="rounded-full border border-white/20 bg-[#161822]/75 px-3.5 py-1.5 font-mono text-[11.5px] text-[#86EFAC] backdrop-blur-md">
                  HTTPS Active · 0.4s LCP
                </span>
                <span className="rounded-full border border-white/20 bg-[#161822]/75 px-3.5 py-1.5 font-mono text-[11.5px] text-white/90 backdrop-blur-md">
                  After · Axiom Build
                </span>
              </div>
            </div>

            {/* LEFT (Clipped Overlay Layer): Legacy / Broken Site */}
            <div
              className="absolute inset-0 overflow-hidden bg-white"
              style={{ clipPath: `inset(0 ${100 - splitPercent}% 0 0)` }}
            >
              <div className="flex h-full flex-col justify-between bg-white text-[#1E202B]">
                {/* Broken Browser Warning Bar */}
                <div className="flex items-center justify-between border-b border-[#FCA5A5] bg-[#FEF2F2] px-6 py-3.5 text-[#B91C1C]">
                  <div className="flex items-center gap-2 font-mono text-[12px] font-medium">
                    <span>! Not Secure</span>
                    <span className="hidden sm:inline">· SSL Certificate Expired</span>
                  </div>
                  <span className="font-mono text-[11.5px]">6.4s Load</span>
                </div>

                {/* Cramped Unstyled Legacy Layout */}
                <div className="mx-auto w-full max-w-2xl px-6 py-6 font-mono">
                  <div className="border-2 border-dashed border-[#CBD5E1] p-5">
                    <p className="text-[11px] uppercase text-[#B91C1C]">
                      [Broken Image · IMG_2016.jpg failed to load]
                    </p>
                    <h4 className="mt-3 text-[20px] font-bold tracking-normal text-[#1E202B]">
                      WELCOME TO OUR WEBSITE
                    </h4>
                    <p className="mt-2 text-[11.5px] leading-tight text-[#5A5E73]">
                      Menu.pdf (14.2 MB download) · Call 011-XXX-XXXX · Best viewed in 1024x768 desktop resolution. Mobile layout not supported.
                    </p>
                    <div className="mt-4 inline-block border border-[#1E202B] px-3 py-1 text-[11px] underline">
                      Click here for PDF
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#ECEEF4] px-6 py-4">
                  <span className="rounded-full border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-1.5 font-mono text-[11.5px] text-[#B91C1C]">
                    Before · Outdated / Broken
                  </span>
                  <span className="font-mono text-[11.5px] text-[#5A5E73]">
                    High Bounce Rate
                  </span>
                </div>
              </div>
            </div>

            {/* Vertical Draggable Divider Handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Before and after comparison slider"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={splitPercent}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") setSplitPercent((p) => Math.max(8, p - 5));
                if (e.key === "ArrowRight") setSplitPercent((p) => Math.min(92, p + 5));
              }}
              className="absolute inset-y-0 z-20 w-0.5 bg-[#5266EB]"
              style={{ left: `${splitPercent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#5266EB] text-white shadow-[0_8px_24px_rgba(24,28,50,0.3)]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M5.5 4.5L2.5 8L5.5 11.5M10.5 4.5L13.5 8L10.5 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
