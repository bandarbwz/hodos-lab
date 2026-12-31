/**
 * @file apps/public/src/components/sections/about/AboutPrefooterSection.tsx
 * @description
 * True 7-frame 2D cel-animation prefooter inspired by Ordix (`#prefooter-guy`),
 * adapted 100% to HODOS LAB's visual identity (ZERO opacity crossfade):
 *   - Frame 1 (`hodos-anim-1.png`): Curled fist physically grips the dark
 *     `#2B0912` rounded bottom edge of `TeamCarouselSection` (`top: -16px`, `z-40`).
 *   - On downward scroll into view, plays the timed 7-frame 2D drop sequence:
 *     1. Grip edge -> 2. Fingers open & release -> 3. Mid-air tucked jump/fall
 *     (tie & blazer flying) -> 4. Pre-landing reach -> 5. Deep squash-landing
 *     crouch right on top of `JOIN US` (triggering a physical button dip) ->
 *     6. Rising up swinging hand to hip -> 7. Standing tall & confident.
 *   - Scrolling back up above the section resets cleanly to Frame 1 (gripping).
 *   - `JOIN US` pill CTA replicates Ordix's elastic squeeze, rising cream dome,
 *     dual rolling label, and copper SVG burst lines on hover.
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

/** Exact vertical offset (px) and subtle body tilt per animation frame */
const FRAME_PHYSICS = [
  { y: 0, rotate: 0 },     // Frame 1: Gripping dark bottom edge
  { y: 6, rotate: 1.5 },   // Frame 2: Release
  { y: 36, rotate: -3.5 }, // Frame 3: Mid-air drop
  { y: 64, rotate: 1.5 },  // Frame 4: Pre-landing
  { y: 76, rotate: 0 },    // Frame 5: Squash landing impact on JOIN US
  { y: 76, rotate: 0 },    // Frame 6: Rising up
  { y: 76, rotate: 0 },    // Frame 7: Standing tall
] as const;

/** Timed cel-animation playback schedule (ms from drop trigger) */
const PLAYBACK_SCHEDULE: Array<{ frame: number; delayMs: number }> = [
  { frame: 1, delayMs: 0 },
  { frame: 2, delayMs: 110 },
  { frame: 3, delayMs: 240 },
  { frame: 4, delayMs: 360 },
  { frame: 5, delayMs: 530 },
  { frame: 6, delayMs: 670 },
];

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
  const lastScrollY = useRef(0);
  const hasPlayedRef = useRef(false);
  const timersRef = useRef<number[]>([]);
  const prefersReducedMotion = useReducedMotion();
  const [frameIdx, setFrameIdx] = useState(0);
  const [ctaHovered, setCtaHovered] = useState(false);
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    if (prefersReducedMotion) {
      setFrameIdx(6);
      hasPlayedRef.current = true;
      return;
    }

    lastScrollY.current = window.scrollY;

    const clearTimers = () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
    };

    const playSequence = () => {
      if (hasPlayedRef.current) return;
      hasPlayedRef.current = true;
      clearTimers();
      for (const step of PLAYBACK_SCHEDULE) {
        const id = window.setTimeout(() => {
          setFrameIdx(step.frame);
        }, step.delayMs);
        timersRef.current.push(id);
      }
    };

    const resetSequence = () => {
      if (!hasPlayedRef.current && frameIdx === 0) return;
      clearTimers();
      hasPlayedRef.current = false;
      setFrameIdx(0);
    };

    const handleScroll = () => {
      const el = stageRef.current;
      if (!el) return;

      const currentY = window.scrollY;
      const scrollingDown = currentY >= lastScrollY.current;
      lastScrollY.current = currentY;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // Trigger full 7-frame cel drop once prefooter enters ~64% of viewport on downward scroll
      if (scrollingDown && rect.top < vh * 0.64 && rect.bottom > vh * 0.15) {
        playSequence();
      }

      // Reset cleanly back to hanging pose when scrolled back up above the prefooter
      if (rect.top > vh * 0.9) {
        resetSequence();
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimers();
    };
  }, [prefersReducedMotion]);

  const physics = FRAME_PHYSICS[frameIdx];
  const isHanging = frameIdx === 0;
  const isImpact = frameIdx === 4;
  const isLanded = frameIdx >= 4;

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

      {/* 7-Frame Zero-Crossfade Cel Animation Character — anchored at top:-16px gripping dark edge */}
      <motion.div
        animate={{
          y: physics.y + (frameIdx === 6 && ctaHovered ? -5 : 0),
          rotate: physics.rotate,
        }}
        transition={{
          y: {
            duration: frameIdx <= 3 ? 0.14 : 0.18,
            ease: frameIdx <= 3 ? [0.45, 0, 0.85, 0.45] : [0.22, 1, 0.36, 1],
          },
          rotate: { duration: 0.14, ease: "easeOut" },
        }}
        className="pointer-events-none absolute top-[-16px] left-1/2 z-40 h-[448px] w-[348px] -translate-x-1/2 will-change-transform sm:h-[490px] sm:w-[381px]"
      >
        {/* Subtle pendulum sway ONLY while gripping the dark edge (Frame 1) */}
        <motion.div
          animate={
            isHanging && !prefersReducedMotion
              ? { rotate: [-1.4, 1.4, -1.4] }
              : { rotate: 0 }
          }
          transition={
            isHanging
              ? { duration: 2.6, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.15 }
          }
          style={{ transformOrigin: "62% 2%" }}
          className="relative size-full"
        >
          {/* All 7 preloaded transparent cel frames — instant crisp swap, ZERO opacity fade! */}
          {ANIM_FRAMES.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={
                idx === 6
                  ? "HODOS LAB builder standing above Join Us"
                  : ""
              }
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
          <motion.div
            aria-hidden="true"
            animate={{
              opacity: isLanded ? (isImpact ? 1 : 0.78) : 0,
              scaleX: isImpact ? 1.25 : isLanded ? 1 : 0.35,
            }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="absolute -bottom-1 left-1/2 h-3 w-36 -translate-x-1/2 rounded-full bg-[#3A0112]/18 blur-[4px]"
          />
        </motion.div>
      </motion.div>

      {/* Ordix-style JOIN US Pill CTA — cushions down physically on Frame 5 landing impact! */}
      <motion.div
        animate={{
          y: isImpact ? 7 : 0,
          scaleX: isImpact ? 1.03 : 1,
          scaleY: isImpact ? 0.95 : 1,
        }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        className="relative z-30 flex items-center justify-center gap-1.5"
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
      </motion.div>
    </section>
  );
}
