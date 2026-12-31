/**
 * @file apps/public/src/components/sections/about/AboutPrefooterSection.tsx
 * @description
 * Studio-grade 60fps physics + 7-keyframe Disney-timed 2D cel animation
 * prefooter inspired by Ordix (`#prefooter-guy`), adapted 100% to HODOS LAB:
 *   - Runs a true 60fps `requestAnimationFrame` physics loop (`translate3d`,
 *     `rotate`, `scaleX`, `scaleY`) so the character moves continuously every
 *     16.6ms with ZERO static pauses, ZERO ghosting, and ZERO opacity fade:
 *       1. Anticipation pull-up while gripping the dark `#2B0912` bottom edge
 *       2. Crisp release (`hodos-anim-2.png`) + accelerating parabolic gravity
 *       3. Fast mid-air tucked fall (`hodos-anim-3.png` -> `hodos-anim-4.png`)
 *          with subtle hand-inked cartoon speed lines & vertical stretch
 *       4. Energetic squash-landing crouch (`hodos-anim-5.png`) directly above
 *          `JOIN US` with copper impact sparks + physical button cushion dip
 *       5. Springy rebound rise (`hodos-anim-6.png`) -> proud standing hero
 *          (`hodos-anim-7.png`) with calm breathing & hover hop
 *   - Scrolling back up above the section resets cleanly to Frame 1 (gripping).
 */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePageTransition } from "@/components/layout/TransitionProvider";

const ANIM_FRAMES = [
  "/images/hodos-anim-1.png", // 0: Hanging & gripping dark page edge
  "/images/hodos-anim-2.png", // 1: Fingers open & release
  "/images/hodos-anim-3.png", // 2: Mid-air tucked drop (tie & blazer swept up)
  "/images/hodos-anim-4.png", // 3: Legs extending down pre-landing
  "/images/hodos-anim-5.png", // 4: Deep squash-landing crouch on JOIN US
  "/images/hodos-anim-6.png", // 5: Rising up, left hand swinging to hip
  "/images/hodos-anim-7.png", // 6: Standing proud, hand on hip
] as const;

const DROP_Y_LANDED = 76;
const TOTAL_DURATION_MS = 640;

function clamp(v: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, v));
}

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3);
}

function easeInQuad(t: number) {
  return t * t;
}

/**
 * Evaluates continuous 60fps cartoon physics + snappy cel frame index
 * at elapsed time `ms` (0 -> TOTAL_DURATION_MS):
 *   - 0..95ms    : Anticipation pull-up on dark edge (Frame 1)
 *   - 95..155ms  : Fingers release & begin accelerating down (Frame 2)
 *   - 155..235ms : Fast mid-air tucked fall with stretch (Frame 3)
 *   - 235..305ms : Pre-landing legs reach down (Frame 4)
 *   - 305..425ms : Deep squash landing impact on JOIN US (Frame 5)
 *   - 425..520ms : Rebound rise & hand swinging to hip (Frame 6)
 *   - 520..640ms : Elastic settle into proud standing pose (Frame 7)
 */
function sampleAnimation(ms: number) {
  // 1. Anticipation pull-up (0 -> 95ms)
  if (ms < 95) {
    const p = clamp(ms / 95);
    const pull = Math.sin(p * Math.PI);
    return {
      frame: 0,
      y: -9 * pull,
      rotate: 2.2 * pull,
      scaleX: 1 - 0.025 * pull,
      scaleY: 1 + 0.03 * pull,
      ctaY: 0,
      ctaScaleX: 1,
      ctaScaleY: 1,
      speedLines: 0,
      impactBurst: 0,
      shadowAlpha: 0,
      shadowScale: 0.3,
    };
  }

  // 2. Release + Parabolic Gravity Drop (95 -> 305ms, duration 210ms)
  if (ms < 305) {
    const p = clamp((ms - 95) / 210);
    const grav = easeInQuad(p);
    const y = grav * DROP_Y_LANDED;

    let frame = 1;
    if (p >= 0.66) frame = 3;
    else if (p >= 0.27) frame = 2;

    const stretch = Math.sin(p * Math.PI);
    const rotate = p < 0.65 ? -5.5 * Math.sin((p / 0.65) * Math.PI) : 2.5 * ((p - 0.65) / 0.35);

    return {
      frame,
      y,
      rotate,
      scaleX: 1 - 0.06 * stretch,
      scaleY: 1 + 0.075 * stretch,
      ctaY: 0,
      ctaScaleX: 1,
      ctaScaleY: 1,
      speedLines: Math.sin(p * Math.PI),
      impactBurst: 0,
      shadowAlpha: clamp((p - 0.45) / 0.55) * 0.65,
      shadowScale: 0.35 + 0.55 * grav,
    };
  }

  // 3. Squash Landing Impact on JOIN US (305 -> 425ms, duration 120ms)
  if (ms < 425) {
    const p = clamp((ms - 305) / 120);
    const squash = Math.sin(p * Math.PI); // peaks at p=0.5
    const ctaDip = Math.sin(p * Math.PI);

    return {
      frame: 4,
      y: DROP_Y_LANDED + 4 * squash,
      rotate: 0,
      scaleX: 1 + 0.095 * squash,
      scaleY: 1 - 0.1 * squash,
      ctaY: 8 * ctaDip,
      ctaScaleX: 1 + 0.035 * ctaDip,
      ctaScaleY: 1 - 0.055 * ctaDip,
      speedLines: 0,
      impactBurst: p,
      shadowAlpha: 0.95,
      shadowScale: 1 + 0.28 * squash,
    };
  }

  // 4. Rebound Rise (425 -> 520ms, duration 95ms)
  if (ms < 520) {
    const p = clamp((ms - 425) / 95);
    const bounce = Math.sin(p * Math.PI);
    return {
      frame: 5,
      y: DROP_Y_LANDED - 5 * bounce,
      rotate: 0,
      scaleX: 1 - 0.03 * bounce,
      scaleY: 1 + 0.04 * bounce,
      ctaY: -1.5 * bounce,
      ctaScaleX: 1,
      ctaScaleY: 1,
      speedLines: 0,
      impactBurst: 0,
      shadowAlpha: 0.78,
      shadowScale: 0.94 + 0.06 * p,
    };
  }

  // 5. Crisp Elastic Settle into Standing Hero (520 -> 640ms, duration 120ms)
  const p = clamp((ms - 520) / 120);
  const settle = Math.sin(p * Math.PI) * (1 - easeOutCubic(p));
  return {
    frame: 6,
    y: DROP_Y_LANDED + 1.5 * settle,
    rotate: 0,
    scaleX: 1 + 0.02 * settle,
    scaleY: 1 - 0.022 * settle,
    ctaY: 0,
    ctaScaleX: 1,
    ctaScaleY: 1,
    speedLines: 0,
    impactBurst: 0,
    shadowAlpha: 0.8,
    shadowScale: 1,
  };
}

/** Ordix-style burst lines flanking the JOIN US pill CTA */
function BurstLines({
  side,
  active,
}: {
  side: "left" | "right";
  active: boolean;
}) {
  const isLeft = side === "left";
  return (
    <svg
      viewBox="0 0 36 48"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none h-11 w-9 shrink-0 transition-opacity duration-200 ${
        isLeft ? "-mr-1" : "-ml-1 scale-x-[-1]"
      }`}
    >
      {[
        "M 32 10 L 8 4",
        "M 32 24 L 4 24",
        "M 32 38 L 8 44",
      ].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          stroke="#D56630"
          strokeWidth="3.2"
          strokeLinecap="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={
            active
              ? {
                  pathLength: [0, 1, 0],
                  pathOffset: [0, 0, 1],
                  opacity: [0, 1, 0],
                }
              : { pathLength: 0, pathOffset: 0, opacity: 0 }
          }
          transition={{
            duration: 0.42,
            delay: i * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      ))}
    </svg>
  );
}

export function AboutPrefooterSection() {
  const stageRef = useRef<HTMLElement>(null);
  const charWrapRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const speedLinesRef = useRef<SVGSVGElement>(null);
  const impactSparksRef = useRef<SVGSVGElement>(null);

  const lastScrollY = useRef(0);
  const modeRef = useRef<"hanging" | "playing" | "landed">("hanging");
  const startTimeRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const frameRef = useRef(0);
  const ctaHoveredRef = useRef(false);

  const prefersReducedMotion = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);
  const [ctaHovered, setCtaHovered] = useState(false);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    ctaHoveredRef.current = ctaHovered;
  }, [ctaHovered]);

  useEffect(() => {
    const applyDirectTransforms = (
      y: number,
      rotate: number,
      sx: number,
      sy: number,
      ctaY: number,
      ctaSx: number,
      ctaSy: number,
      shadowAlpha: number,
      shadowScale: number,
      speedLines: number,
      impactBurst: number,
    ) => {
      if (charWrapRef.current) {
        charWrapRef.current.style.transform = `translate3d(-50%, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      }
      if (ctaWrapRef.current) {
        ctaWrapRef.current.style.transform = `translate3d(0, ${ctaY.toFixed(2)}px, 0) scale(${ctaSx.toFixed(4)}, ${ctaSy.toFixed(4)})`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.opacity = shadowAlpha.toFixed(3);
        shadowRef.current.style.transform = `translate3d(-50%, 0, 0) scaleX(${shadowScale.toFixed(3)})`;
      }
      if (speedLinesRef.current) {
        speedLinesRef.current.style.opacity = (speedLines * 0.75).toFixed(3);
      }
      if (impactSparksRef.current) {
        const sparkAlpha = impactBurst > 0 ? Math.sin(impactBurst * Math.PI) : 0;
        const sparkScale = 0.75 + impactBurst * 0.45;
        impactSparksRef.current.style.opacity = sparkAlpha.toFixed(3);
        impactSparksRef.current.style.transform = `translate3d(-50%, 0, 0) scale(${sparkScale.toFixed(3)})`;
      }
    };

    if (prefersReducedMotion) {
      modeRef.current = "landed";
      frameRef.current = 6;
      setFrameIdx(6);
      applyDirectTransforms(DROP_Y_LANDED, 0, 1, 1, 0, 1, 1, 0.8, 1, 0, 0);
      return;
    }

    lastScrollY.current = window.scrollY;

    // 60fps continuous physics loop for zero-lag motion in all 3 modes (hanging sway, drop, breathing idle)
    const tick = (now: number) => {
      if (modeRef.current === "hanging") {
        const sway = Math.sin(now * 0.0024) * 1.5;
        applyDirectTransforms(0, sway, 1, 1, 0, 1, 1, 0, 0.3, 0, 0);
      } else if (modeRef.current === "playing") {
        const elapsed = now - startTimeRef.current;
        const s = sampleAnimation(elapsed);
        if (s.frame !== frameRef.current) {
          frameRef.current = s.frame;
          setFrameIdx(s.frame);
        }
        applyDirectTransforms(
          s.y,
          s.rotate,
          s.scaleX,
          s.scaleY,
          s.ctaY,
          s.ctaScaleX,
          s.ctaScaleY,
          s.shadowAlpha,
          s.shadowScale,
          s.speedLines,
          s.impactBurst,
        );
        if (elapsed >= TOTAL_DURATION_MS) {
          modeRef.current = "landed";
          if (frameRef.current !== 6) {
            frameRef.current = 6;
            setFrameIdx(6);
          }
        }
      } else {
        // Calm living idle breathing + joyful tiny hop when hovering JOIN US
        const breath = Math.sin(now * 0.003) * 1.8;
        const hoverLift = ctaHoveredRef.current ? -6 : 0;
        applyDirectTransforms(
          DROP_Y_LANDED + breath + hoverLift,
          0,
          1,
          1,
          0,
          1,
          1,
          ctaHoveredRef.current ? 0.6 : 0.8,
          ctaHoveredRef.current ? 0.9 : 1,
          0,
          0,
        );
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    const handleScroll = () => {
      const el = stageRef.current;
      if (!el) return;

      const currentY = window.scrollY;
      const scrollingDown = currentY >= lastScrollY.current;
      lastScrollY.current = currentY;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Trigger the 60fps cel-animated drop when prefooter enters ~64% into viewport
      if (
        scrollingDown &&
        modeRef.current === "hanging" &&
        rect.top < vh * 0.64 &&
        rect.bottom > vh * 0.15
      ) {
        modeRef.current = "playing";
        startTimeRef.current = performance.now();
      }

      // Reset cleanly back to hanging on the dark edge when scrolled back up
      if (rect.top > vh * 0.9 && modeRef.current !== "hanging") {
        modeRef.current = "hanging";
        frameRef.current = 0;
        setFrameIdx(0);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReducedMotion]);

  const handleJoinClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateWithTransition("/get-involved", "GET INVOLVED", e);
  };

  return (
    <section
      ref={stageRef}
      data-light-nav-surface="true"
      className="relative z-40 flex h-[620px] w-full flex-col items-center justify-end overflow-visible bg-transparent px-6 pb-12 sm:h-[670px] sm:pb-12"
    >
      {/* Solid Warm Ivory floor starting cleanly at the seam (below dark rounded corners) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F5F0E7]"
      />

      {/* 60fps Physics + 7-Keyframe Zero-Crossfade 2D Cel Character */}
      <div
        ref={charWrapRef}
        style={{
          transformOrigin: frameIdx === 0 ? "62% 2%" : "50% 96%",
          transform: "translate3d(-50%, 0px, 0)",
        }}
        className="pointer-events-none absolute top-[-16px] left-1/2 z-40 h-[448px] w-[348px] will-change-transform sm:h-[490px] sm:w-[381px]"
      >
        {/* Subtle Hand-Inked Vertical Speed Lines during Fast Mid-Air Fall */}
        <svg
          ref={speedLinesRef}
          viewBox="0 0 380 490"
          fill="none"
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 size-full"
        >
          <path d="M 62 95 L 62 175" stroke="#D56630" strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
          <path d="M 322 70 L 322 145" stroke="#3A0112" strokeWidth="2" strokeLinecap="round" opacity="0.45" />
          <path d="M 340 165 L 340 225" stroke="#D56630" strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        </svg>

        {/* All 7 preloaded transparent cel frames — instant crisp swap, ZERO opacity fade! */}
        {ANIM_FRAMES.map((src, idx) => (
          <img
            key={src}
            src={src}
            alt={idx === 6 ? "HODOS LAB builder standing above Join Us" : ""}
            aria-hidden={idx !== 6}
            loading="eager"
            decoding="sync"
            style={{
              visibility: frameIdx === idx ? "visible" : "hidden",
            }}
            className="absolute inset-0 size-full object-contain select-none"
          />
        ))}

        {/* Ground Contact Shadow right beneath his shoes on landing */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          style={{ opacity: 0, transform: "translate3d(-50%, 0, 0) scaleX(0.3)" }}
          className="absolute -bottom-1 left-1/2 h-3 w-36 rounded-full bg-[#3A0112]/18 blur-[4px] will-change-transform"
        />

        {/* Crisp Editorial Cartoon Impact Sparks popping outward on Frame 5 Landing */}
        <svg
          ref={impactSparksRef}
          viewBox="0 0 260 56"
          fill="none"
          aria-hidden="true"
          style={{ opacity: 0, transform: "translate3d(-50%, 0, 0) scale(0.75)" }}
          className="pointer-events-none absolute -bottom-3 left-1/2 h-14 w-64 will-change-transform"
        >
          {/* Left impact burst ticks */}
          <path d="M 48 36 L 20 28" stroke="#D56630" strokeWidth="3" strokeLinecap="round" />
          <path d="M 52 44 L 28 48" stroke="#3A0112" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 60 26 L 42 12" stroke="#D88A4B" strokeWidth="2.6" strokeLinecap="round" />
          {/* Right impact burst ticks */}
          <path d="M 212 36 L 240 28" stroke="#D56630" strokeWidth="3" strokeLinecap="round" />
          <path d="M 208 44 L 232 48" stroke="#3A0112" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 200 26 L 218 12" stroke="#D88A4B" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>

      {/* Ordix-style JOIN US Pill CTA — cushions down physically on Frame 5 landing impact! */}
      <div
        ref={ctaWrapRef}
        className="relative z-30 flex items-center justify-center gap-1.5 will-change-transform"
      >
        <BurstLines side="left" active={ctaHovered} />

        <motion.a
          href="/get-involved"
          onClick={handleJoinClick}
          onHoverStart={() => setCtaHovered(true)}
          onHoverEnd={() => setCtaHovered(false)}
          animate={
            ctaHovered
              ? {
                  scaleX: [1, 1.055, 0.975, 1.01, 1],
                  scaleY: [1, 0.93, 1.03, 0.99, 1],
                }
              : { scaleX: 1, scaleY: 1 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border-[2.5px] border-[#3A0112] bg-[#3A0112] px-12 py-4.5 shadow-[0_18px_38px_-18px_rgba(58,1,18,0.45)] sm:px-14 sm:py-5"
        >
          {/* Rising Warm Ivory Dome Fill */}
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={
              ctaHovered
                ? { y: "0%", borderRadius: "0% 0% 0% 0%" }
                : { y: "105%", borderRadius: "50% 50% 0% 0%" }
            }
            transition={{ duration: 0.55, ease: [0.31, 0.88, 0.52, 1] }}
            className="pointer-events-none absolute inset-0 bg-[#F5F0E7]"
          />

          {/* Dual-Layer Rolling Label */}
          <span className="relative z-10 block h-[1.25em] overflow-hidden font-display text-base font-extrabold uppercase tracking-[0.08em] sm:text-lg">
            <motion.span
              initial={false}
              animate={{ y: ctaHovered ? "-130%" : "0%" }}
              transition={{ duration: 0.5, ease: [0.17, 1, 0.32, 1] }}
              className="block leading-[1.25em] text-[#FEE7D1]"
            >
              JOIN US
            </motion.span>
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ y: ctaHovered ? "-100%" : "30%" }}
              transition={{ duration: 0.5, ease: [0.17, 1, 0.32, 1] }}
              className="block leading-[1.25em] text-[#3A0112]"
            >
              JOIN US
            </motion.span>
          </span>
        </motion.a>

        <BurstLines side="right" active={ctaHovered} />
      </div>
    </section>
  );
}
