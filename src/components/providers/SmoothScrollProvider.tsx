"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useSyncExternalStore,
} from "react";
import { ReactLenis, useLenis } from "lenis/react";

interface ScrollOptions {
  offset?: number;
  duration?: number;
  onComplete?: () => void;
}

interface SmoothScrollContextValue {
  scrollToTarget: (target: string | HTMLElement, options?: ScrollOptions) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue | null>(null);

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

/**
 * Displays a hairline botanical green top scroll-progress bar plus an initial load sweep
 * to replace browser scrollbars with clean spatial feedback.
 */
function ScrollProgressHairline() {
  const progressBarRef = useRef<HTMLDivElement>(null);

  useLenis(({ progress }) => {
    try {
      if (progressBarRef.current) {
        const clamped = Math.max(0, Math.min(1, progress || 0));
        progressBarRef.current.style.transform = `scaleX(${clamped})`;
        progressBarRef.current.style.opacity = clamped > 0.005 ? "1" : "0";
      }
    } catch {
      // Safe fallback
    }
  });

  return (
    <>
      {/* Initial non-blocking load sweep */}
      <div
        aria-hidden="true"
        className="animate-axiom-sweep pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-[#347455]"
      />
      {/* Live Lenis scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left bg-[#347455] opacity-0 transition-opacity duration-200"
          style={{ transform: "scaleX(0)" }}
        />
      </div>
    </>
  );
}

function SmoothScrollController({ children }: { children: React.ReactNode }) {
  const lenis = useLenis();

  const scrollToTarget = useCallback(
    (target: string | HTMLElement, options?: ScrollOptions) => {
      try {
        const offset = options?.offset ?? -72;
        const duration = options?.duration ?? 1.05;

        if (lenis) {
          lenis.scrollTo(target, {
            offset,
            duration,
            onComplete: options?.onComplete,
          });
          return;
        }

        const element =
          typeof target === "string"
            ? document.querySelector<HTMLElement>(target)
            : target;
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
          if (options?.onComplete) {
            setTimeout(options.onComplete, 400);
          }
        }
      } catch {
        // Safe fallback
      }
    },
    [lenis]
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollToTarget }}>
      <ScrollProgressHairline />
      {children}
    </SmoothScrollContext.Provider>
  );
}

/**
 * Root Lenis smooth scrolling provider respecting reduced-motion preferences.
 */
export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  if (prefersReducedMotion) {
    return (
      <SmoothScrollContext.Provider
        value={{
          scrollToTarget: (target, options) => {
            try {
              const el =
                typeof target === "string"
                  ? document.querySelector<HTMLElement>(target)
                  : target;
              el?.scrollIntoView({ behavior: "auto", block: "start" });
              options?.onComplete?.();
            } catch {
              // Safe fallback
            }
          },
        }}
      >
        {children}
      </SmoothScrollContext.Provider>
    );
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.085,
        duration: 1.15,
        smoothWheel: true,
        anchors: { offset: -72 },
      }}
    >
      <SmoothScrollController>{children}</SmoothScrollController>
    </ReactLenis>
  );
}

/**
 * Hook exposing Lenis-powered smooth section scrolling with native fallback.
 */
export function useSmoothScroll(): SmoothScrollContextValue {
  const ctx = useContext(SmoothScrollContext);
  if (!ctx) {
    return {
      scrollToTarget: (target, options) => {
        try {
          const el =
            typeof target === "string"
              ? document.querySelector<HTMLElement>(target)
              : target;
          el?.scrollIntoView({ behavior: "smooth", block: "start" });
          if (options?.onComplete) {
            setTimeout(options.onComplete, 400);
          }
        } catch {
          // Safe fallback
        }
      },
    };
  }
  return ctx;
}
