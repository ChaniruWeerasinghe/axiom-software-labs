"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "scale" | "none";

interface RevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  durationMs?: number;
  distancePx?: number;
  className?: string;
}

function subscribeReducedMotion(callback: () => void): () => void {
  try {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    mq.addEventListener("change", callback);
    return () => mq.removeEventListener("change", callback);
  } catch {
    return () => {};
  }
}

function getReducedMotionSnapshot(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

function getReducedMotionServerSnapshot(): boolean {
  return false;
}

function getHiddenTransform(
  direction: RevealDirection,
  distancePx: number
): string {
  switch (direction) {
    case "up":
      return `translate3d(0, ${distancePx}px, 0)`;
    case "down":
      return `translate3d(0, -${distancePx}px, 0)`;
    case "left":
      return `translate3d(${distancePx}px, 0, 0)`;
    case "right":
      return `translate3d(-${distancePx}px, 0, 0)`;
    case "scale":
      return `translate3d(0, ${Math.round(distancePx * 0.6)}px, 0) scale(0.97)`;
    default:
      return "translate3d(0, 0, 0)";
  }
}

/**
 * GPU-composited scroll-alignment reveal primitive that smoothly aligns elements
 * into their resting grid positions as sections enter the viewport.
 */
export function Reveal({
  children,
  direction = "up",
  delayMs = 0,
  durationMs = 700,
  distancePx = 22,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [hasIntersected, setHasIntersected] = useState(false);

  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const node = ref.current;
    if (!node) return undefined;

    try {
      if (typeof IntersectionObserver === "undefined") {
        const rafId = requestAnimationFrame(() => setHasIntersected(true));
        return () => cancelAnimationFrame(rafId);
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              setHasIntersected(true);
              observer.unobserve(entry.target);
            }
          }
        },
        {
          threshold: 0.12,
          rootMargin: "0px 0px -40px 0px",
        }
      );

      observer.observe(node);
      return () => observer.disconnect();
    } catch {
      const rafId = requestAnimationFrame(() => setHasIntersected(true));
      return () => cancelAnimationFrame(rafId);
    }
  }, [prefersReducedMotion]);

  const isVisible = prefersReducedMotion || hasIntersected;
  const transformValue = isVisible
    ? "translate3d(0, 0, 0) scale(1)"
    : getHiddenTransform(direction, distancePx);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: transformValue,
        transitionProperty: prefersReducedMotion ? "none" : "opacity, transform",
        transitionDuration: prefersReducedMotion ? "0ms" : `${durationMs}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
        transitionDelay: prefersReducedMotion ? "0ms" : `${delayMs}ms`,
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
