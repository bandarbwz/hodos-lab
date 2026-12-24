/**
 * @file apps/public/src/components/HeroIntroPreloader.tsx
 * @description
 * Original HODOS LAB opening intro:
 *   - Background: Full-screen equilateral triangle lattice whose triangles
 *     flow smoothly without seams from start to end across HODOS LAB's
 *     identity palette including Deep Burgundy (`#4B0118`), Berry (`#7A1530`),
 *     Muted Copper (`#A2432D`), Warm Copper (`#D56630`), Soft Rose (`#D98D6E`),
 *     and subtle Warm Ivory (`#FEE7D1`).
 *   - Center choreography:
 *       1. (0.3s–1.45s) Crisp `<HodosEmblem />` (`H`) appears at center with
 *          a soft luminous sheen.
 *       2. (1.45s–1.85s) `<HodosEmblem />` fades/scales cleanly out.
 *       3. (1.80s–3.15s) `<HodosWordmark />` (`HODOS LAB`) sweeps smoothly
 *          from left to right (`H` -> `LAB`) with luminous sheen.
 *       4. (3.15s–3.80s) Intro dissolves smoothly into the live Hero.
 *
 * Trigger Rule:
 * - Plays ONLY on a full browser load or browser refresh when on `/`.
 * - Never replays during client-side SPA navigation (`hasBooted` flag).
 */
"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { HodosEmblem } from "./BrandMark";
import { HodosWordmark } from "./HodosWordmark";

const VIEW_W = 1440;
const VIEW_H = 840;
const SIDE = 72;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2;

/**
 * Smooth, harmonious HODOS LAB gradient stops (ping-ponged so there is NEVER
 * a harsh wrap-around seam), incorporating Warm Ivory (#FEE7D1) accents.
 */
const GRADIENT_STOPS: [number, number, number][] = [
  [75, 1, 24],     // #4B0118 Deep Burgundy
  [122, 21, 48],   // #7A1530 Berry Burgundy
  [162, 67, 45],   // #A2432D Muted Copper
  [213, 102, 48],  // #D56630 Warm Copper
  [217, 141, 110], // #D98D6E Soft Rose
  [254, 231, 209], // #FEE7D1 Warm Ivory
];

/** Smooth ping-pong sampling in [0, 1] with zero wrap discontinuity. */
function sampleSmoothGradient(u: number): [number, number, number] {
  const wave = 0.5 - 0.5 * Math.cos(u * Math.PI);
  const scaled = wave * (GRADIENT_STOPS.length - 1);
  const idx = Math.floor(scaled);
  const next = Math.min(GRADIENT_STOPS.length - 1, idx + 1);
  const f = scaled - idx;
  const c0 = GRADIENT_STOPS[idx];
  const c1 = GRADIENT_STOPS[next];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * f),
    Math.round(c0[1] + (c1[1] - c0[1]) * f),
    Math.round(c0[2] + (c1[2] - c0[2]) * f),
  ];
}

function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/** Module-level flag: resets only on a full browser reload/refresh. */
let hasBooted = false;

export function HeroIntroPreloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<
    "idle" | "symbol" | "handoff" | "wordmark" | "exit" | "done"
  >("idle");
  const polyRefs = useRef<(SVGPolygonElement | null)[]>([]);

  const cells = useMemo(() => {
    const rows = Math.ceil(VIEW_H / TRI_H) + 1;
    const cols = Math.ceil(VIEW_W / HALF) + 1;
    const list: Array<{
      id: number;
      cx: number;
      cy: number;
      points: string;
      jitter: number;
    }> = [];
    let id = 0;

    for (let row = 0; row < rows; row++) {
      const yTop = row * TRI_H;
      const yBot = (row + 1) * TRI_H;

      for (let col = -1; col <= cols; col++) {
        const xCenter = col * HALF;
        const isUp = (((col + row) % 2) + 2) % 2 === 1;
        const points = isUp
          ? `${xCenter.toFixed(1)},${yTop.toFixed(1)} ${(xCenter - HALF).toFixed(1)},${yBot.toFixed(1)} ${(xCenter + HALF).toFixed(1)},${yBot.toFixed(1)}`
          : `${(xCenter - HALF).toFixed(1)},${yTop.toFixed(1)} ${(xCenter + HALF).toFixed(1)},${yTop.toFixed(1)} ${xCenter.toFixed(1)},${yBot.toFixed(1)}`;

        list.push({
          id: id++,
          cx: xCenter,
          cy: isUp ? yTop + TRI_H * 0.66 : yTop + TRI_H * 0.34,
          points,
          jitter: hashCell(col, row),
        });
      }
    }
    return list;
  }, []);

  useEffect(() => {
    if (hasBooted) {
      setPhase("done");
      return;
    }
    hasBooted = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (pathname !== "/" || prefersReducedMotion) {
      setPhase("done");
      return;
    }

    setPhase("symbol");
    const tHandoff = window.setTimeout(() => setPhase("handoff"), 1450);
    const tWordmark = window.setTimeout(() => setPhase("wordmark"), 1820);
    const tExit = window.setTimeout(() => setPhase("exit"), 3200);
    const tDone = window.setTimeout(() => setPhase("done"), 3900);

    return () => {
      window.clearTimeout(tHandoff);
      window.clearTimeout(tWordmark);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [pathname]);

  // Smoothly animate gradient-shifting triangles across the entire page from start to finish
  useEffect(() => {
    if (phase === "done" || phase === "idle") return;

    let rafId = 0;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = (now - start) / 1000;
      const shift = elapsed * 0.28;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const poly = polyRefs.current[i];
        if (!poly) continue;

        // Smooth diagonal sweep across full screen + subtle per-cell shimmer
        const spatial =
          (cell.cx / VIEW_W) * 0.55 + (1 - cell.cy / VIEW_H) * 0.45;
        const u = spatial * 0.95 + shift + (cell.jitter - 0.5) * 0.06;
        const [r, g, b] = sampleSmoothGradient(u);

        // Keep center calm & readable behind the ivory logos while edges glow richer
        const distCenter = Math.hypot(
          (cell.cx - VIEW_W * 0.5) / (VIEW_W * 0.5),
          (cell.cy - VIEW_H * 0.5) / (VIEW_H * 0.5)
        );
        const edgeBoost = Math.min(1, 0.52 + distCenter * 0.45);

        poly.setAttribute("fill", `rgb(${r},${g},${b})`);
        poly.setAttribute("fill-opacity", edgeBoost.toFixed(3));
      }

      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [phase, cells]);

  if (phase === "done" || phase === "idle") return null;

  const showSymbol = phase === "symbol";
  const showWordmark = phase === "wordmark" || phase === "exit";

  return (
    <div
      aria-hidden="true"
      onClick={() => setPhase("done")}
      className={`fixed inset-0 z-[60] cursor-pointer overflow-hidden bg-[#4B0118] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exit"
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Smooth gradient-shifting equilateral triangle background */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="hodos-intro-lattice"
            width={SIDE}
            height={TRI_H * 2}
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2={SIDE}
              y2="0"
              stroke="#FEE7D1"
              strokeOpacity="0.08"
              strokeWidth="0.6"
            />
            <line
              x1="0"
              y1={TRI_H}
              x2={SIDE}
              y2={TRI_H}
              stroke="#FEE7D1"
              strokeOpacity="0.08"
              strokeWidth="0.6"
            />
            <path
              d={`M 0 ${TRI_H} L ${HALF} 0 L ${SIDE} ${TRI_H} M 0 ${TRI_H} L ${HALF} ${TRI_H * 2} L ${SIDE} ${TRI_H}`}
              fill="none"
              stroke="#FEE7D1"
              strokeOpacity="0.08"
              strokeWidth="0.6"
            />
          </pattern>

          {/* Subtle center vignette so ivory logos always pop cleanly */}
          <radialGradient id="hodos-intro-vignette" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#3B0012" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#4B0118" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#4B0118" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g>
          {cells.map((cell, idx) => (
            <polygon
              key={cell.id}
              ref={(el) => {
                polyRefs.current[idx] = el;
              }}
              points={cell.points}
              fill="rgb(75,1,24)"
              fillOpacity="0.7"
            />
          ))}
        </g>

        <rect width={VIEW_W} height={VIEW_H} fill="url(#hodos-intro-lattice)" />
        <rect width={VIEW_W} height={VIEW_H} fill="url(#hodos-intro-vignette)" />
      </svg>

      {/* Centered handoff: Crisp H emblem -> fades out -> HODOS LAB sweeps H -> LAB */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        {/* 1. Crisp H Emblem with soft luminous glow */}
        <div
          style={{
            filter: "drop-shadow(0 0 24px rgba(254, 231, 209, 0.28))",
          }}
          className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showSymbol
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-90 opacity-0"
          }`}
        >
          <HodosEmblem className="h-24 w-24 sm:h-32 sm:w-32" />
        </div>

        {/* 2. HODOS LAB Wordmark sweeping left-to-right from H to LAB with luminous glow */}
        <div
          style={{
            clipPath: showWordmark
              ? "inset(-10% 0% -10% 0%)"
              : "inset(-10% 100% -10% 0%)",
            filter: "drop-shadow(0 0 22px rgba(254, 231, 209, 0.26))",
          }}
          className={`absolute transition-[clip-path,opacity,transform] duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showWordmark
              ? "translate-x-0 opacity-100"
              : "pointer-events-none -translate-x-3 opacity-0"
          }`}
        >
          <HodosWordmark className="h-9 w-auto sm:h-14" />
        </div>
      </div>
    </div>
  );
}
