"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Interactive draggable Before/After comparison slider contrasting
 * a broken legacy local business website with an Axiom modern build.
 * Gently glides left and right when idle; pauses immediately on hover, drag, or focus.
 */
export function BeforeAfterSection() {
  const [splitPercent, setSplitPercent] = useState<number>(50);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [isHovering, setIsHovering] = useState<boolean>(false);
  const [isQuickJumping, setIsQuickJumping] = useState<boolean>(false);

  const frameRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);

  const currentSplitRef = useRef<number>(50);
  const phaseRef = useRef<number>(0);
  const manualPauseUntilRef = useRef<number>(0);
  const quickJumpTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const applySplitToDom = useCallback((percent: number) => {
    currentSplitRef.current = percent;
    if (overlayRef.current) {
      overlayRef.current.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
    }
    if (handleRef.current) {
      handleRef.current.style.left = `${percent}%`;
      handleRef.current.setAttribute("aria-valuenow", `${Math.round(percent)}`);
    }
  }, []);

  const GLIDE_AMPLITUDE = 28;
  const GLIDE_CYCLE_SECONDS = 10.5;

  const syncPhaseFromPercent = useCallback((percent: number) => {
    const normalized = Math.max(
      -1,
      Math.min(1, (percent - 50) / GLIDE_AMPLITUDE)
    );
    phaseRef.current = Math.asin(normalized);
  }, []);

  useEffect(() => {
    if (isHovering || isDragging) return undefined;

    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (now >= manualPauseUntilRef.current) {
        // Calm ~10.5s full cycle oscillating smoothly between 22% and 78%
        phaseRef.current += dt * ((Math.PI * 2) / GLIDE_CYCLE_SECONDS);
        const nextPercent = 50 + GLIDE_AMPLITUDE * Math.sin(phaseRef.current);
        applySplitToDom(nextPercent);
      }

      rafId = requestAnimationFrame(animate);
    };

    syncPhaseFromPercent(currentSplitRef.current);
    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [applySplitToDom, isDragging, isHovering, syncPhaseFromPercent]);

  const updateSplitFromClientX = (clientX: number) => {
    try {
      const rect = frameRef.current?.getBoundingClientRect();
      if (!rect || rect.width <= 0) return;
      const raw = ((clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(8, Math.min(92, Math.round(raw * 10) / 10));
      applySplitToDom(clamped);
      syncPhaseFromPercent(clamped);
      setSplitPercent(clamped);
    } catch {
      // Safe fallback
    }
  };

  const handleQuickJump = (targetPercent: number) => {
    try {
      manualPauseUntilRef.current = performance.now() + 2600;
      if (quickJumpTimerRef.current) {
        clearTimeout(quickJumpTimerRef.current);
      }
      setIsQuickJumping(true);
      quickJumpTimerRef.current = setTimeout(() => {
        setIsQuickJumping(false);
      }, 320);
      applySplitToDom(targetPercent);
      syncPhaseFromPercent(targetPercent);
      setSplitPercent(targetPercent);
    } catch {
      // Safe fallback
    }
  };

  useEffect(() => {
    return () => {
      if (quickJumpTimerRef.current) {
        clearTimeout(quickJumpTimerRef.current);
      }
    };
  }, []);

  return (
    <section
      aria-labelledby="before-after-heading"
      className="border-t border-[#ECEEF4] bg-white"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <Reveal direction="up" distancePx={18}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2
                id="before-after-heading"
                className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
              >
                See the difference in one drag
              </h2>
              <p className="mt-3 text-[16px] leading-[1.6] text-[#4A4E63]">
                Hover to pause or drag the divider to compare a typical broken local business site against a modern Axiom Software Labs build.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => handleQuickJump(88)}
                className="cursor-pointer rounded-full border border-[#E6E8F0] bg-white px-4 py-2 text-[13px] font-medium text-[#4A4E63] transition-colors hover:border-[#5266EB] hover:text-[#5266EB]"
              >
                View Before
              </button>
              <button
                type="button"
                onClick={() => handleQuickJump(12)}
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
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse") {
                setIsHovering(true);
                setSplitPercent(currentSplitRef.current);
              }
            }}
            onPointerLeave={() => {
              setIsHovering(false);
              setIsDragging(false);
              syncPhaseFromPercent(currentSplitRef.current);
            }}
            onPointerDown={(e) => {
              setIsDragging(true);
              if (e.pointerType === "mouse") {
                setIsHovering(true);
              }
              updateSplitFromClientX(e.clientX);
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (isDragging) {
                updateSplitFromClientX(e.clientX);
              }
            }}
            onPointerUp={(e) => {
              setIsDragging(false);
              if (e.pointerType !== "mouse") {
                setIsHovering(false);
              }
            }}
            onPointerCancel={() => {
              setIsDragging(false);
              setIsHovering(false);
            }}
            className="relative mt-10 h-[430px] w-full cursor-ew-resize select-none overflow-hidden rounded-[28px] border border-[#E6E8F0] bg-white shadow-[0_24px_64px_-16px_rgba(24,28,50,0.12)] touch-pan-y sm:h-[460px]"
          >
            {/* BASE LAYER (z-0): Modern Axiom Build */}
            <div className="absolute inset-0 z-0 flex flex-col justify-between bg-[#1D2330] text-white">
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
              <div className="relative z-10 flex items-center justify-end gap-2.5 px-6 py-4">
                <span className="rounded-full border border-white/20 bg-[#161822]/80 px-3.5 py-1.5 font-mono text-[11.5px] text-[#86EFAC] backdrop-blur-md">
                  HTTPS Active · 0.4s LCP
                </span>
                <span className="rounded-full border border-white/20 bg-[#161822]/80 px-3.5 py-1.5 font-mono text-[11.5px] text-white/90 backdrop-blur-md">
                  After · Axiom Build
                </span>
              </div>
            </div>

            {/* CLIPPED OVERLAY LAYER (z-10, solid opaque bg-white): Legacy / Broken Site */}
            <div
              ref={overlayRef}
              className={`absolute inset-0 z-10 overflow-hidden bg-white ${
                isQuickJumping
                  ? "transition-[clip-path] duration-300 ease-out"
                  : "transition-none"
              }`}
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
                  <div className="border-2 border-dashed border-[#CBD5E1] bg-white p-5 sm:p-6">
                    <p className="text-[11px] uppercase text-[#B91C1C]">
                      [Broken Image · IMG_2016.jpg failed to load]
                    </p>
                    <h4 className="mt-3 text-[19px] font-bold tracking-normal text-[#1E202B] sm:text-[20px]">
                      WELCOME TO OUR WEBSITE
                    </h4>
                    <p className="mt-2 text-[11.5px] leading-relaxed text-[#5A5E73]">
                      Menu.pdf (14.2 MB download) · Call 011-XXX-XXXX · Best viewed in 1024x768 desktop resolution. Mobile layout not supported.
                    </p>
                    <div className="mt-4 inline-block border border-[#1E202B] px-3 py-1 text-[11px] underline">
                      Click here for PDF
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#ECEEF4] bg-white px-6 py-4">
                  <span className="rounded-full border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-1.5 font-mono text-[11.5px] text-[#B91C1C]">
                    Before · Outdated / Broken
                  </span>
                  <span className="font-mono text-[11.5px] text-[#5A5E73]">
                    High Bounce Rate
                  </span>
                </div>
              </div>
            </div>

            {/* DRAGGABLE DIVIDER HANDLE (z-20) */}
            <div
              ref={handleRef}
              role="slider"
              tabIndex={0}
              aria-label="Before and after comparison slider"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={Math.round(splitPercent)}
              onFocus={() => setIsHovering(true)}
              onBlur={() => setIsHovering(false)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  handleQuickJump(Math.max(8, currentSplitRef.current - 5));
                }
                if (e.key === "ArrowRight") {
                  handleQuickJump(Math.min(92, currentSplitRef.current + 5));
                }
              }}
              className={`absolute inset-y-0 z-20 w-0.5 bg-[#5266EB] ${
                isQuickJumping
                  ? "transition-[left] duration-300 ease-out"
                  : "transition-none"
              }`}
              style={{ left: `${splitPercent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#5266EB] text-white shadow-[0_8px_24px_rgba(24,28,50,0.3)] transition-transform hover:scale-105">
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
