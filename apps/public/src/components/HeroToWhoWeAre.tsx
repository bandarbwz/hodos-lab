/**
 * @file apps/public/src/components/HeroToWhoWeAre.tsx
 * @description
 * Scroll-driven Hero -> WHO WE ARE stage (BridgeHub + Parallax choreography).
 *
 * Behavior:
 * - Uses a 190svh scroll runway with a `sticky top-0 h-svh` viewport stage:
 *   1. At scroll top (`p = 0`): Displays the full Deep Burgundy (`#4B0118`)
 *      Hero with `HeroTriangleGrid`, `WHERE / SKILLS / MEET / INDUSTRY`
 *      (`SplitRollWord`), and the floating `<HodosEmblem />` (`H`).
 *   2. As the user scrolls down:
 *      - The `<HodosEmblem />` scales down and recedes backward (`scale`, `opacity`).
 *      - The Warm Ivory (`#F5F0E7`) `WHO WE ARE` surface rises smoothly over
 *        the dark Hero background with subtle parallax.
 *      - Crossing the handoff threshold (`p >= 0.42`), the headline words
 *        roll via `SplitRoll` transition from `WHERE / SKILLS / MEET / INDUSTRY`
 *        into `WHO / WE / ARE`, while the 2x2 pillar cards, divider, mission
 *        copy, and `/about` CTA reveal cleanly.
 *   3. Scrolling back up reverses smoothly back to the Hero.
 */
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HodosEmblem } from "./BrandMark";
import { HeroTriangleGrid } from "./HeroTriangleGrid";
import { SplitRollWord } from "./SplitRollWord";
import { usePageTransition } from "./TransitionProvider";

function InnovationIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0">
      <path d="M7 27L18 9L29 27H23.2L18 18.2L12.8 27H7Z" fill="currentColor" />
    </svg>
  );
}

function PracticalSkillsIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0">
      <path d="M18 6L30 12.5L18 19L6 12.5L18 6Z" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M6 18.5L18 25L30 18.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 24.5L18 31L30 24.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function IndustryExperienceIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0">
      <path d="M9 28C9 17.507 17.507 9 28 9" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M15.5 28C15.5 21.096 21.096 15.5 28 15.5" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M22 28C22 24.686 24.686 22 28 22" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

function StudentDevelopmentIcon() {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className="h-8 w-8 shrink-0">
      <rect x="6" y="23" width="4.5" height="7" rx="1" fill="currentColor" />
      <rect x="12.5" y="18" width="4.5" height="12" rx="1" fill="currentColor" />
      <rect x="19" y="13" width="4.5" height="17" rx="1" fill="currentColor" />
      <rect x="25.5" y="7" width="4.5" height="23" rx="1" fill="currentColor" />
    </svg>
  );
}

const PILLARS = [
  { line1: "Technical", line2: "Innovation", icon: <InnovationIcon /> },
  { line1: "Practical", line2: "Skills", icon: <PracticalSkillsIcon /> },
  { line1: "Industry", line2: "Experience", icon: <IndustryExperienceIcon /> },
  { line1: "Student", line2: "Development", icon: <StudentDevelopmentIcon /> },
];

/**
 * Renders a single word line that rolls smoothly from `heroWord` to `whoWord`
 * when `switched` becomes true, using our staggered SplitRoll character effect.
 */
function MorphLine({
  heroWord,
  whoWord,
  switched,
  heroColor,
  whoColor,
}: {
  heroWord: string;
  whoWord: string;
  switched: boolean;
  heroColor: string;
  whoColor: string;
}) {
  return (
    <span className="relative block overflow-hidden">
      {/* Hero word state */}
      <span
        style={{ color: heroColor }}
        className={`block transition-all duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          switched
            ? "-translate-y-full opacity-0"
            : "translate-y-0 opacity-100"
        }`}
      >
        <SplitRollWord word={heroWord} />
      </span>

      {/* Who We Are word state */}
      <span
        style={{ color: whoColor }}
        className={`absolute left-0 top-0 block transition-all duration-[620ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
          switched
            ? "translate-y-0 opacity-100"
            : "translate-y-full opacity-0"
        }`}
      >
        <SplitRollWord word={whoWord} />
      </span>
    </span>
  );
}

export function HeroToWhoWeAre() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const { navigateWithTransition } = usePageTransition();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      setProgress(scrolled / total);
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

  // Derived choreography values
  const switched = progress >= 0.42;
  // Emblem recedes backward & fades out over [0 .. 0.55]
  const emblemP = Math.min(1, progress / 0.55);
  const emblemScale = 1 - emblemP * 0.24;
  const emblemOpacity = Math.max(0, 1 - emblemP * 1.25);
  const emblemY = -emblemP * 32;

  // Warm Ivory sheet rises from bottom over [0 .. 0.65]
  const sheetP = Math.min(1, Math.max(0, progress / 0.65));
  const sheetTranslateY = (1 - sheetP) * 100;

  return (
    <div ref={runwayRef} className="relative h-[190svh] bg-[#4B0118]">
      <div className="sticky top-0 h-svh w-full overflow-hidden">
        {/* Layer 1: Dark Burgundy Hero Background + Triangle Grid + Receding H Emblem */}
        <div className="absolute inset-0 bg-[#4B0118]">
          <HeroTriangleGrid />

          {/* Right-side H Emblem receding back on scroll */}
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

        {/* Layer 3: Foreground Content Stage (Headline morphs Hero -> WHO WE ARE) */}
        <div className="relative z-10 mx-auto flex h-full w-full max-w-[1440px] flex-col justify-center px-6 pt-14 sm:px-10 lg:px-14">
          {/* Top Eyebrow (fades out as WHO WE ARE takes over) */}
          <p
            style={{ opacity: Math.max(0, 1 - progress * 2.8) }}
            className="font-body text-xs font-medium uppercase tracking-[0.24em] text-[#FEE7D1]/65 sm:text-sm"
          >
            HODOS LAB &nbsp;·&nbsp; CYBER JAYA &nbsp;·&nbsp; EST. 2027
          </p>

          {/* Main Grid: Left Headline (Morphs) + Right 2x2 Pillars (Fade in) */}
          <div className="mt-4 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left: Morphing Stacked Headline */}
            <div className="lg:col-span-5">
              <h1 className="font-display text-[3.4rem] font-extrabold uppercase leading-[0.92] tracking-[-0.025em] sm:text-[4.6rem] md:text-[5.2rem] lg:text-[5.5rem] xl:text-[6.2rem]">
                <MorphLine
                  heroWord="WHERE"
                  whoWord="WHO"
                  switched={switched}
                  heroColor="#FEE7D1"
                  whoColor="#4B0118"
                />
                <MorphLine
                  heroWord="SKILLS"
                  whoWord="WE"
                  switched={switched}
                  heroColor="#FEE7D1"
                  whoColor="#4B0118"
                />
                {/* MEET collapses cleanly when switching to 3-line WHO WE ARE */}
                <span
                  className={`block overflow-hidden transition-all duration-[520ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
                    switched
                      ? "max-h-0 -translate-y-4 opacity-0"
                      : "max-h-[1.1em] translate-y-0 opacity-100"
                  }`}
                >
                  <span className="block text-[#FEE7D1]">
                    <SplitRollWord word="MEET" />
                  </span>
                </span>
                <MorphLine
                  heroWord="INDUSTRY"
                  whoWord="ARE"
                  switched={switched}
                  heroColor="#D56630"
                  whoColor="#D56630"
                />
              </h1>

              {/* Mobile-only H emblem below headline when at top */}
              <div
                style={{ opacity: emblemOpacity.toFixed(3) }}
                className={`mt-8 flex justify-center lg:hidden ${
                  switched ? "hidden" : "flex"
                }`}
              >
                <HodosEmblem className="animate-hodos-float h-auto w-[190px] select-none sm:w-[240px]" />
              </div>
            </div>

            {/* Right: 2x2 Pillar Cards (appear smoothly when WHO WE ARE activates) */}
            <div
              className={`grid grid-cols-1 gap-4 transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] sm:grid-cols-2 lg:col-span-7 ${
                switched
                  ? "pointer-events-auto translate-y-0 opacity-100"
                  : "pointer-events-none translate-y-8 opacity-0"
              }`}
            >
              {PILLARS.map((pillar, idx) => (
                <div
                  key={`${pillar.line1}-${pillar.line2}`}
                  style={{
                    transitionDelay: switched ? `${idx * 60}ms` : "0ms",
                  }}
                  className="group flex items-center gap-5 rounded-2xl border border-[#4B0118]/12 bg-[#FBF7EF]/92 px-6 py-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D56630]/45 hover:bg-[#FBF7EF] hover:shadow-[0_14px_32px_-18px_rgba(75,1,24,0.22)] sm:py-7"
                >
                  <div className="text-[#4B0118] transition-colors duration-300 group-hover:text-[#D56630]">
                    {pillar.icon}
                  </div>
                  <span
                    aria-hidden="true"
                    className="h-10 w-px shrink-0 bg-[#4B0118]/14"
                  />
                  <div className="font-heading text-base font-bold leading-snug text-[#4B0118] sm:text-lg">
                    <span className="block">{pillar.line1}</span>
                    <span className="block">{pillar.line2}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom WHO WE ARE Strip (Divider + Mission Copy + CTA) */}
          <div
            className={`transition-all duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              switched
                ? "pointer-events-auto translate-y-0 opacity-100"
                : "pointer-events-none translate-y-6 opacity-0"
            }`}
          >
            <hr className="my-8 border-t border-[#4B0118]/20 lg:my-10" />

            <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
              <p className="max-w-3xl font-body text-sm leading-relaxed text-[#211D1C]/85 sm:text-base lg:text-lg">
                HODOS LAB is a student-driven technical innovation lab that
                bridges academic learning and real-world industry experience. We
                empower students through hands-on projects, expert mentorship,
                industry exposure, and collaborative learning.
              </p>

              <Link
                href="/about"
                onClick={(e) => navigateWithTransition("/about", "About", e)}
                className="group inline-flex shrink-0 items-center gap-2.5 border-b-2 border-[#D56630] pb-1.5 font-heading text-sm font-bold text-[#4B0118] transition-colors hover:text-[#D56630] sm:text-base"
              >
                <span>Discover our identity &amp; team</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
