"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, ChevronDown, ExternalLink, Github, Linkedin, Users } from "lucide-react";
import type { ProjectItem } from "@hodos/shared";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { usePageTransition } from "@/components/layout/TransitionProvider";

interface FeaturedProjectsSectionProps {
  projects: ProjectItem[];
}

/** Sweeping concentric geometric rings in the dark background (inspired by reference) */
function ConcentricStageBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 900"
      shapeRendering="geometricPrecision"
      className="pointer-events-none absolute inset-0 size-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g className="animate-[spin_90s_linear_infinite]" style={{ transformOrigin: "820px 450px" }}>
        {[180, 260, 340, 420, 500, 580, 660, 740, 820, 900].map((r, i) => (
          <circle
            key={r}
            cx="820"
            cy="450"
            r={r}
            fill="none"
            stroke={i % 3 === 0 ? "#D56630" : "#FEE7D1"}
            strokeOpacity={i % 3 === 0 ? 0.1 : 0.06}
            strokeWidth="1"
            strokeDasharray={i % 4 === 1 ? "14 10" : undefined}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </g>
    </svg>
  );
}

/** Reference-inspired geometric + typographic visual banner for each showcase card */
function ProjectArtwork({
  variant,
  shortWord,
}: {
  variant: 0 | 1 | 2 | 3;
  shortWord: string;
}) {
  if (variant === 0) {
    // Warm Copper with bold off-center Warm Ivory/Gold circle (Oro-inspired in HODOS colors)
    return (
      <div className="relative flex size-full items-end overflow-hidden bg-[#B84E24] p-6 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -top-12 -right-8 h-56 w-56 rounded-full bg-[#F2CB7C] sm:h-72 sm:w-72"
        />
        <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#2A0410] sm:text-6xl">
          {shortWord}
        </span>
      </div>
    );
  }

  if (variant === 1) {
    // Deep Burgundy-Espresso with fine concentric rings (Halden-inspired in HODOS colors)
    return (
      <div className="relative flex size-full items-end overflow-hidden bg-[#1D0810] p-6 sm:p-8">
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
        <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#FEE7D1] sm:text-6xl">
          {shortWord}
        </span>
      </div>
    );
  }

  if (variant === 2) {
    // Warm Sand-Ivory with overlapping architectural arches (Mira-inspired in HODOS colors)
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
        <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#211D1C] sm:text-6xl">
          {shortWord}
        </span>
      </div>
    );
  }

  // Deep Burgundy vertical architectural columns (Terra-inspired in HODOS colors)
  return (
    <div className="relative flex size-full items-center overflow-hidden bg-[#3B0818] p-6 sm:p-8">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-10 opacity-35"
      >
        {Array.from({ length: 10 }, (_, i) => (
          <div
            key={i}
            className={i % 2 === 0 ? "bg-[#4B0118]" : "bg-[#2A0410]"}
          />
        ))}
      </div>
      <span className="relative z-10 font-display text-4xl font-extrabold tracking-[-0.04em] text-[#FEE7D1] sm:text-6xl">
        {shortWord}
      </span>
    </div>
  );
}

/**
 * Section 6: Featured Projects
 * Full-viewport dark stage (`#1A040B`) with sweeping concentric background geometry,
 * large landscape showcase cards in HODOS LAB's palette, live `01 / 04` counter,
 * and scroll-scrubbed horizontal glide (`useScroll` + `useTransform`).
 */
export function FeaturedProjectsSection({
  projects,
}: FeaturedProjectsSectionProps) {
  const runwayRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const { navigateWithTransition } = usePageTransition();
  const [activeIdx, setActiveIdx] = useState(0);
  const [openTeamId, setOpenTeamId] = useState<string | null>(null);
  const [maxTravelPx, setMaxTravelPx] = useState(2100);
  const lastIdxRef = useRef(0);

  const cards = [
    ...projects.slice(0, 3).map((project, i) => ({
      id: project.id,
      shortWord: project.title.split(" ")[0] ?? project.title,
      title: project.title,
      subtitle: `${project.category} · ${
        project.status === "coming_soon" ? "Coming Soon" : "Published"
      }`,
      variant: (i % 3) as 0 | 1 | 2,
      project,
      isExploreCard: false,
    })),
    {
      id: "explore-all-work",
      shortWord: "Our Work",
      title: "Explore All Projects & Achievements",
      subtitle: "Full Portfolio · Case Studies · Awards",
      variant: 3 as const,
      project: undefined,
      isExploreCard: true,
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

  // Translate the card track by exact measured pixel distance so every card centers cleanly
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
      data-dark-nav-surface="true"
      aria-label="Featured Projects"
      className="relative h-[280svh] bg-[#1A040B] text-[#FEE7D1] md:h-[320svh]"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden pt-20 pb-8 sm:pt-24 sm:pb-10">
        <ConcentricStageBackdrop />

        {/* Top Header Row matching reference (`Work / Recent layers.` + `01 / 04`) */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.22em] text-[#D88A4B]">
                Work
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-extrabold tracking-[-0.03em] text-[#FEE7D1] sm:text-5xl">
                <SplitRollWord word="Featured" />{" "}
                <span className="text-[#D56630]">
                  <SplitRollWord word="Projects." />
                </span>
              </h2>
            </div>

            <div className="flex items-center gap-5">
              <span className="whitespace-nowrap font-heading text-xs font-semibold tracking-[0.18em] text-[#FEE7D1]/60 tabular-nums sm:text-sm">
                0{activeIdx + 1} / 0{totalCards}
              </span>
              <a
                href="/our-work"
                onClick={(e) => {
                  e.preventDefault();
                  navigateWithTransition("/our-work", "OUR WORK", e);
                }}
                className="group relative hidden items-center gap-1.5 pb-1 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#FEE7D1] sm:inline-flex"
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

        {/* Horizontal Showcase Track */}
        <div className="relative z-10 flex flex-1 items-center overflow-hidden">
          <motion.div
            style={{ x: trackX }}
            className="flex w-full items-center pl-[7vw] sm:pl-[14vw] lg:pl-[24vw]"
          >
            {cards.map((card, idx) => {
              const isFocused = idx === activeIdx;
              const isTeamOpen = openTeamId === card.id;

              return (
                <div
                  key={card.id}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  onClick={() => {
                    if (card.isExploreCard && isFocused) {
                      navigateWithTransition("/our-work", "OUR WORK");
                    } else {
                      scrollToCard(idx);
                    }
                  }}
                  className={`mr-6 w-[84vw] max-w-[660px] shrink-0 cursor-pointer transition-opacity duration-300 sm:mr-10 sm:w-[68vw] lg:w-[50vw] ${
                    isFocused ? "opacity-100" : "opacity-40 hover:opacity-70"
                  }`}
                >
                  <div className="overflow-hidden rounded-3xl border border-[#FEE7D1]/14 bg-[#260711] shadow-[0_30px_70px_-24px_rgba(0,0,0,0.65)]">
                    {/* Landscape Visual Banner */}
                    <div className="aspect-[16/9.5] w-full overflow-hidden">
                      <ProjectArtwork
                        variant={card.variant}
                        shortWord={card.shortWord}
                      />
                    </div>

                    {/* Clean Reference-Style Footer Bar */}
                    <div className="px-5 py-4 sm:px-6 sm:py-5">
                      <div className="flex items-center justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="truncate font-heading text-base font-bold text-[#FEE7D1] sm:text-lg">
                            {card.title}
                          </h3>
                          <p className="mt-0.5 font-body text-xs text-[#FEE7D1]/60 sm:text-sm">
                            {card.subtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          aria-label={`Open ${card.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            if (card.isExploreCard) {
                              navigateWithTransition("/our-work", "OUR WORK", e);
                            } else if (card.project?.liveUrl) {
                              window.open(
                                card.project.liveUrl,
                                "_blank",
                                "noopener,noreferrer",
                              );
                            } else {
                              navigateWithTransition("/our-work", "OUR WORK", e);
                            }
                          }}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#FEE7D1]/18 text-[#FEE7D1] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#1A040B]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </button>
                      </div>

                      {/* Real Project Links & Builders Drawer (when project exists) */}
                      {card.project ? (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="mt-3.5 border-t border-[#FEE7D1]/10 pt-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-3 text-xs text-[#FEE7D1]/75">
                              {card.project.githubUrl ? (
                                <a
                                  href={card.project.githubUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 transition-colors hover:text-[#D56630]"
                                >
                                  <Github className="h-3.5 w-3.5" />
                                  <span>GitHub</span>
                                </a>
                              ) : null}
                              {card.project.linkedinUrl ? (
                                <a
                                  href={card.project.linkedinUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 transition-colors hover:text-[#D56630]"
                                >
                                  <Linkedin className="h-3.5 w-3.5" />
                                  <span>LinkedIn</span>
                                </a>
                              ) : null}
                              {card.project.liveUrl ? (
                                <a
                                  href={card.project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 transition-colors hover:text-[#D56630]"
                                >
                                  <ExternalLink className="h-3.5 w-3.5" />
                                  <span>Site</span>
                                </a>
                              ) : null}
                            </div>

                            {card.project.builders.length > 0 ? (
                              <button
                                type="button"
                                onClick={() =>
                                  setOpenTeamId(isTeamOpen ? null : card.id)
                                }
                                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FEE7D1]/15 px-3 py-1 font-heading text-[11px] font-semibold text-[#FEE7D1]/85 transition-colors hover:border-[#D56630]/60"
                              >
                                <Users className="h-3 w-3 text-[#D56630]" />
                                <span>
                                  Project Team ({card.project.builders.length})
                                </span>
                                <ChevronDown
                                  className={`h-3 w-3 transition-transform duration-200 ${
                                    isTeamOpen ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                            ) : null}
                          </div>

                          {isTeamOpen ? (
                            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {card.project.builders.map((b) => (
                                <div
                                  key={b.id}
                                  className="rounded-xl border border-[#FEE7D1]/12 bg-[#1A040B]/70 px-3 py-2"
                                >
                                  <p className="font-heading text-xs font-bold text-[#FEE7D1]">
                                    {b.name}
                                  </p>
                                  <p className="text-[11px] text-[#D88A4B]">
                                    {b.role}
                                  </p>
                                </div>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              );
            })}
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
                  : "w-2 bg-[#FEE7D1]/25 hover:bg-[#FEE7D1]/50"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
