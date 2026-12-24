/**
 * @file apps/public/src/components/HeroTriangleGrid.tsx
 * @description
 * Full-bleed geometric equilateral triangle grid background for the HODOS LAB
 * opening Hero screen, matched to the approved reference palette:
 * - Deep Burgundy base: #4B0118
 * - Lattice lines: subtle #660D22 at low opacity
 * - Scattered filled triangles: Muted Copper (#A2432D), Soft Rose (#D98D6E),
 *   and Dark Burgundy (#660D22) at calm low opacity so they integrate into the
 *   background without competing with the foreground typography or H emblem.
 */
import React from "react";

interface FilledTriangle {
  /** Column index in the half-side lattice. */
  col: number;
  /** Row index in the triangular lattice. */
  row: number;
  /** Fill color from the approved reference palette. */
  fill: string;
  /** Low opacity so triangles blend naturally into #4B0118. */
  opacity: number;
  /** Optional scale variation around triangle centroid for subtle organic feel. */
  scale?: number;
}

/**
 * Equilateral triangle cell geometry tuned to the reference (1440×820 viewBox):
 * side = 68px, height = 68 * sqrt(3) / 2 ≈ 58.8897px.
 */
const SIDE = 68;
const HALF = SIDE / 2;
const H = 58.8897;

/**
 * Non-repeating, well-spaced scattered triangles mapped from the reference
 * composition, alternating up/down orientations and subtle brand shades.
 */
const SCATTERED_TRIANGLES: FilledTriangle[] = [
  // Upper band
  { col: 4, row: 2, fill: "#A2432D", opacity: 0.45 },
  { col: 11, row: 2, fill: "#A2432D", opacity: 0.48 },
  { col: 27, row: 2, fill: "#D98D6E", opacity: 0.24 },
  { col: 39, row: 2, fill: "#A2432D", opacity: 0.48 },

  // Upper-mid band
  { col: 21, row: 3, fill: "#A2432D", opacity: 0.45 },
  { col: 33, row: 3, fill: "#A2432D", opacity: 0.45 },
  { col: 2, row: 4, fill: "#660D22", opacity: 0.85 },
  { col: 45, row: 4, fill: "#D98D6E", opacity: 0.22 },

  // Middle band (ample breathing room around headline & H emblem)
  { col: 29, row: 5, fill: "#D98D6E", opacity: 0.24 },
  { col: 48, row: 6, fill: "#A2432D", opacity: 0.48 },
  { col: 29, row: 9, fill: "#D98D6E", opacity: 0.24 },

  // Lower-mid band
  { col: 1, row: 10, fill: "#A2432D", opacity: 0.45 },
  { col: 46, row: 10, fill: "#A2432D", opacity: 0.48 },
  { col: 31, row: 11, fill: "#660D22", opacity: 0.88 },
  { col: 16, row: 12, fill: "#660D22", opacity: 0.88 },
  { col: 49, row: 12, fill: "#D98D6E", opacity: 0.24 },

  // Bottom band
  { col: 35, row: 13, fill: "#D98D6E", opacity: 0.22 },
  { col: 10, row: 14, fill: "#A2432D", opacity: 0.5 },
  { col: 20, row: 14, fill: "#D98D6E", opacity: 0.24 },
  { col: 28, row: 14, fill: "#A2432D", opacity: 0.5 },
  { col: 46, row: 14, fill: "#D98D6E", opacity: 0.24 },
  { col: 3, row: 15, fill: "#D98D6E", opacity: 0.22 },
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
          {/* Thin, calm equilateral triangle lattice */}
          <pattern
            id="hodos-triangle-lattice"
            width={SIDE}
            height={H * 2}
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2={SIDE}
              y2="0"
              stroke="#660D22"
              strokeOpacity="0.68"
              strokeWidth="0.7"
            />
            <line
              x1="0"
              y1={H}
              x2={SIDE}
              y2={H}
              stroke="#660D22"
              strokeOpacity="0.68"
              strokeWidth="0.7"
            />
            <path
              d={`M 0 0 L ${HALF} ${H} L ${SIDE} 0 M 0 ${H * 2} L ${HALF} ${H} L ${SIDE} ${H * 2} M 0 ${H} L ${HALF} 0 L ${SIDE} ${H} M 0 ${H} L ${HALF} ${H * 2} L ${SIDE} ${H}`}
              fill="none"
              stroke="#660D22"
              strokeOpacity="0.68"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>

        {/* Base equilateral lattice across the full viewport */}
        <rect
          width="100%"
          height="100%"
          fill="url(#hodos-triangle-lattice)"
        />

        {/* Calm, non-repetitive scattered triangles */}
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
