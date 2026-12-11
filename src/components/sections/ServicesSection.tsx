"use client";

import React, { useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Reveal } from "@/components/ui/Reveal";
import { useToast } from "@/components/ui/Toast";
import { PRICING_SECTION } from "@/config/site";

/**
 * Clean editorial Flexible Starter Pricing section (retained below Section 2 concepts).
 */
export function ServicesSection() {
  const [selectedTierId, setSelectedTierId] = useState<string>("modern-redesign");
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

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

  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="border-t border-[#ECEEF4] bg-white text-[#1E202B]"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        <Reveal direction="up" distancePx={20}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2
                id="pricing-heading"
                className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
              >
                {PRICING_SECTION.headline}
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-[1.6] text-[#4A4E63]">
              {PRICING_SECTION.subheadline}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_SECTION.tiers.map((tier, index) => {
            const isSelected = selectedTierId === tier.id;
            const isHighlighted = tier.featured || isSelected;

            return (
              <Reveal
                key={tier.id}
                direction="up"
                distancePx={24}
                delayMs={index * 90}
                className="h-full"
              >
                <article
                  className={`flex h-full flex-col justify-between rounded-3xl border bg-white p-7 transition-all duration-200 sm:p-8 ${
                    isHighlighted
                      ? "border-[#5266EB] shadow-[0_24px_56px_-16px_rgba(82,102,235,0.16)]"
                      : "border-[#E6E8F0] hover:border-[#C6D0FB] hover:shadow-[0_20px_50px_-14px_rgba(24,28,50,0.08)]"
                  }`}
                >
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
  );
}
