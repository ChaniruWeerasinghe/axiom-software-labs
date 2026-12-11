"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

interface BackdropSlide {
  src: string;
  alt: string;
}

const SLIDES: BackdropSlide[] = [
  {
    src: "/images/hero-landscape.jpg",
    alt: "Minimalist oak studio desk overlooking a misty evergreen mountain valley at twilight",
  },
  {
    src: "/images/hero-future.jpg",
    alt: "Developer pointing toward const future = build(); in the twilight sky",
  },
];

const COLS = 14;
const ROWS = 8;
const HOLD_DURATION_MS = 5000;
const STAGGER_SPREAD_MS = 1050;
const CELL_FADE_MS = 400;
const TOTAL_TRANSITION_MS = STAGGER_SPREAD_MS + CELL_FADE_MS + 60;

function drawObjectCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number,
  alignBottom = false
) {
  const iw = img.naturalWidth || 1;
  const ih = img.naturalHeight || 1;
  const scale = Math.max(width / iw, height / ih);
  const drawW = iw * scale;
  const drawH = ih * scale;
  const offsetX = (width - drawW) / 2;
  const offsetY = alignBottom ? height - drawH : (height - drawH) / 2;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

/**
 * Alternates between Hero background images using an on-the-spot grid dissolve:
 * scattered grid cells turn transparent in place to reveal the next background
 * image sitting directly underneath (no colored overlay boxes).
 */
export function PixelWaveBackdrop({
  onSlideChange,
}: {
  onSlideChange?: (index: number) => void;
}) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedImagesRef = useRef<Record<string, HTMLImageElement>>({});
  const activeIndexRef = useRef<number>(0);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    // Preload all hero slide images for instant, zero-flash canvas snapshots
    SLIDES.forEach((slide) => {
      const img = new window.Image();
      img.src = slide.src;
      img.onload = () => {
        loadedImagesRef.current[slide.src] = img;
      };
    });
  }, []);

  useEffect(() => {
    // On mobile (< 768px), keep only the 1st landscape image with no slide switching
    if (typeof window !== "undefined" && window.innerWidth < 768) {
      return undefined;
    }

    let rafId = 0;
    let finishTimer: ReturnType<typeof setTimeout> | null = null;

    const runGridDissolve = () => {
      const container = containerRef.current;
      const canvas = canvasRef.current;
      if (!container || !canvas) return;

      const currentIdx = activeIndexRef.current;
      const nextIdx = (currentIdx + 1) % SLIDES.length;
      const currentImg = loadedImagesRef.current[SLIDES[currentIdx].src];
      const nextImg = loadedImagesRef.current[SLIDES[nextIdx].src];

      // Wait until both images are loaded in memory
      if (!currentImg || !nextImg) return;

      const width = Math.max(1, container.offsetWidth);
      const height = Math.max(1, container.offsetHeight);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      // Snapshot the current image at exact object-cover dimensions
      const offscreen = document.createElement("canvas");
      offscreen.width = width;
      offscreen.height = height;
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;
      drawObjectCover(offCtx, currentImg, width, height, currentIdx === 1);

      // Draw full opaque current image first before swapping base <Image> underneath
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      ctx.drawImage(offscreen, 0, 0, width, height);

      // Swap underlying <Image> to the next slide (hidden under canvas snapshot)
      setIsTransitioning(true);
      setActiveIndex(nextIdx);
      onSlideChange?.(nextIdx);

      // Assign randomized on-the-spot delays for every grid cell
      const totalCells = COLS * ROWS;
      const delays = Array.from({ length: totalCells }, () =>
        Math.random() * STAGGER_SPREAD_MS
      );

      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, width, height);

        const cellW = width / COLS;
        const cellH = height / ROWS;

        for (let row = 0; row < ROWS; row++) {
          for (let col = 0; col < COLS; col++) {
            const idx = row * COLS + col;
            const localElapsed = elapsed - delays[idx];

            let alpha = 1;
            if (localElapsed > 0) {
              const t = Math.min(1, localElapsed / CELL_FADE_MS);
              alpha = 1 - t;
            }

            if (alpha > 0.01) {
              const x = Math.floor(col * cellW);
              const y = Math.floor(row * cellH);
              const nextX = Math.floor((col + 1) * cellW);
              const nextY = Math.floor((row + 1) * cellH);
              const w = nextX - x;
              const h = nextY - y;

              ctx.globalAlpha = alpha;
              ctx.drawImage(offscreen, x, y, w, h, x, y, w, h);
            }
          }
        }

        ctx.globalAlpha = 1;

        if (elapsed < TOTAL_TRANSITION_MS) {
          rafId = requestAnimationFrame(tick);
        } else {
          ctx.clearRect(0, 0, width, height);
          setIsTransitioning(false);
        }
      };

      rafId = requestAnimationFrame(tick);

      finishTimer = setTimeout(() => {
        setIsTransitioning(false);
      }, TOTAL_TRANSITION_MS + 50);
    };

    const cycleInterval = setInterval(runGridDissolve, HOLD_DURATION_MS);

    return () => {
      clearInterval(cycleInterval);
      if (rafId) cancelAnimationFrame(rafId);
      if (finishTimer) clearTimeout(finishTimer);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="animate-axiom-backdrop-settle relative h-full w-full"
    >
      {/* Keep all slide <Image> layers mounted and pre-decoded to prevent swap flicker */}
      {SLIDES.map((slide, idx) => (
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.alt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className={`object-cover ${
            idx === 1 ? "object-bottom" : "object-center"
          } ${
            idx === activeIndex ? "z-[1] opacity-100" : "z-0 opacity-0"
          }`}
        />
      ))}

      {/* Pixel Grid Dissolve Canvas (cells turn transparent in place to reveal underlying image) */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-10 h-full w-full ${
          isTransitioning ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
