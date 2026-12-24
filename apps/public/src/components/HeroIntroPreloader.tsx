/**
 * @file apps/public/src/components/HeroIntroPreloader.tsx
 * @description
 * Original HODOS LAB opening intro:
 *   - Background: Full-screen equilateral triangle lattice whose triangles
 *     shift smoothly and continuously through a HODOS LAB color gradient
 *     (`#2A000C` -> `#4B0118` -> `#7A1530` -> `#A2432D` -> `#D56630`) from
 *     start to finish.
 *   - Center choreography (avoids double "H" next to "HODOS LAB"):
 *       1. (0.35s–1.40s) `<HodosEmblem />` (`H`) appears at center.
 *       2. (1.40s–1.85s) `<HodosEmblem />` fades/scales cleanly out.
 *       3. (1.80s–3.00s) `<HodosWordmark />` (`HODOS LAB`) reveals at center.
 *       4. (3.00s–3.65s) Intro dissolves smoothly into the live Hero.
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

const GRADIENT_STOPS: [number, number, number][] = [
  [42, 0, 12],     // #2A000C Deepest Burgundy
  [75, 1, 24],     // #4B0118 Deep Burgundy
  [122, 21, 48],   // #7A1530 Berry Burgundy
  [162, 67, 45],   // #A2432D Muted Copper
  [213, 102, 48],  // #D56630 Warm Copper
];

function sampleGradient(u: number): [number, number, number] {
  const clamped = ((u % 1) + 1) % 1;
  const scaled = clamped * (GRADIENT_STOPS.length - 1);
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
    const tHandoff = window.setTimeout(() => setPhase("handoff"), 1400);
    const tWordmark = window.setTimeout(() => setPhase("wordmark"), 1800);
    const tExit = window.setTimeout(() => setPhase("exit"), 3050);
    const tDone = window.setTimeout(() => setPhase("done"), 3700);

    return () => {
      window.clearTimeout(tHandoff);
      window.clearTimeout(tWordmark);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [pathname]);

  // Animate gradient-shifting triangles continuously from start to finish of Intro
  useEffect(() => {
    if (phase === "done" || phase === "idle") return;

    let rafId = 0;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = (now - start) / 1000;
      // Progress sweeps continuously across the 3.7s intro
      const shift = elapsed * 0.24;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const poly = polyRefs.current[i];
        if (!poly) continue;

        // Spatial gradient rising from bottom-left to top-right + continuous time flow
        const spatial =
          (1 - cell.cy / VIEW_H) * 0.65 + (cell.cx / VIEW_W) * 0.35;
        const u = spatial + shift + (cell.jitter - 0.5) * 0.08;
        const [r, g, b] = sampleGradient(u);

        // Staggered bottom-to-top rise reveal during the first 0.9s
        const riseThreshold = (1 - cell.cy / VIEW_H) * 0.75 + cell.jitter * 0.15;
        const reveal = Math.min(1, Math.max(0.2, (elapsed - riseThreshold * 0.8) * 2.2));

        poly.setAttribute("fill", `rgb(${r},${g},${b})`);
        poly.setAttribute("fill-opacity", (0.55 + reveal * 0.4).toFixed(3));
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
      className={`fixed inset-0 z-[60] cursor-pointer overflow-hidden bg-[#2A000C] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exit"
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* Continuous gradient-shifting equilateral triangle background */}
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
              strokeOpacity="0.06"
              strokeWidth="0.6"
            />
            <line
              x1="0"
              y1={TRI_H}
              x2={SIDE}
              y2={TRI_H}
              stroke="#FEE7D1"
              strokeOpacity="0.06"
              strokeWidth="0.6"
            />
            <path
              d={`M 0 ${TRI_H} L ${HALF} 0 L ${SIDE} ${TRI_H} M 0 ${TRI_H} L ${HALF} ${TRI_H * 2} L ${SIDE} ${TRI_H}`}
              fill="none"
              stroke="#FEE7D1"
              strokeOpacity="0.06"
              strokeWidth="0.6"
            />
          </pattern>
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
              fillOpacity="0.85"
            />
          ))}
        </g>

        <rect width={VIEW_W} height={VIEW_H} fill="url(#hodos-intro-lattice)" />
      </svg>

      {/* Centered handoff: H emblem appears -> disappears -> HODOS LAB appears */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        {/* 1. H Emblem (center) */}
        <div
          className={`absolute transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showSymbol
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-90 opacity-0"
          }`}
        >
          <HodosEmblem className="h-20 w-20 sm:h-28 sm:w-28" />
        </div>

        {/* 2. HODOS LAB Wordmark (replaces H at center) */}
        <div
          className={`absolute transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showWordmark
              ? "scale-100 opacity-100"
              : "pointer-events-none scale-95 opacity-0"
          }`}
        >
          <HodosWordmark className="h-8 w-auto sm:h-12" />
        </div>
      </div>
    </div>
  );
}
