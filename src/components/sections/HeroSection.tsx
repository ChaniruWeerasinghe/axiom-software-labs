"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { useToast } from "@/components/ui/Toast";
import { validateEmail } from "@/lib/validation";

/**
 * Full-bleed atmospheric Hero section modeled on the Mercury reference aesthetic.
 */
export function HeroSection() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { showToast } = useToast();

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    try {
      const nextValue = e.target.value;
      setEmail(nextValue);

      if (hasInteracted || nextValue.trim().length > 0) {
        if (!nextValue.trim()) {
          setEmailError(
            hasInteracted ? "Please enter your email address." : null
          );
        } else {
          const result = validateEmail(nextValue);
          setEmailError(result.error);
        }
      }
    } catch {
      setEmailError("Unable to process input.");
    }
  };

  const handleEmailBlur = () => {
    try {
      if (email.trim().length > 0) {
        setHasInteracted(true);
        const result = validateEmail(email);
        setEmailError(result.error);
      }
    } catch {
      // Safe fallback
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      setHasInteracted(true);
      const result = validateEmail(email);
      if (!result.isValid) {
        setEmailError(result.error);
        showToast({
          title: "Check your email address",
          message: result.error ?? "Please provide a valid email address.",
          variant: "warning",
        });
        return;
      }

      setIsSubmitting(true);
      setEmailError(null);

      // Simulate clean client-side handoff until contact API/section is connected
      setTimeout(() => {
        setIsSubmitting(false);
        showToast({
          title: "Proposal request noted",
          message: `We will reach out to ${email.trim()} with starter options and concept previews.`,
          variant: "success",
        });
        setEmail("");
        setHasInteracted(false);
      }, 250);
    } catch {
      setIsSubmitting(false);
      showToast({
        title: "Something went wrong",
        message: "Please try submitting your email again.",
        variant: "error",
      });
    }
  };

  const handleViewDemo = () => {
    try {
      const workSection = document.querySelector("#work");
      if (workSection) {
        workSection.scrollIntoView({ behavior: "smooth" });
        return;
      }
      showToast({
        title: "Demo showcase coming up next",
        message:
          "Our curated restaurant and local business concept previews will appear right below in the next build step.",
        variant: "info",
      });
    } catch {
      // Safe fallback
    }
  };

  return (
    <section
      aria-label="Hero"
      className="relative flex min-h-[calc(100vh-44px)] w-full flex-col justify-between overflow-hidden bg-[#1D2330]"
    >
      {/* Background Editorial Photography */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <Image
          src="/images/hero-landscape.jpg"
          alt="Minimalist oak studio desk overlooking a misty evergreen mountain valley at twilight"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Subtle atmospheric contrast scrim preserving natural sky and mountain tones */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1A2030]/45 via-[#222838]/20 to-[#141720]/35"
        />
      </div>

      {/* Integrated Navigation Bar */}
      <Navbar />

      {/* Centered Editorial Headline & CTA Cluster */}
      <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-5 pt-10 text-center sm:px-8 sm:pt-14 md:pt-16">
        <h1 className="max-w-3xl text-[2.45rem] font-normal leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(16,20,32,0.28)] sm:text-[3.5rem] md:text-[4.15rem]">
          Radically modern websites
        </h1>

        <p className="mt-4 max-w-[540px] text-[15.5px] font-normal leading-[1.5] tracking-[-0.005em] text-white/90 drop-shadow-[0_1px_10px_rgba(16,20,32,0.28)] sm:text-[18px]">
          Launch in days with fast, mobile-first craft built for local
          businesses ready to earn instant trust online.
        </p>

        {/* Inline Email Capture Pill + Secondary Demo Pill */}
        <div
          id="hero-email"
          className="mt-8 flex w-full max-w-[580px] flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            className={`flex w-full items-center rounded-full border bg-white/20 p-1.5 backdrop-blur-md transition-colors sm:w-auto sm:min-w-[365px] ${
              emailError
                ? "border-[#FCA5A5]/80 bg-white/25"
                : "border-white/30 focus-within:border-white/55 focus-within:bg-white/25"
            }`}
          >
            <label htmlFor="hero-email-input" className="sr-only">
              Enter your email
            </label>
            <input
              id="hero-email-input"
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={handleEmailChange}
              onBlur={handleEmailBlur}
              placeholder="Enter your email"
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "hero-email-error" : undefined}
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-[14px] text-white placeholder:text-white/80 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="shrink-0 cursor-pointer rounded-full bg-[#5266EB] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_14px_rgba(82,102,235,0.45)] transition-all hover:bg-[#4357D8] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : "Start a project"}
            </button>
          </form>

          <button
            type="button"
            onClick={handleViewDemo}
            className="w-full shrink-0 cursor-pointer rounded-full border border-white/30 bg-white/20 px-6 py-3.5 text-[14px] font-medium text-white backdrop-blur-md transition-all hover:bg-white/30 sm:w-auto"
          >
            Launch demo
          </button>
        </div>

        {/* Real-time inline validation warning */}
        {emailError && (
          <p
            id="hero-email-error"
            role="alert"
            className="mt-2.5 rounded-full border border-white/25 bg-[#1E202B]/80 px-4 py-1 text-[12.5px] font-medium text-[#FEE2E2] backdrop-blur-md"
          >
            {emailError}
          </p>
        )}
      </div>

      {/* Bottom Translucent Trust Pill */}
      <div className="relative z-20 mx-auto w-full max-w-3xl px-5 pb-6 pt-16 sm:pb-7">
        <div className="mx-auto w-fit rounded-xl border border-white/12 bg-[#161822]/75 px-5 py-2.5 text-center text-[11.5px] leading-relaxed text-white/85 backdrop-blur-md sm:text-[12px]">
          Axiom Software Labs is an independent software &amp; web collective.
          Built for speed, mobile UX, and flexible starter pricing for local
          businesses.
        </div>
      </div>
    </section>
  );
}
