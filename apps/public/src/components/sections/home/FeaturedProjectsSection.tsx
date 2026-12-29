"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, ExternalLink, Github, Linkedin, Users } from "lucide-react";
import type { ProjectItem } from "@hodos/shared";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { usePageTransition } from "@/components/layout/TransitionProvider";

interface FeaturedProjectsSectionProps {
  projects: ProjectItem[];
}

type ShowcaseCardData = {
  id: string;
  shortWord: string;
  title: string;
  subtitle: string;
  variant: 0 | 1 | 2 | 3;
  githubUrl: string;
  linkedinUrl: string;
  liveUrl: string;
  buildersCount: number;
};

/** Scroll-reactive concentric geometric rings strictly contained inside #featured-projects */
function ConcentricStageBackdrop({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const rotate = useTransform(scrollProgress, [0, 1], [0, 36]);
  const shiftX = useTransform(scrollProgress, [0, 1], [40, -60]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-24 bottom-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_14%,black_88%,transparent)]"
    >
      <motion.svg
        style={{ rotate, x: shiftX }}
        viewBox="0 0 1440 900"
        shapeRendering="geometricPrecision"
        className="absolute -inset-12 size-[calc(100%+6rem)] origin-center"
        preserveAspectRatio="xMidYMid slice"
      >
        {[180, 260, 340, 420, 500, 580, 660, 740, 820, 900, 980].map((r, i) => (
          <circle
            key={r}
            cx="780"
            cy="450"
            r={r}
            fill="none"
            stroke={i % 3 === 0 ? "#D56630" : "#4B0118"}
            strokeOpacity={i % 3 === 0 ? 0.14 : 0.08}
            strokeWidth="1.15"
            strokeDasharray={i % 4 === 1 ? "14 10" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </motion.svg>
    </div>
  );
}

/** Reference-inspired geometric + typographic visual banner for each card */
function ProjectArtwork({
  variant,
  shortWord,
}: {
  variant: 0 | 1 | 2 | 3;
  shortWord: string;
}) {
  if (variant === 0) {
    return (
      <div className="relative flex size-full items-end overflow-hidden bg-[#B84E24] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-8 h-56 w-56 rounded-full bg-[#F2CB7C] sm:h-72 sm:w-72"
        />
        <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#2A0410] sm:text-5xl">
          {shortWord}
        </span>
      </div>
    );
  }

  if (variant === 1) {
    return (
      <div className="relative flex size-full items-end overflow-hidden bg-[#210811] p-6 sm:p-8">
        <svg
          viewBox="0 0 640 400"
          shapeRendering="geometricPrecision"
          className="pointer-events-none absolute inset-0 size-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          {[40, 75, 110, 145, 180, 215, 250, 285, 320, 355].map((r) => (
            <circle
              key={r}
              cx="420"
              cy="190"
              r={r}
              fill="none"
              stroke="#FEE7D1"
              strokeOpacity="0.14"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#FEE7D1] sm:text-5xl">
          {shortWord}
        </span>
      </div>
    );
  }

  if (variant === 2) {
    return (
      <div className="relative flex size-full items-start overflow-hidden bg-[#DDD3C7] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute right-10 -bottom-8 h-56 w-40 rounded-t-full bg-[#A2432D]/60 sm:right-14 sm:h-68 sm:w-48"
        />
        <div
          aria-hidden="true"
          className="absolute right-16 -bottom-8 h-40 w-28 rounded-t-full bg-[#660D22]/85 sm:right-22 sm:h-48 sm:w-36"
        />
        <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#211D1C] sm:text-5xl">
          {shortWord}
        </span>
      </div>
    );
  }

  return (
    <div className="relative flex size-full items-center overflow-hidden bg-[#4B0118] p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-10 opacity-35"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className={i % 2 === 0 ? "bg-[#660D22]" : "bg-[#380312]"}
          />
        ))}
      </div>
      <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#FEE7D1] sm:text-5xl">
        {shortWord}
      </span>
    </div>
  );
}

/** Individual card with 3D Cards Rotate Slider choreography (upper-right -> center -> lower-left) */
function ShowcaseCard({
  card,
  index,
  totalCards,
  scrollProgress,
  onNavigate,
}: {
  card: ShowcaseCardData;
  index: number;
  totalCards: number;
  scrollProgress: MotionValue<number>;
  onNavigate: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  // Distance in card units from center: negative = exited left, 0 = centered, positive = entering right
  const offset = useTransform(
    scrollProgress,
    (p) => index - p * Math.max(1, totalCards - 1),
  );
  const x = useTransform(offset, (o) => o * 560);
  const y = useTransform(offset, (o) => -o * 88);
  const rotateY = useTransform(offset, [-1.6, 0, 1.6], [24, 0, -24]);
  const rotateZ = useTransform(offset, [-1.6, 0, 1.6], [4, 0, -4]);
  const scale = useTransform(offset, (o) =>
    Math.max(0.84, 1 - Math.abs(o) * 0.1),
  );
  const opacity = useTransform(offset, (o) =>
    Math.max(0, 1 - Math.max(0, Math.abs(o) - 0.85) * 0.9),
  );
  const zIndex = useTransform(offset, (o) => 40 - Math.round(Math.abs(o) * 10));

  return (
    <motion.div
      style={{
        x,
        y,
        rotateY,
        rotateZ,
        scale,
        opacity,
        zIndex,
        transformPerspective: 1400,
      }}
      onClick={onNavigate}
      className="absolute left-1/2 top-1/2 -ml-[42vw] -mt-[170px] w-[84vw] max-w-[540px] shrink-0 cursor-pointer will-change-transform sm:-ml-[270px] sm:-mt-[195px] sm:w-[540px]"
    >
      <div className="overflow-hidden rounded-3xl border border-[#4B0118]/16 bg-[#FBF7EF]">
        {/* Landscape Visual Banner */}
        <div className="aspect-[16/9.5] w-full overflow-hidden">
          <ProjectArtwork variant={card.variant} shortWord={card.shortWord} />
        </div>

        {/* Uniform Footer (Title, Category, Arrow + GitHub / LinkedIn / Site + Builders Count) */}
        <div className="px-5 py-4 sm:px-6 sm:py-5">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h3 className="truncate font-heading text-base font-bold text-[#4B0118] sm:text-lg">
                {card.title}
              </h3>
              <p className="mt-0.5 font-body text-xs text-[#5A4746] sm:text-sm">
                {card.subtitle}
              </p>
            </div>

            <span
              aria-hidden="true"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4B0118]/18 text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
            >
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#4B0118]/10 pt-3"
          >
            <div className="flex flex-wrap items-center gap-3.5 text-xs font-medium text-[#4B0118]/80">
              <a
                href={card.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D56630]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={card.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D56630]"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
              <a
                href={card.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-[#D56630]"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                <span>Site</span>
              </a>
            </div>

            <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-semibold text-[#5A4746]">
              <Users className="h-3.5 w-3.5 text-[#D56630]" />
              <span>
                {card.buildersCount}{" "}
                {card.buildersCount === 1 ? "Builder" : "Builders"}
              </span>
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Section 6: Featured Projects
 * Warm Ivory (#F5F0E7) full-viewport stage that finishes all 4 project cards
 * before scrolling down, plus horizontal wheel/swipe & dot navigation, with
 * clean shadowless cards.
 */
export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const { navigateWithTransition } = usePageTransition();
  const [activeIdx, setActiveIdx] = useState(0);
  const lastIdxRef = useRef(0);
  const dragRef = useRef<{
    startX: number;
    startY: number;
    moved: boolean;
    pointerId: number;
  } | null>(null);

  const cards: ShowcaseCardData[] = [
    ...projects.slice(0, 3).map((project, i) => ({
      id: project.id,
      shortWord: project.title.split(" ")[0] ?? project.title,
      title: project.title,
      subtitle: `${project.category} · ${
        project.status === "coming_soon" ? "Coming Soon" : "Published"
      }`,
      variant: (i % 3) as 0 | 1 | 2,
      githubUrl: project.githubUrl ?? "https://github.com/bandarbwz/hodos-lab",
      linkedinUrl: project.linkedinUrl ?? "https://linkedin.com",
      liveUrl: project.liveUrl ?? "https://hodoslab.com",
      buildersCount: project.builders.length,
    })),
    {
      id: "explore-all-work",
      shortWord: "Our Work",
      title: "Explore All Projects",
      subtitle: "Full Archive · Case Studies · Awards",
      variant: 3,
      githubUrl: "https://github.com/bandarbwz/hodos-lab",
      linkedinUrl: "https://linkedin.com",
      liveUrl: "https://hodoslab.com",
      buildersCount: projects.reduce((acc, p) => acc + p.builders.length, 0),
    },
  ];

  const totalCards = cards.length;

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const idx = Math.min(
      totalCards - 1,
      Math.max(0, Math.round(p * (totalCards - 1))),
    );
    if (idx !== lastIdxRef.current) {
      lastIdxRef.current = idx;
      setActiveIdx(idx);
    }
  });

  const scrollToCard = useCallback(
    (index: number) => {
      const el = runwayRef.current;
      if (!el) return;
      const clamped = Math.min(totalCards - 1, Math.max(0, index));
      const top = el.getBoundingClientRect().top + window.scrollY;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = top + (clamped / Math.max(1, totalCards - 1)) * total;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [totalCards],
  );

  // Native non-passive horizontal wheel listener: maps trackpad deltaX 1:1 to runway scrollY
  // Uses behavior: "instant" so CSS `scroll-behavior: smooth` never queues competing animations.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) {
        return;
      }
      const runway = runwayRef.current;
      if (!runway) return;
      e.preventDefault();
      const minY = runway.getBoundingClientRect().top + window.scrollY;
      const maxY = minY + Math.max(1, runway.offsetHeight - window.innerHeight);
      const nextY = Math.min(maxY, Math.max(minY, window.scrollY + e.deltaX * 1.35));
      if (Math.abs(nextY - window.scrollY) >= 0.5) {
        window.scrollTo({ top: nextY, behavior: "instant" });
      }
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  const handlePointerDown = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if ((e.target as HTMLElement).closest("a, button")) return;
    dragRef.current = {
      startX: e.clientX,
      startY: window.scrollY,
      moved: false,
      pointerId: e.pointerId,
    };
  }, []);

  const handlePointerMove = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    const runway = runwayRef.current;
    if (!d || !runway) return;
    const dx = e.clientX - d.startX;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      e.currentTarget.setPointerCapture(d.pointerId);
    }
    if (!d.moved) return;
    const minY = runway.getBoundingClientRect().top + window.scrollY;
    const maxY = minY + Math.max(1, runway.offsetHeight - window.innerHeight);
    const nextY = Math.min(maxY, Math.max(minY, d.startY - dx * 1.4));
    window.scrollTo({ top: nextY, behavior: "instant" });
  }, []);

  const finishPointerDrag = useCallback((e: React.PointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    if (d.moved && e.currentTarget.hasPointerCapture(d.pointerId)) {
      e.currentTarget.releasePointerCapture(d.pointerId);
    }
  }, []);

  return (
    <section
      ref={runwayRef}
      id="featured-projects"
      aria-label="Featured Projects"
      className="relative h-[220svh] overflow-x-clip bg-ivory text-[#4B0118] md:h-[240svh]"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden bg-ivory pt-20 pb-7 sm:pt-22 sm:pb-9">
        <ConcentricStageBackdrop scrollProgress={scrollYProgress} />

        {/* Top Header Row */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="border-t border-[#4B0118]/18 pt-5">
            <div className="flex items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#4B0118] sm:text-5xl">
                <SplitRollWord word="Featured" />{" "}
                <span className="text-[#D56630]">
                  <SplitRollWord word="Projects" />
                </span>
              </h2>

              <a
                href="/our-work"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition("/our-work", "OUR WORK", e);
                }}
                className="group relative inline-flex items-center gap-1.5 pb-1 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#4B0118]"
              >
                <span>View All</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D56630] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#D56630] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            </div>
          </div>
        </div>

        {/* 3D Cards Rotate Slider Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          className="relative z-10 flex-1 touch-pan-y select-none overflow-visible"
        >
          {cards.map((card, idx) => (
            <ShowcaseCard
              key={card.id}
              card={card}
              index={idx}
              totalCards={totalCards}
              scrollProgress={scrollYProgress}
              onNavigate={(e) => {
                if (idx !== activeIdx) {
                  scrollToCard(idx);
                  return;
                }
                navigateWithTransition("/our-work", "OUR WORK", e);
              }}
            />
          ))}
        </div>

        {/* Bottom Progress Indicators */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-center gap-2 px-6">
          {cards.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              aria-label={`Go to ${c.title}`}
              onClick={() => scrollToCard(idx)}
              className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                idx === activeIdx
                  ? "w-8 bg-[#D56630]"
                  : "w-2 bg-[#4B0118]/20 hover:bg-[#4B0118]/45"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
