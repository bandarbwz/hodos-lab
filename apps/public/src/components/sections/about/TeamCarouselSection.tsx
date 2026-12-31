/**
 * @file apps/public/src/components/sections/about/TeamCarouselSection.tsx
 * @description
 * Full Ordix-inspired dark horizontal team carousel for `/about` (`#our-members`):
 *   1. Scroll-driven rounded container scale & corner morph (`0.93 -> 1`, `4rem -> 0rem`)
 *   2. Vertical-scroll-linked horizontal track glide (`useScroll` + `useSpring` + `x`)
 *      layered smoothly with pointer drag, filter pills, and arrow buttons
 *   3. Animated calligraphic SVG brush-stroke reveal mask (`stroke-dashoffset` sweep)
 *      inside every portrait card, inspired by Ordix's `mask-reveal-*`
 *   4. Self-drawing copper SVG guide path (`pathLength` driven by scroll) inspired by
 *      Ordix's `wa-path` / `data-path-paint`
 *   5. Gently bobbing geometric HODOS Λ floating badge inside the stacked headline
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
  { bg: "#D88A4B", ink: "#3A0112", muted: "rgba(58,1,18,0.75)", badge: "rgba(58,1,18,0.12)" },
  { bg: "#FEE7D1", ink: "#4B0118", muted: "rgba(75,1,24,0.72)", badge: "rgba(75,1,24,0.09)" },
  { bg: "#D98D6E", ink: "#3A0112", muted: "rgba(58,1,18,0.75)", badge: "rgba(58,1,18,0.12)" },
];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TeamCarouselSectionProps {
  members: MemberItem[];
}

/** Animated brush-stroke SVG reveal mask (mirrors Ordix's `mask-reveal-*`) */
function BrushMaskMonogram({
  id,
  initials,
  ink,
  bg,
  index,
}: {
  id: string;
  initials: string;
  ink: string;
  bg: string;
  index: number;
}) {
  const maskId = `hodos-brush-mask-${id}`;
  return (
    <div className="relative flex h-28 w-28 items-center justify-center">
      <svg
        viewBox="0 0 140 140"
        className="size-full overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <motion.path
              d="M -10 110 C 18 25, 38 125, 68 35 C 92 -10, 108 118, 152 28"
              fill="none"
              stroke="white"
              strokeWidth="92"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0.15 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 1.05,
                delay: 0.12 + index * 0.08,
                ease: EASE_CALM,
              }}
            />
          </mask>
        </defs>

        <g mask={`url(#${maskId})`}>
          <circle
            cx="70"
            cy="70"
            r="56"
            fill={ink}
            fillOpacity="0.1"
            stroke={ink}
            strokeOpacity="0.35"
            strokeWidth="1.5"
          />
          <text
            x="70"
            y="70"
            textAnchor="middle"
            dominantBaseline="central"
            fill={ink}
            className="font-display text-[36px] font-extrabold tracking-[-0.03em]"
          >
            {initials}
          </text>
        </g>

        {/* Outer ring that rotates softly on card hover */}
        <circle
          cx="70"
          cy="70"
          r="64"
          fill="none"
          stroke={bg === "#FEE7D1" ? "#D56630" : ink}
          strokeOpacity="0.28"
          strokeWidth="1.25"
          strokeDasharray="6 10"
          className="origin-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/member:rotate-45"
        />
      </svg>
    </div>
  );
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

  // 1. Scroll-linked container morph (scale & border-radius)
  const { scrollYProgress: entryProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "start 15%"],
  });
  const smoothEntry = useSpring(entryProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.5,
  });
  const outerScale = useTransform(smoothEntry, [0, 1], [0.925, 1]);
  const outerRadius = useTransform(smoothEntry, [0, 1], ["4rem", "0rem"]);

  // 2. Scroll-linked horizontal card glide + self-drawing SVG path across the whole section
  const { scrollYProgress: spanProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothSpan = useSpring(spanProgress, {
    stiffness: 95,
    damping: 24,
    mass: 0.5,
  });
  const glideX = useTransform(smoothSpan, [0.1, 0.85], [44, -90]);
  const emblemY = useTransform(smoothSpan, [0, 1], [24, -32]);
  const emblemRotate = useTransform(smoothSpan, [0, 1], [-8, 10]);
  const pathDraw = useTransform(smoothSpan, [0.08, 0.55], [0, 1]);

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
    el.scrollLeft = dragState.current.scrollLeft - dx * 1.2;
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
      className="relative z-10 scroll-mt-12 overflow-x-clip bg-transparent py-10 sm:py-16"
    >
      <motion.div
        data-dark-nav-surface="true"
        style={{ scale: outerScale, borderRadius: outerRadius }}
        className="relative overflow-hidden bg-[#2B0912] py-20 will-change-transform sm:py-28"
      >
        {/* Subtle equilateral triangle lattice etched into the dark stage */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 860"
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
          <rect width="1440" height="860" fill="url(#team-dark-lattice)" />
          <polygon points="1056,166.3 1104,83.1 1152,166.3" fill="#D56630" fillOpacity="0.16" />
          <polygon points="1152,166.3 1200,83.1 1248,166.3" fill="#D98D6E" fillOpacity="0.12" />
          <polygon points="144,665.1 192,582.0 240,665.1" fill="#A2432D" fillOpacity="0.18" />
        </svg>

        {/* Self-drawing sweeping copper SVG path (Ordix `wa-path` / `data-path-paint`) */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 220"
          fill="none"
          className="pointer-events-none absolute right-6 top-10 hidden h-52 w-[480px] opacity-80 lg:block"
        >
          <motion.path
            d="M 20 35 C 140 -10, 220 120, 320 95 C 420 70, 460 15, 520 55 C 570 88, 560 165, 480 185"
            stroke="#D56630"
            strokeWidth="2.5"
            strokeLinecap="round"
            style={{ pathLength: pathDraw }}
          />
          <motion.path
            d="M 498 168 L 478 186 L 502 198"
            stroke="#D56630"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ pathLength: pathDraw }}
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          {/* Header Row: Giant stacked display heading + floating HODOS Λ badge */}
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, ease: EASE_CALM }}
              className="relative"
            >
              <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#D98D6E]">
                Our Members
              </p>

              <h2 className="relative mt-3 font-display text-[clamp(2.4rem,6vw,5rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.03em] text-[#D88A4B]">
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

                {/* Floating geometric HODOS Λ mark bobbing gently beside the headline (zero text overlap) */}
                <motion.span
                  aria-hidden="true"
                  style={{ y: emblemY, rotate: emblemRotate }}
                  className="pointer-events-none absolute -right-28 top-1/2 hidden h-20 w-20 -translate-y-1/2 items-center justify-center rounded-2xl border border-[#FEE7D1]/25 bg-[#4B0118]/90 text-[#FEE7D1] shadow-[0_22px_45px_-16px_rgba(0,0,0,0.45)] backdrop-blur-md xl:flex"
                >
                  <svg viewBox="0 0 100 100" className="h-9 w-9" fill="currentColor">
                    <path d="M 41 4 L 59 4 L 98 98 L 76 98 L 50 32 L 24 98 L 2 98 Z" />
                  </svg>
                </motion.span>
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

        {/* Horizontal Drag / Scroll Card Track with subtle scroll-linked glide */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 mt-14 cursor-grab overflow-x-auto px-6 pb-6 [scrollbar-width:none] active:cursor-grabbing sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden"
        >
          <motion.div
            style={{ x: activeDept === "All" ? glideX : 0 }}
            className="flex gap-5 will-change-transform"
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
                    initial={{ opacity: 0, y: 46, rotate: idx % 2 === 0 ? -3 : 3, scale: 0.94 }}
                    whileInView={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.15 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.06,
                      ease: EASE_CALM,
                    }}
                    style={{
                      backgroundColor: palette.bg,
                      color: palette.ink,
                    }}
                    className="group/member relative flex h-[438px] w-[310px] shrink-0 flex-col justify-between overflow-hidden rounded-[1.5rem] p-7 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2.5 sm:w-[342px]"
                  >
                    {/* Animated calligraphic SVG brush-stroke flourish on hover */}
                    <svg
                      viewBox="0 0 340 438"
                      fill="none"
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 size-full"
                    >
                      <path
                        d="M -20 350 C 60 220, 150 390, 220 200 C 260 100, 300 180, 360 70"
                        stroke={palette.ink}
                        strokeOpacity="0.09"
                        strokeWidth="44"
                        strokeLinecap="round"
                        className="transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [stroke-dasharray:680] [stroke-dashoffset:680] group-hover/member:[stroke-dashoffset:0]"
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

                    {/* Center: Animated Brush-Stroke Mask Monogram */}
                    <div className="relative z-10 flex items-center justify-center">
                      <BrushMaskMonogram
                        id={member.id}
                        initials={initials}
                        ink={palette.ink}
                        bg={palette.bg}
                        index={idx}
                      />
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
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 hover:scale-110"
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
                            className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-all duration-200 hover:scale-110"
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
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
