/**
 * @file apps/public/src/components/sections/about/TeamCarouselSection.tsx
 * @description
 * Refined horizontal team showcase styled around HODOS LAB's geometric
 * triangle identity (`#2B0912` dark stage, `#D88A4B` / `#FEE7D1` / `#D98D6E`
 * portrait cards):
 *   1. Clean cards showing Role (`President`) ABOVE, Name (`Bandar Khaled`)
 *      BELOW, and 3 circular buttons (`GitHub`, `LinkedIn`, `Portfolio`).
 *      Ready for full-bleed `member.avatarUrl` portrait photos.
 *   2. Calm, gentle hover interaction: hovered card glides slightly upward
 *      (`y: -10px`, zero dizzy tilt) while neighboring cards gently part left/right
 *      (`±10px`) and the HODOS triangle mosaic unfolds slowly inside.
 *   3. Smooth, slower directional slide (`0.62s`) between `Founders`, `Exec Team`,
 *      and `Members` tabs so switching feels calm and effortless on the eyes.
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
import { ArrowLeft, ArrowRight, Github, Globe, Linkedin } from "lucide-react";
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
  { bg: "#FEE7D1", ink: "#4B0118", muted: "rgba(75,1,24,0.72)" },
  { bg: "#D98D6E", ink: "#3A0112", muted: "rgba(58,1,18,0.74)" },
];

/** Staggered equilateral triangle mosaic facets covering the 340×438 card canvas */
const TRIANGLE_FACETS = [
  { points: "0,0 170,0 85,146", delay: 0.04, tint: 0.13 },
  { points: "170,0 340,0 255,146", delay: 0.11, tint: 0.09 },
  { points: "85,146 170,0 255,146", delay: 0.0, tint: 0.18 },
  { points: "0,0 85,146 0,292", delay: 0.17, tint: 0.07 },
  { points: "0,292 85,146 170,292", delay: 0.09, tint: 0.14 },
  { points: "85,146 255,146 170,292", delay: 0.06, tint: 0.2 },
  { points: "255,146 340,0 340,292", delay: 0.19, tint: 0.08 },
  { points: "170,292 255,146 340,292", delay: 0.13, tint: 0.14 },
  { points: "0,292 170,292 85,438", delay: 0.15, tint: 0.16 },
  { points: "0,292 85,438 0,438", delay: 0.23, tint: 0.1 },
  { points: "85,438 170,292 255,438", delay: 0.08, tint: 0.12 },
  { points: "170,292 340,292 255,438", delay: 0.14, tint: 0.15 },
  { points: "255,438 340,292 340,438", delay: 0.21, tint: 0.09 },
] as const;

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface TeamCardProps {
  member: MemberItem;
  index: number;
  hoveredIndex: number | null;
  onHoverStart: (idx: number) => void;
  onHoverEnd: () => void;
}

function TeamMemberCard({
  member,
  index,
  hoveredIndex,
  onHoverStart,
  onHoverEnd,
}: TeamCardProps) {
  const [selected, setSelected] = useState(false);
  const isHovered = hoveredIndex === index;
  const isActive = isHovered || selected;
  const palette = CARD_PALETTES[index % CARD_PALETTES.length];
  const hasPhoto = Boolean(member.avatarUrl);
  const initials = member.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);

  // Gently part neighboring cards outward when a card is hovered
  const nudgeX =
    hoveredIndex === null || hoveredIndex === index
      ? 0
      : index < hoveredIndex
        ? -12
        : 12;

  const iconColor = hasPhoto ? "#FEE7D1" : palette.ink;
  const iconBorder = hasPhoto ? "rgba(254,231,209,0.42)" : `${palette.ink}42`;

  const socialItems = [
    {
      label: `${member.name} GitHub`,
      href: member.githubUrl,
      icon: Github,
    },
    {
      label: `${member.name} LinkedIn`,
      href: member.linkedinUrl,
      icon: Linkedin,
    },
    {
      label: `${member.name} Portfolio`,
      href: member.portfolioUrl,
      icon: Globe,
    },
  ];

  return (
    <motion.article
      onMouseEnter={() => onHoverStart(index)}
      onMouseLeave={onHoverEnd}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        setSelected((prev) => !prev);
      }}
      animate={{
        y: isActive ? -10 : 0,
        x: nudgeX,
        scale: isActive ? 1.015 : 1,
      }}
      transition={{ duration: 0.56, ease: EASE_SILK }}
      style={{
        backgroundColor: palette.bg,
        color: hasPhoto ? "#FEE7D1" : palette.ink,
        zIndex: isActive ? 10 : 1,
      }}
      className="relative flex h-[420px] w-[290px] shrink-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[1.35rem] p-7 will-change-transform sm:h-[438px] sm:w-[316px]"
    >
      {/* Full-bleed Portrait Photo (ready for member photos) */}
      {hasPhoto && (
        <>
          <motion.img
            src={member.avatarUrl}
            alt={member.name}
            animate={{ scale: isActive ? 1.04 : 1 }}
            transition={{ duration: 0.78, ease: EASE_SILK }}
            className="pointer-events-none absolute inset-0 size-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2B0912]/88 via-[#2B0912]/22 to-transparent"
          />
        </>
      )}

      {/* HODOS Equilateral Triangle Mosaic Animation (calm & smooth) */}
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
                    opacity: hasPhoto ? facet.tint * 0.36 : 1,
                    fillOpacity: hasPhoto ? facet.tint * 0.36 : facet.tint,
                    strokeOpacity: hasPhoto ? 0.18 : 0.14,
                  }
                : {
                    opacity: 0,
                    fillOpacity: 0,
                    strokeOpacity: 0,
                  }
            }
            transition={{
              duration: isActive ? 0.72 : 0.48,
              delay: isActive ? facet.delay : (TRIANGLE_FACETS.length - i) * 0.018,
              ease: EASE_SILK,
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
            transition={{ duration: 0.65, ease: EASE_SILK }}
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <polygon
              points="170,112 244,244 96,244"
              fill="none"
              stroke={palette.ink}
              strokeOpacity={isActive ? 0.24 : 0.12}
              strokeWidth="2"
            />
            <text
              x="170"
              y="202"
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

      {/* Bottom: Role ABOVE, Name BELOW, and 3 Circular Social Icons (GitHub / LinkedIn / Portfolio) */}
      <div className="relative z-10 text-center">
        <p
          className="font-heading text-[11px] font-bold uppercase tracking-[0.14em]"
          style={{ color: hasPhoto ? "rgba(254,231,209,0.86)" : palette.muted }}
        >
          {member.role}
        </p>

        <h3 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em]">
          {member.name}
        </h3>

        <div className="mt-4 flex items-center justify-center gap-2.5">
          {socialItems.map((item) => {
            const Icon = item.icon;
            if (item.href) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  style={{ borderColor: iconBorder, color: iconColor }}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110 hover:bg-[#3A0112]/12"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            }
            return (
              <span
                key={item.label}
                aria-label={`${item.label} (coming soon)`}
                title="Coming soon"
                style={{ borderColor: iconBorder, color: iconColor }}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border opacity-45"
              >
                <Icon className="h-4 w-4" />
              </span>
            );
          })}
        </div>
      </div>
    </motion.article>
  );
}

interface TeamCarouselSectionProps {
  members: MemberItem[];
}

export function TeamCarouselSection({ members }: TeamCarouselSectionProps) {
  const [activeCategory, setActiveCategory] = useState<TeamCategory>("Founders");
  const [slideDir, setSlideDir] = useState<1 | -1>(1);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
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
    setHoveredIndex(null);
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
            transition={{ duration: 0.68, ease: EASE_SILK }}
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

        {/* Horizontal Drag / Scroll Track with calm, silky directional slide */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onMouseLeave={() => setHoveredIndex(null)}
          className="relative z-10 mt-2 overflow-x-auto px-8 pt-14 pb-10 [scrollbar-width:none] sm:px-12 lg:px-16 [&::-webkit-scrollbar]:hidden"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, x: slideDir * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: slideDir * -20 }}
              transition={{ duration: 0.62, ease: EASE_SILK }}
              className={`flex items-stretch gap-5 ${
                filteredMembers.length <= 3 ? "md:justify-center" : "w-max"
              }`}
            >
              {filteredMembers.map((member, idx) => (
                <TeamMemberCard
                  key={member.id}
                  member={member}
                  index={idx}
                  hoveredIndex={hoveredIndex}
                  onHoverStart={setHoveredIndex}
                  onHoverEnd={() => setHoveredIndex(null)}
                />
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
                        stiffness: 300,
                        damping: 30,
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
