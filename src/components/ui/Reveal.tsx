"use client";

import React, { useEffect, useRef, useState } from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "scale" | "none";

interface RevealProps {
  children: React.ReactNode;
  direction?: RevealDirection;
  delayMs?: number;
  durationMs?: number;
  distancePx?: number;
  className?: string;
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
      return `translate3d(0, ${Math.round(distancePx * 0.6)}px, 0) scale(0.96)`;
    default:
      return "translate3d(0, 0, 0)";
  }
}

/**
 * GPU-composited scroll-alignment reveal primitive that smoothly aligns elements
 * into place whenever a section enters or re-enters the viewport.
 */
export function Reveal({
  children,
  direction = "up",
  delayMs = 0,
  durationMs = 1100,
  distancePx = 24,
  className = "",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    try {
      if (typeof IntersectionObserver === "undefined") {
        const rafId = requestAnimationFrame(() => setIsVisible(true));
        return () => cancelAnimationFrame(rafId);
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setIsVisible(entry.isIntersecting);
          }
        },
        {
          threshold: 0.12,
          rootMargin: "-64px 0px -32px 0px",
        }
      );

      observer.observe(node);
      return () => observer.disconnect();
    } catch {
      const rafId = requestAnimationFrame(() => setIsVisible(true));
      return () => cancelAnimationFrame(rafId);
    }
  }, []);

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
        transitionProperty: "opacity, transform",
        transitionDuration: isVisible ? `${durationMs}ms` : "250ms",
        transitionTimingFunction: "cubic-bezier(0.19, 1, 0.22, 1)",
        transitionDelay: isVisible ? `${delayMs}ms` : "0ms",
        willChange: isVisible ? "auto" : "opacity, transform",
      }}
    >
      {children}
    </div>
  );
}
