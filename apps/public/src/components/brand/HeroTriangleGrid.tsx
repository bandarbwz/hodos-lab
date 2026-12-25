/**
 * @file apps/public/src/components/HeroTriangleGrid.tsx
 * @description
 * Pure vector SVG equilateral triangle lattice for the HODOS LAB opening Hero
 * (`#4B0118`) — infinite vector sharpness with zero canvas pixelation.
 *
 * Visual & Motion Design:
 * 1. Crisp vector lattice lines (`#7A1530`, thin 0.7px) across the full screen.
 * 2. Rich, jewel-like reference colors (Berry Rose `#8F1538`, Crimson `#A82436`,
 *    Copper Rust `#B84225`, Warm Copper `#D56630`) — never muddy brown.
 * 3. Autonomous top-to-bottom flowing wave + smooth automatic color cycling
 *    across sparse triangles, preserving calm Deep Burgundy breathing room.
 * 4. Subtle luminous sheen (`لمعان`) + interactive mouse glow: moving the
 *    cursor illuminates nearby triangles inside their exact equilateral cells.
 */
"use client";

import React, { useEffect, useId, useMemo, useRef } from "react";

interface VectorTriCell {
  id: number;
  cx: number;
  cy: number;
  points: string;
  phase: number;
  sparsity: number;
}

const VIEW_W = 1440;
const VIEW_H = 840;
const SIDE = 72;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2; // ~62.3538

/**
 * Rich, saturated reference palette stops (avoids muddy beige-over-maroon):
 *   0: Deep Berry Rose (#7E112F)
 *   1: Rich Crimson (#9E1D34)
 *   2: Muted Copper (#B84225)
 *   3: Luminous Copper (#D56630)
 */
const PALETTE: [number, number, number][] = [
  [126, 17, 47],
  [158, 29, 52],
  [184, 66, 37],
  [213, 102, 48],
];

function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function samplePalette(u: number): [number, number, number] {
  const wrapped = ((u % 1) + 1) % 1;
  const scaled = wrapped * PALETTE.length;
  const idx = Math.floor(scaled) % PALETTE.length;
  const next = (idx + 1) % PALETTE.length;
  const f = scaled - Math.floor(scaled);
  const c0 = PALETTE[idx];
  const c1 = PALETTE[next];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * f),
    Math.round(c0[1] + (c1[1] - c0[1]) * f),
    Math.round(c0[2] + (c1[2] - c0[2]) * f),
  ];
}

export function HeroTriangleGrid({
  interactive = true,
}: {
  interactive?: boolean;
}) {
  const uid = useId().replace(/:/g, "");
  const latticeId = `hodos-equilateral-lattice-${uid}`;
  const sheenId = `hodos-triangle-sheen-${uid}`;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const polyRefs = useRef<(SVGPolygonElement | null)[]>([]);
  const sheenRef = useRef<SVGRadialGradientElement | null>(null);

  const cells = useMemo<VectorTriCell[]>(() => {
    const rows = Math.ceil(VIEW_H / TRI_H) + 1;
    const cols = Math.ceil(VIEW_W / HALF) + 1;
    const list: VectorTriCell[] = [];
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
          phase: hashCell(col + 5, row + 31) * Math.PI * 2,
          sparsity: hashCell(col, row),
        });
      }
    }

    return list;
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const glows = new Float32Array(cells.length);
    const pointer = { x: -9999, y: -9999, active: false };
    let rafId = 0;

    function animate(timeMs: number) {
      const t = timeMs * 0.001;
      const hoverRadius = 175;

      // Update subtle luminous sheen gradient position
      if (sheenRef.current) {
        if (pointer.active && !prefersReducedMotion) {
          sheenRef.current.setAttribute("cx", `${pointer.x.toFixed(1)}`);
          sheenRef.current.setAttribute("cy", `${pointer.y.toFixed(1)}`);
          sheenRef.current.setAttribute("r", "240");
        } else {
          // Gentle autonomous sheen sweep from top to bottom
          const autoX = VIEW_W * (0.5 + 0.28 * Math.sin(t * 0.25));
          const autoY = ((t * 55) % (VIEW_H + 300)) - 150;
          sheenRef.current.setAttribute("cx", `${autoX.toFixed(1)}`);
          sheenRef.current.setAttribute("cy", `${autoY.toFixed(1)}`);
          sheenRef.current.setAttribute("r", "320");
        }
      }

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const poly = polyRefs.current[i];
        if (!poly) continue;

        let targetGlow = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dist = Math.hypot(cell.cx - pointer.x, cell.cy - pointer.y);
          if (dist < hoverRadius) {
            targetGlow = Math.pow(1 - dist / hoverRadius, 1.5);
          }
        }

        if (targetGlow > glows[i]) {
          glows[i] += (targetGlow - glows[i]) * 0.28;
        } else {
          glows[i] *= 0.92;
          if (glows[i] < 0.004) glows[i] = 0;
        }

        // Top-to-bottom wave across sparse cells (clean Deep Burgundy spacing)
        const waveArg =
          cell.cy * 0.0062 -
          t * 1.05 +
          Math.sin(cell.cx * 0.0038 + t * 0.5) * 0.75 +
          cell.phase * 0.3;
        const wave = 0.5 + 0.5 * Math.sin(waveArg);

        const waveAlpha =
          cell.sparsity > 0.79
            ? prefersReducedMotion
              ? 0.28
              : Math.pow(wave, 2.0) * (0.24 + (cell.sparsity - 0.79) * 1.1)
            : 0;

        const interactiveAlpha = glows[i] * 0.62;
        const alpha = Math.min(0.68, waveAlpha + interactiveAlpha);

        if (alpha > 0.01) {
          const cycle =
            t * 0.16 + cell.cy * 0.0005 + cell.cx * 0.0003 + cell.phase * 0.12;
          const [r, g, b] = samplePalette(cycle);
          poly.setAttribute("fill", `rgb(${r},${g},${b})`);
          poly.setAttribute("fill-opacity", alpha.toFixed(3));
        } else if (poly.getAttribute("fill-opacity") !== "0") {
          poly.setAttribute("fill-opacity", "0");
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(animate);
      }
    }

    function handleMouseMove(e: MouseEvent) {
      const svg = svgRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      const x = ((e.clientX - rect.left) / rect.width) * VIEW_W;
      const y = ((e.clientY - rect.top) / rect.height) * VIEW_H;
      if (x >= 0 && x <= VIEW_W && y >= 0 && y <= VIEW_H) {
        pointer.x = x;
        pointer.y = y;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    }

    function handleMouseLeave() {
      pointer.active = false;
    }

    rafId = window.requestAnimationFrame(animate);
    if (interactive) {
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      if (interactive) {
        window.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, [cells, interactive]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        ref={svgRef}
        className="h-full w-full"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Crisp single-density equilateral triangle lattice */}
          <pattern
            id={latticeId}
            width={SIDE}
            height={TRI_H * 2}
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2={SIDE}
              y2="0"
              stroke="#7A1530"
              strokeOpacity="0.45"
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1={TRI_H}
              x2={SIDE}
              y2={TRI_H}
              stroke="#7A1530"
              strokeOpacity="0.45"
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={`M 0 ${TRI_H} L ${HALF} 0 L ${SIDE} ${TRI_H} M 0 ${TRI_H} L ${HALF} ${TRI_H * 2} L ${SIDE} ${TRI_H}`}
              fill="none"
              stroke="#7A1530"
              strokeOpacity="0.45"
              strokeWidth="0.7"
              vectorEffect="non-scaling-stroke"
            />
          </pattern>

          {/* Subtle luminous sheen (لمعان) following wave / cursor */}
          <radialGradient
            ref={sheenRef}
            id={sheenId}
            gradientUnits="userSpaceOnUse"
            cx="720"
            cy="420"
            r="280"
          >
            <stop offset="0%" stopColor="#FEE7D1" stopOpacity="0.09" />
            <stop offset="45%" stopColor="#D56630" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#4B0118" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Animated & interactive vector triangle cells */}
        <g>
          {cells.map((cell, index) => (
            <polygon
              key={cell.id}
              ref={(el) => {
                polyRefs.current[index] = el;
              }}
              points={cell.points}
              fill="rgb(158,29,52)"
              fillOpacity="0"
            />
          ))}
        </g>

        {/* Subtle luminous sheen overlay */}
        <rect
          width={VIEW_W}
          height={VIEW_H}
          fill={`url(#${sheenId})`}
        />

        {/* Razor-sharp equilateral wireframe lattice on top */}
        <rect
          width={VIEW_W}
          height={VIEW_H}
          fill={`url(#${latticeId})`}
        />
      </svg>
    </div>
  );
}
