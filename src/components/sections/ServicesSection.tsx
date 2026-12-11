"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Reveal } from "@/components/ui/Reveal";
import { useToast } from "@/components/ui/Toast";
import { PRICING_SECTION, SERVICES_SECTION } from "@/config/site";

function ServiceIcon({ id }: { id: string }) {
  switch (id) {
    case "new-website":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect
            x="2.5"
            y="3.5"
            width="15"
            height="13"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M2.5 7.2H17.5M10 10.2V14.2M8 12.2H12"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "modern-redesign":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect
            x="5.5"
            y="2.5"
            width="9"
            height="15"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.4"
          />
          <path
            d="M8.5 14.8H11.5M8 6.5H12"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "site-recovery":
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 2.5L16.5 5.2V9.8C16.5 13.7 13.7 16.6 10 17.6C6.3 16.6 3.5 13.7 3.5 9.8V5.2L10 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 10.2L9.2 11.9L12.8 8.3"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M7 6.5L3.5 10L7 13.5M13 6.5L16.5 10L13 13.5M11 4.5L9 15.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}

/**
 * Compact live visual micro-preview inside each service card so sections
 * showcase visual craft rather than static text alone.
 */
function ServiceVisualPreview({ id }: { id: string }) {
  switch (id) {
    case "new-website":
      return (
        <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl border border-[#ECEEF4] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEF2F2] text-[#DC2626]">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M8 1.8C5.4 1.8 3.3 3.8 3.3 6.4C3.3 9.7 8 14.2 8 14.2C8 14.2 12.7 9.7 12.7 6.4C12.7 3.8 10.6 1.8 8 1.8Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <circle cx="8" cy="6.4" r="1.5" fill="currentColor" />
              </svg>
            </span>
            <span className="text-[12px] font-medium text-[#5A5E73]">
              Maps Pin Only
            </span>
          </div>

          <div className="flex flex-1 items-center px-2">
            <div className="h-[2px] w-full rounded-full bg-[#EEF1FE]">
              <div className="h-full w-3/4 rounded-full bg-[#5266EB] transition-all duration-500 group-hover:w-full" />
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[#EEF1FE] px-3 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
            <span className="font-mono text-[11px] font-medium text-[#4357D8]">
              Live Storefront
            </span>
          </div>
        </div>
      );

    case "modern-redesign":
      return (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#ECEEF4] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-7 flex-col justify-between rounded-md border border-[#E6E8F0] bg-white p-1">
              <span className="h-1.5 w-full rounded-sm bg-[#E6E8F0]" />
              <div className="grid grid-cols-2 gap-0.5">
                <span className="h-2.5 rounded-xs bg-[#EEF1FE]" />
                <span className="h-2.5 rounded-xs bg-[#5266EB]/30" />
              </div>
              <span className="h-1 w-3/4 rounded-sm bg-[#5266EB]" />
            </div>
            <div>
              <p className="text-[12px] font-medium text-[#1E202B]">
                Thumb-Friendly Grid
              </p>
              <p className="text-[11px] text-[#5A5E73]">
                Zero pinch-to-zoom on mobile
              </p>
            </div>
          </div>
          <span className="rounded-full bg-[#EEF1FE] px-2.5 py-1 font-mono text-[11px] font-medium text-[#4357D8]">
            60fps UX
          </span>
        </div>
      );

    case "site-recovery":
      return (
        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-[#ECEEF4] bg-white px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#16A34A] opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#16A34A]" />
            </span>
            <span className="text-[12px] font-medium text-[#1E202B]">
              HTTPS &amp; Edge Active
            </span>
          </div>
          <div className="flex items-end gap-1" aria-hidden="true">
            <span className="h-2 w-1 rounded-full bg-[#C6D0FB]" />
            <span className="h-3 w-1 rounded-full bg-[#8FA0F6]" />
            <span className="h-4 w-1 rounded-full bg-[#5266EB]" />
            <span className="h-3.5 w-1 rounded-full bg-[#5266EB]" />
            <span className="h-4 w-1 rounded-full bg-[#4357D8]" />
          </div>
          <span className="font-mono text-[11px] font-medium text-[#15803D]">
            99.99% Uptime
          </span>
        </div>
      );

    default:
      return (
        <div className="mt-5 flex items-center justify-between gap-2 rounded-2xl border border-[#ECEEF4] bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-[#EEF1FE] px-2 py-1 font-mono text-[11px] font-medium text-[#4357D8]">
              Menu &amp; Booking
            </span>
            <span className="text-[12px] text-[#5A5E73]">&rarr;</span>
            <span className="rounded-md border border-[#E6E8F0] bg-white px-2 py-1 font-mono text-[11px] font-medium text-[#1E202B]">
              Instant Confirm
            </span>
          </div>
          <span className="font-mono text-[11px] font-medium text-[#5266EB]">
            Next.js
          </span>
        </div>
      );
  }
}

/**
 * Light-mode Services & Flexible Starter Pricing section featuring bespoke studio
 * 3D artwork, live interactive mini-previews, and scroll-aligned Reveal choreography.
 */
export function ServicesSection() {
  const [selectedTierId, setSelectedTierId] = useState<string>("modern-redesign");
  const [loadingTierId, setLoadingTierId] = useState<string | null>(null);
  const shimmerTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    return () => {
      if (shimmerTimerRef.current) {
        clearTimeout(shimmerTimerRef.current);
      }
    };
  }, []);

  const handleSelectTier = (tierId: string, tierName: string) => {
    try {
      setSelectedTierId(tierId);
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        scrollToTarget(contactSection, { offset: -72 });
      } else {
        const heroEmail = document.getElementById("hero-email");
        const emailInput = document.getElementById(
          "hero-email-input"
        ) as HTMLInputElement | null;
        if (heroEmail) {
          scrollToTarget(heroEmail, {
            offset: -220,
            onComplete: () => emailInput?.focus({ preventScroll: true }),
          });
        }
      }
      showToast({
        title: `${tierName} selected`,
        message:
          "Enter your email above so we can send tailored starter options and timeline details.",
        variant: "info",
      });
    } catch {
      showToast({
        title: "Selection noted",
        message: "Please enter your email to request details.",
        variant: "info",
      });
    }
  };

  const handleExploreService = (serviceId: string) => {
    try {
      const tierMap: Record<string, string> = {
        "new-website": "starter-launch",
        "modern-redesign": "modern-redesign",
        "site-recovery": "modern-redesign",
        "custom-software": "custom-build",
      };
      const matchedTier = tierMap[serviceId] ?? "modern-redesign";
      setSelectedTierId(matchedTier);
      setLoadingTierId(matchedTier);

      if (shimmerTimerRef.current) {
        clearTimeout(shimmerTimerRef.current);
      }
      shimmerTimerRef.current = setTimeout(() => {
        setLoadingTierId(null);
      }, 650);

      const pricingEl = document.getElementById("pricing");
      if (pricingEl) {
        scrollToTarget(pricingEl, { offset: -64 });
      }
    } catch {
      // Safe fallback
    }
  };

  return (
    <div className="w-full bg-white text-[#1E202B]">
      {/* Services Split Showcase + 2x2 Visual Solution Grid */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
      >
        {/* Split Editorial Header + Studio Artwork */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal direction="up" distancePx={20} className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full bg-[#EEF1FE] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-[#4357D8]">
              {SERVICES_SECTION.eyebrow}
            </span>
            <h2
              id="services-heading"
              className="mt-5 text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.75rem]"
            >
              {SERVICES_SECTION.headline}
            </h2>
            <p className="mt-4 max-w-xl text-[16px] leading-[1.65] text-[#4A4E63] sm:text-[17px]">
              {SERVICES_SECTION.subheadline}
            </p>

            {/* Quick credibility metrics */}
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-[#ECEEF4] pt-6">
              <div>
                <p className="font-mono text-[20px] font-medium text-[#1E202B] sm:text-[22px]">
                  &lt; 1s
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#5A5E73]">
                  Mobile page load
                </p>
              </div>
              <div>
                <p className="font-mono text-[20px] font-medium text-[#5266EB] sm:text-[22px]">
                  5–7d
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#5A5E73]">
                  Starter launch
                </p>
              </div>
              <div>
                <p className="font-mono text-[20px] font-medium text-[#1E202B] sm:text-[22px]">
                  100%
                </p>
                <p className="mt-0.5 text-[12.5px] text-[#5A5E73]">
                  Responsive craft
                </p>
              </div>
            </div>
          </Reveal>

          {/* Studio 3D Device Showcase */}
          <Reveal
            direction="left"
            distancePx={24}
            delayMs={100}
            className="lg:col-span-6"
          >
            <div className="relative mx-auto flex max-w-[460px] items-center justify-center rounded-3xl border border-[#ECEEF4] bg-white p-6 shadow-[0_24px_60px_-20px_rgba(24,28,50,0.08)] sm:p-8">
              <div className="animate-axiom-float relative aspect-square w-full max-w-[360px]">
                <Image
                  src="/images/artwork-devices.jpg"
                  alt="Minimalist silver laptop and smartphone displaying clean modern web interfaces"
                  fill
                  sizes="(max-width: 768px) 85vw, 360px"
                  className="object-contain mix-blend-multiply"
                />
              </div>

              {/* Floating UI status pill - top left */}
              <div className="absolute left-4 top-5 flex items-center gap-2 rounded-full border border-[#E6E8F0] bg-white/95 px-3.5 py-1.5 shadow-[0_12px_28px_-8px_rgba(24,28,50,0.12)] backdrop-blur-sm sm:left-6 sm:top-6">
                <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                <span className="text-[12px] font-medium text-[#1E202B]">
                  Mobile-First Ready
                </span>
              </div>

              {/* Floating SEO pill - bottom right */}
              <div className="absolute bottom-5 right-4 flex items-center gap-2 rounded-full border border-[#E6E8F0] bg-white/95 px-3.5 py-1.5 shadow-[0_12px_28px_-8px_rgba(24,28,50,0.12)] backdrop-blur-sm sm:bottom-6 sm:right-6">
                <span className="font-mono text-[11.5px] font-medium text-[#5266EB]">
                  SEO &amp; Speed Tuned
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 2x2 Interactive Problem-Solution Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES_SECTION.items.map((service, index) => (
            <Reveal
              key={service.id}
              direction={index % 2 === 0 ? "right" : "left"}
              distancePx={18}
              delayMs={index * 70}
              className="h-full"
            >
              <article className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-[#E6E8F0] bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C6D0FB] hover:shadow-[0_20px_50px_-14px_rgba(24,28,50,0.09)] sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#5266EB] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF1FE] text-[#5266EB] transition-transform duration-200 group-hover:scale-105">
                        <ServiceIcon id={service.id} />
                      </span>
                      <span className="font-mono text-[12px] font-medium text-[#5A5E73]">
                        {service.step}
                      </span>
                    </div>
                    <span className="rounded-full border border-[#E6E8F0] bg-white px-3 py-1 text-[12px] font-medium text-[#4A4E63]">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 text-[21px] font-medium tracking-[-0.015em] text-[#1E202B]">
                    {service.title}
                  </h3>

                  {/* Live interactive mini visual preview */}
                  <ServiceVisualPreview id={service.id} />

                  <div className="mt-5 space-y-3 border-t border-[#ECEEF4] pt-4 text-[14.5px] leading-[1.6]">
                    <p className="text-[#5A5E73]">
                      <span className="font-medium text-[#1E202B]">
                        The gap:{" "}
                      </span>
                      {service.problem}
                    </p>
                    <p className="text-[#4A4E63]">
                      <span className="font-medium text-[#4357D8]">
                        How we fix it:{" "}
                      </span>
                      {service.solution}
                    </p>
                  </div>
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-[#ECEEF4] pt-5">
                  <span className="text-[12.5px] font-medium text-[#5A5E73]">
                    {service.outcome}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleExploreService(service.id)}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-[13.5px] font-medium text-[#5266EB] transition-colors hover:text-[#4357D8]"
                  >
                    <span>View starter tier</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    >
                      &rarr;
                    </span>
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Flexible Starter Pricing with Sculptural Artwork */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="border-t border-[#ECEEF4] bg-white"
      >
        <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <Reveal direction="up" distancePx={20} className="lg:col-span-8">
              <span className="inline-flex items-center rounded-full bg-[#EEF1FE] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-[#4357D8]">
                {PRICING_SECTION.eyebrow}
              </span>
              <h2
                id="pricing-heading"
                className="mt-5 text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
              >
                {PRICING_SECTION.headline}
              </h2>
              <p className="mt-4 max-w-xl text-[15.5px] leading-[1.6] text-[#4A4E63]">
                {PRICING_SECTION.subheadline}
              </p>
            </Reveal>

            {/* Sculptural 3D Prism Artwork Accent */}
            <Reveal
              direction="left"
              distancePx={20}
              delayMs={90}
              className="flex justify-start lg:col-span-4 lg:justify-end"
            >
              <div className="animate-axiom-float relative h-44 w-44 sm:h-52 sm:w-52">
                <Image
                  src="/images/artwork-prism.jpg"
                  alt="Abstract frosted glass layers, silver sphere, and cobalt prism representing software precision"
                  fill
                  sizes="208px"
                  className="object-contain mix-blend-multiply"
                />
              </div>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_SECTION.tiers.map((tier, index) => {
              const isSelected = selectedTierId === tier.id;
              const isHighlighted = tier.featured || isSelected;
              const isShimmering = loadingTierId === tier.id;

              return (
                <Reveal
                  key={tier.id}
                  direction="up"
                  distancePx={24}
                  delayMs={index * 90}
                  className="h-full"
                >
                  <article
                    className={`relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border bg-white p-7 transition-all duration-200 sm:p-8 ${
                      isHighlighted
                        ? "border-[#5266EB] shadow-[0_24px_56px_-16px_rgba(82,102,235,0.16)]"
                        : "border-[#E6E8F0] hover:-translate-y-0.5 hover:border-[#C6D0FB] hover:shadow-[0_20px_50px_-14px_rgba(24,28,50,0.08)]"
                    }`}
                  >
                    {isShimmering && (
                      <span
                        aria-hidden="true"
                        className="animate-axiom-shimmer pointer-events-none absolute inset-x-0 top-0 h-[3px]"
                      />
                    )}

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[#1E202B]">
                          {tier.name}
                        </h3>
                        {tier.badge && (
                          <span className="rounded-full bg-[#EEF1FE] px-3 py-1 text-[11.5px] font-medium text-[#4357D8]">
                            {tier.badge}
                          </span>
                        )}
                      </div>

                      <p className="mt-2 text-[13.5px] text-[#5A5E73]">
                        {tier.audience}
                      </p>

                      <div className="mt-6 flex items-baseline justify-between border-y border-[#ECEEF4] py-4">
                        <span className="text-[24px] font-medium tracking-[-0.02em] text-[#1E202B]">
                          {tier.priceLabel}
                        </span>
                        <span className="font-mono text-[12px] text-[#4357D8]">
                          {tier.timeline}
                        </span>
                      </div>

                      <p className="mt-5 text-[14.5px] leading-[1.6] text-[#4A4E63]">
                        {tier.description}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {tier.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-[14px] leading-snug text-[#1E202B]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EEF1FE] text-[#5266EB]"
                            >
                              <svg
                                width="11"
                                height="11"
                                viewBox="0 0 12 12"
                                fill="none"
                              >
                                <path
                                  d="M2.5 6.2L4.8 8.5L9.5 3.8"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-8">
                      <button
                        type="button"
                        onClick={() => handleSelectTier(tier.id, tier.name)}
                        className={`w-full cursor-pointer rounded-full px-5 py-3 text-[14px] font-medium transition-all ${
                          isHighlighted
                            ? "bg-[#5266EB] text-white shadow-[0_6px_18px_rgba(82,102,235,0.3)] hover:bg-[#4357D8]"
                            : "border border-[#E6E8F0] bg-white text-[#1E202B] hover:border-[#5266EB] hover:bg-[#F4F6FF] hover:text-[#5266EB]"
                        }`}
                      >
                        {tier.ctaLabel}
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
