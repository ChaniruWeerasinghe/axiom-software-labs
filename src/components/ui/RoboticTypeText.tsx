"use client";

import React, { useEffect, useState } from "react";

interface RoboticTypeTextProps {
  text: string;
  active?: boolean;
  delayMs?: number;
  speedMs?: number;
  showCursor?: boolean;
  className?: string;
}

/**
 * Types text character-by-character in a crisp robotic cadence whenever `active`
 * becomes true or `text` changes. Renders an invisible full-text spacer so
 * container height never shifts while typing.
 */
export function RoboticTypeText({
  text,
  active = true,
  delayMs = 0,
  speedMs = 24,
  showCursor = true,
  className = "",
}: RoboticTypeTextProps) {
  const [visibleCount, setVisibleCount] = useState<number>(0);

  useEffect(() => {
    if (!active) {
      const resetRaf = requestAnimationFrame(() => setVisibleCount(0));
      return () => cancelAnimationFrame(resetRaf);
    }

    let intervalId: ReturnType<typeof setInterval> | null = null;
    const resetRaf = requestAnimationFrame(() => setVisibleCount(0));

    const startTimer = setTimeout(() => {
      let count = 0;
      intervalId = setInterval(() => {
        count += 1;
        setVisibleCount(count);
        if (count >= text.length && intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }, speedMs);
    }, delayMs);

    return () => {
      cancelAnimationFrame(resetRaf);
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [active, delayMs, speedMs, text]);

  const isTyping = active && visibleCount > 0 && visibleCount < text.length;

  return (
    <span className={`relative inline-block align-top ${className}`}>
      {/* Invisible full text reserves exact height & width to prevent layout shift */}
      <span aria-hidden="true" className="invisible select-none">
        {text}
      </span>
      <span className="absolute inset-0">
        {text.slice(0, visibleCount)}
        {showCursor && isTyping && (
          <span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[0.92em] w-[2px] translate-y-[0.12em] bg-current opacity-85"
          />
        )}
      </span>
    </span>
  );
}
