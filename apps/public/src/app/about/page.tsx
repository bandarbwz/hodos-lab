/**
 * @file apps/public/src/app/about/page.tsx
 * @description
 * Public About Page (`/about`).
 * Renders a single seamless equilateral triangle geometric backdrop behind the
 * top sections (`AboutShowcaseSection` and `Lab Leadership`), followed by the
 * Ordix-inspired dark horizontal `TeamCarouselSection` (`Meet the People Behind HODOS LAB`).
 */
"use client";

import React from "react";
import { motion } from "motion/react";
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

      {/* 1. Centered Pill-Tab Showcase (About / Identity / Vision / Mission) */}
      <div className="relative z-10">
        <AboutShowcaseSection />

        {/* 2. Leadership / Core Team */}
        {leadership.length > 0 && (
          <section className="border-t border-[#4B0118]/10 bg-[#FBF7EF]/55 py-16 backdrop-blur-[1px] sm:py-20">
            <div className="mx-auto max-w-6xl px-5 sm:px-8">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.65, ease: EASE_CALM }}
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
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.6,
                      delay: idx * 0.06,
                      ease: EASE_CALM,
                    }}
                    className="rounded-3xl border border-[#4B0118]/12 bg-[#FBF7EF]/92 p-6 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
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

        {/* 3. Ordix-Inspired Dark Horizontal Team Carousel */}
        <TeamCarouselSection members={members} />
      </div>
    </div>
  );
}
