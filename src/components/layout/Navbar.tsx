"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { NavDropdown } from "@/components/ui/NavDropdown";
import { useToast } from "@/components/ui/Toast";
import { NAV_GROUPS, SITE_CONFIG } from "@/config/site";

interface NavbarProps {
  /**
   * "hero" renders inside the hero top area and fades out on scroll.
   * "sticky" renders as a fixed white header once the user scrolls past the hero section.
   */
  variant?: "hero" | "sticky";
}

/**
 * Geometric circular brand mark for Axiom Software Labs.
 */
function AxiomLogoMark({ className }: { className?: string }) {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className ?? "text-white"}`}
    >
      <circle
        cx="14"
        cy="14"
        r="12"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeOpacity="0.85"
      />
      <circle
        cx="14"
        cy="14"
        r="7.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.65"
      />
      <path
        d="M14 5.5L19.5 19.5H16.6L15.4 16.3H12.6L11.4 19.5H8.5L14 5.5ZM14 10.1L13.1 13.9H14.9L14 10.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Scroll-aware navigation bar with custom dropdowns and responsive mobile drawer.
 */
export function Navbar({ variant = "hero" }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(
    null
  );
  const [isVisible, setIsVisible] = useState(variant === "hero");

  const desktopNavRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const openDropdown = useCallback(
    (label: string) => {
      clearCloseTimer();
      setActiveDropdown(label);
    },
    [clearCloseTimer]
  );

  const closeDropdown = useCallback(() => {
    clearCloseTimer();
    setActiveDropdown(null);
  }, [clearCloseTimer]);

  const scheduleCloseDropdown = useCallback(() => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      closeTimerRef.current = null;
    }, 90);
  }, [clearCloseTimer]);

  const updateScrollVisibility = useCallback(() => {
    try {
      const scrollY = window.scrollY;
      const heroEl = document.getElementById("hero-section");
      const servicesEl = document.getElementById("services");
      const heroRect = heroEl?.getBoundingClientRect();
      const servicesRect = servicesEl?.getBoundingClientRect();
      const hasValidHero = Boolean(heroRect && heroRect.height > 120);

      let mode: "hero" | "hidden" | "sticky" = "hidden";
      if (hasValidHero && heroRect) {
        const passedHero =
          heroRect.bottom <= 64 ||
          (servicesRect ? servicesRect.top <= 64 : false);
        if (passedHero && scrollY > 150) {
          mode = "sticky";
        } else if (scrollY <= 40) {
          mode = "hero";
        }
      } else if (scrollY <= 40) {
        mode = "hero";
      } else if (scrollY > 560) {
        mode = "sticky";
      }

      const nextVisible = mode === variant;
      setIsVisible((prev) => {
        if (prev && !nextVisible) {
          closeDropdown();
          setMobileOpen(false);
        }
        return nextVisible;
      });
    } catch {
      // Safe fallback
    }
  }, [closeDropdown, variant]);

  useLenis(() => {
    updateScrollVisibility();
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      } else {
        closeDropdown();
      }
      updateScrollVisibility();
    };

    const handleOutsideClick = (event: MouseEvent) => {
      try {
        if (
          desktopNavRef.current &&
          !desktopNavRef.current.contains(event.target as Node)
        ) {
          closeDropdown();
        }
      } catch {
        closeDropdown();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeDropdown();
      }
    };

    const rafId = requestAnimationFrame(updateScrollVisibility);
    const settleTimer = setTimeout(updateScrollVisibility, 120);
    window.addEventListener("scroll", updateScrollVisibility, { passive: true });
    window.addEventListener("pageshow", updateScrollVisibility);
    window.addEventListener("load", updateScrollVisibility);
    window.addEventListener("resize", handleResize);
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(settleTimer);
      window.removeEventListener("scroll", updateScrollVisibility);
      window.removeEventListener("pageshow", updateScrollVisibility);
      window.removeEventListener("load", updateScrollVisibility);
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      clearCloseTimer();
    };
  }, [clearCloseTimer, closeDropdown, updateScrollVisibility]);

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    try {
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector<HTMLElement>(href);
        if (target) {
          scrollToTarget(target, { offset: -72 });
        } else {
          showToast({
            title: `${label} section queued`,
            message:
              "We are building this page step-by-step. That section comes in an upcoming task.",
            variant: "info",
          });
        }
      }
      setMobileOpen(false);
    } catch {
      setMobileOpen(false);
    }
  };

  const handleStartProjectClick = (
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    try {
      e.preventDefault();
      setMobileOpen(false);
      const emailWrap = document.getElementById("hero-email");
      const emailInput = document.getElementById(
        "hero-email-input"
      ) as HTMLInputElement | null;
      if (variant === "sticky" && emailWrap) {
        scrollToTarget(emailWrap, {
          offset: -220,
          onComplete: () => emailInput?.focus({ preventScroll: true }),
        });
      } else {
        emailInput?.focus();
      }
    } catch {
      // Safe fallback
    }
  };

  const isHeroVariant = variant === "hero";
  const tone = isHeroVariant ? "light" : "dark";

  const wrapperClasses = isHeroVariant
    ? `relative z-30 w-full transition-all duration-200 ease-out ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-2 pointer-events-none opacity-0"
      }`
    : `fixed inset-x-0 top-[40px] z-40 w-full border-b border-[#1E202B]/5 bg-white/40 backdrop-blur-xl ${
        isVisible
          ? "translate-y-0 opacity-100 transition-all duration-250 ease-out"
          : "-translate-y-3 pointer-events-none opacity-0 transition-none"
      }`;

  const navPaddingClass = isHeroVariant ? "py-5" : "py-3.5";

  return (
    <header aria-hidden={!isVisible} className={wrapperClasses}>
      <nav
        aria-label={isHeroVariant ? "Primary Navigation" : "Sticky Navigation"}
        className={`mx-auto flex max-w-[1260px] items-center justify-between px-5 sm:px-8 ${navPaddingClass}`}
      >
        {/* Brand */}
        <a
          href="#"
          tabIndex={isVisible ? 0 : -1}
          className={`${isHeroVariant ? "animate-axiom-from-left" : ""} inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${
            isHeroVariant
              ? "text-white focus-visible:outline-white"
              : "text-[#1E202B] focus-visible:outline-[#347455]"
          }`}
          style={isHeroVariant ? { animationDelay: "140ms" } : undefined}
        >
          <AxiomLogoMark
            className={isHeroVariant ? "text-white" : "text-[#1E202B]"}
          />
          <span
            className={`text-[13px] font-semibold tracking-[0.2em] ${
              isHeroVariant ? "text-white" : "text-[#1E202B]"
            }`}
          >
            {SITE_CONFIG.shortBrand}
          </span>
        </a>

        {/* Desktop Links */}
        <div
          ref={desktopNavRef}
          className={`${isHeroVariant ? "animate-axiom-from-top" : ""} hidden items-center gap-1 lg:flex`}
          style={isHeroVariant ? { animationDelay: "220ms" } : undefined}
        >
          {NAV_GROUPS.map((group) => (
            <NavDropdown
              key={group.label}
              label={group.label}
              items={group.items}
              tone={tone}
              isOpen={activeDropdown === group.label}
              onOpen={() => openDropdown(group.label)}
              onToggle={() =>
                activeDropdown === group.label
                  ? closeDropdown()
                  : openDropdown(group.label)
              }
              onClose={closeDropdown}
              onScheduleClose={scheduleCloseDropdown}
              onSelectItem={(item) => {
                const target = document.querySelector<HTMLElement>(item.href);
                if (target) {
                  scrollToTarget(target, { offset: -72 });
                } else {
                  showToast({
                    title: `${item.label} selected`,
                    message:
                      "This section will be added as we complete the next tasks.",
                    variant: "info",
                  });
                }
              }}
            />
          ))}
          <a
            href="#pricing"
            tabIndex={isVisible ? 0 : -1}
            onMouseEnter={closeDropdown}
            onClick={(e) => handleSectionLink(e, "#pricing", "Pricing")}
            className={`rounded-full px-3.5 py-2 text-[14px] font-normal transition-colors ${
              isHeroVariant
                ? "text-white/90 hover:bg-white/10 hover:text-white"
                : "text-[#1E202B] hover:bg-[#F2FAF6] hover:text-[#347455]"
            }`}
          >
            Pricing
          </a>
        </div>

        {/* Desktop Right Actions */}
        <div
          className={`${isHeroVariant ? "animate-axiom-from-right" : ""} hidden items-center gap-4 lg:flex`}
          style={isHeroVariant ? { animationDelay: "280ms" } : undefined}
        >
          <a
            href="#contact"
            tabIndex={isVisible ? 0 : -1}
            onClick={(e) => handleSectionLink(e, "#contact", "Contact")}
            className={`px-2 py-2 text-[14px] font-normal transition-colors ${
              isHeroVariant
                ? "text-white/90 hover:text-white"
                : "text-[#1E202B] hover:text-[#347455]"
            }`}
          >
            Contact
          </a>
          <a
            href="#hero-email"
            tabIndex={isVisible ? 0 : -1}
            onClick={handleStartProjectClick}
            className={`inline-flex items-center justify-center rounded-full bg-[#347455] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_14px_rgba(52,116,85,0.35)] transition-all hover:bg-[#285C43] focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isHeroVariant
                ? "focus-visible:outline-white"
                : "focus-visible:outline-[#347455]"
            }`}
          >
            Start a project
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          tabIndex={isVisible ? 0 : -1}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
            isHeroVariant
              ? "border-white/25 bg-white/15 text-white backdrop-blur-md hover:bg-white/25"
              : "border-[#E6E8F0] bg-white text-[#1E202B] hover:bg-[#F2FAF6]"
          }`}
        >
          {mobileOpen ? (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M4.5 4.5L13.5 13.5M13.5 4.5L4.5 13.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path
                d="M3 5.5H15M3 9H15M3 12.5H15"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && isVisible && (
        <div className="absolute inset-x-4 top-full z-40 mt-1 max-h-[calc(100vh-110px)] overflow-y-auto rounded-2xl border border-[#E6E8F0] bg-white p-4 shadow-[0_24px_48px_-12px_rgba(24,28,50,0.22)] lg:hidden">
          <div className="flex flex-col divide-y divide-[#ECEEF4]">
            {NAV_GROUPS.map((group) => {
              const isExpanded = expandedMobileGroup === group.label;
              return (
                <div key={group.label} className="py-2">
                  <button
                    type="button"
                    aria-expanded={isExpanded}
                    onClick={() =>
                      setExpandedMobileGroup(isExpanded ? null : group.label)
                    }
                    className="flex w-full items-center justify-between py-2 text-left text-[15px] font-medium text-[#1E202B]"
                  >
                    <span>{group.label}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 12 12"
                      fill="none"
                      className={`text-[#5A5E73] transition-transform duration-200 ${
                        isExpanded ? "rotate-180" : ""
                      }`}
                    >
                      <path
                        d="M3 4.5L6 7.5L9 4.5"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </button>
                  {isExpanded && (
                    <div className="mt-1 flex flex-col gap-1 pb-2 pl-2">
                      {group.items.map((item) => (
                        <a
                          key={item.label}
                          href={item.href}
                          onClick={(e) =>
                            handleSectionLink(e, item.href, item.label)
                          }
                          className="rounded-xl px-3 py-2 text-[13.5px] text-[#3E4255] transition-colors hover:bg-[#F2FAF6] hover:text-[#347455]"
                        >
                          <div className="font-medium text-[#1E202B]">
                            {item.label}
                          </div>
                          <div className="text-[12px] text-[#5A5E73]">
                            {item.description}
                          </div>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div className="flex items-center justify-between pt-3">
              <a
                href="#pricing"
                onClick={(e) => handleSectionLink(e, "#pricing", "Pricing")}
                className="py-2 text-[15px] font-medium text-[#1E202B]"
              >
                Pricing
              </a>
              <a
                href="#contact"
                onClick={(e) => handleSectionLink(e, "#contact", "Contact")}
                className="py-2 text-[15px] font-medium text-[#347455]"
              >
                Contact
              </a>
            </div>
          </div>
          <div className="mt-4">
            <a
              href="#hero-email"
              onClick={handleStartProjectClick}
              className="flex w-full items-center justify-center rounded-full bg-[#347455] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#285C43]"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
