/**
 * @file apps/public/src/components/HeroIntroPreloader.tsx
 * @description
 * Original HODOS LAB opening intro:
 *   - Background: Continuous, glitch-free equilateral triangle lattice whose
 *     colors flow smoothly across HODOS LAB's palette (`#4B0118`, `#7A1530`,
 *     `#A2432D`, `#D56630`, `#D98D6E`, `#FEE7D1`) from start to finish.
 *   - Center choreography:
 *       1. (0.15s–1.45s) `<HodosEmblem />` (`H`) glides & scales in smoothly.
 *       2. (1.45s–1.85s) `<HodosEmblem />` fades cleanly out.
 *       3. (1.85s–3.15s) Pure `<HodosWordmark />` (`HODOS LAB`) sweeps cleanly
 *          left-to-right (`H` -> `LAB`) with zero bounding box behind it.
 *       4. (3.15s–3.85s) Intro dissolves smoothly into the live Hero.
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
  [75, 1, 24],     // #4B0118 Deep Burgundy
  [122, 21, 48],   // #7A1530 Berry Burgundy
  [162, 67, 45],   // #A2432D Muted Copper
  [213, 102, 48],  // #D56630 Warm Copper
  [217, 141, 110], // #D98D6E Soft Rose
  [254, 231, 209], // #FEE7D1 Warm Ivory
];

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
    "idle" | "enter" | "symbol" | "handoff" | "wordmark" | "exit" | "done"
  >("idle");
  const polyRefs = useRef<(SVGPolygonElement | null)[]>([]);
  const active = phase !== "idle" && phase !== "done";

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

    // Start in "enter" so the H emblem always plays its entrance animation
    setPhase("enter");
    const tSymbol = window.setTimeout(() => setPhase("symbol"), 140);
    const tHandoff = window.setTimeout(() => setPhase("handoff"), 1500);
    const tWordmark = window.setTimeout(() => setPhase("wordmark"), 1900);
    const tExit = window.setTimeout(() => setPhase("exit"), 3250);
    const tDone = window.setTimeout(() => setPhase("done"), 3950);

    return () => {
      window.clearTimeout(tSymbol);
      window.clearTimeout(tHandoff);
      window.clearTimeout(tWordmark);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [pathname]);

  // Continuous glitch-free triangle animation (depends ONLY on `active`, never resets on phase change)
  useEffect(() => {
    if (!active) return;

    let rafId = 0;
    const start = performance.now();

    function tick(now: number) {
      const elapsed = (now - start) / 1000;
      const shift = elapsed * 0.26;

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const poly = polyRefs.current[i];
        if (!poly) continue;

        const spatial =
          (cell.cx / VIEW_W) * 0.55 + (1 - cell.cy / VIEW_H) * 0.45;
        const u = spatial * 0.95 + shift + (cell.jitter - 0.5) * 0.06;
        const [r, g, b] = sampleSmoothGradient(u);

        const distCenter = Math.hypot(
          (cell.cx - VIEW_W * 0.5) / (VIEW_W * 0.5),
          (cell.cy - VIEW_H * 0.5) / (VIEW_H * 0.5)
        );
        const edgeBoost = Math.min(1, 0.54 + distCenter * 0.44);

        poly.setAttribute("fill", `rgb(${r},${g},${b})`);
        poly.setAttribute("fill-opacity", edgeBoost.toFixed(3));
      }

      rafId = window.requestAnimationFrame(tick);
    }

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, cells]);

  if (!active) return null;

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
      {/* Continuous glitch-free gradient-shifting equilateral triangles */}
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

          <radialGradient id="hodos-intro-vignette" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#3B0012" stopOpacity="0.45" />
            <stop offset="65%" stopColor="#4B0118" stopOpacity="0.14" />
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

      {/* Centered handoff: H emblem glides in -> fades out -> pure HODOS LAB letters sweep H -> LAB */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        {/* 1. H Emblem with smooth entrance & exit */}
        <div
          className={`absolute transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showSymbol
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none translate-y-2 scale-90 opacity-0"
          }`}
        >
          <HodosEmblem className="h-24 w-24 sm:h-32 sm:w-32" />
        </div>

        {/* 2. Pure HODOS LAB letterforms sweeping left-to-right (H -> LAB) with zero box behind */}
        <div
          style={{
            clipPath: showWordmark
              ? "inset(0% 0% 0% 0%)"
              : "inset(0% 100% 0% 0%)",
          }}
          className={`absolute transition-[clip-path,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            showWordmark ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <HodosWordmark className="h-9 w-auto sm:h-14" />
        </div>
      </div>
    </div>
  );
}
