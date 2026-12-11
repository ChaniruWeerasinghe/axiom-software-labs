"use client";

import Image from "next/image";
import React, { useEffect, useRef } from "react";
import { Reveal } from "@/components/ui/Reveal";

const AUTO_STOPS = [0, 100] as const;
const AUTO_INTERVAL_MS = 3400;

/**
 * Before/After comparison panel contrasting a realistic dated 2015 local business
 * website with an Axiom modern build. Smoothly glides left/right and pauses,
 * while also supporting manual pointer dragging.
 */
export function BeforeAfterSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const dividerRef = useRef<HTMLDivElement>(null);
  const stopIndexRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);

  const applyPosition = (pct: number, instant = false) => {
    const clamped = Math.max(0, Math.min(100, pct));
    const dur = instant ? "0ms" : "1300ms";
    if (overlayRef.current) {
      overlayRef.current.style.transitionDuration = dur;
      overlayRef.current.style.clipPath = `inset(0 ${100 - clamped}% 0 0)`;
    }
    if (lineRef.current) {
      lineRef.current.style.transitionDuration = dur;
      lineRef.current.style.left = `${clamped}%`;
    }
    if (dividerRef.current) {
      dividerRef.current.style.transitionDuration = dur;
      dividerRef.current.style.left = `${clamped}%`;
    }
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      if (isDraggingRef.current) return;
      try {
        stopIndexRef.current = (stopIndexRef.current + 1) % AUTO_STOPS.length;
        applyPosition(AUTO_STOPS[stopIndexRef.current], false);
      } catch {
        // Safe fallback
      }
    }, AUTO_INTERVAL_MS);

    return () => clearInterval(intervalId);
  }, []);

  const updateFromPointer = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    applyPosition(pct, true);
  };

  return (
    <section
      aria-labelledby="before-after-heading"
      className="border-t border-[#ECEEF4] bg-white"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <Reveal direction="up" distancePx={18}>
          <div className="max-w-2xl">
            <h2
              id="before-after-heading"
              className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
            >
              See the difference at a glance
            </h2>
            <p className="mt-3 text-[16px] leading-[1.6] text-[#4A4E63]">
              Watch a typical dated, non-mobile local business website transition into a modern Axiom Software Labs build.
            </p>
          </div>
        </Reveal>

        <Reveal direction="scale" distancePx={18} delayMs={90}>
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              isDraggingRef.current = true;
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromPointer(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isDraggingRef.current) return;
              updateFromPointer(e.clientX);
            }}
            onPointerUp={() => {
              isDraggingRef.current = false;
            }}
            onPointerCancel={() => {
              isDraggingRef.current = false;
            }}
            className="relative mt-10 h-[520px] w-full cursor-ew-resize select-none rounded-[28px] border border-[#E6E8F0] bg-white shadow-[0_24px_64px_-16px_rgba(24,28,50,0.12)] touch-none sm:h-[580px] lg:h-[640px]"
          >
            {/* Clipped Inner Wrapper for Before/After Layers (so divider handle is never clipped) */}
            <div className="relative h-full w-full overflow-hidden rounded-[27px]">
            {/* BASE LAYER (z-0): Modern Axiom Build */}
            <div className="absolute inset-0 z-0 flex flex-col justify-between bg-[#1D2330] text-white">
              <Image
                src="/images/hero-landscape.jpg"
                alt="Modern Axiom luxury business website preview"
                fill
                sizes="(max-width: 1260px) 100vw, 1260px"
                className="object-cover opacity-85"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-b from-[#1A2030]/55 via-[#1E2436]/25 to-[#141720]/70"
              />

              {/* Sleek Editorial Navbar */}
              <div className="relative z-10 flex items-center justify-between border-b border-white/15 px-6 py-4 sm:px-10">
                <span className="text-[12px] font-semibold tracking-[0.2em] text-white">
                  OCEAN TERRACE
                </span>
                <div className="hidden items-center gap-6 text-[13px] text-white/85 md:flex">
                  <span>Menu</span>
                  <span>Private Dining</span>
                  <span>Location</span>
                </div>
                <span className="rounded-full bg-[#347455] px-4 py-1.5 text-[12.5px] font-medium text-white shadow-[0_4px_14px_rgba(52,116,85,0.4)]">
                  Book Table
                </span>
              </div>

              {/* Centered Luxury Hero */}
              <div className="relative z-10 mx-auto max-w-2xl px-6 text-center">
                <span className="inline-flex items-center rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-[11.5px] text-white/90 backdrop-blur-md">
                  Marine Drive · Colombo 03
                </span>
                <h3 className="mt-4 text-[2rem] font-normal leading-[1.1] tracking-[-0.025em] sm:text-[3rem]">
                  Coastal dining, effortlessly booked
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-[14.5px] leading-relaxed text-white/85 sm:text-[16px]">
                  Instant mobile menu, live table availability, and sub-second page loads on every connection.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                  <span className="rounded-full bg-[#347455] px-5 py-2.5 text-[13px] font-medium text-white">
                    Reserve Tonight
                  </span>
                  <span className="rounded-full border border-white/30 bg-white/15 px-5 py-2.5 text-[13px] font-medium text-white backdrop-blur-md">
                    Explore Menu
                  </span>
                </div>
              </div>

              {/* Bottom Status & Live Strip */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-6 py-5 sm:px-10">
                <span className="rounded-full border border-white/20 bg-[#161822]/80 px-3.5 py-1.5 font-mono text-[11.5px] text-white/90 backdrop-blur-md">
                  7:30 PM Available · 4.9 ★
                </span>
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full border border-white/20 bg-[#161822]/80 px-3.5 py-1.5 font-mono text-[11.5px] text-[#86EFAC] backdrop-blur-md">
                    HTTPS Active · 0.4s LCP
                  </span>
                  <span className="rounded-full border border-white/20 bg-[#161822]/80 px-3.5 py-1.5 font-mono text-[11.5px] text-white/90 backdrop-blur-md">
                    After · Axiom Build
                  </span>
                </div>
              </div>
            </div>

            {/* CLIPPED OVERLAY LAYER (z-10, solid opaque bg-white): Realistic Dated 2015 Template */}
            <div
              ref={overlayRef}
              className="absolute inset-0 z-10 overflow-hidden bg-white transition-[clip-path] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ clipPath: "inset(0 50% 0 0)" }}
            >
              <div className="flex h-full flex-col justify-between bg-white text-[#1E202B]">
                {/* Dated Top Info Bar + Standard Nav */}
                <div>
                  <div className="flex items-center justify-between bg-[#1E3A5F] px-6 py-2 text-[11.5px] text-white/90 sm:px-10">
                    <span>Open Daily: 11:00 AM - 10:30 PM</span>
                    <span className="hidden sm:inline">Call: 011-234-5678 · Colombo 03</span>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-white px-6 py-3.5 sm:px-10">
                    <span className="text-[16px] font-bold tracking-tight text-[#1E3A5F]">
                      Ocean Terrace
                    </span>
                    <div className="hidden gap-5 text-[12.5px] font-medium text-[#475569] md:flex">
                      <span className="font-semibold text-[#2563EB]">Home</span>
                      <span>About</span>
                      <span>Menu</span>
                      <span>Gallery</span>
                      <span>Contact Us</span>
                    </div>
                  </div>
                </div>

                {/* Generic 2015 Boxed Photo Hero */}
                <div className="mx-auto w-full max-w-5xl px-6 py-4 sm:px-10">
                  <div className="relative overflow-hidden rounded-md bg-[#1E293B] px-6 py-10 text-center text-white sm:py-12">
                    <Image
                      src="/images/hero-landscape.jpg"
                      alt="Standard 2015 restaurant website banner"
                      fill
                      sizes="(max-width: 1260px) 100vw, 1260px"
                      className="object-cover opacity-35"
                    />
                    <div className="relative z-10">
                      <h4 className="text-[22px] font-bold tracking-tight sm:text-[28px]">
                        Welcome to Ocean Terrace
                      </h4>
                      <p className="mx-auto mt-2 max-w-md text-[13px] text-white/85 sm:text-[14px]">
                        Authentic Sri Lankan &amp; Continental Cuisine in the heart of Colombo 03.
                      </p>
                      <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                        <span className="rounded bg-[#2563EB] px-4 py-2 text-[12.5px] font-semibold text-white">
                          View Our Menu
                        </span>
                        <span className="rounded border border-white/60 px-4 py-2 text-[12.5px] font-semibold text-white">
                          Contact Us
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Standard 3-Column Feature Strip */}
                  <div className="mt-4 hidden grid-cols-3 gap-3.5 sm:grid">
                    <div className="rounded border border-[#E2E8F0] bg-white p-3.5 text-center">
                      <p className="text-[12.5px] font-bold text-[#1E3A5F]">Fresh Ingredients</p>
                      <p className="mt-1 text-[11.5px] text-[#64748B]">Locally sourced daily</p>
                    </div>
                    <div className="rounded border border-[#E2E8F0] bg-white p-3.5 text-center">
                      <p className="text-[12.5px] font-bold text-[#1E3A5F]">Family Dining</p>
                      <p className="mt-1 text-[11.5px] text-[#64748B]">Spacious indoor seating</p>
                    </div>
                    <div className="rounded border border-[#E2E8F0] bg-white p-3.5 text-center">
                      <p className="text-[12.5px] font-bold text-[#1E3A5F]">Central Location</p>
                      <p className="mt-1 text-[11.5px] text-[#64748B]">Marine Drive, Colombo</p>
                    </div>
                  </div>
                </div>

                {/* Bottom Dated Strip */}
                <div className="flex items-center justify-between border-t border-[#E2E8F0] bg-white px-6 py-4 sm:px-10">
                  <span className="rounded-full border border-[#CBD5E1] bg-white px-3.5 py-1 font-mono text-[11.5px] text-[#475569]">
                    Before · 2015 Template
                  </span>
                  <span className="hidden text-[11.5px] text-[#64748B] sm:inline">
                    © 2015 Ocean Terrace. All rights reserved.
                  </span>
                </div>
              </div>
            </div>

            {/* Clipped Vertical Divider Line (stays inside rounded corners) */}
            <div
              ref={lineRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-0.5 bg-[#347455] transition-[left] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: "50%" }}
            />
            </div>

            {/* Unclipped Circle Handle (sits on top of borders) */}
            <div
              ref={dividerRef}
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2 transition-[left] duration-[160ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: "50%" }}
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#347455] text-white shadow-[0_8px_24px_rgba(24,28,50,0.3)]">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path
                    d="M5.5 4.5L2.5 8L5.5 11.5M10.5 4.5L13.5 8L10.5 11.5"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
            </div>
          </div>
        </Reveal>
        <div className="mt-8 flex justify-end font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E73]">
          <span>02 / 07</span>
        </div>
      </div>
    </section>
  );
}
