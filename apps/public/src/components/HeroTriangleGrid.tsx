/**
 * @file apps/public/src/components/HeroTriangleGrid.tsx
 * @description
 * Full-bleed geometric equilateral triangle grid background for the HODOS LAB
 * opening Hero screen.
 *
 * Visual Rules:
 * - Thin, evenly spaced, low-opacity triangular lattice covering the full viewport.
 * - Scattered calm filled triangles locked strictly to the lattice geometry,
 *   using muted brand tones: Copper Orange (#D88A4B), Soft Rose/Burgundy, and
 *   subtle Warm Ivory (#F5F0E7) at low opacity so they never compete with text.
 */
import React from "react";

interface FilledTriangle {
  /** Column index in the half-side lattice. */
  col: number;
  /** Row index in the triangular lattice. */
  row: number;
  /** Fill color from the HODOS LAB identity palette. */
  fill: string;
  /** Low opacity so triangles remain calm and atmospheric. */
  opacity: number;
}

/**
 * Equilateral triangle cell geometry:
 * side = 72px, height = side * sqrt(3) / 2 ≈ 62.3538px
 * One repeating pattern tile is (72px wide × 124.7077px tall).
 */
const SIDE = 72;
const HALF = SIDE / 2;
const H = 62.3538;

/**
 * Curated scattered triangles aligned to the exact lattice coordinates
 * across a 1440×860 viewBox, matching the balanced rhythm of the reference.
 */
const SCATTERED_TRIANGLES: FilledTriangle[] = [
  // Top band
  { col: 2, row: 1, fill: "#D88A4B", opacity: 0.24 },
  { col: 6, row: 1, fill: "#D88A4B", opacity: 0.22 },
  { col: 15, row: 1, fill: "#B5385A", opacity: 0.28 },
  { col: 22, row: 1, fill: "#D88A4B", opacity: 0.22 },
  { col: 30, row: 1, fill: "#B5385A", opacity: 0.24 },
  { col: 36, row: 1, fill: "#D88A4B", opacity: 0.16 },

  // Upper-mid band
  { col: 11, row: 2, fill: "#D88A4B", opacity: 0.2 },
  { col: 18, row: 2, fill: "#D88A4B", opacity: 0.24 },
  { col: 25, row: 3, fill: "#B5385A", opacity: 0.26 },
  { col: 34, row: 3, fill: "#D88A4B", opacity: 0.18 },

  // Middle band (subtle around edges and center gap, calm behind headline)
  { col: 1, row: 4, fill: "#B5385A", opacity: 0.24 },
  { col: 16, row: 4, fill: "#B5385A", opacity: 0.26 },
  { col: 27, row: 5, fill: "#D88A4B", opacity: 0.24 },
  { col: 36, row: 5, fill: "#B5385A", opacity: 0.24 },
  { col: 32, row: 6, fill: "#D88A4B", opacity: 0.14 },

  // Lower-mid band
  { col: 0, row: 7, fill: "#D88A4B", opacity: 0.22 },
  { col: 16, row: 7, fill: "#B5385A", opacity: 0.26 },
  { col: 26, row: 8, fill: "#D88A4B", opacity: 0.2 },
  { col: 34, row: 8, fill: "#F5F0E7", opacity: 0.06 },

  // Bottom band
  { col: 5, row: 10, fill: "#D88A4B", opacity: 0.22 },
  { col: 9, row: 10, fill: "#B5385A", opacity: 0.22 },
  { col: 15, row: 11, fill: "#D88A4B", opacity: 0.26 },
  { col: 21, row: 11, fill: "#B5385A", opacity: 0.26 },
  { col: 25, row: 11, fill: "#D88A4B", opacity: 0.24 },
  { col: 31, row: 10, fill: "#B5385A", opacity: 0.26 },
  { col: 37, row: 11, fill: "#D88A4B", opacity: 0.2 },
];

/**
 * Computes SVG polygon points for a triangle cell at (col, row)
 * so every filled triangle snaps cleanly into the equilateral lattice.
 */
function getTrianglePoints(col: number, row: number): string {
  const isUp = (col + row) % 2 === 0;
  const xCenter = col * HALF;
  const yTop = row * H;
  const yBottom = (row + 1) * H;

  if (isUp) {
    return `${xCenter},${yTop} ${xCenter - HALF},${yBottom} ${xCenter + HALF},${yBottom}`;
  }
  return `${xCenter - HALF},${yTop} ${xCenter + HALF},${yTop} ${xCenter},${yBottom}`;
}

export function HeroTriangleGrid() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        className="h-full w-full"
        viewBox="0 0 1440 820"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Repeating equilateral triangle wireframe pattern */}
          <pattern
            id="hodos-triangle-lattice"
            width={SIDE}
            height={H * 2}
            patternUnits="userSpaceOnUse"
          >
            {/* Horizontal grid lines */}
            <line
              x1="0"
              y1="0"
              x2={SIDE}
              y2="0"
              stroke="#F5F0E7"
              strokeOpacity="0.065"
              strokeWidth="0.75"
            />
            <line
              x1="0"
              y1={H}
              x2={SIDE}
              y2={H}
              stroke="#F5F0E7"
              strokeOpacity="0.065"
              strokeWidth="0.75"
            />
            {/* Diagonal lattice lines forming equilateral triangles */}
            <path
              d={`M 0 0 L ${HALF} ${H} L ${SIDE} 0 M 0 ${H * 2} L ${HALF} ${H} L ${SIDE} ${H * 2} M 0 ${H} L ${HALF} 0 L ${SIDE} ${H} M 0 ${H} L ${HALF} ${H * 2} L ${SIDE} ${H}`}
              fill="none"
              stroke="#F5F0E7"
              strokeOpacity="0.065"
              strokeWidth="0.75"
            />
          </pattern>
        </defs>

        {/* Base equilateral lattice across the full viewport */}
        <rect
          width="100%"
          height="100%"
          fill="url(#hodos-triangle-lattice)"
        />

        {/* Calm scattered brand-tinted filled triangles */}
        {SCATTERED_TRIANGLES.map((tri, idx) => (
          <polygon
            key={idx}
            points={getTrianglePoints(tri.col, tri.row)}
            fill={tri.fill}
            fillOpacity={tri.opacity}
          />
        ))}
      </svg>
    </div>
  );
}
