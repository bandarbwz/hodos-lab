/**
 * @file apps/public/src/components/sections/about/AboutPrefooterSection.tsx
 * @description
 * Ordix-inspired prefooter reveal section sitting flush beneath the dark
 * rounded bottom edge of `TeamCarouselSection`:
 *   1. Transparent editorial HODOS builder character (`hodos-character-hanging.png`)
 *      is anchored at `top: -18px` (`z-40`) so his raised curled fist physically
 *      grips the dark `#2B0912` rounded bottom edge of the section above.
 *   2. Continuous scroll-linked spring choreography (`useScroll` + `useSpring`)
 *      releases his grip, smoothly drops him down (`0px -> 82px`), cross-morphs
 *      seamlessly into his confident standing pose (`hodos-character-standing.png`)
 *      with squash-and-stretch impact, and lands his shoes directly on top of
 *      the `JOIN US` pill button — triggering a physical cushion dip on the button.
 *   3. `JOIN US` pill CTA features Ordix's elastic squeeze, rising cream dome,
 *      dual rolling label, and copper SVG burst lines on hover.
 */
"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { usePageTransition } from "@/components/layout/TransitionProvider";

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
  const [ctaHovered, setCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { navigateWithTransition } = usePageTransition();

  // Continuous scroll-linked choreography from the moment the dark edge enters view
  // until the prefooter stage settles centered in the viewport
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start 92%", "end 88%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 115,
    damping: 22,
    mass: 0.55,
  });

  // Vertical descent: locked gripping the dark bottom edge (0px) -> shoes land cleanly right above JOIN US (+52px)
  const dropY = useTransform(
    smoothProgress,
    [0, 0.24, 0.68, 0.78, 1],
    prefersReducedMotion ? [52, 52, 52, 52, 52] : [0, 0, 57, 52, 52],
  );

  // Subtle physical tilt during release & mid-air drop
  const bodyRotate = useTransform(
    smoothProgress,
    [0, 0.18, 0.45, 0.72, 1],
    prefersReducedMotion ? [0, 0, 0, 0, 0] : [0, 1.5, -3.5, 0, 0],
  );

  // Squash & stretch on impact with the JOIN US button
  const bodyScaleY = useTransform(
    smoothProgress,
    [0, 0.24, 0.52, 0.7, 0.82, 1],
    prefersReducedMotion ? [1, 1, 1, 1, 1, 1] : [1, 1, 1.045, 0.935, 1.02, 1],
  );
  const bodyScaleX = useTransform(
    smoothProgress,
    [0, 0.24, 0.52, 0.7, 0.82, 1],
    prefersReducedMotion ? [1, 1, 1, 1, 1, 1] : [1, 1, 0.965, 1.055, 0.985, 1],
  );

  // Seamless cross-morph between hanging pose (gripping dark edge) and landed standing pose
  const hangingOpacity = useTransform(
    smoothProgress,
    [0, 0.44, 0.62],
    prefersReducedMotion ? [0, 0, 0] : [1, 1, 0],
  );
  const standingOpacity = useTransform(
    smoothProgress,
    [0.44, 0.62, 1],
    prefersReducedMotion ? [1, 1, 1] : [0, 1, 1],
  );

  // Contact shadow appears right as shoes touch down above JOIN US
  const shadowOpacity = useTransform(
    smoothProgress,
    [0.58, 0.76, 1],
    prefersReducedMotion ? [1, 1, 1] : [0, 1, 1],
  );
  const shadowScaleX = useTransform(
    smoothProgress,
    [0.58, 0.76, 1],
    prefersReducedMotion ? [1, 1, 1] : [0.4, 1.08, 1],
  );

  // JOIN US pill button reacts with a physical cushion dip when he lands directly on top of it
  const ctaImpactY = useTransform(
    smoothProgress,
    [0.64, 0.73, 0.85, 1],
    prefersReducedMotion ? [0, 0, 0, 0] : [0, 7, -1, 0],
  );

  const handleJoinClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigateWithTransition("/get-involved", "GET INVOLVED", e);
  };

  return (
    <section
      ref={stageRef}
      data-light-nav-surface="true"
      className="relative z-40 flex h-[590px] w-full flex-col items-center justify-end overflow-visible bg-transparent px-6 pb-14 sm:h-[640px] sm:pb-16"
    >
      {/* Solid Warm Ivory floor starting cleanly at the seam (below dark rounded corners) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F5F0E7]"
      />

      {/* Character Container — anchored at top:-18px so raised fist physically grips the dark bottom edge */}
      <motion.div
        style={{
          y: dropY,
          rotate: bodyRotate,
          scaleY: bodyScaleY,
          scaleX: bodyScaleX,
          transformOrigin: "50% 92%",
        }}
        className="pointer-events-none absolute top-[-18px] left-1/2 z-40 h-[430px] w-[210px] -translate-x-1/2 will-change-transform sm:h-[468px] sm:w-[230px]"
      >
        <motion.div
          animate={{ y: ctaHovered ? -5 : 0 }}
          transition={{ type: "spring", stiffness: 280, damping: 20 }}
          className="relative size-full"
        >
          {/* Pose 1: Hanging & Physically Gripping the Dark Page Edge */}
          <motion.img
            src="/images/hodos-character-hanging.png"
            alt=""
            aria-hidden="true"
            style={{ opacity: hangingOpacity }}
            className="absolute inset-0 size-full object-contain object-top select-none"
          />

          {/* Pose 2: Landed & Standing Confidently Right Above JOIN US */}
          <motion.img
            src="/images/hodos-character-standing.png"
            alt="HODOS LAB builder holding a copper briefcase"
            style={{ opacity: standingOpacity }}
            className="absolute inset-0 size-full object-contain object-bottom select-none"
          />

          {/* Ground Contact Shadow right beneath his shoes */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: shadowOpacity, scaleX: shadowScaleX }}
            className="absolute -bottom-1.5 left-1/2 h-3 w-36 -translate-x-1/2 rounded-full bg-[#3A0112]/18 blur-[4px]"
          />
        </motion.div>
      </motion.div>

      {/* Ordix-style JOIN US Pill CTA — positioned directly beneath the character's landed shoes */}
      <motion.div
        style={{ y: ctaImpactY }}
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
