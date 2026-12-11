"use client";

import React, { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { Navbar } from "@/components/layout/Navbar";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { PixelWaveBackdrop } from "@/components/ui/PixelWaveBackdrop";
import { useToast } from "@/components/ui/Toast";
import { SITE_CONFIG } from "@/config/site";
import { useInView } from "@/lib/useInView";
import { validateEmail } from "@/lib/validation";

const FULL_PLACEHOLDER = "Enter your email";

/**
 * Full-bleed atmospheric Hero section modeled on the Mercury reference aesthetic,
 * featuring multi-style entrance choreography (masked bottom-up headline words,
 * blur-settle subheadline, opposing CTA glides, real-time placeholder typing)
 * and GPU-composited Lenis scroll parallax.
 */
export function HeroSection() {
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [typedPlaceholder, setTypedPlaceholder] = useState("");
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const contentLayerRef = useRef<HTMLDivElement>(null);

  const { ref: headlineRef, inView: isHeadlineInView } =
    useInView<HTMLDivElement>({
      threshold: 0.15,
      rootMargin: "-20px 0px -24px 0px",
      initialInView: true,
    });
  const { ref: ctaRef, inView: isCtaInView } = useInView<HTMLDivElement>({
    threshold: 0.15,
    rootMargin: "-20px 0px -24px 0px",
    initialInView: true,
  });

  const { showToast } = useToast();
  const { scrollToTarget } = useSmoothScroll();

  useEffect(() => {
    if (!isCtaInView) {
      const rafId = requestAnimationFrame(() => setTypedPlaceholder(""));
      return () => cancelAnimationFrame(rafId);
    }

    let charIndex = 0;
    let intervalId: ReturnType<typeof setInterval> | null = null;

    const startTimer = setTimeout(() => {
      intervalId = setInterval(() => {
        charIndex += 1;
        setTypedPlaceholder(FULL_PLACEHOLDER.slice(0, charIndex));
        if (charIndex >= FULL_PLACEHOLDER.length && intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }, 48);
    }, 520);

    return () => {
      clearTimeout(startTimer);
      if (intervalId) clearInterval(intervalId);
    };
  }, [isCtaInView]);

  const updateParallax = (scroll: number) => {
    try {
      const clampedScroll = Math.max(0, Math.min(scroll, 950));
      if (heroRef.current) {
        // Hero moves up at ~0.58x speed while z-20 Section 2 rises at 1.0x over it
        heroRef.current.style.transform = `translate3d(0, ${clampedScroll * 0.42}px, 0)`;
      }
      if (bgLayerRef.current) {
        const yOffset = clampedScroll * 0.1;
        bgLayerRef.current.style.transform = `translate3d(0, ${yOffset}px, 0) scale(1.04)`;
      }
      if (contentLayerRef.current) {
        const contentOffset = clampedScroll * -0.05;
        const nextOpacity = Math.max(0.2, 1 - clampedScroll / 540);
        contentLayerRef.current.style.transform = `translate3d(0, ${contentOffset}px, 0)`;
        contentLayerRef.current.style.opacity = `${nextOpacity}`;
      }
    } catch {
      // Safe fallback
    }
  };

  useLenis(({ scroll }) => {
    updateParallax(scroll);
  });

  useEffect(() => {
    updateParallax(window.scrollY);
    const rafId = requestAnimationFrame(() => updateParallax(window.scrollY));
    const onScroll = () => updateParallax(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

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

  const headlineWords = SITE_CONFIG.hero.headline.split(" ");

  return (
    <section
      ref={heroRef}
      id="hero-section"
      aria-label="Hero"
      className="relative z-10 flex min-h-[calc(100vh-44px)] w-full flex-col justify-between overflow-hidden bg-[#1D2330] will-change-transform"
    >
      {/* Background Editorial Photography with Entrance Settle + GPU Parallax */}
      <div
        ref={bgLayerRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
        style={{ transform: "translate3d(0, 0, 0) scale(1.04)" }}
      >
        <PixelWaveBackdrop onSlideChange={setActiveSlideIndex} />
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-gradient-to-b from-[#1A2030]/45 via-[#222838]/20 to-[#141720]/35"
        />
      </div>

      {/* Integrated Navigation Bar */}
      <Navbar variant="hero" />

      {/* Centered Editorial Headline & CTA Cluster */}
      <div
        ref={contentLayerRef}
        className="relative z-20 mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-5 pt-10 text-center will-change-transform sm:px-8 sm:pt-14 md:pt-16"
      >
        <div
          className={`flex w-full flex-col items-center transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            activeSlideIndex === 1
              ? "pointer-events-none opacity-0"
              : "opacity-100"
          }`}
        >
        <div ref={headlineRef} className="flex flex-col items-center">
          {/* Masked bottom-to-up word-by-word headline reveal */}
          <h1 className="max-w-4xl text-[2.35rem] font-normal leading-[1.08] tracking-[-0.03em] text-white drop-shadow-[0_2px_18px_rgba(16,20,32,0.28)] sm:text-[3.25rem] md:text-[3.85rem]">
            {headlineWords.map((word, index) => (
              <span
                key={`${word}-${index}`}
                className="inline-block overflow-hidden align-bottom pb-1"
              >
                <span
                  className={
                    isHeadlineInView
                      ? "animate-axiom-word-up inline-block"
                      : "inline-block translate-y-[115%] opacity-0"
                  }
                  style={
                    isHeadlineInView
                      ? { animationDelay: `${120 + index * 150}ms` }
                      : undefined
                  }
                >
                  {word}
                </span>
                {index < headlineWords.length - 1 ? "\u00A0" : ""}
              </span>
            ))}
          </h1>

          {/* Blur-to-crisp subheadline settle */}
          <p
            className={`mt-3 max-w-[540px] text-[15.5px] font-normal leading-[1.5] tracking-[-0.005em] text-white/90 drop-shadow-[0_1px_10px_rgba(16,20,32,0.28)] sm:text-[18px] ${
              isHeadlineInView
                ? "animate-axiom-blur-settle"
                : "translate-y-3 opacity-0"
            }`}
            style={isHeadlineInView ? { animationDelay: "460ms" } : undefined}
          >
            {SITE_CONFIG.hero.subheadline}
          </p>
        </div>

        {/* Opposing directional entrance for Email Pill (from left) + Demo Pill (from right) */}
        <div
          ref={ctaRef}
          id="hero-email"
          className="mt-8 flex w-full max-w-[580px] flex-col items-center justify-center gap-3 sm:flex-row"
        >
          <form
            onSubmit={handleSubmit}
            noValidate
            style={isCtaInView ? { animationDelay: "180ms" } : undefined}
            className={`${
              isCtaInView ? "animate-axiom-from-left" : "opacity-0"
            } flex w-full items-center rounded-full border bg-white/20 p-1.5 backdrop-blur-md transition-colors sm:w-auto sm:min-w-[365px] ${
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
              placeholder={typedPlaceholder || " "}
              aria-label="Enter your email"
              aria-invalid={Boolean(emailError)}
              aria-describedby={emailError ? "hero-email-error" : undefined}
              className="min-w-0 flex-1 bg-transparent px-4 py-2 text-[14px] text-white placeholder:text-white/80 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isSubmitting}
              className="shrink-0 cursor-pointer rounded-full bg-[#347455] px-5 py-2.5 text-[14px] font-medium text-white shadow-[0_4px_14px_rgba(52,116,85,0.45)] transition-all hover:bg-[#285C43] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? "Sending..." : SITE_CONFIG.hero.primaryCta}
            </button>
          </form>

          <button
            type="button"
            onClick={handleViewDemo}
            style={isCtaInView ? { animationDelay: "280ms" } : undefined}
            className={`${
              isCtaInView ? "animate-axiom-from-right" : "opacity-0"
            } w-full shrink-0 cursor-pointer rounded-full border border-white/30 bg-white/20 px-6 py-3.5 text-[14px] font-medium text-white backdrop-blur-md transition-all hover:bg-white/30 sm:w-auto`}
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
      </div>
    </section>
  );
}
