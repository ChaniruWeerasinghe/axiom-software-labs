"use client";

import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { Reveal } from "@/components/ui/Reveal";
import { RoboticTypeText } from "@/components/ui/RoboticTypeText";
import { useToast } from "@/components/ui/Toast";
import { useInView } from "@/lib/useInView";

type CategoryFilter =
  | "All"
  | "Hospitality & Dining"
  | "Local Storefront"
  | "Healthcare & Clinics";

interface ConceptPoint {
  title: string;
  subtitle: string;
  description: string;
}

interface ConceptProject {
  id: string;
  title: string;
  category: Exclude<CategoryFilter, "All">;
  location: string;
  image: string;
  leftPoints: [ConceptPoint, ConceptPoint];
  rightPoints: [ConceptPoint, ConceptPoint];
}

const CATEGORIES: CategoryFilter[] = [
  "All",
  "Hospitality & Dining",
  "Local Storefront",
  "Healthcare & Clinics",
];

const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: "ocean-terrace",
    title: "Ocean Terrace Bistro",
    category: "Hospitality & Dining",
    location: "Colombo 03",
    image: "/images/work-preview.jpg",
    leftPoints: [
      {
        title: "Mobile-First Menu",
        subtitle: "Zero PDF Downloads",
        description:
          "Replaced a slow 12MB PDF menu with an instant, thumb-friendly dining showcase.",
      },
      {
        title: "Direct Reservations",
        subtitle: "Live Table Availability",
        description:
          "Streamlined booking requests tuned for mobile diners and local Google Maps traffic.",
      },
    ],
    rightPoints: [
      {
        title: "Sub-Second Speed",
        subtitle: "0.4s LCP · 99 Lighthouse",
        description:
          "Engineered on Next.js static-edge delivery for instant loads on any mobile network.",
      },
      {
        title: "Local SEO Sync",
        subtitle: "3.2x More Clicks",
        description:
          "Structured metadata and Google Business alignment built to capture high-intent diners.",
      },
    ],
  },
  {
    id: "ceylon-roastery",
    title: "Ceylon Roastery & Cafe",
    category: "Hospitality & Dining",
    location: "Kandy",
    image: "/images/work-preview.jpg",
    leftPoints: [
      {
        title: "Editorial Storytelling",
        subtitle: "Single-Origin Craft",
        description:
          "Warm, calm visual hierarchy highlighting roast profiles, brewing notes, and cafe atmosphere.",
      },
      {
        title: "WhatsApp Pre-Order",
        subtitle: "One-Tap Pickup",
        description:
          "Frictionless mobile ordering flow connecting morning commuters directly to the counter.",
      },
    ],
    rightPoints: [
      {
        title: "100 SEO Score",
        subtitle: "0.5s LCP",
        description:
          "Clean semantic markup and Open Graph previews tuned for local Kandy coffee searches.",
      },
      {
        title: "Zero Maintenance",
        subtitle: "Next.js · Tailwind",
        description:
          "Lightweight static-edge architecture with automated HTTPS and zero plugin bloat.",
      },
    ],
  },
  {
    id: "lanka-craft-timber",
    title: "Lanka Craft Timber",
    category: "Local Storefront",
    location: "Moratuwa",
    image: "/images/work-preview.jpg",
    leftPoints: [
      {
        title: "Curated Catalogue",
        subtitle: "Architectural Woodwork",
        description:
          "High-resolution gallery showcasing handcrafted teak dining tables and custom joinery.",
      },
      {
        title: "Custom Quote Flow",
        subtitle: "Dimensions & Finish",
        description:
          "Guided inquiry experience allowing homeowners and architects to specify exact sizes.",
      },
    ],
    rightPoints: [
      {
        title: "98 Lighthouse",
        subtitle: "0.5s LCP",
        description:
          "Optimized responsive imagery that loads crisply without slowing down mobile browsers.",
      },
      {
        title: "Showroom Footfall",
        subtitle: "Moratuwa & Colombo",
        description:
          "Clear directions, workshop hours, and direct co-founder-engineered reliability.",
      },
    ],
  },
  {
    id: "pulse-dental",
    title: "Pulse Dental Studio",
    category: "Healthcare & Clinics",
    location: "Colombo 07",
    image: "/images/work-preview.jpg",
    leftPoints: [
      {
        title: "High-Trust Portal",
        subtitle: "Calm Patient Experience",
        description:
          "Serene clinical layout with clear treatment guides and transparent specialist profiles.",
      },
      {
        title: "Mobile Appointments",
        subtitle: "Instant Slot Requests",
        description:
          "Accessible, real-time validated booking form designed for effortless phone use.",
      },
    ],
    rightPoints: [
      {
        title: "100 Accessibility",
        subtitle: "0.4s LCP",
        description:
          "WCAG-friendly contrast, keyboard navigation, and crisp typography on every screen.",
      },
      {
        title: "HTTPS & Schema",
        subtitle: "Medical Clinic JSON-LD",
        description:
          "Verified SSL security and structured clinic data for trusted Google search presence.",
      },
    ],
  },
];

/**
 * Editorial Demo & Concept Showcase (#work) modeled on a symmetric 3-column
 * layout with a central shield-framed visual, curved arc, and arrow navigation.
 */
export function WorkShowcase() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>("All");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();
  const { ref: workHeaderRef, inView: isWorkHeaderInView } =
    useInView<HTMLDivElement>({
      threshold: 0.14,
      rootMargin: "-64px 0px -32px 0px",
    });

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdownOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const filteredProjects =
    selectedCategory === "All"
      ? CONCEPT_PROJECTS
      : CONCEPT_PROJECTS.filter((p) => p.category === selectedCategory);

  const safeIndex = activeIndex % Math.max(filteredProjects.length, 1);
  const activeProject = filteredProjects[safeIndex] ?? CONCEPT_PROJECTS[0];

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length
    );
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handleRequestConcept = (projectTitle: string) => {
    try {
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
        title: `${projectTitle} reference selected`,
        message:
          "Share your email to request a tailored live concept for your business.",
        variant: "info",
      });
    } catch {
      showToast({
        title: "Concept noted",
        message: "Enter your email above to request a custom preview.",
        variant: "info",
      });
    }
  };

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[#ECEEF4] bg-white text-[#1E202B]"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-20 sm:px-8 sm:py-24 lg:py-28">
        {/* Top Editorial Header Row */}
        <Reveal direction="up" distancePx={20}>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="min-h-[118px] max-w-lg sm:min-h-[134px]">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#347455]">
                Demo &amp; Concept Builds
              </span>
              <h2
                id="work-heading"
                ref={workHeaderRef}
                className="mt-2 text-[2.25rem] font-normal leading-[1.08] tracking-[-0.03em] text-[#1E202B] sm:text-[2.85rem]"
              >
                {activeProject.title.split(" ").map((word, index, arr) => (
                  <span
                    key={`${activeProject.id}-${word}-${index}`}
                    className="inline-block overflow-hidden align-bottom pb-1"
                  >
                    <span
                      className={
                        isWorkHeaderInView
                          ? "animate-axiom-word-up inline-block"
                          : "inline-block translate-y-[115%] opacity-0"
                      }
                      style={
                        isWorkHeaderInView
                          ? { animationDelay: `${60 + index * 60}ms` }
                          : undefined
                      }
                    >
                      {word}
                    </span>
                    {index < arr.length - 1 ? "\u00A0" : ""}
                  </span>
                ))}
              </h2>
              <p className="mt-2 font-mono text-[12px] text-[#5A5E73]">
                {activeProject.category} · {activeProject.location}
              </p>
            </div>

            <div className="flex max-w-md flex-col items-start gap-4 lg:items-end lg:text-right">
              <p className="text-[14.5px] leading-[1.6] text-[#4A4E63]">
                {isWorkHeaderInView ? (
                  <RoboticTypeText
                    text="NDA-safe concept builds showing how we turn local businesses into fast, high-trust digital storefronts. Use the arrows or filter to explore."
                    speedMs={10}
                    delayMs={220}
                  />
                ) : (
                  <span className="opacity-0">
                    NDA-safe concept builds showing how we turn local businesses into fast, high-trust digital storefronts. Use the arrows or filter to explore.
                  </span>
                )}
              </p>

              {/* Controls: Custom Category Dropdown + Prev/Next Arrows */}
              <div className="flex flex-wrap items-center gap-2.5">
                <div ref={dropdownRef} className="relative w-52 text-left">
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-full border border-[#B8DEC9] bg-white px-4 py-2.5 text-[12.5px] font-medium text-[#1E202B] shadow-[0_10px_24px_-10px_rgba(52,116,85,0.22)] transition-colors hover:border-[#347455]"
                  >
                    <span className="flex items-center gap-2 truncate">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[#347455]" aria-hidden="true" />
                      <span className="truncate">{selectedCategory}</span>
                    </span>
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className={`shrink-0 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="M3.5 5.25L7 8.75L10.5 5.25"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>

                  {dropdownOpen && (
                    <ul
                      role="listbox"
                      aria-label="Filter concepts by category"
                      className="absolute left-0 z-30 mt-2 w-full overflow-hidden rounded-2xl border border-[#E6E8F0] bg-white py-1.5 shadow-[0_20px_48px_-12px_rgba(24,28,50,0.14)]"
                    >
                      {CATEGORIES.map((category) => {
                        const isActive = category === selectedCategory;
                        return (
                          <li key={category}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              onClick={() => {
                                setSelectedCategory(category);
                                setActiveIndex(0);
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full cursor-pointer items-center justify-between px-4 py-2 text-left text-[12.5px] transition-colors ${
                                isActive
                                  ? "bg-[#EDF7F2] font-medium text-[#285C43]"
                                  : "text-[#4A4E63] hover:bg-[#F2FAF6] hover:text-[#1E202B]"
                              }`}
                            >
                              <span>{category}</span>
                              {isActive && (
                                <span aria-hidden="true" className="text-[#347455]">
                                  &#10003;
                                </span>
                              )}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Sleek Dark Pill for Prev / Next Arrows */}
                <div className="flex items-center gap-1 rounded-full bg-[#161822] p-1 text-white shadow-[0_12px_28px_-8px_rgba(24,28,50,0.3)]">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous concept"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-[#347455] hover:text-white"
                  >
                    &larr;
                  </button>
                  <span className="px-2 font-mono text-[11px] font-medium text-[#86EFAC]">
                    {safeIndex + 1}/{filteredProjects.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next concept"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-white/85 transition-colors hover:bg-[#347455] hover:text-white"
                  >
                    &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Subtle Curved Dashed Arc */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1000 70"
          fill="none"
          preserveAspectRatio="none"
          className="mx-auto mt-8 hidden h-12 w-full max-w-4xl lg:block"
        >
          <path
            d="M40 62C260 6 740 6 960 62"
            stroke="#CBD5E1"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
        </svg>

        {/* 3-Column Symmetric Showcase: Left Points · Center Shield Image · Right Points */}
        <div className="mt-8 grid grid-cols-1 items-center gap-10 lg:mt-4 lg:grid-cols-12 lg:gap-8">
          {/* Left 2 3D Bookmark Cards */}
          <div className="space-y-6 lg:col-span-4">
            {activeProject.leftPoints.map((point, idx) => {
              const isDark = idx === 1;
              return (
                <Reveal key={point.title} direction="up" distancePx={18} delayMs={idx * 80}>
                  <div
                    className={`relative min-h-[126px] rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 ${
                      isDark
                        ? "bg-[#161822] text-white shadow-[0_22px_44px_-12px_rgba(16,20,32,0.35),0_6px_0_0_#24593E] lg:rotate-1"
                        : "border border-[#E6E8F0] bg-white text-[#1E202B] shadow-[0_18px_38px_-12px_rgba(24,28,50,0.14),0_6px_0_0_#D1E7DC] lg:-rotate-1"
                    }`}
                  >
                    {/* Bookmark Notch Tab */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-2 right-6 h-5 w-3.5 rounded-t-sm ${
                        isDark ? "bg-[#86EFAC]" : "bg-[#347455]"
                      }`}
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
                      }}
                    />
                    <h3
                      className={`text-[18px] font-medium tracking-[-0.015em] ${
                        isDark ? "text-white" : "text-[#1E202B]"
                      }`}
                    >
                      {point.title}
                    </h3>
                    <p
                      className={`mt-0.5 font-mono text-[11.5px] font-medium ${
                        isDark ? "text-[#86EFAC]" : "text-[#347455]"
                      }`}
                    >
                      {point.subtitle}
                    </p>
                    <p
                      className={`mt-2 text-[13px] leading-[1.6] ${
                        isDark ? "text-white/75" : "text-[#4A4E63]"
                      }`}
                    >
                      <RoboticTypeText
                        key={`${activeProject.id}-${point.title}`}
                        text={point.description}
                        speedMs={10}
                        delayMs={180 + idx * 100}
                      />
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>

          {/* Center Shield-Framed Image (appears first on mobile, center on desktop) */}
          <Reveal direction="scale" distancePx={20} delayMs={100} className="order-first lg:order-none lg:col-span-4">
            <div className="relative mx-auto w-full max-w-[360px]">
              <div
                className="relative h-[320px] w-full overflow-hidden bg-[#EDF7F2] shadow-[0_24px_56px_-16px_rgba(24,28,50,0.16)] sm:h-[430px]"
                style={{
                  clipPath:
                    "polygon(0% 0%, 50% 8%, 100% 0%, 100% 82%, 50% 100%, 0% 82%)",
                }}
              >
                <Image
                  src={activeProject.image}
                  alt={`${activeProject.title} concept preview`}
                  fill
                  sizes="360px"
                  className="object-cover transition-transform duration-700 ease-out hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#141720]/55 via-transparent to-transparent"
                />
              </div>

              <div className="mt-5 flex justify-center">
                <button
                  type="button"
                  onClick={() => handleRequestConcept(activeProject.title)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#347455] px-5 py-2.5 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(52,116,85,0.28)] transition-colors hover:bg-[#285C43]"
                >
                  <span>Request similar build</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
              </div>
            </div>
          </Reveal>

          {/* Right 2 3D Bookmark Cards */}
          <div className="space-y-6 lg:col-span-4">
            {activeProject.rightPoints.map((point, idx) => {
              const isDark = idx === 0;
              return (
                <Reveal key={point.title} direction="up" distancePx={18} delayMs={idx * 80}>
                  <div
                    className={`relative min-h-[126px] rounded-2xl p-6 transition-transform duration-300 hover:-translate-y-1 ${
                      isDark
                        ? "bg-[#161822] text-white shadow-[0_22px_44px_-12px_rgba(16,20,32,0.35),0_6px_0_0_#24593E] lg:rotate-1"
                        : "border border-[#E6E8F0] bg-white text-[#1E202B] shadow-[0_18px_38px_-12px_rgba(24,28,50,0.14),0_6px_0_0_#D1E7DC] lg:-rotate-1"
                    }`}
                  >
                    {/* Bookmark Notch Tab */}
                    <span
                      aria-hidden="true"
                      className={`absolute -top-2 right-6 h-5 w-3.5 rounded-t-sm ${
                        isDark ? "bg-[#86EFAC]" : "bg-[#347455]"
                      }`}
                      style={{
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 50% 72%, 0 100%)",
                      }}
                    />
                    <h3
                      className={`text-[18px] font-medium tracking-[-0.015em] ${
                        isDark ? "text-white" : "text-[#1E202B]"
                      }`}
                    >
                      {point.title}
                    </h3>
                    <p
                      className={`mt-0.5 font-mono text-[11.5px] font-medium ${
                        isDark ? "text-[#86EFAC]" : "text-[#347455]"
                      }`}
                    >
                      {point.subtitle}
                    </p>
                    <p
                      className={`mt-2 text-[13px] leading-[1.6] ${
                        isDark ? "text-white/75" : "text-[#4A4E63]"
                      }`}
                    >
                      <RoboticTypeText
                        key={`${activeProject.id}-${point.title}`}
                        text={point.description}
                        speedMs={10}
                        delayMs={180 + idx * 100}
                      />
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
        <div className="mt-10 flex justify-end font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E73]">
          <span>05 / 07</span>
        </div>
      </div>
    </section>
  );
}
