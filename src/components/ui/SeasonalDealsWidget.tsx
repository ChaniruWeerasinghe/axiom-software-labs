"use client";

import Image from "next/image";
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useToast } from "@/components/ui/Toast";

interface DealItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  highlight: string;
}

const CHRISTMAS_DEALS: DealItem[] = [
  {
    id: "xmas-starter",
    badge: "Holiday Launch",
    title: "Starter Storefront Package",
    description:
      "Go from Google Maps pin to a fast, mobile-first website in 5–7 days with priority December onboarding.",
    highlight: "Free SEO & Maps Sync",
  },
  {
    id: "xmas-redesign",
    badge: "Most Popular",
    title: "Modern Mobile Redesign",
    description:
      "Replace outdated, slow desktop pages with calm editorial craft tuned for mobile diners and local search.",
    highlight: "30-Day Launch Support",
  },
  {
    id: "xmas-recovery",
    badge: "Edge Upgrade",
    title: "Site Recovery & SSL Migration",
    description:
      "Fix expired SSL warnings or down hosting with zero-maintenance global edge delivery and automatic HTTPS.",
    highlight: "Zero-Downtime Cutover",
  },
];

const SPECIAL_OFFERS: DealItem[] = [
  {
    id: "offer-starter",
    badge: "Starter Offer",
    title: "Starter Storefront Package",
    description:
      "Launch a crisp, mobile-first business website in 5–7 days with flexible starter pricing.",
    highlight: "Free SEO & Maps Sync",
  },
  {
    id: "offer-redesign",
    badge: "Popular",
    title: "Modern Mobile Redesign",
    description:
      "Upgrade legacy desktop pages into a fast, thumb-friendly experience built with Next.js.",
    highlight: "30-Day Launch Support",
  },
  {
    id: "offer-recovery",
    badge: "Reliability",
    title: "Site Recovery & Edge Hosting",
    description:
      "Eliminate SSL warnings and slow servers with clean static-edge hosting and automated HTTPS.",
    highlight: "99.99% Edge Uptime",
  },
];

function subscribeNoop(): () => void {
  return () => {};
}

function getChristmasSnapshot(): boolean {
  try {
    const now = new Date();
    // Month 11 = December (1–31); switches automatically to Special Offers on Jan 1
    return now.getMonth() === 11;
  } catch {
    return false;
  }
}

function getChristmasServerSnapshot(): boolean {
  return true;
}

/**
 * Floating right-center seasonal gift trigger that opens a Hero-styled
 * slide-over deals drawer. Automatically switches from Christmas Deals
 * (December) to Special Offers (January onward).
 */
export function SeasonalDealsWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

  const isChristmas = useSyncExternalStore(
    subscribeNoop,
    getChristmasSnapshot,
    getChristmasServerSnapshot
  );

  const openPanel = () => {
    setIsOpen(true);
    requestAnimationFrame(() =>
      requestAnimationFrame(() => setIsVisible(true))
    );
  };

  const closePanel = () => {
    setIsVisible(false);
    setTimeout(() => setIsOpen(false), 500);
  };

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closePanel();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  const activeDeals = isChristmas ? CHRISTMAS_DEALS : SPECIAL_OFFERS;
  const giftImage = isChristmas
    ? "/images/deals-christmas.png"
    : "/images/deals-special.png";
  const giftAlt = isChristmas
    ? "Open Christmas Deals"
    : "Open Special Offers";

      const handleClaimDeal = (dealTitle: string) => {
    try {
      closePanel();
      const contactEl = document.getElementById("contact");
      const heroEmail = document.getElementById("hero-email");
      const emailInput = document.getElementById(
        "hero-email-input"
      ) as HTMLInputElement | null;

      if (contactEl) {
        scrollToTarget(contactEl, { offset: -72 });
      } else if (heroEmail) {
        scrollToTarget(heroEmail, {
          offset: -220,
          onComplete: () => emailInput?.focus({ preventScroll: true }),
        });
      }

      showToast({
        title: `${dealTitle} selected`,
        message: "Enter your email to claim your seasonal starter slot.",
        variant: "success",
      });
    } catch {
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Floating Right-Center Gift Trigger */}
      <button
        type="button"
        onClick={openPanel}
        aria-label={giftAlt}
        className="animate-axiom-float fixed right-0 top-[62%] z-40 -translate-y-1/2 cursor-pointer transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#347455] sm:top-1/2"
      >
        <div className="relative h-16 w-16 drop-shadow-[0_14px_24px_rgba(16,20,32,0.22)] sm:h-28 sm:w-28">
          <Image
            src={giftImage}
            alt={giftAlt}
            fill
            sizes="112px"
            className="object-contain"
          />
        </div>
      </button>

      {/* Full-Screen Seasonal Offers Overlay (White Editorial Style with Green Stick Dividers) */}
      {isOpen && (
        <div
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={isChristmas ? "Christmas Deals" : "Special Offers"}
          className="fixed inset-0 z-[90] overflow-y-auto overscroll-contain bg-white text-[#1E202B] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          style={{
            opacity: isVisible ? 1 : 0,
            transition: "opacity 0.4s ease",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* Scattered Gift Decorations in Background */}
          <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
            <div className="absolute left-6 top-20 h-20 w-20 -rotate-12 opacity-40">
              <Image src={giftImage} alt="" fill sizes="80px" className="object-contain" />
            </div>
            <div className="absolute right-14 top-28 h-16 w-16 rotate-12 opacity-35">
              <Image src={giftImage} alt="" fill sizes="64px" className="object-contain" />
            </div>
            <div className="absolute left-1/3 top-1/2 h-24 w-24 -translate-y-1/2 rotate-6 opacity-35">
              <Image src={giftImage} alt="" fill sizes="96px" className="object-contain" />
            </div>
            <div className="absolute bottom-16 left-14 h-20 w-20 rotate-12 opacity-40">
              <Image src={giftImage} alt="" fill sizes="80px" className="object-contain" />
            </div>
            <div className="absolute bottom-12 right-16 h-24 w-24 -rotate-6 opacity-40">
              <Image src={giftImage} alt="" fill sizes="96px" className="object-contain" />
            </div>
          </div>

          <div className="relative z-10 mx-auto flex min-h-full max-w-7xl flex-col justify-between px-6 pb-10 pt-8 sm:px-10 sm:pt-10 md:px-16">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0px)" : "translateY(14px)",
                  transition: "opacity 0.5s ease 40ms, transform 0.5s ease 40ms",
                }}
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#347455]">
                  {isChristmas ? "Limited Holiday Offer" : "Seasonal Offer"}
                </span>
                <h2 className="mt-1 text-2xl font-normal tracking-[-0.02em] text-[#1E202B] sm:text-3xl">
                  {isChristmas ? "Christmas Deals" : "Special Offers"}
                </h2>
              </div>

              <button
                type="button"
                onClick={closePanel}
                aria-label="Close deals panel"
                className="cursor-pointer rounded-sm border border-[#B8DEC9] bg-[#EDF7F2] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.26em] text-[#285C43] transition-all duration-200 hover:bg-[#347455] hover:text-white active:scale-95"
              >
                CLOSE
              </button>
            </div>

            {/* Top Organic Green Stick Divider */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 12"
              fill="none"
              preserveAspectRatio="none"
              className="mt-6 h-2.5 w-full shrink-0"
            >
              <path
                d="M2 7C180 4 380 9 600 6C820 3 1020 8 1198 5"
                stroke="#347455"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M280 6L294 2M840 6L854 9"
                stroke="#347455"
                strokeWidth="1.4"
                strokeLinecap="round"
              />
            </svg>

            {/* 4-Column Editorial Grid */}
            <div className="my-4 grid flex-1 grid-cols-1 md:grid-cols-4">
              {/* Left 3 Columns: Seasonal Offer Tiers */}
              {activeDeals.map((deal, index) => {
                const colDelay = 60 + index * 90;
                const detailDelay = colDelay + 70;
                return (
                  <div
                    key={deal.id}
                    className="relative flex flex-col justify-between py-6 md:px-6 md:py-10 first:md:pl-0"
                  >
                    {/* Vertical Organic Green Stick Divider (desktop) */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 12 360"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-y-4 right-0 hidden h-[calc(100%-2rem)] w-2.5 md:block"
                    >
                      <path
                        d="M6 2C9 90 3 180 7 270C9 310 5 338 6 358"
                        stroke="#347455"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M6 120L2 132M6 250L10 262"
                        stroke="#347455"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>

                    {/* Horizontal Organic Green Stick Divider (mobile) */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 360 12"
                      fill="none"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-2.5 w-full md:hidden"
                    >
                      <path
                        d="M2 6C65 9 130 4 195 7C260 10 315 5 358 7"
                        stroke="#347455"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>

                    <div
                      className="flex flex-col gap-3"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? "translateY(0px)" : "translateY(14px)",
                        transition: `opacity 0.5s ease ${detailDelay}ms, transform 0.5s ease ${detailDelay}ms`,
                      }}
                    >
                      <span className="w-fit rounded-full border border-[#B8DEC9] bg-[#EDF7F2] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#285C43]">
                        {deal.badge}
                      </span>
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5A5E73]">
                        {deal.highlight}
                      </span>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#4A4E63]">
                        {deal.description}
                      </p>
                    </div>

                    <div
                      className="mt-8"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? "translateY(0px)" : "translateY(14px)",
                        transition: `opacity 0.5s ease ${colDelay}ms, transform 0.5s ease ${colDelay}ms`,
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => handleClaimDeal(deal.title)}
                        className="group cursor-pointer text-left focus:outline-none"
                      >
                        <span className="block text-2xl font-light leading-tight tracking-[-0.02em] text-[#1E202B] transition-colors duration-200 group-hover:text-[#347455] sm:text-3xl">
                          {deal.title}
                        </span>
                        <span className="mt-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#347455] transition-transform duration-200 group-hover:translate-x-1">
                          <span>Claim offer</span>
                          <span aria-hidden="true">&rarr;</span>
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}

              {/* Right 4th Column: Quick Actions separated by organic green sticks */}
              <div className="flex flex-col justify-between py-6 md:py-10 md:pl-8">
                {[
                  {
                    label: "Claim Starter Slot",
                    action: () => handleClaimDeal("Starter Storefront Package"),
                  },
                  {
                    label: "Explore Pricing",
                    action: () => {
                      closePanel();
                      const pricing = document.getElementById("pricing");
                      if (pricing) scrollToTarget(pricing, { offset: -72 });
                    },
                  },
                  {
                    label: "Request Live Preview",
                    action: () => handleClaimDeal("Live Preview Request"),
                  },
                ].map((item, i) => {
                  const quickDelay = 320 + i * 70;
                  return (
                    <div key={item.label} className="relative flex flex-1 flex-col justify-center">
                      {i > 0 && (
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 280 10"
                          fill="none"
                          preserveAspectRatio="none"
                          className="pointer-events-none absolute inset-x-0 top-0 h-2 w-full"
                        >
                          <path
                            d="M2 5C70 2 140 8 210 4C245 3 265 6 278 5"
                            stroke="#347455"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      )}
                      <button
                        type="button"
                        onClick={item.action}
                        style={{
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? "translateY(0px)" : "translateY(14px)",
                          transition: `opacity 0.5s ease ${quickDelay}ms, transform 0.5s ease ${quickDelay}ms`,
                        }}
                        className="group flex flex-1 cursor-pointer items-center justify-between py-4 text-left text-xl font-light text-[#1E202B] transition-colors duration-200 hover:text-[#347455] sm:text-2xl"
                      >
                        <span>{item.label}</span>
                        <span
                          aria-hidden="true"
                          className="text-base text-[#347455] opacity-60 transition-opacity duration-200 group-hover:opacity-100"
                        >
                          &rarr;
                        </span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bottom Organic Green Stick Divider */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 12"
              fill="none"
              preserveAspectRatio="none"
              className="h-2.5 w-full shrink-0"
            >
              <path
                d="M2 6C220 9 440 4 660 7C880 10 1040 5 1198 7"
                stroke="#347455"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>

            {/* Bottom Strip */}
            <div
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0px)" : "translateY(14px)",
                transition: "opacity 0.5s ease 560ms, transform 0.5s ease 560ms",
              }}
              className="flex flex-col items-center justify-between gap-2 pt-4 sm:flex-row"
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#5A5E73]">
                Axiom Software Labs · Colombo, Sri Lanka
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-[#5A5E73]">
                {isChristmas ? "December Priority Onboarding" : "Flexible Starter Pricing"}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
