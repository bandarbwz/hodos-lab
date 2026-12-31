/**
 * @file apps/public/src/app/about/page.tsx
 * @description
 * Public About Page (`/about`).
 * True Ordix-style page-over-page layered scroll architecture:
 *   1. Sheet 1 (`AboutShowcaseSection`): Sticky-pinned on desktop and gently
 *      recedes (`scale: 1 -> 0.92`) as Sheet 2 slides physically up over it.
 *   2. Sheet 2 (`TeamCarouselSection`): Dark `#2B0912` page rising directly
 *      over Sheet 1 with top & bottom corner morph (`rounded-[4.5rem]`) lifting
 *      cleanly off Sheet 3.
 *   3. Sheet 3 (`AboutPrefooterSection`): Dedicated Warm Ivory prefooter stage
 *      where the HODOS builder character hangs from the dark rounded bottom rim,
 *      drops down on scroll, and lands standing right above the `JOIN US` pill CTA.
 */
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  AboutShowcaseSection,
  AboutTriangleBackdrop,
} from "@/components/sections/about/AboutShowcaseSection";
import { TeamCarouselSection } from "@/components/sections/about/TeamCarouselSection";
import { AboutPrefooterSection } from "@/components/sections/about/AboutPrefooterSection";
import { getPublicMembers } from "@/lib/contentService";

export default function AboutPage() {
  const members = getPublicMembers();
  const topWrapRef = useRef<HTMLDivElement>(null);

  // Page-over-page recede on Sheet 1 as the dark TeamCarouselSection rises directly over it
  const { scrollYProgress: topProgress } = useScroll({
    target: topWrapRef,
    offset: ["start start", "end start"],
  });
  const smoothTop = useSpring(topProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });
  const heroScale = useTransform(smoothTop, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(smoothTop, [0, 0.7, 0.95], [1, 0.72, 0]);
  const heroRadius = useTransform(smoothTop, [0, 0.6], ["0rem", "3rem"]);

  return (
    <div className="relative overflow-x-clip bg-[#F5F0E7]">
      {/* Seamless Full-Page Equilateral Triangle Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AboutTriangleBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,231,0.52)_0%,rgba(245,240,231,0.12)_65%,transparent_100%)]" />
      </div>

      {/* Page-over-Page Pair: Sticky About Showcase covered cleanly by Dark Team Carousel */}
      <div className="relative">
        {/* Sheet 1: Sticky About Showcase (stays pinned while Sheet 2 rises directly over it) */}
        <div ref={topWrapRef} className="relative z-10 lg:sticky lg:top-0">
          <motion.div
            style={{
              scale: heroScale,
              opacity: heroOpacity,
              borderRadius: heroRadius,
            }}
            className="origin-top overflow-hidden will-change-transform"
          >
            <AboutShowcaseSection />
          </motion.div>
        </div>

        {/* Sheet 2: Dark Ordix-Style Team Carousel (rises directly over Sheet 1, lifts rounded bottom off Sheet 3) */}
        <div className="relative z-30">
          <TeamCarouselSection members={members} />
        </div>
      </div>

      {/* Sheet 3: Ordix Prefooter Stage — Character hangs from dark bottom rim, drops down & stands above JOIN US */}
      <AboutPrefooterSection />
    </div>
  );
}
