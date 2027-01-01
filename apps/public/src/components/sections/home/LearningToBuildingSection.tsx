"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { Timeline, type TimelineEvent } from "@/components/ui/timeline";

/**
 * Sparse, orderly animated triangles over a crisp equilateral lattice
 * (matching the Hero's calm, high-precision aesthetic — never cluttered).
 */
const ORDERED_HIGHLIGHTS = [
  { points: "160,138.6 192,83.1 224,138.6", fill: "#8F1538", delay: "0ms" },
  { points: "224,138.6 256,83.1 288,138.6", fill: "#D56630", delay: "350ms" },
  { points: "256,83.1 288,138.6 320,83.1", fill: "#D88A4B", delay: "700ms" },
  { points: "288,138.6 320,83.1 352,138.6", fill: "#FEE7D1", delay: "1050ms" },
  { points: "192,194.0 224,138.6 256,194.0", fill: "#A2432D", delay: "500ms" },
  { points: "256,194.0 288,138.6 320,194.0", fill: "#D56630", delay: "850ms" },
  { points: "320,194.0 352,138.6 384,194.0", fill: "#9E1D34", delay: "1200ms" },
  { points: "352,138.6 384,83.1 416,138.6", fill: "#D98D6E", delay: "1550ms" },
  { points: "224,249.4 256,194.0 288,249.4", fill: "#7E112F", delay: "1100ms" },
  { points: "288,249.4 320,194.0 352,249.4", fill: "#D56630", delay: "1450ms" },
  { points: "352,249.4 384,194.0 416,249.4", fill: "#FEE7D1", delay: "1800ms" },
  { points: "384,194.0 416,138.6 448,194.0", fill: "#A2432D", delay: "2050ms" },
];

/** Stage 1: Crisp Hero-matched equilateral lattice + ordered breathing triangles */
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
        <defs>
          <pattern
            id="journey-ordered-lattice"
            width="64"
            height="55.4256"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 0 55.4256 L 32 0 L 64 55.4256 M 0 0 L 64 0 M 0 55.4256 L 64 55.4256"
              fill="none"
              stroke="#7A1530"
              strokeOpacity="0.6"
              strokeWidth="1.2"
              vectorEffect="non-scaling-stroke"
            />
          </pattern>
        </defs>
        <rect width="640" height="400" fill="url(#journey-ordered-lattice)" />
        {ORDERED_HIGHLIGHTS.map((tri, idx) => (
          <polygon
            key={idx}
            points={tri.points}
            fill={tri.fill}
            className="animate-hodos-geo-pulse"
            style={{ animationDelay: tri.delay }}
          />
        ))}
      </svg>
    </div>
  );
}

/** Stage 2: Distinct rich Copper/Terracotta concentric mentorship arcs (different from Stage 1 Burgundy) */
function MentorsVisual() {
  return (
    <div className="relative size-full overflow-hidden bg-[#9B3A1E]">
      <svg
        viewBox="0 0 640 400"
        shapeRendering="geometricPrecision"
        className="size-full"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <line
          x1="320"
          y1="0"
          x2="320"
          y2="400"
          stroke="#FEE7D1"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <line
          x1="0"
          y1="200"
          x2="640"
          y2="200"
          stroke="#FEE7D1"
          strokeOpacity="0.18"
          strokeWidth="1.2"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="320"
          cy="200"
          r="46"
          fill="#4B0118"
          className="animate-hodos-geo-pulse"
        />
        <circle
          cx="320"
          cy="200"
          r="94"
          fill="none"
          stroke="#FEE7D1"
          strokeWidth="2.4"
          strokeOpacity="0.9"
          vectorEffect="non-scaling-stroke"
        />
        <circle
          cx="320"
          cy="200"
          r="142"
          fill="none"
          stroke="#F2CB7C"
          strokeWidth="2.2"
          strokeDasharray="16 10"
          strokeOpacity="0.85"
          vectorEffect="non-scaling-stroke"
          className="animate-hodos-geo-spin"
        />
        <circle
          cx="320"
          cy="200"
          r="192"
          fill="none"
          stroke="#FEE7D1"
          strokeWidth="1.5"
          strokeOpacity="0.35"
          vectorEffect="non-scaling-stroke"
          className="animate-hodos-geo-pulse"
          style={{ animationDelay: "800ms" }}
        />
        <circle cx="414" cy="200" r="7" fill="#FEE7D1" />
        <circle cx="220" cy="100" r="7" fill="#4B0118" />
      </svg>
    </div>
  );
}

/** Stage 3: Razor-sharp opening & color-shifting layered diamond planes */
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
          strokeOpacity="0.4"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          className="animate-hodos-plane-top"
        />
        <polygon
          points="320,104 484,200 320,296 156,200"
          fill="#A2432D"
          stroke="#A2432D"
          strokeOpacity="0.7"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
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

/** Stage 4: Razor-sharp HODOS LAB Apex (Λ) with ascending precision bars */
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
        <line
          x1="72"
          y1="340"
          x2="568"
          y2="340"
          stroke="#D56630"
          strokeOpacity="0.55"
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

const JOURNEY_EVENTS: TimelineEvent[] = [
  {
    id: "practice",
    date: "2027-01-01",
    eyebrow: "Stage 01 · Hands-On",
    watermark: "1",
    theme: "dark",
    accentBg: "#4B0118",
    title: "Practice",
    media: <PracticeVisual />,
    meta: "Turn classroom theory into muscle memory through weekly hands-on builds.",
  },
  {
    id: "mentors",
    date: "2027-02-01",
    eyebrow: "Stage 02 · Guidance",
    watermark: "2",
    theme: "dark",
    accentBg: "#9B3A1E",
    title: "Mentors",
    media: <MentorsVisual />,
    meta: "Sharpen your engineering judgment with candid feedback from industry practitioners.",
  },
  {
    id: "industry",
    date: "2027-03-01",
    eyebrow: "Stage 03 · Exposure",
    watermark: "3",
    theme: "light",
    accentBg: "#EAD7C7",
    title: "Industry",
    media: <IndustryVisual />,
    meta: "Tackle real technical briefs alongside partners in Cyberjaya's tech ecosystem.",
  },
  {
    id: "proof",
    date: "2027-04-01",
    eyebrow: "Stage 04 · Portfolio",
    watermark: "4",
    theme: "dark",
    accentBg: "#211D1C",
    title: "Proof",
    media: <ProofVisual />,
    meta: "Graduate with shipped systems, clean repositories, and work that speaks for itself.",
  },
];

/**
 * Section 4: Our Journey — From Learning to Building
 * Vertical scroll pins the stage and finishes Stages 1 -> 2 -> 3 -> 4 before
 * continuing down, while also supporting horizontal trackpad scroll and 1-4 clicks.
 */
export function LearningToBuildingSection() {
  const runwayRef = useRef<HTMLDivElement>(null);
  const lastStageIdxRef = useRef(0);
  const dragRef = useRef<{
    startX: number;
    startH: number;
    moved: boolean;
    pointerId: number;
  } | null>(null);
  const [activeStage, setActiveStage] = useState("practice");

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  // Pure GPU horizontal offset (never calls window.scrollTo during wheel/drag -> zero glitch)
  const hTarget = useMotionValue(0);
  const hSmooth = useSpring(hTarget, { stiffness: 160, damping: 30, mass: 0.55 });
  const scrollMV = useTransform(
    [scrollYProgress, hSmooth],
    ([v, h]: number[]) => {
      const combined = Math.min(1, Math.max(0, v + h));
      return combined * (JOURNEY_EVENTS.length - 1);
    },
  );

  useMotionValueEvent(scrollMV, "change", (trackPos) => {
    const nearest = Math.min(
      JOURNEY_EVENTS.length - 1,
      Math.max(0, Math.round(trackPos)),
    );
    if (nearest !== lastStageIdxRef.current) {
      lastStageIdxRef.current = nearest;
      setActiveStage(JOURNEY_EVENTS[nearest].id);
    }
  });

  const scrollToStage = useCallback(
    (index: number) => {
      const el = runwayRef.current;
      if (!el) return;
      const clamped = Math.min(JOURNEY_EVENTS.length - 1, Math.max(0, index));
      hTarget.set(0);
      const runwayTop = el.getBoundingClientRect().top + window.scrollY;
      const total = Math.max(1, el.offsetHeight - window.innerHeight);
      const targetY =
        runwayTop + (clamped / (JOURNEY_EVENTS.length - 1)) * total;
      window.scrollTo({ top: targetY, behavior: "smooth" });
    },
    [hTarget],
  );

  // Native non-passive horizontal wheel listener on the entire section:
  // intercepts trackpad deltaX and drives hTarget purely on the GPU (zero scrollTo jitter).
  useEffect(() => {
    const section = runwayRef.current;
    if (!section) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 1) {
        return;
      }
      e.preventDefault();
      const v = scrollYProgress.get();
      const minH = -v;
      const maxH = 1 - v;
      const nextH = Math.min(
        maxH,
        Math.max(minH, hTarget.get() + e.deltaX / 1400),
      );
      hTarget.set(nextH);
    };
    section.addEventListener("wheel", onWheel, { passive: false });
    return () => section.removeEventListener("wheel", onWheel);
  }, [hTarget, scrollYProgress]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      dragRef.current = {
        startX: e.clientX,
        startH: hTarget.get(),
        moved: false,
        pointerId: e.pointerId,
      };
    },
    [hTarget],
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const d = dragRef.current;
      if (!d) return;
      const dx = e.clientX - d.startX;
      if (!d.moved && Math.abs(dx) > 6) {
        d.moved = true;
        e.currentTarget.setPointerCapture(d.pointerId);
      }
      if (!d.moved) return;
      const v = scrollYProgress.get();
      const nextH = Math.min(1 - v, Math.max(-v, d.startH - dx / 1200));
      hTarget.set(nextH);
    },
    [hTarget, scrollYProgress],
  );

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

        {/* Scroll-Scrubbed Full-Page Timeline (finishes 1-4 before scrolling down, plus smooth GPU horizontal swipe/drag) */}
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishPointerDrag}
          onPointerCancel={finishPointerDrag}
          className="mx-auto flex w-full max-w-[1440px] flex-1 touch-pan-y select-none items-center"
        >
          <Timeline
            events={JOURNEY_EVENTS}
            value={activeStage}
            externalScroll={scrollMV}
            onSelectIndex={scrollToStage}
            years={false}
            itemWidth={420}
            height={520}
            aria-label="HODOS LAB Journey from Learning to Building"
          />
        </div>
      </div>
    </section>
  );
}
