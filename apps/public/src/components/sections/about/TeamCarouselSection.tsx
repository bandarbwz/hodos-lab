/**
 * @file apps/public/src/components/sections/about/TeamCarouselSection.tsx
 * @description
 * Minimalist horizontal team showcase styled around HODOS LAB's geometric
 * triangle identity (`#2B0912` dark stage, `#D88A4B` / `#FEE7D1` / `#D98D6E`
 * portrait cards):
 *   1. Clean cards showing ONLY `name` and `role` (ready for full-bleed
 *      `member.avatarUrl` portrait photos; no department pills, bios, or numbers).
 *   2. Cards stay grounded & upright on hover/click (no jumping or tilting);
 *      subtle HODOS equilateral triangle mosaic sweeps inside on interaction.
 *   3. Smooth directional horizontal glide between `Founders`, `Exec Team`, and
 *      `Members` tabs (replaces jarring popLayout fade/flash).
 *   4. Centered 2-line heading + bottom-centered filter bar flanked by arrows.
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
import { ArrowLeft, ArrowRight } from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import type { MemberItem } from "@hodos/shared";

type TeamCategory = "Founders" | "Exec Team" | "Members";

const TEAM_CATEGORIES: TeamCategory[] = [
  "Founders",
  "Exec Team",
  "Members",
];

function matchesCategory(member: MemberItem, category: TeamCategory): boolean {
  if (category === "Founders") {
    return member.department === "Core Team";
  }
  if (category === "Exec Team") {
    return (
      member.department === "Technical" ||
      member.department === "Creative" ||
      member.department === "Operations"
    );
  }
  // Members (Membership Lab) shows the full builder community roster
  return true;
}

const CARD_PALETTES = [
  { bg: "#D88A4B", ink: "#3A0112", muted: "rgba(58,1,18,0.74)" },
  { bg: "#FEE7D1", ink: "#4B0118", muted: "rgba(75,1,24,0.7)" },
  { bg: "#D98D6E", ink: "#3A0112", muted: "rgba(58,1,18,0.74)" },
];

/** Staggered equilateral triangle mosaic facets covering the 340×438 card canvas */
const TRIANGLE_FACETS = [
  { points: "0,0 170,0 85,146", delay: 0.02, tint: 0.14 },
  { points: "170,0 340,0 255,146", delay: 0.06, tint: 0.1 },
  { points: "85,146 170,0 255,146", delay: 0.0, tint: 0.2 },
  { points: "0,0 85,146 0,292", delay: 0.1, tint: 0.08 },
  { points: "0,292 85,146 170,292", delay: 0.05, tint: 0.16 },
  { points: "85,146 255,146 170,292", delay: 0.03, tint: 0.22 },
  { points: "255,146 340,0 340,292", delay: 0.11, tint: 0.09 },
  { points: "170,292 255,146 340,292", delay: 0.07, tint: 0.15 },
  { points: "0,292 170,292 85,438", delay: 0.09, tint: 0.18 },
  { points: "0,292 85,438 0,438", delay: 0.14, tint: 0.11 },
  { points: "85,438 170,292 255,438", delay: 0.04, tint: 0.13 },
  { points: "170,292 340,292 255,438", delay: 0.08, tint: 0.17 },
  { points: "255,438 340,292 340,438", delay: 0.13, tint: 0.1 },
] as const;

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TeamCardProps {
  member: MemberItem;
  index: number;
}

function TeamMemberCard({ member, index }: TeamCardProps) {
  const [hovered, setHovered] = useState(false);
  const [tapped, setTapped] = useState(false);
  const isActive = hovered || tapped;
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const hasPhoto = Boolean(member.avatarUrl);
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  return (
    <article
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setTapped((prev) => !prev)}
      style={{
        backgroundColor: palette.bg,
        color: hasPhoto ? "#FEE7D1" : palette.ink,
      }}
      className="relative flex h-[412px] w-[290px] shrink-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[1.35rem] p-7 transition-shadow duration-300 sm:h-[430px] sm:w-[316px]"
    >
      {/* Full-bleed Portrait Photo (ready for member photos) */}
      {hasPhoto && (
        <>
          <motion.img
            src={member.avatarUrl}
            alt={member.name}
            animate={{ scale: isActive ? 1.04 : 1 }}
            transition={{ duration: 0.55, ease: EASE_CALM }}
            className="pointer-events-none absolute inset-0 size-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B0912]/86 via-[#2B0912]/20 to-transparent"
          />
        </>
      )}

      {/* HODOS Equilateral Triangle Mosaic Animation (stays upright, no tilt/jump) */}
      <svg
        viewBox="0 0 340 438"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 size-full"
      >
        {!hasPhoto && (
          <g stroke={palette.ink} strokeOpacity="0.06" strokeWidth="1" fill="none">
            <path d="M0 146 H340 M0 292 H340 M170 0 L0 292 M340 0 L85 438 M170 0 L340 292 M0 146 L255 438" />
          </g>
        )}

        {TRIANGLE_FACETS.map((facet, i) => (
          <motion.polygon
            key={i}
            points={facet.points}
            fill={hasPhoto ? "#FEE7D1" : palette.ink}
            stroke={hasPhoto ? "#FEE7D1" : palette.ink}
            strokeWidth="0.8"
            initial={false}
            animate={
              isActive
                ? {
                    opacity: hasPhoto ? facet.tint * 0.4 : 1,
                    fillOpacity: hasPhoto ? facet.tint * 0.4 : facet.tint,
                    strokeOpacity: hasPhoto ? 0.2 : 0.14,
                  }
                : {
                    opacity: 0,
                    fillOpacity: 0,
                    strokeOpacity: 0,
                  }
            }
            transition={{
              duration: isActive ? 0.42 : 0.28,
              delay: isActive ? facet.delay : (TRIANGLE_FACETS.length - i) * 0.01,
              ease: EASE_CALM,
            }}
          />
        ))}

        {/* Clean fallback geometric monogram when no photo is uploaded yet */}
        {!hasPhoto && (
          <motion.g
            initial={false}
            animate={
              isActive
                ? { opacity: 1, scale: 1.03 }
                : { opacity: 0.72, scale: 1 }
            }
            transition={{ duration: 0.4, ease: EASE_CALM }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <polygon
              points="170,116 244,248 96,248"
              fill="none"
              stroke={palette.ink}
              strokeOpacity={isActive ? 0.24 : 0.12}
              strokeWidth="2"
            />
            <text
              x="170"
              y="206"
              textAnchor="middle"
              dominantBaseline="central"
              fill={palette.ink}
              fillOpacity={isActive ? 0.26 : 0.16}
              className="font-display text-[88px] font-extrabold tracking-[-0.04em]"
            >
              {initials}
            </text>
          </motion.g>
        )}
      </svg>

      {/* Bottom: ONLY Name & Role */}
      <div className="relative z-10 text-center">
        <h3 className="font-display text-2xl font-extrabold tracking-[-0.02em]">
          {member.name}
        </h3>
        <p
          className="mt-1 font-body text-sm font-semibold"
          style={{ color: hasPhoto ? "rgba(254,231,209,0.88)" : palette.muted }}
        >
          {member.role}
        </p>
      </div>
    </article>
  );
}

interface TeamCarouselSectionProps {
  members: MemberItem[];
}

export function TeamCarouselSection({ members }: TeamCarouselSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TeamCategory>("Founders");
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const dragState = useRef<{
    isDown: boolean;
    startX: number;
    scrollLeft: number;
  }>({ isDown: false, startX: 0, scrollLeft: 0 });

  const filteredMembers = members.filter((member) =>
    matchesCategory(member, activeCategory),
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
  const outerScale = useTransform(smoothSpan, [0, 0.25, 0.72, 1], [0.955, 1, 1, 0.975]);
  const outerRadius = useTransform(
    smoothSpan,
    [0, 0.25, 0.72, 1],
    ["3.5rem", "0rem", "0rem", "4.5rem"],
  );

  const handleCategoryChange = (next: TeamCategory) => {
    if (next === activeCategory) return;
    const prevIdx = TEAM_CATEGORIES.indexOf(activeCategory);
    const nextIdx = TEAM_CATEGORIES.indexOf(next);
    setSlideDir(nextIdx >= prevIdx ? 1 : -1);
    setActiveCategory(next);
    trackRef.current?.scrollTo({ left: 0, behavior: "smooth" });
  };

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: direction * 350, behavior: "smooth" });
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
      className="relative z-10 scroll-mt-12 overflow-x-clip bg-transparent pt-10 pb-0 sm:pt-16 sm:pb-0"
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

        {/* Centered Section Header (2 crisp lines) */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.68, ease: EASE_CALM }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="relative font-display text-[clamp(1.85rem,4.1vw,3.45rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[#D88A4B]">
              <span className="group/heading block">
                <SplitRollWord word="MEET" />{" "}
                <SplitRollWord word="THE" />{" "}
                <SplitRollWord word="PEOPLE" />
              </span>
              <span className="group/heading block">
                <span className="text-[#FEE7D1]">
                  <SplitRollWord word="BEHIND" />
                </span>{" "}
                <SplitRollWord word="HODOS" />{" "}
                <SplitRollWord word="LAB" useLogoA />
              </span>
            </h2>
          </motion.div>
        </div>

        {/* Horizontal Drag / Scroll Track with calm directional glide on category switch */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative z-10 mt-2 overflow-x-auto px-6 pt-12 pb-10 [scrollbar-width:none] sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: slideDir * 44 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDir * -32 }}
              transition={{ duration: 0.34, ease: EASE_CALM }}
              className={`flex items-stretch gap-5 ${
                filteredMembers.length <= 3 ? "md:justify-center" : "w-max"
              }`}
            >
              {filteredMembers.map((member, idx) => (
                <TeamMemberCard key={member.id} member={member} index={idx} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Centered Controls: Left Arrow — [Founders | Exec Team | Members] — Right Arrow */}
        <div className="relative z-10 mx-auto mt-4 flex max-w-[1440px] items-center justify-center gap-3 px-6 pb-8 sm:gap-5 sm:px-10 sm:pb-12">
          <button
            type="button"
            aria-label="Scroll team cards left"
            onClick={() => scrollTrack(-1)}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/20 bg-[#FEE7D1]/5 text-[#FEE7D1] backdrop-blur-md transition-colors duration-200 hover:border-[#D88A4B] hover:bg-[#D88A4B] hover:text-[#3A0112]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#FEE7D1]/15 bg-[#FEE7D1]/6 p-1.5 backdrop-blur-md">
            {TEAM_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 font-heading text-xs font-bold transition-colors duration-300 sm:px-5 sm:text-[13px] ${
                    isActive
                      ? "text-[#3A0112]"
                      : "text-[#FEE7D1]/78 hover:text-[#FEE7D1]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="team-carousel-category-pill"
                      transition={{
                        type: "spring",
                        stiffness: 360,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#D88A4B]"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            aria-label="Scroll team cards right"
            onClick={() => scrollTrack(1)}
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/20 bg-[#FEE7D1]/5 text-[#FEE7D1] backdrop-blur-md transition-colors duration-200 hover:border-[#D88A4B] hover:bg-[#D88A4B] hover:text-[#3A0112]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
