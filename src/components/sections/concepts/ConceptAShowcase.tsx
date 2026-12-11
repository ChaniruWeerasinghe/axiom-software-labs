"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";

type TabId = "no-site" | "outdated" | "broken" | "custom";

interface TabSpec {
  id: TabId;
  label: string;
  caption: string;
}

const TABS: TabSpec[] = [
  {
    id: "no-site",
    label: "No Website Yet",
    caption: "Turn a bare Google Maps pin into a high-trust web storefront in days.",
  },
  {
    id: "outdated",
    label: "Outdated & Slow",
    caption: "Replace pinch-to-zoom legacy pages with fast, thumb-friendly mobile craft.",
  },
  {
    id: "broken",
    label: "Broken or Offline",
    caption: "Recover domains with automatic HTTPS and 99.99% global edge uptime.",
  },
  {
    id: "custom",
    label: "Custom Software",
    caption: "Launch interactive menus, table reservations, and tailored booking flows.",
  },
];

const TIME_SLOTS = ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"] as const;

/**
 * Concept A: Mercury-style centered editorial headline + interactive 4-tab
 * desktop & mobile live UI showcase window.
 */
export function ConceptAShowcase() {
  const [activeTab, setActiveTab] = useState<TabId>("no-site");
  const [selectedSlot, setSelectedSlot] = useState<string>("7:30 PM");
  const [guestCount, setGuestCount] = useState<number>(2);

  const activeSpec = TABS.find((t) => t.id === activeTab) ?? TABS[0];

  return (
    <section
      id="services"
      aria-labelledby="concept-a-heading"
      className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24"
    >
      {/* Subtle comparison label for review */}
      <div className="mb-8 flex items-center justify-center">
        <span className="rounded-full border border-[#E6E8F0] bg-white px-3.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#5266EB]">
          Concept A · Tabbed Interactive Product Showcase
        </span>
      </div>

      <Reveal direction="up" distancePx={18} className="mx-auto max-w-2xl text-center">
        <h2
          id="concept-a-heading"
          className="text-[2rem] font-normal leading-[1.12] tracking-[-0.028em] text-[#1E202B] sm:text-[2.75rem]"
        >
          Everything a local business needs to look unmistakable online
        </h2>
        <p className="mt-4 text-[16px] leading-[1.6] text-[#4A4E63] sm:text-[17px]">
          {activeSpec.caption}
        </p>
      </Reveal>

      {/* Clean Tab Switcher */}
      <Reveal direction="up" distancePx={14} delayMs={60}>
        <div
          role="tablist"
          aria-label="Solution previews"
          className="mx-auto mt-9 flex max-w-2xl flex-wrap items-center justify-center gap-2 border-b border-[#ECEEF4] pb-4"
        >
          {TABS.map((tab) => {
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`cursor-pointer rounded-full px-4 py-2 text-[13.5px] font-medium transition-all ${
                  isActive
                    ? "bg-[#5266EB] text-white shadow-[0_6px_18px_rgba(82,102,235,0.28)]"
                    : "bg-white text-[#4A4E63] hover:bg-[#F4F6FF] hover:text-[#1E202B]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Mercury-style Interactive Showcase Stage */}
      <Reveal direction="scale" distancePx={18} delayMs={110}>
        <div className="relative mt-10 overflow-hidden rounded-[28px] border border-[#E6E8F0] bg-[#EEF1FE]/55 p-4 sm:p-8 lg:p-10">
          {/* Desktop Browser Frame */}
          <div className="mx-auto max-w-4xl overflow-hidden rounded-2xl border border-[#E6E8F0] bg-white shadow-[0_24px_64px_-16px_rgba(24,28,50,0.14)]">
            {/* Minimal Browser Chrome */}
            <div className="flex items-center justify-between border-b border-[#ECEEF4] bg-white px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#E6E8F0]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E6E8F0]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#E6E8F0]" />
              </div>
              <div className="flex items-center gap-2 rounded-full border border-[#ECEEF4] bg-white px-4 py-1 text-[12px] text-[#4A4E63]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#16A34A]" />
                <span className="font-mono">https://coastal-kitchen.lk</span>
              </div>
              <span className="hidden font-mono text-[11px] font-medium text-[#5266EB] sm:inline">
                0.4s LCP
              </span>
            </div>

            {/* Dynamic Tab Content Inside Browser */}
            <div className="grid grid-cols-1 gap-6 p-6 sm:p-8 md:grid-cols-12 md:items-center">
              {activeTab === "no-site" && (
                <>
                  <div className="md:col-span-5">
                    <div className="rounded-2xl border border-[#ECEEF4] bg-white p-5">
                      <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5A5E73]">
                        Before · Google Maps Only
                      </p>
                      <h3 className="mt-2 text-[17px] font-medium text-[#1E202B]">
                        Marine Drive Bistro
                      </h3>
                      <p className="mt-1 text-[13px] text-[#5A5E73]">
                        4.7 ★ (318 reviews) · Colombo 03
                      </p>
                      <div className="mt-4 flex items-center justify-between rounded-xl border border-[#FEE2E2] bg-[#FEF2F2]/60 px-3.5 py-2.5 text-[12.5px] text-[#B91C1C]">
                        <span>Website: Not listed</span>
                        <span>Lost clicks</span>
                      </div>
                    </div>
                  </div>
                  <div className="md:col-span-7">
                    <div className="relative overflow-hidden rounded-2xl border border-[#E6E8F0] bg-[#1D2330] p-6 text-white">
                      <Image
                        src="/images/hero-landscape.jpg"
                        alt="Sample restaurant storefront preview"
                        fill
                        sizes="(max-width: 768px) 90vw, 520px"
                        className="object-cover opacity-45"
                      />
                      <div className="relative z-10">
                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-white/80">
                          After · Axiom Storefront Launch
                        </span>
                        <h3 className="mt-2 text-[22px] font-normal tracking-[-0.02em]">
                          Coastal Dining on Marine Drive
                        </h3>
                        <p className="mt-1.5 text-[13.5px] text-white/85">
                          Live menu, directions, and instant table requests in 6 days.
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2.5">
                          <span className="rounded-full bg-[#5266EB] px-4 py-1.5 text-[12.5px] font-medium text-white">
                            Reserve a Table
                          </span>
                          <span className="rounded-full border border-white/30 bg-white/15 px-4 py-1.5 text-[12.5px] text-white backdrop-blur-sm">
                            View Menu
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "outdated" && (
                <>
                  <div className="md:col-span-7">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5266EB]">
                      Mobile-First Architecture
                    </p>
                    <h3 className="mt-2 text-[22px] font-normal tracking-[-0.02em] text-[#1E202B]">
                      Designed for thumbs, not zoom gestures
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A4E63]">
                      Over 80% of local diners check restaurants on their phone. We replace cramped PDFs and broken tables with readable typography and instant tap actions.
                    </p>
                    <div className="mt-5 grid grid-cols-3 gap-3 border-t border-[#ECEEF4] pt-4">
                      <div>
                        <p className="font-mono text-[18px] font-medium text-[#1E202B]">99</p>
                        <p className="text-[12px] text-[#5A5E73]">Mobile Score</p>
                      </div>
                      <div>
                        <p className="font-mono text-[18px] font-medium text-[#5266EB]">0.4s</p>
                        <p className="text-[12px] text-[#5A5E73]">First Paint</p>
                      </div>
                      <div>
                        <p className="font-mono text-[18px] font-medium text-[#1E202B]">0px</p>
                        <p className="text-[12px] text-[#5A5E73]">Horizontal Scroll</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-center md:col-span-5">
                    <div className="w-56 rounded-[28px] border border-[#E6E8F0] bg-white p-3.5 shadow-[0_16px_36px_-12px_rgba(24,28,50,0.14)]">
                      <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-[#ECEEF4]" />
                      <div className="rounded-xl bg-[#1E202B] p-4 text-white">
                        <p className="text-[10px] tracking-[0.14em] text-white/70">
                          DINING MENU
                        </p>
                        <p className="mt-1 text-[14px] font-medium">
                          Chef&apos;s Coastal Catch
                        </p>
                      </div>
                      <div className="mt-3 space-y-2">
                        <div className="flex items-center justify-between rounded-xl border border-[#ECEEF4] px-3 py-2 text-[12px]">
                          <span className="text-[#1E202B]">Grilled Reef Prawns</span>
                          <span className="font-mono text-[#5266EB]">LKR 3,400</span>
                        </div>
                        <div className="flex items-center justify-between rounded-xl border border-[#ECEEF4] px-3 py-2 text-[12px]">
                          <span className="text-[#1E202B]">Truffle Flatbread</span>
                          <span className="font-mono text-[#5266EB]">LKR 2,200</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeTab === "broken" && (
                <>
                  <div className="md:col-span-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5266EB]">
                      Site Recovery &amp; Edge CDN
                    </p>
                    <h3 className="mt-2 text-[22px] font-normal tracking-[-0.02em] text-[#1E202B]">
                      Zero expired SSL warnings or offline afternoons
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A4E63]">
                      We migrate broken domains onto modern static-edge infrastructure with automated SSL renewal, clean redirects, and predictable speed.
                    </p>
                  </div>
                  <div className="space-y-3 md:col-span-6">
                    {[
                      { label: "TLS / HTTPS Certificate", status: "Auto-Renewing", ok: true },
                      { label: "Global Edge Cache", status: "38ms Response", ok: true },
                      { label: "Legacy Broken Routes", status: "Cleanly Redirected", ok: true },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="flex items-center justify-between rounded-2xl border border-[#ECEEF4] bg-white px-4 py-3.5"
                      >
                        <span className="text-[13.5px] font-medium text-[#1E202B]">
                          {row.label}
                        </span>
                        <span className="inline-flex items-center gap-2 font-mono text-[12px] text-[#15803D]">
                          <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
                          {row.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </>
              )}

              {activeTab === "custom" && (
                <>
                  <div className="md:col-span-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[#5266EB]">
                      Interactive Demo Widget
                    </p>
                    <h3 className="mt-2 text-[22px] font-normal tracking-[-0.02em] text-[#1E202B]">
                      Custom booking flows tailored to your floor
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4A4E63]">
                      Try clicking a time slot on the right — we build lightweight, zero-bloat interactive software directly inside your site.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-[#E6E8F0] bg-white p-5 md:col-span-6">
                    <div className="flex items-center justify-between">
                      <span className="text-[13.5px] font-medium text-[#1E202B]">
                        Reserve Tonight
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setGuestCount((c) => Math.max(1, c - 1))}
                          className="h-7 w-7 cursor-pointer rounded-full border border-[#E6E8F0] text-[13px] text-[#1E202B] hover:border-[#5266EB]"
                        >
                          -
                        </button>
                        <span className="font-mono text-[12.5px] text-[#1E202B]">
                          {guestCount} guests
                        </span>
                        <button
                          type="button"
                          onClick={() => setGuestCount((c) => Math.min(10, c + 1))}
                          className="h-7 w-7 cursor-pointer rounded-full border border-[#E6E8F0] text-[13px] text-[#1E202B] hover:border-[#5266EB]"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedSlot(slot)}
                          className={`cursor-pointer rounded-xl border px-2.5 py-2 font-mono text-[12px] transition-colors ${
                            selectedSlot === slot
                              ? "border-[#5266EB] bg-[#EEF1FE] font-medium text-[#4357D8]"
                              : "border-[#E6E8F0] bg-white text-[#4A4E63] hover:border-[#C6D0FB]"
                          }`}
                        >
                          {slot}
                        </button>
                      ))}
                    </div>
                    <div className="mt-4 flex items-center justify-between rounded-xl bg-[#5266EB] px-4 py-2.5 text-[13px] font-medium text-white">
                      <span>
                        Table for {guestCount} · {selectedSlot}
                      </span>
                      <span>Ready &rarr;</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
