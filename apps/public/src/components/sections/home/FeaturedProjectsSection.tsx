"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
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

/** Scroll-reactive concentric geometric rings on Warm Ivory (#F5F0E7) */
function ConcentricStageBackdrop({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const rotate = useTransform(scrollProgress, [0, 1], [0, 36]);
  const shiftX = useTransform(scrollProgress, [0, 1], [40, -60]);

  return (
    <motion.svg
      style={{ rotate, x: shiftX }}
      viewBox="0 0 1440 900"
      shapeRendering="geometricPrecision"
      className="pointer-events-none absolute -inset-12 size-[calc(100%+6rem)] origin-center"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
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

/** Individual card with circular-arc 3D perspective motion matching the reference video */
function ShowcaseCard({
  card,
  index,
  totalCards,
  scrollProgress,
  cardRef,
  onNavigate,
}: {
  card: ShowcaseCardData;
  index: number;
  totalCards: number;
  scrollProgress: MotionValue<number>;
  cardRef: (el: HTMLDivElement | null) => void;
  onNavigate: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  // Distance in card units from center: negative = left, 0 = centered, positive = right
  const offset = useTransform(
    scrollProgress,
    (p) => index - p * Math.max(1, totalCards - 1),
  );
  const rotateY = useTransform(offset, [-1.5, 0, 1.5], [14, 0, -14]);
  const arcY = useTransform(offset, (o) => Math.min(28, Math.abs(o) * 16));
  const opacity = useTransform(offset, (o) =>
    Math.max(0.42, 1 - Math.abs(o) * 0.45),
  );

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateY,
        y: arcY,
        opacity,
        transformPerspective: 1200,
      }}
      onClick={onNavigate}
      className="mr-6 w-[84vw] max-w-[600px] shrink-0 cursor-pointer will-change-transform sm:mr-10 sm:w-[66vw] lg:w-[46vw]"
    >
      <div className="overflow-hidden rounded-3xl border border-[#4B0118]/16 bg-[#FBF7EF] shadow-[0_24px_60px_-24px_rgba(75,1,24,0.22)] transition-shadow duration-300 hover:shadow-[0_28px_70px_-22px_rgba(75,1,24,0.3)]">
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
 * Warm Ivory (#F5F0E7) full-viewport stage with scroll-coupled concentric rings,
 * circular-arc 3D perspective card motion, compact 230svh runway (no empty tail),
 * and uniform cards linking directly to `/our-work`.
 */
export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { navigateWithTransition } = usePageTransition();
  const [activeIdx, setActiveIdx] = useState(0);
  const [maxTravelPx, setMaxTravelPx] = useState(1920);
  const lastIdxRef = useRef(0);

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

  useLayoutEffect(() => {
    const measure = () => {
      const first = cardRefs.current[0];
      const last = cardRefs.current[totalCards - 1];
      if (!first || !last) return;
      const dist = last.offsetLeft - first.offsetLeft;
      if (dist > 0) setMaxTravelPx(dist);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [totalCards]);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const trackX = useTransform(scrollYProgress, [0, 1], [0, -maxTravelPx]);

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
      const top = el.getBoundingClientRect().top + window.scrollY;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY = top + (index / Math.max(1, totalCards - 1)) * total;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [totalCards],
  );

  return (
    <section
      ref={runwayRef}
      id="featured-projects"
      aria-label="Featured Projects"
      className="relative h-[220svh] bg-[#F5F0E7] text-[#4B0118] md:h-[240svh]"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden pt-20 pb-7 sm:pt-22 sm:pb-9">
        <ConcentricStageBackdrop scrollProgress={scrollYProgress} />

        {/* Top Header Row */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="border-t border-[#4B0118]/18 pt-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#D56630]">
                  Work
                </p>
                <h2 className="mt-1 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#4B0118] sm:text-5xl">
                  <SplitRollWord word="Featured" />{" "}
                  <span className="text-[#D56630]">
                    <SplitRollWord word="Projects." />
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-5">
                <span className="whitespace-nowrap font-heading text-xs font-semibold tracking-[0.18em] text-[#4B0118]/55 tabular-nums sm:text-sm">
                  0{activeIdx + 1} / 0{totalCards}
                </span>
                <a
                  href="/our-work"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateWithTransition("/our-work", "OUR WORK", e);
                  }}
                  className="group relative hidden items-center gap-1.5 pb-1 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#4B0118] sm:inline-flex"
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
        </div>

        {/* Circular-Arc 3D Horizontal Showcase Track */}
        <div className="relative z-10 flex flex-1 items-center overflow-hidden">
          <motion.div
            style={{ x: trackX }}
            className="flex w-full items-center pl-[8vw] sm:pl-[17vw] lg:pl-[27vw]"
          >
            {cards.map((card, idx) => (
              <ShowcaseCard
                key={card.id}
                card={card}
                index={idx}
                totalCards={totalCards}
                scrollProgress={scrollYProgress}
                cardRef={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onNavigate={(e) =>
                  navigateWithTransition("/our-work", "OUR WORK", e)
                }
              />
            ))}
          </motion.div>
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
