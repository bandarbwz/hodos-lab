/**
 * @file apps/public/src/components/WhoWeAreSection.tsx
 * @description
 * Section 2 of the HODOS LAB Home Page ("WHO WE ARE").
 *
 * Layout & Visual Design:
 * - Warm Ivory (#F5F0E7) editorial surface contrasting cleanly with the
 *   Deep Burgundy (#4B0118) Hero above it.
 * - Top split:
 *     - Left: Stacked Montserrat ExtraBold uppercase display lockup
 *       ("WHO / WE" in #4B0118, "ARE" in Copper #D56630) with subtle SplitRollWord
 *       hover interaction matching the Hero.
 *     - Right: 2x2 grid of 4 pillar cards (Technical Innovation, Practical Skills,
 *       Industry Experience, Student Development), each with a custom geometric
 *       icon, vertical hairline divider, and crisp hover polish.
 * - Horizontal 1px rule separating the bottom editorial strip:
 *     - Left: Concise HODOS LAB mission statement.
 *     - Right: Copper-underlined "Discover our identity & team ->" CTA wired
 *       to `navigateWithTransition("/about", "About", e)`.
 */
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { usePageTransition } from "@/components/layout/TransitionProvider";

function InnovationIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 shrink-0"
    >
      <path
        d="M7 27L18 9L29 27H23.2L18 18.2L12.8 27H7Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PracticalSkillsIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 shrink-0"
    >
      <path
        d="M18 6L30 12.5L18 19L6 12.5L18 6Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M6 18.5L18 25L30 18.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6 24.5L18 31L30 24.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IndustryExperienceIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 shrink-0"
    >
      <path
        d="M9 28C9 17.507 17.507 9 28 9"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M15.5 28C15.5 21.096 21.096 15.5 28 15.5"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M22 28C22 24.686 24.686 22 28 22"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function StudentDevelopmentIcon() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      className="h-8 w-8 shrink-0"
    >
      <rect x="6" y="23" width="4.5" height="7" rx="1" fill="currentColor" />
      <rect x="12.5" y="18" width="4.5" height="12" rx="1" fill="currentColor" />
      <rect x="19" y="13" width="4.5" height="17" rx="1" fill="currentColor" />
      <rect x="25.5" y="7" width="4.5" height="23" rx="1" fill="currentColor" />
    </svg>
  );
}

const PILLARS = [
  {
    line1: "Technical",
    line2: "Innovation",
    icon: <InnovationIcon />,
  },
  {
    line1: "Practical",
    line2: "Skills",
    icon: <PracticalSkillsIcon />,
  },
  {
    line1: "Industry",
    line2: "Experience",
    icon: <IndustryExperienceIcon />,
  },
  {
    line1: "Student",
    line2: "Development",
    icon: <StudentDevelopmentIcon />,
  },
];

export function WhoWeAreSection() {
  const { navigateWithTransition } = usePageTransition();

  return (
    <section className="flex min-h-svh items-center border-b border-[#4B0118]/12 bg-[#F5F0E7] text-[#211D1C]">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-24">
        {/* Top Row: Stacked WHO WE ARE + 2x2 Pillar Cards */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left: Bold Stacked Display Title */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-[3.8rem] font-extrabold uppercase leading-[0.89] tracking-[-0.025em] sm:text-[4.8rem] lg:text-[5.4rem] xl:text-[6.2rem]">
              <span className="block text-[#4B0118]">
                <SplitRollWord word="WHO" />
              </span>
              <span className="block text-[#4B0118]">
                <SplitRollWord word="WE" />
              </span>
              <span className="block text-[#D56630]">
                <SplitRollWord word="ARE" />
              </span>
            </h2>
          </div>

          {/* Right: 2x2 Pillar Cards */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {PILLARS.map((pillar) => (
              <div
                key={`${pillar.line1}-${pillar.line2}`}
                className="group flex items-center gap-5 rounded-2xl border border-[#4B0118]/12 bg-[#FBF7EF]/90 px-7 py-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#D56630]/45 hover:bg-[#FBF7EF] hover:shadow-[0_14px_32px_-18px_rgba(75,1,24,0.22)] sm:py-8"
              >
                <div className="text-[#4B0118] transition-colors duration-300 group-hover:text-[#D56630]">
                  {pillar.icon}
                </div>

                <span
                  aria-hidden="true"
                  className="h-11 w-px shrink-0 bg-[#4B0118]/14"
                />

                <div className="font-heading text-base font-bold leading-snug text-[#4B0118] sm:text-lg">
                  <span className="block">{pillar.line1}</span>
                  <span className="block">{pillar.line2}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Horizontal Divider Rule */}
        <hr className="my-12 border-t border-[#4B0118]/20 lg:my-16" />

        {/* Bottom Row: Editorial Description + Underlined CTA */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <p className="max-w-3xl font-body text-base leading-relaxed text-[#211D1C]/85 sm:text-xl sm:leading-relaxed">
            HODOS LAB is a student-driven technical innovation lab that bridges
            academic learning and real-world industry experience. We empower
            students through hands-on projects, expert mentorship, industry
            exposure, and collaborative learning.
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
    </section>
  );
}
