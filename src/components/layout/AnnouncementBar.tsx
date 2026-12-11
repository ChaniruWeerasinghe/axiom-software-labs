"use client";

import React from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useToast } from "@/components/ui/Toast";
import { SITE_CONFIG } from "@/config/site";

/**
 * Top white announcement strip matching the clean editorial header style.
 */
export function AnnouncementBar() {
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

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
    <div className="w-full border-b border-[#ECEEF4] bg-white px-4 py-2.5">
      <div className="mx-auto flex max-w-7xl items-center justify-center">
        <a
          href={SITE_CONFIG.announcement.href}
          onClick={handleAnnouncementClick}
          className="group inline-flex items-center gap-2 text-center text-[12.5px] font-normal tracking-[-0.01em] text-[#1E202B] transition-colors hover:text-[#5266EB] sm:text-[13px]"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="shrink-0 text-[#1E202B] transition-colors group-hover:text-[#5266EB]"
          >
            <path
              d="M8 2.5V12.5M4.2 4.2L8 12.5M11.8 4.2L8 12.5M2.2 8.2L8 12.5M13.8 8.2L8 12.5"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
            />
          </svg>
          <span>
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
