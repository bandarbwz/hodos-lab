"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { Timeline, type TimelineEvent } from "@/components/ui/timeline";

const PRACTICE_COLORS = ["#7E112F", "#9E1D34", "#B84225", "#D56630", "#D88A4B", "#FEE7D1"];

const PRACTICE_TRIS = (() => {
  const side = 64;
  const half = side / 2;
  const h = (side * Math.sqrt(3)) / 2; // ~55.43
  const cols = Math.ceil(640 / half) + 2;
  const rows = Math.ceil(400 / h) + 1;
  const list: { key: string; points: string; fill: string; delay: number }[] = [];
  for (let r = 0; r < rows; r++) {
    const y0 = r * h;
    const y1 = (r + 1) * h;
    for (let c = -1; c < cols; c++) {
      const cx = c * half;
      const isUp = (((c + r) % 2) + 2) % 2 === 1;
      const points = isUp
        ? `${cx.toFixed(1)},${y0.toFixed(1)} ${(cx - half).toFixed(1)},${y1.toFixed(1)} ${(cx + half).toFixed(1)},${y1.toFixed(1)}`
        : `${(cx - half).toFixed(1)},${y0.toFixed(1)} ${(cx + half).toFixed(1)},${y0.toFixed(1)} ${cx.toFixed(1)},${y1.toFixed(1)}`;
      const idx = Math.abs(c * 7 + r * 13) % PRACTICE_COLORS.length;
      const delay = ((c + 1) * 140 + r * 260) % 2600;
      list.push({
        key: `${r}-${c}`,
        points,
        fill: PRACTICE_COLORS[idx],
        delay,
      });
    }
  }
  return list;
})();

/** Stage 1: Full-lattice animated equilateral triangles (640x400 geometricPrecision) */
function PracticeVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#4B0118]">
      <svg
        viewBox="0 0 640 400"
        shapeRendering="geometricPrecision"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        {PRACTICE_TRIS.map((tri) => (
          <polygon
            key={tri.key}
            points={tri.points}
            fill={tri.fill}
            stroke="#7A1530"
            strokeWidth="1.2"
            strokeOpacity="0.55"
            className="animate-hodos-geo-pulse"
            style={{ animationDelay: `${tri.delay}ms` }}
          />
        ))}
      </svg>
    </div>
  );
}

/** Stage 2: Razor-sharp orbiting concentric arcs (640x400 geometricPrecision) */
function MentorsVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#660D22]">
      <svg
        viewBox="0 0 640 400"
        shapeRendering="geometricPrecision"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <line x1="320" y1="0" x2="320" y2="400" stroke="#FEE7D1" strokeOpacity="0.12" strokeWidth="1.5" />
        <line x1="0" y1="200" x2="640" y2="200" stroke="#FEE7D1" strokeOpacity="0.12" strokeWidth="1.5" />
        <circle cx="320" cy="200" r="46" fill="#D56630" className="animate-hodos-geo-pulse" />
        <g className="animate-hodos-geo-spin">
          <circle cx="320" cy="200" r="92" fill="none" stroke="#FEE7D1" strokeWidth="3.2" strokeOpacity="0.9" />
          <circle cx="412" cy="200" r="8" fill="#FEE7D1" />
          <circle
            cx="320"
            cy="200"
            r="140"
            fill="none"
            stroke="#D98D6E"
            strokeWidth="3"
            strokeDasharray="18 12"
            strokeOpacity="0.8"
          />
          <circle cx="221" cy="101" r="8" fill="#D88A4B" />
        </g>
        <circle
          cx="320"
          cy="200"
          r="192"
          fill="none"
          stroke="#FEE7D1"
          strokeWidth="2"
          strokeOpacity="0.32"
          className="animate-hodos-geo-pulse"
          style={{ animationDelay: "800ms" }}
        />
        <circle cx="320" cy="200" r="248" fill="none" stroke="#FEE7D1" strokeWidth="1.5" strokeOpacity="0.16" />
      </svg>
    </div>
  );
}

/** Stage 3: Opening & color-shifting layered isometric planes (640x400 geometricPrecision) */
function IndustryVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#EAD7C7]">
      <svg
        viewBox="0 0 640 400"
        shapeRendering="geometricPrecision"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <polygon
          points="320,44 484,140 320,236 156,140"
          fill="#4B0118"
          stroke="#4B0118"
          strokeOpacity="0.35"
          strokeWidth="2.2"
          className="animate-hodos-plane-top"
        />
        <polygon
          points="320,104 484,200 320,296 156,200"
          fill="#A2432D"
          stroke="#A2432D"
          strokeOpacity="0.65"
          strokeWidth="2.4"
          className="animate-hodos-plane-mid"
        />
        <g className="animate-hodos-plane-bot">
          <polygon points="320,164 484,260 320,356 156,260" fill="#4B0118" />
          <polygon points="320,188 432,254 320,320 208,254" fill="#D56630" />
          <polygon points="320,214 380,254 320,294 260,254" fill="#FEE7D1" />
        </g>
      </svg>
    </div>
  );
}

/** Stage 4: Razor-sharp HODOS LAB Apex (Λ) with ascending precision bars (640x400 geometricPrecision) */
function ProofVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#211D1C]">
      <svg
        viewBox="0 0 640 400"
        shapeRendering="geometricPrecision"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <rect x="88" y="276" width="32" height="64" rx="4" fill="#FEE7D1" className="animate-hodos-step-1" />
        <rect x="136" y="232" width="32" height="108" rx="4" fill="#FEE7D1" className="animate-hodos-step-2" />
        <rect x="184" y="184" width="32" height="156" rx="4" fill="#D88A4B" className="animate-hodos-step-3" />
        <rect x="232" y="128" width="32" height="212" rx="4" fill="#D56630" className="animate-hodos-step-4" />
        <path
          d="M 392 72 L 436 72 L 536 340 L 480 340 L 414 156 L 348 340 L 292 340 Z"
          fill="#FEE7D1"
          className="animate-hodos-geo-pulse"
        />
        <line x1="72" y1="340" x2="568" y2="340" stroke="#D56630" strokeOpacity="0.5" strokeWidth="2.4" />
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
