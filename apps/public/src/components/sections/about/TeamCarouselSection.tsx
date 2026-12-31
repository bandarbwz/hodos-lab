/**
 * @file apps/public/src/components/sections/about/TeamCarouselSection.tsx
 * @description
 * Faithful Ordix `#testimonials`-style horizontal card carousel adapted to
 * HODOS LAB's visual identity (`#2B0912` dark stage, `#D88A4B` / `#FEE7D1` /
 * `#D98D6E` portrait cards with `#3A0112` / `#4B0118` ink):
 *   1. Staggered spring entrance (`y: 20%`, `scale: 0.8`, `rotate: 7deg` -> upright)
 *   2. Per-card fan tilt & lift on hover (`(-5%,-10%,-9deg)`, `(-2%,-10%,-2deg)`, `(0,-10%,0)`, `(2%,-10%,5deg)`)
 *   3. True hover-triggered diagonal calligraphic SVG `<mask>` scribble reveal
 *      (`pathLength: 0 -> 1`, `strokeWidth: 2 -> 116`) unveiling the monogram artwork behind the text
 *   4. Horizontal drag-momentum lean/skew (`.swiper-left` / `.swiper-right` feel)
 *   5. Scroll-driven outer container scale & corner morph (`1 -> 0.965`, `0 -> 3.5rem`)
 *   6. Continuous calm `levitate` animation on the floating HODOS Λ badge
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
import { HodosButton } from "@/components/shared/HodosButton";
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

/** Exact Ordix fan-tilt offsets per card index on hover */
const HOVER_FAN = [
  { x: "-5%", y: "-10%", rotate: -9 },
  { x: "-2%", y: "-10%", rotate: -2 },
  { x: "0%", y: "-10%", rotate: 0 },
  { x: "2%", y: "-10%", rotate: 5 },
  { x: "3%", y: "-10%", rotate: -4 },
  { x: "4%", y: "-10%", rotate: 6 },
];

/** Calligraphic diagonal scribble paths for true brush-stroke mask reveal */
const SCRIBBLE_PATHS = [
  "M -40 120 C 30 20, 80 180, 120 40 C 170 -20, 90 360, 160 280 C 230 200, 170 430, 260 220 C 320 80, 260 400, 390 190",
  "M -30 140 C 60 60, 190 10, 290 50 C 370 100, 310 260, 170 300 C 60 330, 40 200, 190 170 C 310 150, 370 290, 250 380",
  "M -40 160 C 50 90, 90 320, 150 90 C 210 -10, 160 380, 240 150 C 300 40, 240 390, 370 210",
];

const EASE_SPRING_HARD: [number, number, number, number] = [0.16, 1, 0.3, 1];
const EASE_SPRING_MINI: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TeamCardProps {
  member: MemberItem;
  index: number;
  dragLean: -1 | 0 | 1;
}

function OrdixTeamCard({ member, index, dragLean }: TeamCardProps) {
  const [hovered, setHovered] = useState(false);
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const fan = HOVER_FAN[index % HOVER_FAN.length];
  const scribble = SCRIBBLE_PATHS[index % SCRIBBLE_PATHS.length];
  const maskId = `ordix-brush-mask-${member.id}`;
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: "20%", scale: 0.82, rotate: 7 }}
      whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      exit={{ opacity: 0, scale: 0.88 }}
      transition={{
        duration: 1.05,
        delay: Math.min(index * 0.1, 0.45),
        ease: EASE_SPRING_HARD,
      }}
      className="shrink-0"
    >
      <motion.article
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={
          hovered
            ? { x: fan.x, y: fan.y, rotate: fan.rotate, scale: 1.02, skewX: 0 }
            : dragLean !== 0
              ? {
                  x: 0,
                  y: 0,
                  rotate: dragLean * 3.2,
                  scale: 0.94,
                  skewX: -dragLean * 2,
                }
              : { x: 0, y: 0, rotate: 0, scale: 1, skewX: 0 }
        }
        transition={{
          duration: hovered ? 0.65 : 0.45,
          delay: hovered ? 0 : index * 0.015,
          ease: EASE_SPRING_MINI,
        }}
        style={{
          backgroundColor: palette.bg,
          color: palette.ink,
          zIndex: hovered ? 20 : 1,
        }}
        className="relative flex h-[438px] w-[300px] flex-col justify-between overflow-hidden rounded-[1.35rem] p-7 will-change-transform sm:w-[322px]"
      >
        {/* True Ordix hover-triggered SVG brush-stroke <mask> reveal layer */}
        <svg
          viewBox="0 0 340 438"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse">
              <motion.path
                d={scribble}
                fill="none"
                stroke="white"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={false}
                animate={
                  hovered
                    ? { pathLength: 1, strokeWidth: 122 }
                    : { pathLength: 0, strokeWidth: 2 }
                }
                transition={{
                  duration: hovered ? 0.85 : 0.48,
                  ease: EASE_SPRING_MINI,
                }}
              />
            </mask>
          </defs>

          <g mask={`url(#${maskId})`}>
            {/* Rich darker burgundy/copper backdrop revealed through the brush strokes */}
            <rect width="340" height="438" fill={palette.ink} fillOpacity="0.16" />
            <polygon points="0,438 170,120 340,438" fill={palette.ink} fillOpacity="0.12" />
            <text
              x="170"
              y="220"
              textAnchor="middle"
              dominantBaseline="central"
              fill={palette.ink}
              fillOpacity="0.24"
              className="font-display text-[138px] font-extrabold tracking-[-0.04em]"
            >
              {initials}
            </text>
          </g>
        </svg>

        {/* Top: Name, Role & Department */}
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

        {/* Bottom: Uppercase Bio, Socials & (01) Index (clean middle space at rest, reveals artwork on hover!) */}
        <div className="relative z-10 mt-auto text-center">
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-110"
                style={{ borderColor: `${palette.ink}45` }}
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
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border transition-transform duration-200 hover:scale-110"
                style={{ borderColor: `${palette.ink}45` }}
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            )}
          </div>

          <p
            className="mt-3 font-heading text-[11px] font-bold tabular-nums"
            style={{ color: palette.muted }}
          >
            ({String(index + 1).padStart(2, "0")})
          </p>
        </div>
      </motion.article>
    </motion.div>
  );
}

interface TeamCarouselSectionProps {
  members: MemberItem[];
}

export function TeamCarouselSection({ members }: TeamCarouselSectionProps) {
  const [activeDept, setActiveDept] = useState<"All" | MemberDepartment>("All");
  const [dragLean, setDragLean] = useState<-1 | 0 | 1>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    isDown: boolean;
    startX: number;
    lastX: number;
    scrollLeft: number;
  }>({ isDown: false, startX: 0, lastX: 0, scrollLeft: 0 });

  const filteredMembers = members.filter((member) =>
    activeDept === "All" ? true : member.department === activeDept,
  );

  // Scroll-linked outer container morph (scale & border-radius)
  const { scrollYProgress: spanProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const smoothSpan = useSpring(spanProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.45,
  });
  const outerScale = useTransform(smoothSpan, [0, 0.25, 0.78, 1], [0.955, 1, 1, 0.965]);
  const outerRadius = useTransform(
    smoothSpan,
    [0, 0.25, 0.78, 1],
    ["3.5rem", "0rem", "0rem", "3.5rem"],
  );
  const pathDraw = useTransform(smoothSpan, [0.1, 0.55], [0, 1]);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    setDragLean(direction);
    el.scrollBy({ left: direction * 360, behavior: "smooth" });
    window.setTimeout(() => setDragLean(0), 420);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el) return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragState.current = {
      isDown: true,
      startX: e.clientX,
      lastX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
    el.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || !dragState.current.isDown) return;
    const dx = e.clientX - dragState.current.startX;
    const vx = e.clientX - dragState.current.lastX;
    dragState.current.lastX = e.clientX;
    if (Math.abs(vx) > 2) {
      setDragLean(vx < 0 ? 1 : -1);
    }
    el.scrollLeft = dragState.current.scrollLeft - dx * 1.15;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    dragState.current.isDown = false;
    setDragLean(0);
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
        className="relative overflow-hidden bg-[#2B0912] pt-20 pb-20 shadow-[0_-28px_70px_-28px_rgba(43,9,18,0.45)] will-change-transform sm:pt-28 sm:pb-24"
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

        {/* Self-drawing sweeping copper SVG path */}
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
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <motion.div
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.72, ease: EASE_SPRING_MINI }}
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

                {/* Continuously levitating custom HODOS builder character (blends seamlessly on #2B0912, zero text overlap) */}
                <motion.span
                  aria-hidden="true"
                  animate={{ y: [0, -14, 0], rotate: [-1.2, 1.2, -1.2] }}
                  transition={{
                    duration: 7.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="pointer-events-none absolute -right-56 top-1/2 z-0 hidden w-[260px] -translate-y-1/2 select-none mix-blend-lighten lg:block xl:-right-72 xl:w-[300px]"
                >
                  <img
                    src="/images/hodos-builder-levitate.jpg"
                    alt=""
                    className="h-auto w-full object-contain"
                  />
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

        {/* Horizontal Drag / Scroll Track (extra top padding gives fan-lift room!) */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 mt-6 flex cursor-grab items-stretch gap-4 overflow-x-auto px-6 pt-16 pb-10 [scrollbar-width:none] active:cursor-grabbing sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="popLayout">
            {filteredMembers.map((member, idx) => (
              <OrdixTeamCard
                key={member.id}
                member={member}
                index={idx}
                dragLean={dragLean}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom JOIN US CTA (Ordix prefooter-button spirit in HODOS LAB style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.65, ease: EASE_SPRING_MINI }}
          className="relative z-10 mt-10 flex flex-col items-center justify-center px-6 text-center"
        >
          <div className="rounded-full border border-[#FEE7D1]/18 bg-[#4B0118]/55 px-9 py-4 backdrop-blur-md transition-colors duration-300 hover:border-[#D88A4B]/60">
            <HodosButton
              href="/get-involved"
              label="Join Us"
              pageTitle="GET INVOLVED"
              variant="dark"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
