"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useToast } from "@/components/ui/Toast";
import { SITE_CONFIG } from "@/config/site";

/**
 * Top announcement strip fixed at the very top: crisp white over the Hero,
 * transitioning to dark charcoal (#1E202B) once scrolled into the light sections.
 */
export function AnnouncementBar() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

  const updateBarTone = useCallback(() => {
    try {
      const heroEl = document.getElementById("hero-section");
      const servicesEl = document.getElementById("services");
      const heroRect = heroEl?.getBoundingClientRect();
      const servicesRect = servicesEl?.getBoundingClientRect();
      const passedHero =
        window.scrollY > 150 &&
        ((heroRect ? heroRect.bottom <= 64 : false) ||
          (servicesRect ? servicesRect.top <= 64 : false));
      setIsDarkMode(passedHero);
    } catch {
      // Safe fallback
    }
  }, []);

  useLenis(() => {
    updateBarTone();
  });

  useEffect(() => {
    const rafId = requestAnimationFrame(updateBarTone);
    window.addEventListener("scroll", updateBarTone, { passive: true });
    window.addEventListener("pageshow", updateBarTone);
    window.addEventListener("load", updateBarTone);
    window.addEventListener("resize", updateBarTone);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateBarTone);
      window.removeEventListener("pageshow", updateBarTone);
      window.removeEventListener("load", updateBarTone);
      window.removeEventListener("resize", updateBarTone);
    };
  }, [updateBarTone]);

  const handleAnnouncementClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    try {
      e.preventDefault();
      const target = document.querySelector<HTMLElement>(
        SITE_CONFIG.announcement.href
      );
      if (target) {
        scrollToTarget(target, { offset: -72 });
      } else {
        showToast({
          title: "Starter packages coming next",
          message:
            "Our full services and starter pricing section will be added in the next step.",
          variant: "info",
        });
      }
    } catch {
      // Safe fallback
    }
  };

  return (
    <div
      className={`fixed inset-x-0 top-0 z-50 w-full border-b px-4 py-2.5 transition-colors duration-250 ${
        isDarkMode
          ? "border-[#1E202B] bg-[#1E202B]"
          : "border-[#ECEEF4] bg-white"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-center">
        <a
          href={SITE_CONFIG.announcement.href}
          onClick={handleAnnouncementClick}
          className={`group inline-flex items-center gap-2 text-center text-[12.5px] font-normal tracking-[-0.01em] transition-colors sm:text-[13px] ${
            isDarkMode
              ? "text-white/95 hover:text-[#B8DEC9]"
              : "text-[#1E202B] hover:text-[#347455]"
          }`}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className={`shrink-0 transition-colors ${
              isDarkMode
                ? "text-white/95 group-hover:text-[#B8DEC9]"
                : "text-[#1E202B] group-hover:text-[#347455]"
            }`}
          >
            <path
              d="M8 2.5V12.5M4.2 4.2L8 12.5M11.8 4.2L8 12.5M2.2 8.2L8 12.5M13.8 8.2L8 12.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          {/* Mobile: single-line right-to-left marquee */}
          <span className="block max-w-[calc(100vw-5.5rem)] overflow-hidden whitespace-nowrap sm:hidden">
            <span className="animate-axiom-marquee-rtl inline-flex w-max gap-8">
              <span>
                <span className="font-medium">{SITE_CONFIG.announcement.highlight}</span>{" "}
                — {SITE_CONFIG.announcement.text}
              </span>
              <span>
                <span className="font-medium">{SITE_CONFIG.announcement.highlight}</span>{" "}
                — {SITE_CONFIG.announcement.text}
              </span>
            </span>
          </span>
          {/* Desktop: static centered text */}
          <span className="hidden sm:inline">
            <span className="font-medium">{SITE_CONFIG.announcement.highlight}</span>{" "}
            — {SITE_CONFIG.announcement.text}
          </span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
          >
            &rarr;
          </span>
        </a>
      </div>
    </div>
  );
}
