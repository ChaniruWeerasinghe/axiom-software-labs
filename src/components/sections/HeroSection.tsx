"use client";

import Image from "next/image";
import React, { useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Navbar } from "@/components/layout/Navbar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { useToast } from "@/components/ui/Toast";
import { SITE_CONFIG } from "@/config/site";
import { validateEmail } from "@/lib/validation";

/**
 * Full-bleed atmospheric Hero section modeled on the Mercury reference aesthetic,
 * enhanced with GPU-composited Lenis parallax and staggered entrance choreography.
 */
export function HeroSection() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);

  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

  useLenis(({ scroll }) => {
    try {
      const clampedScroll = Math.max(0, Math.min(scroll, 900));
      if (bgLayerRef.current) {
        const yOffset = clampedScroll * 0.14;
        bgLayerRef.current.style.transform = `translate3d(0, ${yOffset}px, 0) scale(1.04)`;
      }
      if (contentLayerRef.current) {
        const contentOffset = clampedScroll * -0.06;
        const nextOpacity = Math.max(0.2, 1 - clampedScroll / 540);
        contentLayerRef.current.style.transform = `translate3d(0, ${contentOffset}px, 0)`;
        contentLayerRef.current.style.opacity = `${nextOpacity}`;
      }
    } catch {
      // Safe fallback
    }
  });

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
      const workSection = document.querySelector<HTMLElement>("#work");
      if (workSection) {
        scrollToTarget(workSection, { offset: -72 });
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
      id="hero-section"
      aria-label="Hero"
      className="relative flex min-h-[calc(100vh-44px)] w-full flex-col justify-between overflow-hidden bg-[#1D2330]"
    >
      {/* Background Editorial Photography with GPU Parallax */}
      <div
        ref={bgLayerRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.04)" }}
      >
        <Image
          src="/images/hero-landscape.jpg"
          alt="Minimalist oak studio desk overlooking a misty evergreen mountain valley at twilight"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1A2030]/45 via-[#222838]/20 to-[#141720]/35"
        />
      </div>

      {/* Integrated Navigation Bar */}
      <Navbar variant="hero" />

      {/* Centered Editorial Headline & CTA Cluster */}
      <div
        ref={contentLayerRef}
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-5 pt-10 text-center will-change-transform sm:px-8 sm:pt-14 md:pt-16"
      >
        <h1 className="animate-axiom-headline max-w-4xl text-[2.35rem] font-normal leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(16,20,32,0.28)] sm:text-[3.25rem] md:text-[3.85rem]">
          {SITE_CONFIG.hero.headline}
        </h1>

        <p
          className="animate-axiom-rise mt-4 max-w-[540px] text-[15.5px] font-normal leading-[1.5] tracking-[-0.005em] text-white/90 drop-shadow-[0_1px_10px_rgba(16,20,32,0.28)] sm:text-[18px]"
          style={{ animationDelay: "80ms" }}
        >
          {SITE_CONFIG.hero.subheadline}
        </p>

        {/* Inline Email Capture Pill + Secondary Demo Pill */}
        <div
          id="hero-email"
          className="animate-axiom-rise mt-8 flex w-full max-w-[580px] flex-col items-center justify-center gap-3 sm:flex-row"
          style={{ animationDelay: "160ms" }}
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
              {isSubmitting ? "Sending..." : SITE_CONFIG.hero.primaryCta}
            </button>
          </form>

          <button
            type="button"
            onClick={handleViewDemo}
            className="w-full shrink-0 cursor-pointer rounded-full border border-white/30 bg-white/20 px-6 py-3.5 text-[14px] font-medium text-white backdrop-blur-md transition-all hover:bg-white/30 sm:w-auto"
          >
            {SITE_CONFIG.hero.secondaryCta}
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
      <div
        className="animate-axiom-rise relative z-20 mx-auto w-full max-w-3xl px-5 pb-6 pt-16 sm:pb-7"
        style={{ animationDelay: "240ms" }}
      >
        <div className="mx-auto w-fit rounded-xl border border-white/12 bg-[#161822]/75 px-5 py-2.5 text-center text-[11.5px] leading-relaxed text-white/85 backdrop-blur-md sm:text-[12px]">
          {SITE_CONFIG.hero.trustNote}
        </div>
      </div>
    </section>
  );
}
