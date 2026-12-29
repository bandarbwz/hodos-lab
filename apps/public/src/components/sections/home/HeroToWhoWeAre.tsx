/**
 * @file apps/public/src/components/HeroToWhoWeAre.tsx
 * @description
 * Scroll-driven Hero -> WHO WE ARE stage.
 *
 * Refinements:
 * 1. Pixel-accurate color inversion: As the Warm Ivory (#F5F0E7) sheet rises,
 *    a dual-clipped headline stage instantly inverts every pixel of
 *    `WHERE / SKILLS / MEET / INDUSTRY` that touches the light sheet into
 *    Deep Burgundy (#4B0118), then morphs via SplitRoll into `WHO / WE / ARE`.
 * 2. Custom logo-style crossbar-less `A` (`useLogoA`) in `ARE`.
 * 3. Single-line pillar card titles (`Technical Innovation`, `Practical Skills`,
 *    `Industry Experience`, `Student Development`) with continuous sequential
 *    loop animations on all 4 icons.
 * 4. `Discover our identity & team` stays Deep Burgundy with no underline at
 *    rest, revealing a smooth copper underline on hover.
 */
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HodosEmblem } from "@/components/brand/BrandMark";
import { HeroTriangleGrid } from "@/components/brand/HeroTriangleGrid";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { usePageTransition } from "@/components/layout/TransitionProvider";

function InnovationIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-7 w-7 shrink-0">
      {/* Static crisp outline */}
      <path
        d="M7 27L18 9L29 27H23.2L18 18.2L12.8 27H7Z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      {/* Animated fill rising from bottom to top in a continuous loop */}
      <path
        d="M7 27L18 9L29 27H23.2L18 18.2L12.8 27H7Z"
        fill="currentColor"
        className="animate-hodos-apex-fill"
      />
    </svg>
  );
}

function PracticalSkillsIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-7 w-7 shrink-0">
      <path
        d="M6 24.5L18 31L30 24.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-hodos-step-1"
      />
      <path
        d="M6 18.5L18 25L30 18.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="animate-hodos-step-2"
      />
      <path
        d="M18 6L30 12.5L18 19L6 12.5L18 6Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
        className="animate-hodos-step-3"
      />
    </svg>
  );
}

function IndustryExperienceIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-7 w-7 shrink-0">
      <path
        d="M22 28C22 24.686 24.686 22 28 22"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="animate-hodos-step-1"
      />
      <path
        d="M15.5 28C15.5 21.096 21.096 15.5 28 15.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="animate-hodos-step-2"
      />
      <path
        d="M9 28C9 17.507 17.507 9 28 9"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        className="animate-hodos-step-3"
      />
    </svg>
  );
}

function StudentDevelopmentIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-7 w-7 shrink-0">
      <rect x="6" y="23" width="4.5" height="7" rx="1" fill="currentColor" className="animate-hodos-step-1" />
      <rect x="12.5" y="18" width="4.5" height="12" rx="1" fill="currentColor" className="animate-hodos-step-2" />
      <rect x="19" y="13" width="4.5" height="17" rx="1" fill="currentColor" className="animate-hodos-step-3" />
      <rect x="25.5" y="7" width="4.5" height="23" rx="1" fill="currentColor" className="animate-hodos-step-4" />
    </svg>
  );
}

const PILLARS = [
  { label: "Technical Innovation", icon: <InnovationIcon /> },
  { label: "Practical Skills", icon: <PracticalSkillsIcon /> },
  { label: "Industry Experience", icon: <IndustryExperienceIcon /> },
  { label: "Student Development", icon: <StudentDevelopmentIcon /> },
];

function MorphLine({
  heroWord,
  whoWord,
  switched,
  heroColor,
  whoColor,
  useLogoA = false,
}: {
  heroWord: string;
  whoWord: string;
  switched: boolean;
  heroColor: string;
  whoColor: string;
  useLogoA?: boolean;
}) {
  return (
    <span className="relative block overflow-hidden">
      <span
        style={{ color: heroColor }}
        className={`block transition-all duration-[360ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          switched
            ? "-translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <SplitRollWord word={heroWord} />
      </span>

      <span
        style={{ color: whoColor }}
        className={`absolute left-0 top-0 block transition-all duration-[360ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          switched
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }`}
      >
        <SplitRollWord word={whoWord} useLogoA={useLogoA} />
      </span>
    </span>
  );
}

function HeadlineBlock({
  switched,
  surfaceMode,
}: {
  switched: boolean;
  surfaceMode: "dark" | "light";
}) {
  const mainColor = surfaceMode === "light" ? "#4B0118" : "#FEE7D1";

  return (
    <div className="font-display text-[2.35rem] font-extrabold uppercase leading-[0.94] tracking-[-0.025em] sm:text-[3.8rem] md:text-[4.6rem] lg:text-[5.5rem] xl:text-[6.2rem]">
      <MorphLine
        heroWord="WHERE"
        whoWord="WHO"
        switched={switched}
        heroColor={mainColor}
        whoColor="#4B0118"
      />
      <MorphLine
        heroWord="SKILLS"
        whoWord="WE"
        switched={switched}
        heroColor={mainColor}
        whoColor="#4B0118"
      />
      <span
        className={`block overflow-hidden transition-all duration-[320ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          switched
            ? "max-h-0 -translate-y-4 opacity-0"
            : "max-h-[1.1em] translate-y-0 opacity-100"
        }`}
      >
        <span style={{ color: mainColor }} className="block">
          <SplitRollWord word="MEET" />
        </span>
      </span>
      <MorphLine
        heroWord="INDUSTRY"
        whoWord="ARE"
        switched={switched}
        heroColor="#D56630"
        whoColor="#D56630"
        useLogoA
      />
    </div>
  );
}

export function HeroToWhoWeAre() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const { navigateWithTransition } = usePageTransition();
  const [progress, setProgress] = useState(0);
  const [cutPx, setCutPx] = useState<number | null>(null);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const p = scrolled / total;
      setProgress(p);

      // Compute exact pixel cut where the rising ivory sheet intersects the headline
      const hEl = headlineRef.current;
      if (hEl) {
        const hRect = hEl.getBoundingClientRect();
        const sP = Math.min(1, Math.max(0, p / 0.65));
        const sheetTopPx = (1 - sP) * window.innerHeight;
        const cut = Math.max(0, Math.min(hRect.height, sheetTopPx - hRect.top));
        setCutPx(cut);
      }
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const switched = progress >= 0.56;
  // H emblem finishes receding by progress = 0.42 (well before cards appear at 0.52)
  const emblemP = Math.min(1, progress / 0.42);
  const emblemScale = 1 - emblemP * 0.22;
  const emblemOpacity = Math.max(0, 1 - emblemP);
  const emblemY = -emblemP * 28;

  // Warm Ivory sheet rises from bottom over [0 .. 0.65]
  const sheetP = Math.min(1, Math.max(0, progress / 0.65));
  const sheetTranslateY = (1 - sheetP) * 100;

  // Scroll-driven reveal for 2x2 cards & bottom strip (no lagging CSS timer on fast scroll!)
  const whoContentP = Math.min(1, Math.max(0, (progress - 0.52) / 0.22));
  const whoTranslateY = (1 - whoContentP) * 24;

  return (
    <div ref={runwayRef} className="relative h-[190svh] bg-[#4B0118]">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Layer 1: Dark Burgundy Hero Background + Triangle Grid + Receding H Emblem */}
        <div className="absolute inset-0 bg-[#4B0118]">
          <HeroTriangleGrid />

          <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-end px-6 sm:px-10 lg:px-14">
            <div
              style={{
                transform: `translate3d(0, ${emblemY.toFixed(1)}px, 0) scale(${emblemScale.toFixed(3)})`,
                opacity: emblemOpacity.toFixed(3),
              }}
              className="hidden lg:flex lg:pr-4 will-change-transform"
            >
              <HodosEmblem className="animate-hodos-float h-auto w-[355px] select-none xl:w-[390px]" />
            </div>
          </div>
        </div>

        {/* Layer 2: Rising Warm Ivory (#F5F0E7) Sheet */}
        <div
          style={{
            transform: `translate3d(0, ${sheetTranslateY.toFixed(2)}%, 0)`,
          }}
          className="absolute inset-0 bg-[#F5F0E7] shadow-[0_-24px_60px_rgba(28,0,8,0.22)] will-change-transform"
        />

        {/* Layer 3: Dual-clipped Foreground Stage for Instant Color Inversion */}
        <div
          className={`relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col px-6 sm:px-10 lg:justify-center lg:px-14 lg:pt-14 lg:pb-0 ${
            switched ? "justify-start pt-20 pb-6" : "justify-center pt-8 pb-8"
          }`}
        >
          {/* Mobile-only H Emblem stacked cleanly above the eyebrow & headline (BridgeHub-inspired) */}
          <div
            style={{
              opacity: emblemOpacity.toFixed(3),
              transform: `translate3d(0, ${emblemY.toFixed(1)}px, 0) scale(${emblemScale.toFixed(3)})`,
            }}
            className={`mb-5 origin-left will-change-transform lg:hidden ${
              switched ? "hidden" : "block"
            }`}
          >
            <HodosEmblem className="animate-hodos-float h-auto w-[64px] select-none sm:w-[82px]" />
          </div>

          <p
            style={{ opacity: Math.max(0, 1 - progress * 2.8) }}
            className="font-body text-[10px] font-medium uppercase tracking-[0.22em] text-[#FEE7D1]/65 sm:text-xs sm:tracking-[0.24em] lg:text-sm"
          >
            HODOS LAB &nbsp;·&nbsp; CYBER JAYA &nbsp;·&nbsp; EST. 2027
          </p>

          <div className="mt-3 grid w-full grid-cols-1 items-center gap-5 sm:mt-4 sm:gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left: Dual-clipped Headline (instantly dark #4B0118 wherever the ivory sheet reaches!) */}
            <div ref={headlineRef} className="relative lg:col-span-5">
              {/* Warm Ivory version clipped ABOVE the rising sheet */}
              <h1
                style={{
                  clipPath:
                    cutPx === null
                      ? "inset(0 0 0 0)"
                      : `inset(0 0 calc(100% - ${cutPx.toFixed(1)}px) 0)`,
                }}
              >
                <HeadlineBlock switched={switched} surfaceMode="dark" />
              </h1>

              {/* Deep Burgundy version clipped INSIDE the rising ivory sheet */}
              <div
                aria-hidden="true"
                style={{
                  clipPath:
                    cutPx === null
                      ? "inset(100% 0 0 0)"
                      : `inset(${cutPx.toFixed(1)}px 0 0 0)`,
                }}
                className={`absolute inset-0 ${
                  cutPx !== null && cutPx <= 2
                    ? "pointer-events-auto"
                    : "pointer-events-none"
                }`}
              >
                <HeadlineBlock switched={switched} surfaceMode="light" />
              </div>
            </div>

            {/* Right: 2x2 Single-Line Pillar Cards (scroll-driven, zero ghosting on fast scroll) */}
            <div
              style={{
                opacity: whoContentP.toFixed(3),
                transform: `translate3d(0, ${whoTranslateY.toFixed(1)}px, 0)`,
              }}
              className={`grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-4 lg:col-span-7 lg:grid will-change-transform ${
                whoContentP > 0.02
                  ? "grid pointer-events-auto"
                  : "hidden pointer-events-none"
              }`}
            >
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.label}
                  className="group flex items-center gap-3.5 rounded-xl border border-[#4B0118]/12 bg-[#FBF7EF]/92 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D56630]/45 hover:bg-[#FBF7EF] hover:shadow-[0_14px_32px_-18px_rgba(75,1,24,0.22)] sm:gap-4 sm:rounded-2xl sm:px-6 sm:py-6 lg:py-7"
                >
                  <div className="scale-90 text-[#4B0118] transition-colors duration-300 group-hover:text-[#D56630] sm:scale-100">
                    {pillar.icon}
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-6 w-px shrink-0 bg-[#4B0118]/14 sm:h-9"
                  />
                  <span className="whitespace-nowrap font-heading text-xs font-bold text-[#4B0118] sm:text-base xl:text-[17px]">
                    {pillar.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom WHO WE ARE Strip (scroll-driven) */}
          <div
            style={{
              opacity: whoContentP.toFixed(3),
              transform: `translate3d(0, ${whoTranslateY.toFixed(1)}px, 0)`,
            }}
            className={`mt-5 lg:mt-10 lg:block will-change-transform ${
              whoContentP > 0.02
                ? "block pointer-events-auto"
                : "hidden pointer-events-none"
            }`}
          >
            <div className="flex flex-col items-start justify-between gap-4 sm:gap-6 lg:flex-row lg:items-end">
              <p className="max-w-3xl font-body text-[13px] leading-relaxed text-[#211D1C]/85 sm:text-base lg:text-lg">
                HODOS LAB is a student-driven technical innovation lab that
                bridges academic learning and real-world industry experience. We
                empower students through hands-on projects, expert mentorship,
                industry exposure, and collaborative learning.
              </p>

              {/* No underline at rest; underline expands cleanly on hover without orange text flash */}
              <Link
                href="/about"
                onClick={(e) => navigateWithTransition("/about", "About", e)}
                className="group relative inline-flex shrink-0 items-center gap-2.5 pb-1.5 font-heading text-sm font-bold text-[#4B0118] sm:text-base"
              >
                <span>Discover our identity &amp; team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#D56630] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
