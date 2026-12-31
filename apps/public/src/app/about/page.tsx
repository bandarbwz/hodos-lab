/**
 * @file apps/public/src/app/about/page.tsx
 * @description
 * Public About Page (`/about`).
 * Renders a single seamless equilateral triangle geometric backdrop behind the
 * entire page (`AboutShowcaseSection`, `Lab Leadership`, and `Meet the Team`).
 */
"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Github, Linkedin } from "lucide-react";
import {
  AboutShowcaseSection,
  AboutTriangleBackdrop,
} from "@/components/sections/about/AboutShowcaseSection";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { getPublicMembers } from "@/lib/contentService";
import type { MemberDepartment } from "@hodos/shared";

const DEPARTMENTS: Array<"All" | MemberDepartment> = [
  "All",
  "Core Team",
  "Technical",
  "Creative",
  "Operations",
];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

export default function AboutPage() {
  const [activeDept, setActiveDept] = useState<"All" | MemberDepartment>("All");
  const members = getPublicMembers();

  const leadership = members.filter((m) => m.department === "Core Team");
  const filteredMembers = members.filter((member) =>
    activeDept === "All" ? true : member.department === activeDept,
  );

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

        {/* 3. Our Members (Filterable Directory) */}
        <section
          id="our-members"
          className="scroll-mt-24 border-t border-[#4B0118]/10 bg-transparent py-16 sm:py-24"
        >
          <div className="mx-auto max-w-6xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: EASE_CALM }}
            >
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.24em] text-[#D56630]">
                Our Members
              </p>
              <h2 className="mt-2 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#4B0118] sm:text-4xl">
                <span className="group/heading inline-flex flex-wrap gap-x-[0.22em]">
                  <SplitRollWord word="Meet" />
                  <SplitRollWord word="the" />
                  <SplitRollWord word="Team" />
                </span>
              </h2>
            </motion.div>

            {/* Matching Pill Filter Switcher */}
            <div className="mt-7 inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-[#4B0118]/12 bg-[#FBF7EF]/90 p-1.5 backdrop-blur-md">
              {DEPARTMENTS.map((dept) => {
                const isActive = activeDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setActiveDept(dept)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 font-heading text-xs font-bold transition-colors duration-300 sm:text-sm ${
                      isActive
                        ? "text-[#FEE7D1]"
                        : "text-[#5A4746]/85 hover:text-[#4B0118]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="about-dept-pill"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#4B0118]"
                      />
                    )}
                    <span className="relative z-10">{dept}</span>
                  </button>
                );
              })}
            </div>

            <motion.div
              layout
              className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              <AnimatePresence mode="popLayout">
                {filteredMembers.map((member) => (
                  <motion.article
                    key={member.id}
                    layout
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.32, ease: EASE_CALM }}
                    className="flex flex-col rounded-3xl border border-[#4B0118]/12 bg-[#FBF7EF]/92 p-6 backdrop-blur-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1"
                  >
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#4B0118] font-display text-base font-bold text-[#FEE7D1]">
                        {member.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#211D1C]">
                          {member.name}
                        </h3>
                        <p className="font-heading text-xs font-semibold text-[#D56630]">
                          {member.role}
                        </p>
                        <p className="font-body text-[11px] text-[#5A4746]/80">
                          {member.department}
                        </p>
                      </div>
                    </div>

                    <p className="mt-4 flex-1 font-body text-sm leading-relaxed text-[#5A4746]">
                      {member.bio}
                    </p>

                    {(member.githubUrl || member.linkedinUrl) && (
                      <div className="mt-5 flex items-center gap-2 border-t border-[#4B0118]/10 pt-4">
                        {member.githubUrl && (
                          <a
                            href={member.githubUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#4B0118]/14 bg-[#F5F0E7] px-3.5 py-1.5 font-heading text-xs font-semibold text-[#4B0118] transition-colors hover:bg-[#4B0118] hover:text-[#FEE7D1]"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        )}
                        {member.linkedinUrl && (
                          <a
                            href={member.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#4B0118]/14 bg-[#F5F0E7] px-3.5 py-1.5 font-heading text-xs font-semibold text-[#4B0118] transition-colors hover:bg-[#4B0118] hover:text-[#FEE7D1]"
                          >
                            <Linkedin className="h-3.5 w-3.5" />
                            LinkedIn
                          </a>
                        )}
                      </div>
                    )}
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>
      </div>
    </div>
  );
}
