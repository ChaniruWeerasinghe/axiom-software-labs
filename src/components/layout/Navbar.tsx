"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { NavDropdown } from "@/components/ui/NavDropdown";
import { useToast } from "@/components/ui/Toast";
import { NAV_GROUPS, SITE_CONFIG } from "@/config/site";

/**
 * Geometric circular brand mark for Axiom Software Labs.
 */
function AxiomLogoMark() {
  return (
    <svg
      width="26"
      height="26"
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className="shrink-0 text-white"
    >
      <circle cx="14" cy="14" r="12" stroke="currentColor" strokeWidth="1.25" strokeOpacity="0.85" />
      <circle cx="14" cy="14" r="7.5" stroke="currentColor" strokeWidth="1.1" strokeOpacity="0.65" />
      <path
        d="M14 5.5L19.5 19.5H16.6L15.4 16.3H12.6L11.4 19.5H8.5L14 5.5ZM14 10.1L13.1 13.9H14.9L14 10.1Z"
        fill="currentColor"
      />
    </svg>
  );
}

/**
 * Hero-integrated responsive navigation bar with custom dropdowns and mobile drawer.
 */
export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(
    null
  );
  const desktopNavRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { showToast } = useToast();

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

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      } else {
        closeDropdown();
      }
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

    window.addEventListener("resize", handleResize);
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("resize", handleResize);
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      clearCloseTimer();
    };
  }, [clearCloseTimer, closeDropdown]);

  const handleSectionLink = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string
  ) => {
    try {
      if (href.startsWith("#")) {
        const target = document.querySelector(href);
        if (!target) {
          e.preventDefault();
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

  return (
    <header className="relative z-30 w-full">
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-[1260px] items-center justify-between px-5 py-5 sm:px-8"
      >
        {/* Brand */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          <AxiomLogoMark />
          <span className="text-[13px] font-semibold tracking-[0.2em] text-white">
            {SITE_CONFIG.shortBrand}
          </span>
        </a>

        {/* Desktop Links */}
        <div ref={desktopNavRef} className="hidden items-center gap-1 lg:flex">
          {NAV_GROUPS.map((group) => (
            <NavDropdown
              key={group.label}
              label={group.label}
              items={group.items}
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
                const target = document.querySelector(item.href);
                if (!target) {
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
            onMouseEnter={closeDropdown}
            onClick={(e) => handleSectionLink(e, "#pricing", "Pricing")}
            className="rounded-full px-3.5 py-2 text-[14px] font-normal text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            Pricing
          </a>
        </div>

        {/* Desktop Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href="#contact"
            onClick={(e) => handleSectionLink(e, "#contact", "Contact")}
            className="px-2 py-2 text-[14px] font-normal text-white/90 transition-colors hover:text-white"
          >
            Contact
          </a>
          <a
            href="#hero-email"
            onClick={(e) => {
              try {
                e.preventDefault();
                const emailInput = document.getElementById(
                  "hero-email-input"
                ) as HTMLInputElement | null;
                emailInput?.focus();
              } catch {
                // ignore focus error
              }
            }}
            className="inline-flex items-center justify-center rounded-full bg-[#5266EB] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_14px_rgba(82,102,235,0.4)] transition-all hover:bg-[#4357D8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Start a project
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white/25 lg:hidden"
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
      {mobileOpen && (
        <div className="mx-4 mt-1 rounded-2xl border border-[#E6E8F0] bg-white p-4 shadow-[0_24px_48px_-12px_rgba(24,28,50,0.22)] lg:hidden">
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
                          className="rounded-xl px-3 py-2 text-[13.5px] text-[#3E4255] transition-colors hover:bg-[#F4F6FF] hover:text-[#5266EB]"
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
                className="py-2 text-[15px] font-medium text-[#5266EB]"
              >
                Contact
              </a>
            </div>
          </div>
          <div className="mt-4">
            <a
              href="#hero-email"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                const emailInput = document.getElementById(
                  "hero-email-input"
                ) as HTMLInputElement | null;
                emailInput?.focus();
              }}
              className="flex w-full items-center justify-center rounded-full bg-[#5266EB] px-5 py-3 text-[14px] font-medium text-white transition-colors hover:bg-[#4357D8]"
            >
              Start a project
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
