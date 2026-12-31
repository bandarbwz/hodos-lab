/**
 * @file apps/public/src/components/sections/about/AboutPrefooterSection.tsx
 * @description
 * Clean Ordix-inspired prefooter reveal stage adapted to HODOS LAB:
 *   - Uses all 7 spotless, unified editorial character frames (`hodos-anim-1.png`
 *     through `hodos-anim-7.png`) with consistent Deep Burgundy outlines/trousers,
 *     Warm Ivory blazer, Copper tie, and Copper `Λ` briefcase.
 *   - Runs a 60fps `requestAnimationFrame` physics loop:
 *       1. Hanging sway while curled fist grips the dark `#2B0912` bottom edge
 *       2. Anticipation pull-up -> parabolic gravity drop (Frames 2 -> 3 -> 4)
 *       3. Squash-landing crouch (Frame 5) + physical `JOIN US` button cushion dip
 *       4. Rebound rise (Frame 6) -> proud standing pose (Frame 7) with calm
 *          breathing, natural side-to-side weight shift, and joyful hover hop
 *   - Zero cluttered floating background triangles.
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
  "/images/hodos-anim-7.png", // 6: Standing proud, complete legs & briefcase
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
      shadowAlpha: 0,
      shadowScale: 0.3,
    };
  }

  // 2. Release + Parabolic Gravity Drop (95 -> 305ms)
  if (ms < 305) {
    const p = clamp((ms - 95) / 210);
    const grav = easeInQuad(p);
    const y = grav * DROP_Y_LANDED;

    let frame = 1;
    if (p >= 0.66) frame = 3;
    else if (p >= 0.27) frame = 2;

    const stretch = Math.sin(p * Math.PI);
    const rotate =
      p < 0.65
        ? -5.5 * Math.sin((p / 0.65) * Math.PI)
        : 2.5 * ((p - 0.65) / 0.35);

    return {
      frame,
      y,
      rotate,
      scaleX: 1 - 0.06 * stretch,
      scaleY: 1 + 0.075 * stretch,
      ctaY: 0,
      ctaScaleX: 1,
      ctaScaleY: 1,
      shadowAlpha: clamp((p - 0.45) / 0.55) * 0.65,
      shadowScale: 0.35 + 0.55 * grav,
    };
  }

  // 3. Squash Landing Impact on JOIN US (305 -> 425ms)
  if (ms < 425) {
    const p = clamp((ms - 305) / 120);
    const squash = Math.sin(p * Math.PI);

    return {
      frame: 4,
      y: DROP_Y_LANDED + 4 * squash,
      rotate: 0,
      scaleX: 1 + 0.09 * squash,
      scaleY: 1 - 0.095 * squash,
      ctaY: 7 * squash,
      ctaScaleX: 1 + 0.03 * squash,
      ctaScaleY: 1 - 0.05 * squash,
      shadowAlpha: 0.95,
      shadowScale: 1 + 0.26 * squash,
    };
  }

  // 4. Rebound Rise (425 -> 520ms)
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
      shadowAlpha: 0.78,
      shadowScale: 0.94 + 0.06 * p,
    };
  }

  // 5. Elastic Settle into Standing Hero (520 -> 640ms)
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
    shadowAlpha: 0.8,
    shadowScale: 1,
  };
}

/** Crisp equilateral HODOS triangles bursting gently on JOIN US hover */
function TriangleBursts({
  side,
  active,
}: {
  side: "left" | "right";
  active: boolean;
}) {
  const isLeft = side === "left";
  const dir = isLeft ? -1 : 1;

  const triangles = [
    { x: 18 * dir, y: -15, rot: isLeft ? -28 : 28, color: "#D56630", size: 10, delay: 0 },
    { x: 25 * dir, y: 0, rot: isLeft ? -90 : 90, color: "#4B0118", size: 8, delay: 0.04 },
    { x: 17 * dir, y: 15, rot: isLeft ? -145 : 145, color: "#A2432D", size: 9, delay: 0.08 },
  ];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative flex h-12 w-10 shrink-0 items-center justify-center"
    >
      {triangles.map((t, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 16 14"
          fill="none"
          style={{ width: t.size, height: t.size }}
          className="absolute"
          initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
          animate={
            active
              ? {
                  x: [0, t.x * 0.85, t.x * 1.15],
                  y: [0, t.y * 0.85, t.y * 1.15],
                  scale: [0.3, 1.15, 0],
                  opacity: [0, 1, 0],
                  rotate: [0, t.rot, t.rot + 28 * dir],
                }
              : { x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }
          }
          transition={{
            duration: 0.52,
            delay: t.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <polygon points="8,1 15,13 1,13" fill={t.color} />
        </motion.svg>
      ))}
    </div>
  );
}

export interface AboutPrefooterSectionProps {
  ctaLabel?: string;
  ctaHref?: string;
  ctaPageTitle?: string;
}

export function AboutPrefooterSection({
  ctaLabel = "JOIN US",
  ctaHref = "/get-involved",
  ctaPageTitle = "GET INVOLVED",
}: AboutPrefooterSectionProps = {}) {
  const stageRef = useRef<HTMLElement>(null);
  const charWrapRef = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);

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
    ) => {
      if (charWrapRef.current) {
        charWrapRef.current.style.transform = `translate3d(-48.3%, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      }
      if (ctaWrapRef.current) {
        ctaWrapRef.current.style.transform = `translate3d(0, ${ctaY.toFixed(2)}px, 0) scale(${ctaSx.toFixed(4)}, ${ctaSy.toFixed(4)})`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.opacity = shadowAlpha.toFixed(3);
        shadowRef.current.style.transform = `translate3d(-50%, 0, 0) scaleX(${shadowScale.toFixed(3)})`;
      }
    };

    if (prefersReducedMotion) {
      modeRef.current = "landed";
      frameRef.current = 6;
      setFrameIdx(6);
      applyDirectTransforms(DROP_Y_LANDED, 0, 1, 1, 0, 1, 1, 0.8, 1);
      return;
    }

    lastScrollY.current = window.scrollY;

    const tick = (now: number) => {
      if (modeRef.current === "hanging") {
        const sway = Math.sin(now * 0.0024) * 1.6;
        applyDirectTransforms(0, sway, 1, 1, 0, 1, 1, 0, 0.3);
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
        );
        if (elapsed >= TOTAL_DURATION_MS) {
          modeRef.current = "landed";
          if (frameRef.current !== 6) {
            frameRef.current = 6;
            setFrameIdx(6);
          }
        }
      } else {
        // Natural alive breathing + gentle side-to-side weight shift & subtle hover hop
        const breath = Math.sin(now * 0.0028) * 2;
        const weightSway = Math.sin(now * 0.0016) * 1.1;
        const hoverLift = ctaHoveredRef.current ? -6 : 0;

        applyDirectTransforms(
          DROP_Y_LANDED + breath + hoverLift,
          weightSway,
          1,
          1,
          0,
          1,
          1,
          ctaHoveredRef.current ? 0.6 : 0.8,
          ctaHoveredRef.current ? 0.9 : 1,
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

      if (
        scrollingDown &&
        modeRef.current === "hanging" &&
        rect.top < vh * 0.64 &&
        rect.bottom > vh * 0.15
      ) {
        modeRef.current = "playing";
        startTimeRef.current = performance.now();
      }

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
    navigateWithTransition(ctaHref, ctaPageTitle, e);
  };

  return (
    <section
      ref={stageRef}
      data-light-nav-surface="true"
      className="relative z-40 flex h-[620px] w-full flex-col items-center justify-end overflow-visible bg-transparent px-6 pb-12 sm:h-[670px] sm:pb-12"
    >
      {/* Clean Warm Ivory floor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F5F0E7]"
      />

      {/* 60fps Physics + 7 Unified Spotless Character Frames */}
      <div
        ref={charWrapRef}
        style={{
          transformOrigin: frameIdx === 0 ? "62% 2%" : "50% 96%",
          transform: "translate3d(-48.3%, 0px, 0)",
        }}
        className="pointer-events-none absolute top-[-16px] left-1/2 z-40 h-[448px] w-[348px] will-change-transform sm:h-[490px] sm:w-[381px]"
      >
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

        {/* Soft Contact Shadow beneath his shoes on landing */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          style={{ opacity: 0, transform: "translate3d(-50%, 0, 0) scaleX(0.3)" }}
          className="absolute -bottom-1 left-[48.4%] h-3 w-36 rounded-full bg-[#3A0112]/16 blur-[4px] will-change-transform"
        />
      </div>

      {/* JOIN US Pill CTA with crisp equilateral HODOS triangle bursts on hover */}
      <div
        ref={ctaWrapRef}
        className="relative z-30 flex items-center justify-center gap-1 will-change-transform"
      >
        <TriangleBursts side="left" active={ctaHovered} />

        <motion.a
          href={ctaHref}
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
          className="group relative inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-full border-[2.5px] border-[#4B0118] bg-[#4B0118] px-12 py-4.5 shadow-[0_18px_38px_-18px_rgba(75,1,24,0.45)] sm:px-14 sm:py-5"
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
              {ctaLabel}
            </motion.span>
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{ y: ctaHovered ? "-100%" : "30%" }}
              transition={{ duration: 0.5, ease: [0.17, 1, 0.32, 1] }}
              className="block leading-[1.25em] text-[#4B0118]"
            >
              {ctaLabel}
            </motion.span>
          </span>
        </motion.a>

        <TriangleBursts side="right" active={ctaHovered} />
      </div>
    </section>
  );
}
