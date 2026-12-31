/**
 * @file apps/public/src/components/sections/about/AboutPrefooterSection.tsx
 * @description
 * Ordix-inspired prefooter reveal section sitting directly beneath the dark
 * rounded bottom edge of `TeamCarouselSection`:
 *   1. Articulated editorial HODOS builder character initially grips / hangs
 *      from the rounded bottom rim of the dark section above.
 *   2. On downward scroll into the stage, the character releases, drops with
 *      spring physics + squash-and-stretch landing, and stands confidently
 *      right above the `JOIN US` pill CTA (hand on hip, copper HODOS briefcase).
 *   3. Scrolling back up resets the character to hanging so the drop replays.
 *   4. `JOIN US` pill CTA replicates Ordix's elastic squeeze, rising cream dome,
 *      dual sliding label, and copper SVG burst lines on hover.
 */
"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePageTransition } from "@/components/layout/TransitionProvider";

type CharacterPhase = "hanging" | "dropping" | "landed";

interface HodosCharacterProps {
  phase: CharacterPhase;
  ctaHovered: boolean;
}

function HodosBuilderCharacter({ phase, ctaHovered }: HodosCharacterProps) {
  const isHanging = phase === "hanging";
  const isDropping = phase === "dropping";
  const isLanded = phase === "landed";

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none relative mx-auto flex h-[310px] w-[260px] items-end justify-center sm:h-[360px] sm:w-[300px]"
      initial={false}
      animate={
        isHanging
          ? { y: -168, scaleX: 0.98, scaleY: 1.03, rotate: 0 }
          : isDropping
            ? { y: -36, scaleX: 0.92, scaleY: 1.1, rotate: -3 }
            : {
                y: ctaHovered ? -6 : 0,
                scaleX: [1.08, 0.97, 1],
                scaleY: [0.88, 1.03, 1],
                rotate: 0,
              }
      }
      transition={
        isHanging
          ? { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
          : isDropping
            ? { duration: 0.34, ease: [0.55, 0.05, 0.85, 0.25] }
            : {
                y: { type: "spring", stiffness: 260, damping: 18, mass: 0.9 },
                scaleX: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                scaleY: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                rotate: { duration: 0.35, ease: [0.22, 1, 0.36, 1] },
              }
      }
    >
      {/* Subtle contact shadow under shoes once landed */}
      <motion.div
        className="absolute bottom-1 left-1/2 h-3.5 w-36 -translate-x-1/2 rounded-full bg-[#3A0112]/16 blur-[4px]"
        animate={
          isLanded
            ? { opacity: ctaHovered ? 0.65 : 1, scaleX: ctaHovered ? 0.9 : 1 }
            : isDropping
              ? { opacity: 0.35, scaleX: 0.6 }
              : { opacity: 0, scaleX: 0.2 }
        }
        transition={{ duration: 0.3 }}
      />

      {/* Articulated Hand-Inked Editorial SVG Character */}
      <motion.svg
        viewBox="0 0 260 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible"
        animate={
          isHanging
            ? { rotate: [-1.8, 1.8, -1.8] }
            : isLanded
              ? { y: [0, -3.5, 0] }
              : { rotate: 0, y: 0 }
        }
        transition={
          isHanging
            ? { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
            : isLanded
              ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
        }
        style={{ transformOrigin: "130px 28px" }}
      >
        {/* ── LEGS & SHOES ── */}
        <motion.g
          animate={
            isHanging
              ? { rotate: 4, y: 4 }
              : isDropping
                ? { rotate: -10, y: -12, scaleY: 0.9 }
                : { rotate: 0, y: 0, scaleY: 1 }
          }
          transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: "132px 218px" }}
        >
          {/* Left trouser leg */}
          <path
            d="M114 214 L128 214 L124 328 L108 328 Z"
            fill="#3A0112"
            stroke="#3A0112"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Right trouser leg */}
          <path
            d="M130 214 L148 214 L140 328 L126 328 Z"
            fill="#3A0112"
            stroke="#3A0112"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          {/* Center trouser crease highlight */}
          <path
            d="M129 224 L125 322"
            stroke="#F5F0E7"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          {/* Left shoe */}
          <path
            d="M116 327 C106 327, 86 326, 75 320 C72 319, 73 326, 86 333 C98 339, 114 338, 122 334 Z"
            fill="#3A0112"
          />
          {/* Left shoelace loop */}
          <path
            d="M104 325 C100 317, 108 315, 110 324 M110 324 C112 317, 118 318, 114 325"
            stroke="#3A0112"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Right shoe */}
          <path
            d="M128 327 C140 328, 162 329, 178 327 C181 327, 178 334, 164 337 C149 340, 134 338, 126 335 Z"
            fill="#3A0112"
          />
          {/* Right shoelace loop */}
          <path
            d="M142 326 C140 318, 148 317, 148 325 M148 325 C152 318, 158 320, 153 327"
            stroke="#3A0112"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>

        {/* ── RIGHT ARM + COPPER HODOS BRIEFCASE (viewer's left side) ── */}
        <motion.g
          animate={
            isHanging
              ? { rotate: 16, y: 8 }
              : isDropping
                ? { rotate: 24, y: -10 }
                : { rotate: ctaHovered ? -3 : 0, y: 0 }
          }
          transition={{ type: "spring", stiffness: 220, damping: 16 }}
          style={{ transformOrigin: "100px 128px" }}
        >
          {/* Jacket right sleeve */}
          <path
            d="M96 124 L74 134 L82 214 L100 212 L97 166"
            fill="#FBF7EF"
            stroke="#3A0112"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          {/* Sleeve crease */}
          <path
            d="M84 162 L92 167 M86 173 L93 175"
            stroke="#3A0112"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Cuff button */}
          <circle cx="91" cy="204" r="2.2" fill="#3A0112" />
          {/* Hand gripping briefcase */}
          <path
            d="M84 214 C82 223, 86 229, 95 228 C101 227, 102 220, 99 213 Z"
            fill="#FBF7EF"
            stroke="#3A0112"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Copper HODOS Builder Briefcase */}
          <g transform="translate(36, 224) rotate(-5)">
            {/* Handle */}
            <path
              d="M37 8 C37 -2, 57 -2, 57 8"
              stroke="#3A0112"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            {/* Briefcase body */}
            <rect
              x="4"
              y="8"
              width="86"
              height="62"
              rx="11"
              fill="#D88A4B"
              stroke="#3A0112"
              strokeWidth="3.8"
            />
            {/* Top flap seam */}
            <path
              d="M7 28 C28 34, 64 34, 87 28"
              stroke="#3A0112"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            {/* Copper highlight sheen */}
            <path
              d="M14 16 L34 16"
              stroke="#FEE7D1"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.7"
            />
            {/* Brass clasp */}
            <rect
              x="41"
              y="26"
              width="12"
              height="10"
              rx="2.5"
              fill="#FEE7D1"
              stroke="#3A0112"
              strokeWidth="2.5"
            />
            {/* Subtle HODOS Λ geometric mark on briefcase */}
            <path
              d="M41 56 L47 43 L53 56"
              stroke="#3A0112"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </motion.g>

        {/* ── TORSO / IVORY BLAZER + COPPER TIE ── */}
        <g>
          {/* Main blazer silhouette */}
          <path
            d="M92 122 L124 106 L160 120 L152 216 L104 216 Z"
            fill="#FBF7EF"
            stroke="#3A0112"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          {/* Collar V-opening */}
          <path
            d="M114 111 L130 144 L144 114"
            fill="#F5F0E7"
            stroke="#3A0112"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Copper Tie */}
          <path
            d="M126 118 L134 118 L142 184 L132 198 L124 184 Z"
            fill="#D56630"
            stroke="#3A0112"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {/* Tie knot */}
          <path
            d="M124 114 L136 114 L133 123 L127 123 Z"
            fill="#D88A4B"
            stroke="#3A0112"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {/* Lapels */}
          <path
            d="M113 114 L106 138 L122 152 M145 116 L152 138 L138 152"
            stroke="#3A0112"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Pocket square / lapel pin */}
          <path
            d="M142 146 L152 148"
            stroke="#D56630"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Blazer motion/fold ticks */}
          <path
            d="M107 170 L114 174 M144 186 L138 190"
            stroke="#3A0112"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>

        {/* ── LEFT ARM (viewer's right side): Grips dark page edge when hanging, rests on hip when landed! ── */}
        {isHanging || isDropping ? (
          <motion.g
            key="arm-up"
            initial={false}
            animate={
              isHanging
                ? { rotate: 0, y: 0 }
                : { rotate: 28, y: 18 }
            }
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "154px 124px" }}
          >
            {/* Arm reaching UP to grab the dark rounded bottom edge */}
            <path
              d="M154 124 C172 106, 178 68, 166 26 L150 28 C158 64, 154 96, 142 114 Z"
              fill="#FBF7EF"
              stroke="#3A0112"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            {/* Hand gripping the bottom edge of the dark page */}
            <path
              d="M146 28 C144 16, 152 10, 162 12 C170 14, 172 22, 167 30 Z"
              fill="#FBF7EF"
              stroke="#3A0112"
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Gripping fingers over edge */}
            <path
              d="M151 14 L152 22 M157 13 L158 21 M163 14 L163 22"
              stroke="#3A0112"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </motion.g>
        ) : (
          <motion.g
            key="arm-hip"
            initial={{ rotate: -26, opacity: 0.85 }}
            animate={{ rotate: ctaHovered ? 5 : 0, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
            style={{ transformOrigin: "154px 124px" }}
          >
            {/* Confident hand-on-hip sleeve */}
            <path
              d="M154 122 L192 152 C198 157, 198 164, 192 169 L154 192 L147 178 L174 161 L148 140 Z"
              fill="#FBF7EF"
              stroke="#3A0112"
              strokeWidth="3.6"
              strokeLinejoin="round"
            />
            {/* Elbow fold ticks */}
            <path
              d="M174 156 L181 160 M174 165 L180 164"
              stroke="#3A0112"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Hand resting on hip */}
            <circle
              cx="148"
              cy="185"
              r="7.5"
              fill="#FBF7EF"
              stroke="#3A0112"
              strokeWidth="3.2"
            />
          </motion.g>
        )}

        {/* ── HEAD (Editorial Tall Stylized Head) ── */}
        <motion.g
          animate={
            isHanging
              ? { rotate: -10, y: -2 }
              : isDropping
                ? { rotate: 8, y: 3 }
                : { rotate: ctaHovered ? 4 : 0, y: 0 }
          }
          transition={{ type: "spring", stiffness: 240, damping: 16 }}
          style={{ transformOrigin: "126px 108px" }}
        >
          {/* Neck & Head */}
          <path
            d="M116 112 L114 54 C114 44, 121 40, 129 41 C136 42, 139 48, 138 62 L136 112 Z"
            fill="#FBF7EF"
            stroke="#3A0112"
            strokeWidth="3.6"
            strokeLinejoin="round"
          />
          {/* Stylized Hair */}
          <path
            d="M112 56 C109 44, 114 34, 125 35 C131 35, 136 33, 139 29 C141 37, 139 45, 131 46 C125 47, 120 47, 118 55 Z"
            fill="#3A0112"
          />
          {/* Ear */}
          <path
            d="M114 70 C108 69, 107 78, 114 79"
            fill="#FBF7EF"
            stroke="#3A0112"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {/* Eyes */}
          <circle cx="127" cy="60" r="2.2" fill="#3A0112" />
          <circle cx="135" cy="59" r="2.2" fill="#3A0112" />
          {/* Nose */}
          <path
            d="M132 61 L139 74 L132 75"
            stroke="#3A0112"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Cheerful Grin */}
          <path
            d="M123 82 C127 94, 136 93, 137 81 Z"
            fill="#3A0112"
          />
          <path
            d="M125 83 L135 83"
            stroke="#FBF7EF"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </motion.g>
      </motion.svg>
    </motion.div>
  );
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
  const lastScrollY = useRef(0);
  const dropTimerRef = useRef<number | null>(null);
  const [phase, setPhase] = useState<CharacterPhase>("hanging");
  const [ctaHovered, setCtaHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const { navigateWithTransition } = usePageTransition();

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("landed");
      return;
    }

    lastScrollY.current = window.scrollY;

    const triggerDrop = () => {
      setPhase((current) => {
        if (current !== "hanging") return current;
        if (dropTimerRef.current) window.clearTimeout(dropTimerRef.current);
        dropTimerRef.current = window.setTimeout(() => {
          setPhase("landed");
        }, 310);
        return "dropping";
      });
    };

    const handleScroll = () => {
      const el = stageRef.current;
      if (!el) return;

      const currentY = window.scrollY;
      const scrollingDown = currentY >= lastScrollY.current;
      lastScrollY.current = currentY;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;

      // When user scrolls down and the prefooter stage reaches ~58% into viewport, release & drop!
      if (scrollingDown && rect.top < vh * 0.62 && rect.bottom > vh * 0.15) {
        triggerDrop();
      }

      // Reset back to hanging when scrolled well back up above the prefooter
      if (rect.top > vh * 0.92) {
        if (dropTimerRef.current) window.clearTimeout(dropTimerRef.current);
        setPhase("hanging");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (dropTimerRef.current) window.clearTimeout(dropTimerRef.current);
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
      className="relative z-20 -mt-10 flex min-h-[82svh] w-full flex-col items-center justify-end overflow-visible bg-[#F5F0E7] px-6 pt-28 pb-20 sm:min-h-[88svh] sm:pt-36 sm:pb-24"
    >
      <div className="relative flex flex-col items-center justify-end">
        {/* Hanging -> Dropping -> Standing HODOS Builder Character */}
        <HodosBuilderCharacter phase={phase} ctaHovered={ctaHovered} />

        {/* Ordix-style JOIN US Pill CTA with rising cream dome, dual sliding text & copper burst lines */}
        <div className="mt-4 flex items-center justify-center gap-1.5">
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
            className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border-[2.5px] border-[#3A0112] bg-[#3A0112] px-11 py-4.5 shadow-[0_18px_40px_-20px_rgba(58,1,18,0.45)] sm:px-14 sm:py-5"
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
      </div>
    </section>
  );
}
