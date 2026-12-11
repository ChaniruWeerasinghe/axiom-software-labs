"use client";

import { useEffect, useRef, useState } from "react";

interface UseInViewOptions {
  threshold?: number;
  rootMargin?: string;
  initialInView?: boolean;
}

/**
 * Tracks whether a specific element is visibly inside the viewport
 * (accounting for the top sticky navbar) and re-triggers on re-entry.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>({
  threshold = 0.12,
  rootMargin = "-64px 0px -32px 0px",
  initialInView = false,
}: UseInViewOptions = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState<boolean>(initialInView);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;

    try {
      if (typeof IntersectionObserver === "undefined") {
        const rafId = requestAnimationFrame(() => setInView(true));
        return () => cancelAnimationFrame(rafId);
      }

      const observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            setInView(entry.isIntersecting);
          }
        },
        { threshold, rootMargin }
      );

      observer.observe(node);
      return () => observer.disconnect();
    } catch {
      const rafId = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(rafId);
    }
  }, [rootMargin, threshold]);

  return { ref, inView };
}
