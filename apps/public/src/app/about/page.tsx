/**
 * @file apps/public/src/app/about/page.tsx
 * @description
 * Public About Page (`/about`).
 * Uses a stacked page-over-page layered scroll rhythm:
 *   1. Seamless equilateral triangle backdrop + `AboutShowcaseSection` (sticky gentle scale-back)
 *   2. Rounded Ivory sheet rising over it (`Lab Leadership`)
 *   3. Rounded Deep Burgundy sheet rising over it (`TeamCarouselSection` + `JOIN US` CTA)
 */
"use client";

import React, { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import {
  AboutShowcaseSection,
  AboutTriangleBackdrop,
} from "@/components/sections/about/AboutShowcaseSection";
import { TeamCarouselSection } from "@/components/sections/about/TeamCarouselSection";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { getPublicMembers } from "@/lib/contentService";

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutPage() {
  const members = getPublicMembers();
  const leadership = members.filter((m) => m.department === "Core Team");
  const topWrapRef = useRef<HTMLDivElement>(null);

  // Subtle depth recede on the hero showcase as the next sheet rises over it
  const { scrollYProgress: topProgress } = useScroll({
    target: topWrapRef,
    offset: ["start start", "end start"],
  });
  const smoothTop = useSpring(topProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });
  const heroScale = useTransform(smoothTop, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(smoothTop, [0, 0.92, 1], [1, 0.85, 0.65]);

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

      {/* Sheet 1: About Showcase (recedes smoothly beneath Sheet 2) */}
      <div ref={topWrapRef} className="relative z-10">
        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="origin-top will-change-transform"
        >
          <AboutShowcaseSection />
        </motion.div>
      </div>

      {/* Sheet 2: Lab Leadership (rises up like a crisp rounded page over Sheet 1) */}
      {leadership.length > 0 && (
        <section className="relative z-20 -mt-8 rounded-t-[2.5rem] border-t border-[#4B0118]/12 bg-[#FBF7EF]/96 py-16 shadow-[0_-24px_60px_-28px_rgba(75,1,24,0.2)] backdrop-blur-md sm:rounded-t-[3.5rem] sm:py-24">
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.68, ease: EASE_CALM }}
            >
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#D56630]">
                Leadership
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#4B0118] sm:text-4xl">
                <span className="group/heading inline-flex flex-wrap gap-x-[0.22em]">
                  <SplitRollWord word="Lab" />
                  <SplitRollWord word="Leadership" />
                </span>
              </h2>
            </motion.div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {leadership.map((leader, idx) => (
                <motion.article
                  key={leader.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.6,
                    delay: idx * 0.08,
                    ease: EASE_CALM,
                  }}
                  className="rounded-3xl border border-[#4B0118]/12 bg-[#F5F0E7]/90 p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#4B0118] font-display text-base font-bold text-[#FEE7D1]">
                      {leader.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#211D1C]">
                        {leader.name}
                      </h3>
                      <p className="font-heading text-xs font-semibold text-[#D56630]">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 font-body text-sm leading-relaxed text-[#5A4746]">
                    {leader.bio}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Sheet 3: Dark Ordix-Style Team Carousel + JOIN US CTA (rises up over Sheet 2) */}
      <div className="relative z-30 -mt-10">
        <TeamCarouselSection members={members} />
      </div>
    </div>
  );
}
