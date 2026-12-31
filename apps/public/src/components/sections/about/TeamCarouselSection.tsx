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
import { HeroTriangleGrid } from "@/components/brand/HeroTriangleGrid";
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
  { bg: "#F5F0E7", ink: "#4B0118", role: "#D56630", iconBorder: "rgba(75,1,24,0.28)", iconHoverBg: "rgba(75,1,24,0.08)", facet: "#4B0118" },
  { bg: "#D56630", ink: "#FEE7D1", role: "rgba(254,231,209,0.88)", iconBorder: "rgba(254,231,209,0.45)", iconHoverBg: "rgba(254,231,209,0.16)", facet: "#4B0118" },
  { bg: "#A2432D", ink: "#FEE7D1", role: "rgba(254,231,209,0.86)", iconBorder: "rgba(254,231,209,0.42)", iconHoverBg: "rgba(254,231,209,0.15)", facet: "#FEE7D1" },
];

/** Mathematically true equilateral triangle lattice (side = 116px, height = 100.46px) centered on 340×438 */
const TRIANGLE_FACETS = [
  // Row 1 (top)
  { points: "-28,100.5 30,0 88,100.5", delay: 0.04, tint: 0.1 },
  { points: "30,0 146,0 88,100.5", delay: 0.09, tint: 0.07 },
  { points: "88,100.5 146,0 204,100.5", delay: 0.0, tint: 0.13 },
  { points: "146,0 262,0 204,100.5", delay: 0.07, tint: 0.08 },
  { points: "204,100.5 262,0 320,100.5", delay: 0.05, tint: 0.11 },
  { points: "262,0 378,0 320,100.5", delay: 0.12, tint: 0.06 },
  // Row 2
  { points: "-28,100.5 88,100.5 30,200.9", delay: 0.14, tint: 0.07 },
  { points: "30,200.9 88,100.5 146,200.9", delay: 0.03, tint: 0.12 },
  { points: "88,100.5 204,100.5 146,200.9", delay: 0.02, tint: 0.15 },
  { points: "146,200.9 204,100.5 262,200.9", delay: 0.06, tint: 0.11 },
  { points: "204,100.5 320,100.5 262,200.9", delay: 0.1, tint: 0.09 },
  { points: "262,200.9 320,100.5 378,200.9", delay: 0.16, tint: 0.06 },
  // Row 3
  { points: "-28,301.4 30,200.9 88,301.4", delay: 0.18, tint: 0.08 },
  { points: "30,200.9 146,200.9 88,301.4", delay: 0.08, tint: 0.1 },
  { points: "88,301.4 146,200.9 204,301.4", delay: 0.04, tint: 0.14 },
  { points: "146,200.9 262,200.9 204,301.4", delay: 0.11, tint: 0.09 },
  { points: "204,301.4 262,200.9 320,301.4", delay: 0.15, tint: 0.12 },
  // Row 4 (bottom)
  { points: "30,401.8 88,301.4 146,401.8", delay: 0.2, tint: 0.07 },
  { points: "88,301.4 204,301.4 146,401.8", delay: 0.13, tint: 0.1 },
  { points: "146,401.8 204,301.4 262,401.8", delay: 0.17, tint: 0.08 },
  { points: "204,301.4 320,301.4 262,401.8", delay: 0.22, tint: 0.06 },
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

  // When photo reveals on hover, switch bottom text & icons to crisp Warm Ivory #FEE7D1
  const showingPhoto = hasPhoto && isActive;
  const textInk = showingPhoto ? "#FEE7D1" : palette.ink;
  const roleInk = showingPhoto ? "rgba(254,231,209,0.9)" : palette.role;
  const iconColor = showingPhoto ? "#FEE7D1" : palette.ink;
  const iconBorder = showingPhoto ? "rgba(254,231,209,0.48)" : palette.iconBorder;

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
        color: textInk,
        zIndex: isActive ? 10 : 1,
        boxShadow: isActive
          ? "0 26px 52px -16px rgba(18, 0, 6, 0.52)"
          : "0 8px 24px -18px rgba(18, 0, 6, 0.2)",
      }}
      className="relative flex h-[420px] w-[290px] shrink-0 cursor-pointer flex-col justify-end overflow-hidden rounded-[1.35rem] p-7 transition-colors duration-500 will-change-transform sm:h-[438px] sm:w-[316px]"
    >
      {/* Full-bleed Member Photo covering the ENTIRE card — smoothly reveals on hover/click */}
      {hasPhoto && (
        <>
          <motion.img
            src={member.avatarUrl}
            alt={member.name}
            loading="eager"
            decoding="sync"
            initial={false}
            animate={{
              opacity: isActive ? 1 : 0,
              scale: isActive ? 1.03 : 1.08,
            }}
            transition={{ duration: 0.62, ease: EASE_SILK }}
            className="pointer-events-none absolute inset-0 z-0 size-full object-cover object-top"
          />
          <motion.div
            aria-hidden="true"
            initial={false}
            animate={{ opacity: isActive ? 1 : 0 }}
            transition={{ duration: 0.55, ease: EASE_SILK }}
            className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#4B0118]/92 via-[#4B0118]/28 to-transparent"
          />
        </>
      )}

      {/* Resting / Hover Crisp Equilateral Triangle Mosaic (sits OVER the photo on hover!) */}
      <svg
        viewBox="0 0 340 438"
        preserveAspectRatio="xMidYMid slice"
        shapeRendering="geometricPrecision"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 size-full"
      >
        <defs>
          <pattern
            id={`card-lattice-${member.id}`}
            width="58"
            height="50.23"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 50.23 L 29 0 L 58 50.23 M 0 0 L 58 0 M 0 50.23 L 58 50.23"
              fill="none"
              stroke={showingPhoto ? "#FEE7D1" : palette.facet}
              strokeOpacity={showingPhoto ? "0.1" : "0.065"}
              strokeWidth="0.75"
              vectorEffect="non-scaling-stroke"
            />
          </pattern>
        </defs>

        <rect width="340" height="438" fill={`url(#card-lattice-${member.id})`} />

        {TRIANGLE_FACETS.map((facet, i) => (
          <motion.polygon
            key={i}
            points={facet.points}
            fill={showingPhoto ? "#D56630" : palette.facet}
            stroke={showingPhoto ? "#FEE7D1" : palette.facet}
            strokeWidth="0.6"
            vectorEffect="non-scaling-stroke"
            initial={false}
            animate={
              isActive
                ? {
                    opacity: 1,
                    fillOpacity: showingPhoto ? facet.tint * 0.8 : facet.tint * 0.72,
                    strokeOpacity: showingPhoto ? 0.2 : 0.11,
                  }
                : {
                    opacity: 0,
                    fillOpacity: 0,
                    strokeOpacity: 0,
                  }
            }
            transition={{
              duration: isActive ? 0.68 : 0.45,
              delay: isActive ? facet.delay : (TRIANGLE_FACETS.length - i) * 0.012,
              ease: EASE_SILK,
            }}
          />
        ))}

        {/* Clean initials monogram at rest (hides smoothly when full-bleed photo reveals) */}
        <motion.text
          x="170"
          y="186"
          textAnchor="middle"
          dominantBaseline="central"
          fill={palette.ink}
          initial={false}
          animate={
            showingPhoto
              ? { opacity: 0, scale: 0.94 }
              : isActive
                ? { opacity: 0.22, scale: 1.03 }
                : { opacity: 0.15, scale: 1 }
          }
          transition={{ duration: 0.55, ease: EASE_SILK }}
          style={{ transformBox: "fill-box", transformOrigin: "center" }}
          className="font-display text-[108px] font-extrabold tracking-[-0.04em]"
        >
          {initials}
        </motion.text>
      </svg>

      {/* Bottom: Role ABOVE, Name BELOW, and 3 Circular Social Icons (GitHub / LinkedIn / Portfolio) */}
      <div className="relative z-20 text-center">
        <p
          className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] transition-colors duration-400"
          style={{ color: roleInk }}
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
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-110"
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
        className="relative overflow-hidden bg-[#4B0118] pt-20 pb-20 shadow-[0_-28px_70px_-28px_rgba(75,1,24,0.45)] will-change-transform sm:pt-28 sm:pb-24"
      >
        {/* Exact Home Landing Page Deep Burgundy Triangle Lattice Background */}
        <HeroTriangleGrid interactive={false} />

        {/* Centered Section Header (exact Home Hero colors: #FEE7D1 Warm Ivory + #D56630 Copper) */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.68, ease: EASE_SILK }}
            className="flex flex-col items-center text-center"
          >
            <h2 className="relative font-display text-[clamp(1.85rem,4.1vw,3.45rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[#FEE7D1]">
              <span className="group/heading block">
                <SplitRollWord word="MEET" />{" "}
                <SplitRollWord word="THE" />{" "}
                <SplitRollWord word="PEOPLE" />
              </span>
              <span className="group/heading block">
                <SplitRollWord word="BEHIND" />{" "}
                <span className="text-[#D56630]">
                  <SplitRollWord word="HODOS" />{" "}
                  <SplitRollWord word="LAB" useLogoA />
                </span>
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
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/25 bg-[#FEE7D1]/8 text-[#FEE7D1] backdrop-blur-md transition-colors duration-200 hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#FEE7D1]/20 bg-[#FEE7D1]/8 p-1.5 backdrop-blur-md">
            {TEAM_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 font-heading text-xs font-bold transition-colors duration-300 sm:px-5 sm:text-[13px] ${
                    isActive
                      ? "text-[#FEE7D1]"
                      : "text-[#FEE7D1]/80 hover:text-[#FEE7D1]"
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
                      className="absolute inset-0 rounded-full bg-[#D56630]"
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
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/25 bg-[#FEE7D1]/8 text-[#FEE7D1] backdrop-blur-md transition-colors duration-200 hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
