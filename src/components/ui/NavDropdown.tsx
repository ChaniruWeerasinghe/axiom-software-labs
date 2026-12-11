"use client";

import React, { useEffect, useId, useRef, useState } from "react";

export interface DropdownOption {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

interface NavDropdownProps {
  label: string;
  items: DropdownOption[];
  onSelectItem?: (item: DropdownOption) => void;
}

/**
 * Custom-designed navigation dropdown panel matching the light luxury theme.
 */
export function NavDropdown({ label, items, onSelectItem }: NavDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const menuId = useId();

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      try {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      } catch {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  const handleMouseEnter = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    closeTimerRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  return (
    <div
      ref={containerRef}
      className="relative"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-normal text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <span>{label}</span>
        <svg
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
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

      {isOpen && (
        <div
          id={menuId}
          role="menu"
          className="absolute left-0 top-full z-40 mt-2 w-72 rounded-2xl border border-[#E6E8F0] bg-white p-2 shadow-[0_20px_50px_-12px_rgba(24,28,50,0.18)]"
        >
          <div className="flex flex-col gap-0.5">
            {items.map((item) => (
              <a
                key={item.label}
                href={item.href}
                role="menuitem"
                onClick={(e) => {
                  setIsOpen(false);
                  if (onSelectItem) {
                    onSelectItem(item);
                  }
                  if (item.href.startsWith("#")) {
                    const target = document.querySelector(item.href);
                    if (!target) {
                      e.preventDefault();
                    }
                  }
                }}
                className="group rounded-xl px-3.5 py-2.5 transition-colors hover:bg-[#F4F6FF]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13.5px] font-medium text-[#1E202B] group-hover:text-[#5266EB]">
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="rounded-full bg-[#EEF1FE] px-2 py-0.5 text-[11px] font-medium text-[#4357D8]">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-[#5A5E73]">
                  {item.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
