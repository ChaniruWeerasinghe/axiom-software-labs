"use client";

import React, { useId } from "react";

export interface DropdownOption {
  label: string;
  description: string;
  href: string;
  badge?: string;
}

interface NavDropdownProps {
  label: string;
  items: DropdownOption[];
  isOpen: boolean;
  tone?: "light" | "dark";
  onOpen: () => void;
  onToggle: () => void;
  onClose: () => void;
  onScheduleClose: () => void;
  onSelectItem?: (item: DropdownOption) => void;
}

/**
 * Custom-designed controlled navigation dropdown panel matching the light luxury theme.
 * `tone="light"` renders white text over the hero backdrop; `tone="dark"` renders charcoal text over the sticky white header.
 */
export function NavDropdown({
  label,
  items,
  isOpen,
  tone = "light",
  onOpen,
  onToggle,
  onClose,
  onScheduleClose,
  onSelectItem,
}: NavDropdownProps) {
  const menuId = useId();

  const triggerToneClasses =
    tone === "light"
      ? isOpen
        ? "bg-white/15 text-white focus-visible:outline-white"
        : "text-white/90 hover:bg-white/10 hover:text-white focus-visible:outline-white"
      : isOpen
        ? "bg-[#F4F6FF] text-[#5266EB] focus-visible:outline-[#5266EB]"
        : "text-[#1E202B] hover:bg-[#F4F6FF] hover:text-[#5266EB] focus-visible:outline-[#5266EB]";

  return (
    <div
      className="relative"
      onMouseEnter={onOpen}
      onMouseLeave={onScheduleClose}
    >
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={menuId}
        onClick={onToggle}
        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] font-normal transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${triggerToneClasses}`}
      >
        <span>{label}</span>
        <svg
          width="11"
          height="11"
          viewBox="0 0 12 12"
          fill="none"
          aria-hidden="true"
          className={`transition-transform duration-150 ${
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
        /* Transparent pt-2 bridge keeps hover active between trigger and card */
        <div
          id={menuId}
          role="menu"
          className="absolute left-0 top-full z-40 w-72 pt-2"
        >
          <div className="rounded-2xl border border-[#E6E8F0] bg-white p-2 shadow-[0_20px_50px_-12px_rgba(24,28,50,0.18)]">
            <div className="flex flex-col gap-0.5">
              {items.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  role="menuitem"
                  onClick={(e) => {
                    onClose();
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
        </div>
      )}
    </div>
  );
}
