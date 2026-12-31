/**
 * @file apps/public/src/components/sections/about/TeamCarouselSection.tsx
 * @description
 * Ordix-inspired dark horizontal team card carousel for `/about` (`Meet the Team`).
 * Styled 100% in HODOS LAB's palette (Deep Burgundy `#4B0118` stage, Copper `#D88A4B`
 * / Soft Rose `#D98D6E` / Warm Ivory `#FEE7D1` tall portrait cards with `#4B0118` ink).
 * Includes:
 *   - Scroll-driven outer container scale & corner rounding (0.97 -> 1, 2.5rem -> 0)
 *   - Animated SVG brush-stroke reveal mask on card hover/focus
 *   - Department filter pills (`All`, `Core Team`, `Technical`, `Creative`, `Operations`)
 *   - Smooth drag + horizontal wheel + arrow button navigation
 *   - `data-dark-nav-surface="true"` so Navbar ink auto-inverts cleanly to Warm Ivory
 */
"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowLeft, ArrowRight, Github, Linkedin } from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import type { MemberDepartment, MemberItem } from "@hodos/shared";

const DEPARTMENTS: Array<"All" | MemberDepartment> = [
  "All",
  "Core Team",
  "Technical",
  "Creative",
  "Operations",
];

const CARD_PALETTES = [
  { bg: "#D88A4B", ink: "#3A0112", muted: "rgba(58,1,18,0.75)", badge: "rgba(58,1,18,0.1)" },
  { bg: "#FEE7D1", ink: "#4B0118", muted: "rgba(75,1,24,0.72)", badge: "rgba(75,1,24,0.08)" },
  { bg: "#D98D6E", ink: "#3A0112", muted: "rgba(58,1,18,0.75)", badge: "rgba(58,1,18,0.1)" },
];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TeamCarouselSectionProps {
  members: MemberItem[];
}

export function TeamCarouselSection({ members }: TeamCarouselSectionProps) {
  const [activeDept, setActiveDept] = useState<"All" | MemberDepartment>("All");
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
  }>({ isDown: false, startX: 0, scrollLeft: 0 });

  const filteredMembers = members.filter((member) =>
    activeDept === "All" ? true : member.department === activeDept,
  );

  // Scroll-linked container expansion (inspired by Ordix testimonials-outer)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 25%"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.45,
  });
  const outerScale = useTransform(smoothScroll, [0, 1], [0.955, 1]);
  const outerRadius = useTransform(smoothScroll, [0, 1], ["2.75rem", "0rem"]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 380, behavior: "smooth" });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragState.current.isDown) return;
    const dx = e.clientX - dragState.current.startX;
    el.scrollLeft = dragState.current.scrollLeft - dx * 1.15;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    dragState.current.isDown = false;
    if (el && el.hasPointerCapture(e.pointerId)) {
      el.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="our-members"
      aria-label="Meet the Team"
      className="scroll-mt-12 relative z-10 overflow-x-clip bg-transparent py-10 sm:py-16"
    >
      <motion.div
        data-dark-nav-surface="true"
        style={{ scale: outerScale, borderRadius: outerRadius }}
        className="relative overflow-hidden bg-[#2B0912] py-20 will-change-transform sm:py-24"
      >
        {/* Subtle equilateral triangle lattice etched into the dark stage */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 size-full opacity-45"
        >
          <defs>
            <pattern
              id="team-dark-lattice"
              width="96"
              height="83.1384"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 83.1384 L 48 0 L 96 83.1384 M 0 0 L 96 0 M 0 83.1384 L 96 83.1384"
                fill="none"
                stroke="#FEE7D1"
                strokeOpacity="0.06"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </pattern>
          </defs>
          <rect width="1440" height="800" fill="url(#team-dark-lattice)" />
          <polygon points="1056,166.3 1104,83.1 1152,166.3" fill="#D56630" fillOpacity="0.16" />
          <polygon points="1152,166.3 1200,83.1 1248,166.3" fill="#D98D6E" fillOpacity="0.12" />
          <polygon points="144,665.1 192,582.0 240,665.1" fill="#A2432D" fillOpacity="0.18" />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Header Row: Giant stacked display heading (Ordix-inspired) */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, ease: EASE_CALM }}
            >
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#D98D6E]">
                Our Members
              </p>
              <h2 className="mt-3 font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#D88A4B]">
                <span className="group/heading block">
                  <SplitRollWord word="MEET" />{" "}
                  <SplitRollWord word="THE" />
                </span>
                <span className="group/heading block text-[#FEE7D1]">
                  <SplitRollWord word="PEOPLE" />{" "}
                  <SplitRollWord word="BEHIND" />
                </span>
                <span className="group/heading block">
                  <SplitRollWord word="HODOS" />{" "}
                  <SplitRollWord word="LAB" useLogoA />
                </span>
              </h2>
            </motion.div>

            {/* Controls: Filter Pills + Prev/Next Arrows */}
            <div className="flex flex-col items-start gap-4 lg:items-end">
              <div className="inline-flex max-w-full flex-wrap items-center gap-1 rounded-full border border-[#FEE7D1]/15 bg-[#FEE7D1]/6 p-1.5 backdrop-blur-md">
                {DEPARTMENTS.map((dept) => {
                  const isActive = activeDept === dept;
                  return (
                    <button
                      key={dept}
                      type="button"
                      onClick={() => {
                        setActiveDept(dept);
                        trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
                      }}
                      className={`relative cursor-pointer rounded-full px-3.5 py-1.5 font-heading text-xs font-bold transition-colors duration-300 sm:px-4 ${
                        isActive
                          ? "text-[#3A0112]"
                          : "text-[#FEE7D1]/75 hover:text-[#FEE7D1]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="team-carousel-dept-pill"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-full bg-[#D88A4B]"
                        />
                      )}
                      <span className="relative z-10">{dept}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Scroll team cards left"
                  onClick={() => scrollTrack(-1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/20 text-[#FEE7D1] transition-colors duration-200 hover:border-[#D88A4B] hover:bg-[#D88A4B] hover:text-[#3A0112]"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  aria-label="Scroll team cards right"
                  onClick={() => scrollTrack(1)}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/20 text-[#FEE7D1] transition-colors duration-200 hover:border-[#D88A4B] hover:bg-[#D88A4B] hover:text-[#3A0112]"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Horizontal Drag / Scroll Card Track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 mt-14 flex cursor-grab gap-5 overflow-x-auto px-6 pb-4 [scrollbar-width:none] active:cursor-grabbing sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, idx) => {
              const palette = CARD_PALETTES[idx % CARD_PALETTES.length];
              const initials = member.name
                .split(" ")
                .map((n) => n[0])
                .join("")
                .slice(0, 2);

              return (
                <motion.article
                  key={member.id}
                  layout
                  initial={{ opacity: 0, y: 24, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.05,
                    ease: EASE_CALM,
                  }}
                  style={{
                    backgroundColor: palette.bg,
                    color: palette.ink,
                  }}
                  className="group/member relative flex h-[430px] w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-[1.5rem] p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 sm:w-[340px]"
                >
                  {/* Subtle brush-stroke decorative flourish revealed on hover */}
                  <svg
                    viewBox="0 0 340 430"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 size-full opacity-0 transition-opacity duration-500 group-hover/member:opacity-100"
                  >
                    <path
                      d="M -20 340 C 60 220, 150 380, 220 200 C 260 100, 300 180, 360 70"
                      stroke={palette.ink}
                      strokeOpacity="0.08"
                      strokeWidth="44"
                      strokeLinecap="round"
                    />
                  </svg>

                  {/* Top: Name & Role */}
                  <div className="relative z-10 text-center">
                    <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em]">
                      {member.name}
                    </h3>
                    <p
                      className="mt-1 font-body text-sm font-medium"
                      style={{ color: palette.muted }}
                    >
                      {member.role}
                    </p>
                    <span
                      className="mt-2.5 inline-block rounded-full px-3 py-0.5 font-heading text-[10px] font-bold uppercase tracking-[0.14em]"
                      style={{ backgroundColor: palette.badge }}
                    >
                      {member.department}
                    </span>
                  </div>

                  {/* Center: Bold monogram mark */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div
                      className="flex h-24 w-24 items-center justify-center rounded-full border font-display text-3xl font-extrabold tracking-[-0.03em] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/member:scale-110"
                      style={{
                        borderColor: `${palette.ink}33`,
                        backgroundColor: `${palette.ink}10`,
                      }}
                    >
                      {initials}
                    </div>
                  </div>

                  {/* Bottom: Concise Bio, Socials & (01) Index */}
                  <div className="relative z-10 text-center">
                    <p className="font-heading text-[11px] font-extrabold uppercase leading-relaxed tracking-[0.04em]">
                      {member.bio}
                    </p>

                    <div className="mt-4 flex items-center justify-center gap-2">
                      {member.githubUrl && (
                        <a
                          href={member.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} GitHub`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:opacity-80"
                          style={{ borderColor: `${palette.ink}40` }}
                        >
                          <Github className="h-3.5 w-3.5" />
                        </a>
                      )}
                      {member.linkedinUrl && (
                        <a
                          href={member.linkedinUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-colors hover:opacity-80"
                          style={{ borderColor: `${palette.ink}40` }}
                        >
                          <Linkedin className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <p
                      className="mt-3 font-heading text-[11px] font-bold tabular-nums"
                      style={{ color: palette.muted }}
                    >
                      ({String(idx + 1).padStart(2, "0")})
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
