"use client";

import React, { useCallback, useSyncExternalStore } from "react";
import { useToast } from "@/components/ui/Toast";

const STORAGE_KEY = "axiom_cookie_consent_v1";
const CONSENT_EVENT = "axiom-cookie-consent-change";

function subscribeConsent(callback: () => void): () => void {
  try {
    window.addEventListener("storage", callback);
    window.addEventListener(CONSENT_EVENT, callback);
    return () => {
      window.removeEventListener("storage", callback);
      window.removeEventListener(CONSENT_EVENT, callback);
    };
  } catch {
    return () => {};
  }
}

function getConsentSnapshot(): string | null {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function getConsentServerSnapshot(): string | null {
  // Return a sentinel during SSR so the banner waits cleanly until client hydration
  return "pending-ssr";
}

/**
 * Floating white cookie consent banner positioned above all page sections
 * until the visitor accepts, rejects, or dismisses it.
 */
export function CookieBanner() {
  const { showToast } = useToast();
  const consentValue = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    getConsentServerSnapshot
  );

  const saveDecision = useCallback(
    (decision: "accepted" | "rejected" | "dismissed") => {
      try {
        window.localStorage.setItem(STORAGE_KEY, decision);
        window.dispatchEvent(new Event(CONSENT_EVENT));

        if (decision === "accepted") {
          showToast({
            title: "Cookies accepted",
            message: "All site preferences and performance cookies are enabled.",
            variant: "success",
          });
        } else if (decision === "rejected") {
          showToast({
            title: "Optional cookies rejected",
            message: "Only essential session functionality remains active.",
            variant: "info",
          });
        }
      } catch {
        // Fallback if localStorage is blocked
      }
    },
    [showToast]
  );

  if (consentValue !== null) {
    return null;
  }

  return (
    <aside
      role="dialog"
      aria-label="Cookie preferences"
      className="animate-axiom-rise fixed bottom-14 left-1/2 z-50 w-[calc(100vw-2rem)] max-w-5xl -translate-x-1/2 rounded-2xl border border-[#E6E8F0] bg-white px-6 py-4 shadow-[0_24px_60px_-14px_rgba(24,28,50,0.2)] sm:bottom-16 sm:px-8 sm:py-4.5"
    >
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
        <p className="min-w-0 flex-1 pr-6 text-[12.5px] leading-[1.6] text-[#4A4E63] sm:text-[13px] md:pr-0">
          <span className="font-semibold text-[#1E202B]">
            Cookies &amp; Privacy:{" "}
          </span>
          Axiom Software Labs uses essential and performance cookies to ensure fast page delivery, remember your preferences, and measure aggregate site insights without selling personal data.
        </p>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => saveDecision("rejected")}
            className="cursor-pointer rounded-full border border-[#E6E8F0] bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#1E202B] transition-colors hover:border-[#347455] hover:bg-[#F2FAF6] hover:text-[#347455]"
          >
            Reject non-essential
          </button>
          <button
            type="button"
            onClick={() => saveDecision("accepted")}
            className="cursor-pointer rounded-full bg-[#347455] px-4 py-1.5 text-[12px] font-medium text-white shadow-[0_4px_12px_rgba(52,116,85,0.3)] transition-colors hover:bg-[#285C43]"
          >
            Accept all
          </button>
          <button
            type="button"
            onClick={() => saveDecision("dismissed")}
            aria-label="Close cookie banner"
            className="absolute right-2.5 top-2.5 rounded-lg p-1.5 text-[#5A5E73] transition-colors hover:bg-[#F2FAF6] hover:text-[#1E202B] md:static"
          >
            <svg width="13" height="13" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path
                d="M3.5 3.5L10.5 10.5M10.5 3.5L3.5 10.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </aside>
  );
}
