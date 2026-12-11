"use client";

import React, { useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Reveal } from "@/components/ui/Reveal";
import { RoboticTypeText } from "@/components/ui/RoboticTypeText";
import { useToast } from "@/components/ui/Toast";
import { PRICING_SECTION } from "@/config/site";
import { useInView } from "@/lib/useInView";

/**
 * Clean editorial Flexible Starter Pricing section (retained below Section 2 concepts).
 */
export function ServicesSection() {
  const [selectedTierId, setSelectedTierId] = useState<string>("modern-redesign");
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();
  const { ref: headerRef, inView: isHeaderInView } = useInView<HTMLDivElement>({
    threshold: 0.14,
    rootMargin: "-64px 0px -32px 0px",
  });
  const { ref: gridRef, inView: isGridInView } = useInView<HTMLDivElement>({
    threshold: 0.1,
    rootMargin: "-40px 0px -24px 0px",
  });
  const headingWords = PRICING_SECTION.headline.split(" ");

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
        <div
          ref={headerRef}
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <h2
              id="pricing-heading"
              className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
            >
              {headingWords.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  className="inline-block overflow-hidden align-bottom pb-1"
                >
                  <span
                    className={
                      isHeaderInView
                        ? "animate-axiom-word-up inline-block"
                        : "inline-block translate-y-[115%] opacity-0"
                    }
                    style={
                      isHeaderInView
                        ? { animationDelay: `${60 + index * 60}ms` }
                        : undefined
                    }
                  >
                    {word}
                  </span>
                  {index < headingWords.length - 1 ? "\u00A0" : ""}
                </span>
              ))}
            </h2>
          </div>
          <p
            className={`max-w-md text-[15.5px] leading-[1.6] text-[#4A4E63] ${
              isHeaderInView ? "animate-axiom-rise" : "translate-y-3 opacity-0"
            }`}
            style={isHeaderInView ? { animationDelay: "360ms" } : undefined}
          >
            {PRICING_SECTION.subheadline}
          </p>
        </div>

        <div ref={gridRef} className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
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
                  className={`flex h-full flex-col justify-between rounded-3xl border bg-white p-7 transition-all duration-200 hover:-translate-y-1 sm:p-8 ${
                    isHighlighted
                      ? "border-[#347455] shadow-[6px_6px_0_0_#347455,0_24px_56px_-16px_rgba(52,116,85,0.18)]"
                      : "border-[#E6E8F0] shadow-[6px_6px_0_0_#D1E7DC,0_20px_50px_-14px_rgba(24,28,50,0.08)] hover:border-[#347455]"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-[20px] font-medium tracking-[-0.015em] text-[#1E202B]">
                        {tier.name}
                      </h3>
                      {tier.badge && (
                        <span className="rounded-full bg-[#EDF7F2] px-3 py-1 text-[11.5px] font-medium text-[#285C43]">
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
                      <span className="font-mono text-[12px] text-[#285C43]">
                        {tier.timeline}
                      </span>
                    </div>

                    <p className="mt-5 text-[14.5px] leading-[1.6] text-[#4A4E63]">
                      {isGridInView ? (
                        <RoboticTypeText
                          text={tier.description}
                          speedMs={10}
                          delayMs={160 + index * 90}
                        />
                      ) : (
                        <span className="opacity-0">{tier.description}</span>
                      )}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {tier.features.map((feature, fIdx) => (
                        <li
                          key={feature}
                          style={
                            isGridInView
                              ? { animationDelay: `${200 + index * 90 + fIdx * 55}ms` }
                              : undefined
                          }
                          className={`${
                            isGridInView
                              ? "animate-axiom-rise"
                              : "translate-y-2 opacity-0"
                          } flex items-start gap-2.5 text-[14px] leading-snug text-[#1E202B]`}
                        >
                          <span
                            aria-hidden="true"
                            className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EDF7F2] text-[#347455]"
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
                          ? "bg-[#347455] text-white shadow-[0_6px_18px_rgba(52,116,85,0.3)] hover:bg-[#285C43]"
                          : "border border-[#E6E8F0] bg-white text-[#1E202B] hover:border-[#347455] hover:bg-[#F2FAF6] hover:text-[#347455]"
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
        <div className="mt-10 flex justify-end font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E73]">
          <span>04 / 07</span>
        </div>
      </div>
    </section>
  );
}
