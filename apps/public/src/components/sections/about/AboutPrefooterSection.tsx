/**
 * @file apps/public/src/components/sections/about/AboutPrefooterSection.tsx
 * @description
 * HODOS LAB 60fps physics + 7-keyframe 2D cel-animation prefooter:
 *   - All 7 character frames wear HODOS LAB's Deep Burgundy blazer (`#6E1130`),
 *     Warm Ivory collar/cuffs (`#FEE7D1`), Copper tie (`#D56630`), and Copper `Λ`
 *     briefcase (`#D88A4B`).
 *   - On landing (`frameIdx === 6`), the character uses split layers
 *     (`hodos-anim-7-body.png` + `hodos-anim-7-briefcase.png`) so his briefcase
 *     continuously swings left & right at 60fps from the handle pivot.
 *   - Replaces straight burst lines, speed lines, and impact sparks with crisp
 *     equilateral HODOS triangles (`#D56630`, `#D88A4B`, `#4B0118`).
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
  "/images/hodos-anim-7-body.png", // 6: Standing proud (paired with animated briefcase!)
] as const;

const BRIEFCASE_SRC = "/images/hodos-anim-7-briefcase.png";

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
      fallTriangles: 0,
      impactBurst: 0,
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
      fallTriangles: Math.sin(p * Math.PI),
      impactBurst: 0,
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
      scaleX: 1 + 0.095 * squash,
      scaleY: 1 - 0.1 * squash,
      ctaY: 8 * squash,
      ctaScaleX: 1 + 0.035 * squash,
      ctaScaleY: 1 - 0.055 * squash,
      fallTriangles: 0,
      impactBurst: p,
      shadowAlpha: 0.95,
      shadowScale: 1 + 0.28 * squash,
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
      fallTriangles: 0,
      impactBurst: 0,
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
    fallTriangles: 0,
    impactBurst: 0,
    shadowAlpha: 0.8,
    shadowScale: 1,
  };
}

/** Equilateral HODOS triangles bursting outward on both sides of JOIN US */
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
    { x: 18 * dir, y: -16, rot: isLeft ? -28 : 28, color: "#D56630", size: 11, delay: 0 },
    { x: 26 * dir, y: 0, rot: isLeft ? -90 : 90, color: "#4B0118", size: 9, delay: 0.04 },
    { x: 17 * dir, y: 16, rot: isLeft ? -145 : 145, color: "#D88A4B", size: 10, delay: 0.08 },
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
                  rotate: [0, t.rot, t.rot + 30 * dir],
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

export function AboutPrefooterSection() {
  const stageRef = useRef<HTMLElement>(null);
  const charWrapRef = useRef<HTMLDivElement>(null);
  const briefcaseRef = useRef<HTMLImageElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const shadowRef = useRef<HTMLDivElement>(null);
  const fallTriRef = useRef<SVGSVGElement>(null);
  const impactTriRef = useRef<SVGSVGElement>(null);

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
      fallTriangles: number,
      impactBurst: number,
      briefcaseDeg: number,
    ) => {
      if (charWrapRef.current) {
        charWrapRef.current.style.transform = `translate3d(-50%, ${y.toFixed(2)}px, 0) rotate(${rotate.toFixed(2)}deg) scale(${sx.toFixed(4)}, ${sy.toFixed(4)})`;
      }
      if (briefcaseRef.current) {
        briefcaseRef.current.style.transform = `rotate(${briefcaseDeg.toFixed(2)}deg)`;
      }
      if (ctaWrapRef.current) {
        ctaWrapRef.current.style.transform = `translate3d(0, ${ctaY.toFixed(2)}px, 0) scale(${ctaSx.toFixed(4)}, ${ctaSy.toFixed(4)})`;
      }
      if (shadowRef.current) {
        shadowRef.current.style.opacity = shadowAlpha.toFixed(3);
        shadowRef.current.style.transform = `translate3d(-50%, 0, 0) scaleX(${shadowScale.toFixed(3)})`;
      }
      if (fallTriRef.current) {
        fallTriRef.current.style.opacity = (fallTriangles * 0.9).toFixed(3);
      }
      if (impactTriRef.current) {
        const alpha = impactBurst > 0 ? Math.sin(impactBurst * Math.PI) : 0;
        const scale = 0.7 + impactBurst * 0.52;
        impactTriRef.current.style.opacity = alpha.toFixed(3);
        impactTriRef.current.style.transform = `translate3d(-50%, 0, 0) scale(${scale.toFixed(3)})`;
      }
    };

    if (prefersReducedMotion) {
      modeRef.current = "landed";
      frameRef.current = 6;
      setFrameIdx(6);
      applyDirectTransforms(DROP_Y_LANDED, 0, 1, 1, 0, 1, 1, 0.8, 1, 0, 0, 0);
      return;
    }

    lastScrollY.current = window.scrollY;

    // 60fps continuous physics loop: hanging sway -> drop -> living idle with swinging briefcase!
    const tick = (now: number) => {
      if (modeRef.current === "hanging") {
        const sway = Math.sin(now * 0.0024) * 1.5;
        applyDirectTransforms(0, sway, 1, 1, 0, 1, 1, 0, 0.3, 0, 0, 0);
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
          s.fallTriangles,
          s.impactBurst,
          s.frame === 6 ? Math.sin(now * 0.005) * 6.5 : 0,
        );
        if (elapsed >= TOTAL_DURATION_MS) {
          modeRef.current = "landed";
          if (frameRef.current !== 6) {
            frameRef.current = 6;
            setFrameIdx(6);
          }
        }
      } else {
        // Alive idle: calm breathing + subtle weight shift + continuous 60fps briefcase swing!
        const breath = Math.sin(now * 0.0028) * 1.8;
        const swayBody = Math.sin(now * 0.0014) * 0.65;
        const hoverBoost = ctaHoveredRef.current ? 1.45 : 1;
        const briefcaseSwing = Math.sin(now * 0.0032) * 3.8 * hoverBoost;
        const hoverLift = ctaHoveredRef.current ? -6 : 0;

        applyDirectTransforms(
          DROP_Y_LANDED + breath + hoverLift,
          swayBody,
          1,
          1,
          0,
          1,
          1,
          ctaHoveredRef.current ? 0.6 : 0.8,
          ctaHoveredRef.current ? 0.9 : 1,
          0,
          0,
          briefcaseSwing,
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
    navigateWithTransition("/get-involved", "GET INVOLVED", e);
  };

  return (
    <section
      ref={stageRef}
      data-light-nav-surface="true"
      className="relative z-40 flex h-[620px] w-full flex-col items-center justify-end overflow-visible bg-transparent px-6 pb-12 sm:h-[670px] sm:pb-12"
    >
      {/* Solid Warm Ivory floor starting cleanly at the seam */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[#F5F0E7]"
      />

      {/* Subtle ambient drifting HODOS geometric triangles */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        {[
          { left: "24%", top: "30%", size: 18, color: "#D56630", op: 0.24, dur: 6.5 },
          { left: "73%", top: "26%", size: 15, color: "#4B0118", op: 0.18, dur: 7.4 },
          { left: "18%", top: "64%", size: 12, color: "#D88A4B", op: 0.26, dur: 5.8 },
          { left: "79%", top: "62%", size: 16, color: "#D98D6E", op: 0.22, dur: 8.1 },
        ].map((tri, i) => (
          <motion.svg
            key={i}
            viewBox="0 0 20 18"
            fill="none"
            style={{ left: tri.left, top: tri.top, width: tri.size, height: tri.size }}
            className="absolute"
            animate={
              prefersReducedMotion
                ? undefined
                : { y: [0, -10, 0], rotate: [0, i % 2 === 0 ? 12 : -12, 0] }
            }
            transition={{ duration: tri.dur, repeat: Infinity, ease: "easeInOut" }}
          >
            <polygon points="10,1 19,17 1,17" fill={tri.color} fillOpacity={tri.op} />
          </motion.svg>
        ))}
      </div>

      {/* 60fps Physics + 7-Keyframe HODOS Character */}
      <div
        ref={charWrapRef}
        style={{
          transformOrigin: frameIdx === 0 ? "62% 2%" : "50% 96%",
          transform: "translate3d(-50%, 0px, 0)",
        }}
        className="pointer-events-none absolute top-[-16px] left-1/2 z-40 h-[448px] w-[348px] will-change-transform sm:h-[490px] sm:w-[381px]"
      >
        {/* Falling HODOS geometric triangles during rapid descent */}
        <svg
          ref={fallTriRef}
          viewBox="0 0 380 490"
          fill="none"
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute inset-0 size-full"
        >
          <polygon points="62,110 70,124 54,124" fill="#D56630" opacity="0.85" />
          <polygon points="320,86 327,98 313,98" fill="#4B0118" opacity="0.65" />
          <polygon points="342,174 352,190 332,190" fill="#D88A4B" opacity="0.78" />
          <polygon points="48,188 55,200 41,200" fill="#4B0118" opacity="0.55" />
        </svg>

        {/* All 7 preloaded transparent cel frames — instant crisp swap */}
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

        {/* Independent Swinging Copper Briefcase Layer (60fps pendulum from handle pivot!) */}
        <img
          ref={briefcaseRef}
          src={BRIEFCASE_SRC}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          style={{
            visibility: frameIdx === 6 ? "visible" : "hidden",
            transformOrigin: "37% 66.4%",
          }}
          className="pointer-events-none absolute inset-0 size-full object-contain will-change-transform select-none"
        />

        {/* Ground Contact Shadow right beneath his shoes on landing */}
        <div
          ref={shadowRef}
          aria-hidden="true"
          style={{ opacity: 0, transform: "translate3d(-50%, 0, 0) scaleX(0.3)" }}
          className="absolute -bottom-1 left-1/2 h-3 w-36 rounded-full bg-[#3A0112]/18 blur-[4px] will-change-transform"
        />

        {/* HODOS Equilateral Triangle Impact Burst on Frame 5 Landing */}
        <svg
          ref={impactTriRef}
          viewBox="0 0 260 56"
          fill="none"
          aria-hidden="true"
          style={{ opacity: 0, transform: "translate3d(-50%, 0, 0) scale(0.7)" }}
          className="pointer-events-none absolute -bottom-3 left-1/2 h-14 w-64 will-change-transform"
        >
          {/* Left impact triangles */}
          <polygon points="34,26 42,40 26,40" fill="#D56630" transform="rotate(-22 34 33)" />
          <polygon points="56,12 63,24 49,24" fill="#4B0118" transform="rotate(-12 56 18)" />
          <polygon points="48,40 54,50 42,50" fill="#D88A4B" transform="rotate(-35 48 45)" />
          {/* Right impact triangles */}
          <polygon points="226,26 234,40 218,40" fill="#D56630" transform="rotate(22 226 33)" />
          <polygon points="204,12 211,24 197,24" fill="#4B0118" transform="rotate(12 204 18)" />
          <polygon points="212,40 218,50 206,50" fill="#D88A4B" transform="rotate(35 212 45)" />
        </svg>
      </div>

      {/* JOIN US Pill CTA with HODOS Triangle Bursts */}
      <div
        ref={ctaWrapRef}
        className="relative z-30 flex items-center justify-center gap-1 will-change-transform"
      >
        <TriangleBursts side="left" active={ctaHovered} />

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

        <TriangleBursts side="right" active={ctaHovered} />
      </div>
    </section>
  );
}
