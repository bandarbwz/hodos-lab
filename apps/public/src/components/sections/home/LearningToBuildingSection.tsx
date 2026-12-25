"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { Timeline, type TimelineEvent } from "@/components/ui/timeline";

/** Stage 1: Equilateral triangle lattice with warm copper/ivory highlights */
function PracticeVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#4B0118]">
      <svg
        viewBox="0 0 320 200"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="journey-tri-grid"
            width="40"
            height="34.64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 34.64 L 20 0 L 40 34.64 Z M 20 0 L 40 34.64 L 60 0"
              fill="none"
              stroke="#7A1530"
              strokeWidth="0.9"
              strokeOpacity="0.65"
            />
          </pattern>
        </defs>
        <rect width="320" height="200" fill="url(#journey-tri-grid)" />
        <polygon points="80,103.92 100,69.28 120,103.92" fill="#A2432D" className="animate-hodos-geo-pulse" style={{ animationDelay: "0ms" }} />
        <polygon points="120,103.92 140,69.28 160,103.92" fill="#D56630" className="animate-hodos-geo-pulse" style={{ animationDelay: "450ms" }} />
        <polygon points="140,69.28 160,103.92 180,69.28" fill="#D88A4B" className="animate-hodos-geo-pulse" style={{ animationDelay: "900ms" }} />
        <polygon points="160,103.92 180,69.28 200,103.92" fill="#FEE7D1" className="animate-hodos-geo-pulse" style={{ animationDelay: "1350ms" }} />
        <polygon points="120,103.92 140,138.56 160,103.92" fill="#8F1538" className="animate-hodos-geo-pulse" style={{ animationDelay: "650ms" }} />
        <polygon points="160,103.92 180,138.56 200,103.92" fill="#D56630" className="animate-hodos-geo-pulse" style={{ animationDelay: "1100ms" }} />
        <polygon points="200,103.92 220,69.28 240,103.92" fill="#D98D6E" className="animate-hodos-geo-pulse" style={{ animationDelay: "1600ms" }} />
      </svg>
    </div>
  );
}

/** Stage 2: Concentric guiding arcs & geometric crosshairs */
function MentorsVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#660D22]">
      <svg
        viewBox="0 0 320 200"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <line x1="160" y1="0" x2="160" y2="200" stroke="#FEE7D1" strokeOpacity="0.1" strokeWidth="1" />
        <line x1="0" y1="100" x2="320" y2="100" stroke="#FEE7D1" strokeOpacity="0.1" strokeWidth="1" />
        <circle cx="160" cy="100" r="24" fill="#D56630" className="animate-hodos-geo-pulse" />
        <g className="animate-hodos-geo-spin">
          <circle cx="160" cy="100" r="46" fill="none" stroke="#FEE7D1" strokeWidth="2" strokeOpacity="0.85" />
          <circle cx="206" cy="100" r="4" fill="#FEE7D1" />
          <circle
            cx="160"
            cy="100"
            r="70"
            fill="none"
            stroke="#D98D6E"
            strokeWidth="1.75"
            strokeDasharray="10 6"
            strokeOpacity="0.75"
          />
          <circle cx="110.5" cy="50.5" r="4" fill="#D88A4B" />
        </g>
        <circle cx="160" cy="100" r="96" fill="none" stroke="#FEE7D1" strokeWidth="1.25" strokeOpacity="0.3" className="animate-hodos-geo-pulse" style={{ animationDelay: "800ms" }} />
        <circle cx="160" cy="100" r="124" fill="none" stroke="#FEE7D1" strokeWidth="1" strokeOpacity="0.14" />
      </svg>
    </div>
  );
}

/** Stage 3: Interlocking geometric planes & chevron bridge */
function IndustryVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#EAD7C7]">
      <svg
        viewBox="0 0 320 200"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <polygon points="160,18 242,66 160,114 78,66" fill="#4B0118" fillOpacity="0.1" stroke="#4B0118" strokeOpacity="0.22" strokeWidth="1.2" className="animate-hodos-geo-float" style={{ animationDelay: "0ms" }} />
        <polygon points="160,44 242,92 160,140 78,92" fill="#A2432D" fillOpacity="0.22" stroke="#A2432D" strokeOpacity="0.55" strokeWidth="1.4" className="animate-hodos-geo-float" style={{ animationDelay: "450ms" }} />
        <g className="animate-hodos-geo-float" style={{ animationDelay: "900ms" }}>
          <polygon points="160,70 242,118 160,166 78,118" fill="#4B0118" />
          <polygon points="160,82 216,115 160,148 104,115" fill="#D56630" />
          <polygon points="160,96 190,115 160,134 130,115" fill="#FEE7D1" />
        </g>
      </svg>
    </div>
  );
}

/** Stage 4: HODOS LAB Apex (Λ) with ascending precision bars */
function ProofVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#211D1C]">
      <svg
        viewBox="0 0 320 200"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect x="44" y="138" width="16" height="32" rx="2" fill="#FEE7D1" className="animate-hodos-step-1" />
        <rect x="68" y="116" width="16" height="54" rx="2" fill="#FEE7D1" className="animate-hodos-step-2" />
        <rect x="92" y="92" width="16" height="78" rx="2" fill="#D88A4B" className="animate-hodos-step-3" />
        <rect x="116" y="64" width="16" height="106" rx="2" fill="#D56630" className="animate-hodos-step-4" />
        <path
          d="M 196 36 L 218 36 L 268 170 L 240 170 L 207 78 L 174 170 L 146 170 Z"
          fill="#FEE7D1"
          className="animate-hodos-geo-pulse"
        />
        <line x1="36" y1="170" x2="284" y2="170" stroke="#D56630" strokeOpacity="0.45" strokeWidth="1.2" />
      </svg>
    </div>
  );
}

const JOURNEY_EVENTS: TimelineEvent[] = [
  {
    id: "practice",
    date: "2027-01-01",
    eyebrow: "STAGE 01",
    watermark: "1",
    title: "Practice",
    media: <PracticeVisual />,
    meta: "Turn classroom theory into muscle memory through weekly hands-on builds.",
  },
  {
    id: "mentors",
    date: "2027-02-01",
    eyebrow: "STAGE 02",
    watermark: "2",
    title: "Mentors",
    media: <MentorsVisual />,
    meta: "Sharpen your engineering judgment with candid feedback from industry practitioners.",
  },
  {
    id: "industry",
    date: "2027-03-01",
    eyebrow: "STAGE 03",
    watermark: "3",
    title: "Industry",
    media: <IndustryVisual />,
    meta: "Tackle real technical briefs alongside partners in Cyberjaya's tech ecosystem.",
  },
  {
    id: "proof",
    date: "2027-04-01",
    eyebrow: "STAGE 04",
    watermark: "4",
    title: "Proof",
    media: <ProofVisual />,
    meta: "Graduate with shipped systems, clean repositories, and work that speaks for itself.",
  },
];

/**
 * Section 4: Our Journey — From Learning to Building
 * Vertical scroll-pinned choreography: scrolling down pins the section and
 * smoothly scrubs the Timeline across Stages 1 -> 2 -> 3 -> 4 before releasing
 * into the next section.
 */
export function LearningToBuildingSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const [continuousProgress, setContinuousProgress] = useState(0);
  const [activeStage, setActiveStage] = useState("practice");

  useEffect(() => {
    let raf = 0;

    const update = () => {
      const el = runwayRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const scrolled = Math.min(total, Math.max(0, -rect.top));
      const p = scrolled / total;
      const trackPos = p * (JOURNEY_EVENTS.length - 1);
      setContinuousProgress(trackPos);

      const nearest = Math.min(
        JOURNEY_EVENTS.length - 1,
        Math.max(0, Math.round(trackPos)),
      );
      setActiveStage(JOURNEY_EVENTS[nearest].id);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const scrollToStage = useCallback((index: number) => {
    const el = runwayRef.current;
    if (!el) return;
    const runwayTop = el.getBoundingClientRect().top + window.scrollY;
    const total = Math.max(1, el.offsetHeight - window.innerHeight);
    const targetY =
      runwayTop + (index / (JOURNEY_EVENTS.length - 1)) * total;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }, []);

  return (
    <section
      ref={runwayRef}
      id="our-journey"
      aria-label="Our Journey: From Learning to Building"
      className="relative h-[300svh] bg-[#F5F0E7] md:h-[340svh]"
    >
      <div className="sticky top-0 flex h-svh flex-col justify-between overflow-hidden pt-20 pb-6 sm:pt-22 sm:pb-8">
        {/* Top Divider + Section Header */}
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10 lg:px-14">
          <div className="border-t border-[#4B0118]/18 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#4B0118]/45 sm:text-sm">
                OUR JOURNEY
              </p>
              <div className="flex items-center gap-3">
                {JOURNEY_EVENTS.map((ev, idx) => {
                  const isActive = ev.id === activeStage;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => scrollToStage(idx)}
                      className={`cursor-pointer border-b-2 pb-0.5 font-heading text-xs font-bold tracking-[0.14em] transition-colors ${
                        isActive
                          ? "border-[#D56630] text-[#4B0118]"
                          : "border-transparent text-[#4B0118]/35 hover:text-[#4B0118]/75"
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="pt-3 pb-2 text-center sm:pt-4 sm:pb-3">
            <h2 className="font-display text-[clamp(1.75rem,7.2vw,3.9rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
              <span className="flex flex-wrap items-center justify-center gap-x-2.5 text-[#4B0118] sm:gap-x-5">
                <SplitRollWord word="FROM" />
                <SplitRollWord word="LEARNING" useLogoA />
              </span>
              <span className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 text-[#D56630] sm:gap-x-5">
                <SplitRollWord word="TO" />
                <SplitRollWord word="BUILDING" />
              </span>
            </h2>
          </div>
        </div>

        {/* Scroll-Scrubbed Full-Page Timeline (1 -> 2 -> 3 -> 4) */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-1 items-center">
          <Timeline
            events={JOURNEY_EVENTS}
            value={activeStage}
            continuousProgress={continuousProgress}
            onSelectIndex={scrollToStage}
            itemWidth={420}
            height={520}
            aria-label="HODOS LAB Journey from Learning to Building"
          />
        </div>
      </div>
    </section>
  );
}
