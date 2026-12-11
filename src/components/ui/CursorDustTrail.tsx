"use client";

import { useEffect, useRef } from "react";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

const VALLEY_PALETTE = [
  "#4E6F58", // Evergreen pine
  "#5E7094", // Mountain slate
  "#E6BA8B", // Horizon gold
  "#C88E5B", // Warm amber
] as const;

/**
 * Lightweight GPU-friendly canvas overlay that spawns tiny Valley Gold dust
 * pixels behind the custom cursor's droplet trail as the mouse moves.
 */
export function CursorDustTrail() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      try {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(width * dpr);
        canvas.height = Math.floor(height * dpr);
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      } catch {
        // Safe fallback
      }
    };

    resize();

    const particles: DustParticle[] = [];
    let rafId = 0;
    let isRunning = false;
    let lastSpawnX = -999;
    let lastSpawnY = -999;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.012; // gentle lingering gravity drift
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        const s = p.size * (0.55 + 0.45 * p.alpha);
        ctx.fillRect(p.x - s / 2, p.y - s / 2, s, s);
      }

      ctx.globalAlpha = 1;

      if (particles.length > 0) {
        rafId = requestAnimationFrame(render);
      } else {
        isRunning = false;
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!isRunning) {
        isRunning = true;
        rafId = requestAnimationFrame(render);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;

      const dx = e.clientX - lastSpawnX;
      const dy = e.clientY - lastSpawnY;
      if (dx * dx + dy * dy < 36) return; // Spawn every >= 6px of movement

      lastSpawnX = e.clientX;
      lastSpawnY = e.clientY;

      const count = 2;
      for (let i = 0; i < count; i++) {
        if (particles.length >= 64) {
          particles.shift();
        }
        particles.push({
          // Offset slightly toward the lower-right droplet tail of the 32x32 cursor
          x: e.clientX + 12 + (Math.random() - 0.5) * 8,
          y: e.clientY + 14 + (Math.random() - 0.5) * 8,
          vx: (Math.random() - 0.5) * 0.65,
          vy: (Math.random() - 0.2) * 0.65,
          size: 2.2 + Math.random() * 2.2,
          alpha: 0.85,
          decay: 0.0085 + Math.random() * 0.005,
          color:
            VALLEY_PALETTE[Math.floor(Math.random() * VALLEY_PALETTE.length)],
        });
      }

      startLoop();
    };

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50"
    />
  );
}
