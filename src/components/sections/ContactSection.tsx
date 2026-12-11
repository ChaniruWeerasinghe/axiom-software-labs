"use client";

import React, { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { RoboticTypeText } from "@/components/ui/RoboticTypeText";
import { useToast } from "@/components/ui/Toast";

const SERVICE_OPTIONS = [
  "Starter Storefront Package",
  "Modern Mobile Redesign",
  "Site Recovery & SSL Migration",
  "Custom Software / Portal",
] as const;

type ServiceOption = (typeof SERVICE_OPTIONS)[number];

function validateName(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your name.";
  if (/\d/.test(trimmed)) return "Name cannot contain numbers.";
  if (trimmed.length < 2) return "Name must be at least 2 characters.";
  return null;
}

function validateEmail(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return "Please enter your email address.";
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) return "Please enter a valid email address.";
  return null;
}

function validatePhone(value: string): string | null {
  const cleaned = value.replace(/[\s()-]/g, "");
  if (!cleaned) return "Please enter your phone number.";
  // Sri Lankan: 0XXXXXXXXX (10 digits), XXXXXXXXX (9 digits), or +94XXXXXXXXX
  const slLocal10 = /^0\d{9}$/;
  const slLocal9 = /^\d{9}$/;
  const slIntl = /^\+94\d{9}$/;
  // General international: + followed by 7 to 15 digits
  const intlGeneral = /^\+[1-9]\d{6,14}$/;

  if (
    slLocal10.test(cleaned) ||
    slLocal9.test(cleaned) ||
    slIntl.test(cleaned) ||
    intlGeneral.test(cleaned)
  ) {
    return null;
  }
  return "Enter a valid Sri Lankan (07XXXXXXXX / +947XXXXXXXX) or international (+...) number.";
}

/**
 * Editorial Contact & Project Inquiry Section (#contact) with real-time
 * validation for Name, Email, Sri Lankan/international Phone, and a custom
 * service selector dropdown.
 */
export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<ServiceOption>(SERVICE_OPTIONS[1]);
  const [notes, setNotes] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const [touched, setTouched] = useState<{
    name: boolean;
    email: boolean;
    phone: boolean;
  }>({ name: false, email: false, phone: false });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const { showToast } = useToast();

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

  const nameError = touched.name ? validateName(name) : null;
  const emailError = touched.email ? validateEmail(email) : null;
  const phoneError = touched.phone ? validatePhone(phone) : null;

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setTouched({ name: true, email: true, phone: true });
      const nErr = validateName(name);
      const eErr = validateEmail(email);
      const pErr = validatePhone(phone);

      if (nErr || eErr || pErr) {
        const firstErr = nErr ?? eErr ?? pErr ?? "Please check your details.";
        showToast({
          title: "Check your inquiry details",
          message: firstErr,
          variant: "error",
        });
        return;
      }

      showToast({
        title: "Inquiry received",
        message: `Thanks ${name.trim()} — our co-founders will reply within 24 hours about ${service}.`,
        variant: "success",
      });

      setName("");
      setEmail("");
      setPhone("");
      setNotes("");
      setTouched({ name: false, email: false, phone: false });
    } catch {
      showToast({
        title: "Unable to send",
        message: "Please try again or email hello@axiomsoftwarelabs.com.",
        variant: "error",
      });
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden border-t border-[#ECEEF4] bg-white text-[#1E202B]"
    >
      <div className="mx-auto max-w-[1260px] px-5 py-12 sm:px-8 sm:py-24 lg:py-28">
        {/* Top Micro-Header Bar */}
        <Reveal direction="up" distancePx={14}>
          <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-[#5A5E73]">
            <span className="inline-flex items-center gap-2 text-[#1E202B]">
              <span className="h-2 w-2 rounded-full bg-[#347455]" aria-hidden="true" />
              <span>Axiom Software Labs — Inquiries</span>
            </span>
            <span>05 · Start A Project</span>
            <span className="hidden sm:inline">24-Hour Response</span>
          </div>
        </Reveal>

        {/* Two-Card Editorial Layout */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:mt-14 lg:grid-cols-12">
          {/* Left: White Inquiry Form Card */}
          <Reveal direction="up" distancePx={22} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[#E6E8F0] bg-white p-7 shadow-[0_28px_64px_-16px_rgba(24,28,50,0.1)] sm:p-9"
            >
              <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-[#5A5E73]">
                <span>Project Brief</span>
                <span>Direct Co-Founder Review</span>
              </div>

              <h2
                id="contact-heading"
                className="mt-4 text-[1.9rem] font-normal leading-[1.15] tracking-[-0.025em] text-[#1E202B] sm:text-[2.35rem]"
              >
                Tell us what you&apos;re{" "}
                <em className="font-serif italic text-[#347455]">building.</em>
              </h2>

              <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5A5E73]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (!touched.name) setTouched((t) => ({ ...t, name: true }));
                    }}
                    onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                    placeholder="Kasun Perera"
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[14px] text-[#1E202B] placeholder:text-[#8E93A6] focus:outline-none ${
                      nameError
                        ? "border-[#DC2626]"
                        : "border-[#E6E8F0] focus:border-[#347455]"
                    }`}
                  />
                  {nameError && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#DC2626]">
                      {nameError}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5A5E73]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (!touched.email) setTouched((t) => ({ ...t, email: true }));
                    }}
                    onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                    placeholder="you@business.lk"
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[14px] text-[#1E202B] placeholder:text-[#8E93A6] focus:outline-none ${
                      emailError
                        ? "border-[#DC2626]"
                        : "border-[#E6E8F0] focus:border-[#347455]"
                    }`}
                  />
                  {emailError && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#DC2626]">
                      {emailError}
                    </p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5A5E73]"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (!touched.phone) setTouched((t) => ({ ...t, phone: true }));
                    }}
                    onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                    placeholder="077 123 4567 or +94771234567"
                    className={`mt-2 w-full rounded-xl border bg-white px-4 py-3 text-[14px] text-[#1E202B] placeholder:text-[#8E93A6] focus:outline-none ${
                      phoneError
                        ? "border-[#DC2626]"
                        : "border-[#E6E8F0] focus:border-[#347455]"
                    }`}
                  />
                  {phoneError && (
                    <p role="alert" className="mt-1.5 text-[12px] text-[#DC2626]">
                      {phoneError}
                    </p>
                  )}
                </div>

                {/* Custom Service Selector Dropdown */}
                <div ref={dropdownRef} className="relative">
                  <span className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5A5E73]">
                    Service / Tier
                  </span>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={dropdownOpen}
                    className="mt-2 flex w-full cursor-pointer items-center justify-between rounded-xl border border-[#E6E8F0] bg-white px-4 py-3 text-left text-[14px] text-[#1E202B] transition-colors hover:border-[#347455]"
                  >
                    <span className="truncate">{service}</span>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                      className={`shrink-0 text-[#5A5E73] transition-transform duration-200 ${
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
                      aria-label="Select service tier"
                      className="absolute left-0 z-30 mt-2 w-full overflow-hidden rounded-2xl border border-[#E6E8F0] bg-white py-1.5 shadow-[0_20px_48px_-12px_rgba(24,28,50,0.14)]"
                    >
                      {SERVICE_OPTIONS.map((option) => {
                        const isActive = option === service;
                        return (
                          <li key={option}>
                            <button
                              type="button"
                              role="option"
                              aria-selected={isActive}
                              onClick={() => {
                                setService(option);
                                setDropdownOpen(false);
                              }}
                              className={`flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left text-[13.5px] transition-colors ${
                                isActive
                                  ? "bg-[#EDF7F2] font-medium text-[#285C43]"
                                  : "text-[#4A4E63] hover:bg-[#F2FAF6] hover:text-[#1E202B]"
                              }`}
                            >
                              <span>{option}</span>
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
              </div>

              {/* Project Notes */}
              <div className="mt-5">
                <label
                  htmlFor="contact-notes"
                  className="block font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#5A5E73]"
                >
                  Project Notes (Optional)
                </label>
                <textarea
                  id="contact-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share your Google Maps link, current website, or timeline..."
                  className="mt-2 w-full resize-none rounded-xl border border-[#E6E8F0] bg-white px-4 py-3 text-[14px] text-[#1E202B] placeholder:text-[#8E93A6] focus:border-[#347455] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#347455] px-7 py-3.5 text-[14px] font-medium text-white shadow-[0_8px_22px_rgba(52,116,85,0.28)] transition-colors hover:bg-[#285C43]"
                >
                  <span>Send project inquiry</span>
                  <span aria-hidden="true">&rarr;</span>
                </button>
                <span className="font-mono text-[11px] text-[#5A5E73]">
                  No spam · Free 24h audit
                </span>
              </div>
            </form>
          </Reveal>

          {/* Right: Dark Editorial Contact Card */}
          <Reveal direction="up" distancePx={22} delayMs={120} className="lg:col-span-5">
            <div className="rounded-2xl bg-[#161822] p-7 text-white shadow-[0_32px_72px_-16px_rgba(16,20,32,0.32)] sm:p-9 lg:rotate-1">
              <div className="flex items-center justify-between font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/50">
                <span>Direct Line</span>
                <span>Colombo, LK</span>
              </div>

              <h3 className="mt-5 text-[1.85rem] font-normal leading-[1.1] tracking-[-0.025em] sm:text-[2.2rem]">
                Let&apos;s ship something{" "}
                <em className="font-serif italic text-[#86EFAC]">fast.</em>
              </h3>
              <p className="mt-3 text-[14px] leading-relaxed text-white/75">
                <RoboticTypeText
                  text="Every inquiry goes straight to our five co-founders—no sales reps, no generic templates, and a live preview before you commit."
                  speedMs={11}
                  delayMs={200}
                />
              </p>

              <div className="mt-8 space-y-4 border-t border-white/10 pt-6 text-[13.5px]">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Email
                  </p>
                  <p className="mt-1 font-medium text-white">
                    hello@axiomsoftwarelabs.com
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Studio Base
                  </p>
                  <p className="mt-1 font-medium text-white">
                    Colombo, Sri Lanka · Remote Worldwide
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/45">
                    Turnaround
                  </p>
                  <p className="mt-1 font-medium text-[#86EFAC]">
                    5–7 Days for Starter Storefronts
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bottom Tag */}
        <Reveal direction="up" distancePx={14} delayMs={100}>
          <div className="mt-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-[#5A5E73]">
            <span>Zero-Obligation Discovery</span>
            <span>07 / 07</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
