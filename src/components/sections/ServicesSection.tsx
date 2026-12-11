"use client";

import React, { useState } from "react";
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
 * Light-mode Services & Flexible Starter Pricing section rendered directly below the Hero.
 */
export function ServicesSection() {
  const [selectedTierId, setSelectedTierId] = useState<string>("modern-redesign");
  const { showToast } = useToast();

  const handleSelectTier = (tierId: string, tierName: string) => {
    try {
      setSelectedTierId(tierId);
      const contactSection = document.getElementById("contact");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: "smooth" });
      } else {
        const heroEmail = document.getElementById("hero-email");
        const emailInput = document.getElementById(
          "hero-email-input"
        ) as HTMLInputElement | null;
        heroEmail?.scrollIntoView({ behavior: "smooth", block: "center" });
        setTimeout(() => {
          emailInput?.focus({ preventScroll: true });
        }, 400);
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
      const pricingEl = document.getElementById("pricing");
      pricingEl?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch {
      // Safe fallback
    }
  };

  return (
    <div className="w-full bg-white text-[#1E202B]">
      {/* Services & Problem-Solution Grid */}
      <section
        id="services"
        aria-labelledby="services-heading"
        className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28"
      >
        <div className="max-w-2xl">
          <span className="inline-flex items-center rounded-full bg-[#EEF1FE] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-[#4357D8]">
            {SERVICES_SECTION.eyebrow}
          </span>
          <h2
            id="services-heading"
            className="mt-5 text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
          >
            {SERVICES_SECTION.headline}
          </h2>
          <p className="mt-4 text-[16px] leading-[1.6] text-[#4A4E63] sm:text-[17px]">
            {SERVICES_SECTION.subheadline}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SERVICES_SECTION.items.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-3xl border border-[#E6E8F0] bg-white p-7 transition-all duration-200 hover:border-[#C6D0FB] hover:shadow-[0_20px_50px_-14px_rgba(24,28,50,0.09)] sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#EEF1FE] text-[#5266EB]">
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

                <div className="mt-4 space-y-3 border-t border-[#ECEEF4] pt-4 text-[14.5px] leading-[1.6]">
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
          ))}
        </div>
      </section>

      {/* Flexible Starter Pricing */}
      <section
        id="pricing"
        aria-labelledby="pricing-heading"
        className="border-t border-[#ECEEF4] bg-white"
      >
        <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-[#EEF1FE] px-3.5 py-1 text-[12px] font-medium tracking-[0.04em] text-[#4357D8]">
                {PRICING_SECTION.eyebrow}
              </span>
              <h2
                id="pricing-heading"
                className="mt-5 text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.65rem]"
              >
                {PRICING_SECTION.headline}
              </h2>
            </div>
            <p className="max-w-md text-[15.5px] leading-[1.6] text-[#4A4E63]">
              {PRICING_SECTION.subheadline}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {PRICING_SECTION.tiers.map((tier) => {
              const isSelected = selectedTierId === tier.id;
              const isHighlighted = tier.featured || isSelected;

              return (
                <article
                  key={tier.id}
                  className={`flex flex-col justify-between rounded-3xl border bg-white p-7 transition-all duration-200 sm:p-8 ${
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
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
