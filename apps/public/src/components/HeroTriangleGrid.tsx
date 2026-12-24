/**
 * @file apps/public/src/components/HeroTriangleGrid.tsx
 * @description
 * Interactive + autonomous equilateral triangle lattice for the HODOS LAB
 * opening Hero section (`#4B0118`).
 *
 * Behavior:
 * 1. Draws a pure, single-density equilateral triangle wireframe lattice
 *    (`#660D22`) so every filled triangle stays 100% inside its exact cell
 *    and never spills across grid lines.
 * 2. Ambient autonomous motion: sparse, well-spaced triangles gently breathe
 *    in and out across the canvas using calm brand tones (`#A2432D`, `#D98D6E`,
 *    `#660D22`) at low opacity.
 * 3. Interactive mouse response: moving the cursor illuminates nearby
 *    triangles smoothly inside their exact boundaries and fades them out
 *    gradually as the cursor moves away.
 */
"use client";

import React, { useEffect, useRef } from "react";

interface TriangleCell {
  col: number;
  row: number;
  cx: number;
  cy: number;
  pts: [number, number, number, number, number, number];
  /** Assigned brand tint for interactive & ambient shading. */
  rgb: [number, number, number];
  /** Current interactive glow intensity [0..1]. */
  glow: number;
  /** Ambient wave phase (only active on sparse ambient cells). */
  ambientPhase: number;
  /** Ambient peak alpha (0 for non-ambient cells). */
  ambientMax: number;
}

const SIDE = 74;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2;

// Approved reference palette RGB tuples
const COPPER: [number, number, number] = [162, 67, 45]; // #A2432D
const WARM_COPPER: [number, number, number] = [213, 102, 48]; // #D56630
const SOFT_ROSE: [number, number, number] = [217, 141, 110]; // #D98D6E
const DARK_BURGUNDY: [number, number, number] = [102, 13, 34]; // #660D22

const PALETTE: [number, number, number][] = [
  COPPER,
  COPPER,
  SOFT_ROSE,
  WARM_COPPER,
  DARK_BURGUNDY,
];

/** Deterministic hash in [0, 1) so ambient triangle placement is non-repeating. */
function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function HeroTriangleGrid() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cells: TriangleCell[] = [];
    let rafId = 0;

    // Pointer position relative to canvas (-9999 when outside)
    const pointer = { x: -9999, y: -9999, active: false };

    function buildGrid() {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));

      const cols = Math.ceil(width / HALF) + 2;
      const rows = Math.ceil(height / TRI_H) + 2;
      const nextCells: TriangleCell[] = [];

      for (let row = 0; row < rows; row++) {
        const yTop = row * TRI_H;
        const yBot = (row + 1) * TRI_H;

        for (let col = -1; col <= cols; col++) {
          const xCenter = col * HALF;
          // Single-density equilateral lattice parity:
          // row 0, col 1 is UP; row 1, col 1 is DOWN, etc.
          const isUp = (((col + row) % 2) + 2) % 2 === 1;

          const pts: [number, number, number, number, number, number] = isUp
            ? [xCenter, yTop, xCenter - HALF, yBot, xCenter + HALF, yBot]
            : [xCenter - HALF, yTop, xCenter + HALF, yTop, xCenter, yBot];

          const cx = xCenter;
          const cy = isUp ? yTop + TRI_H * 0.66 : yTop + TRI_H * 0.34;

          const h = hashCell(col, row);
          const colorIdx = Math.floor(hashCell(col + 19, row + 7) * PALETTE.length);

          // ~9% of cells participate in calm autonomous breathing
          const isAmbient = h > 0.91;

          nextCells.push({
            col,
            row,
            cx,
            cy,
            pts,
            rgb: PALETTE[colorIdx],
            glow: 0,
            ambientPhase: hashCell(col + 5, row + 31) * Math.PI * 2,
            ambientMax: isAmbient ? 0.14 + hashCell(col, row + 13) * 0.16 : 0,
          });
        }
      }

      cells = nextCells;
    }

    function drawFrame(timeMs: number) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = timeMs * 0.0009;
      const hoverRadius = 175;

      // 1. Draw pure equilateral triangle wireframe lattice (no double crossing)
      ctx.beginPath();
      const rows = Math.ceil(height / TRI_H) + 2;
      const cols = Math.ceil(width / SIDE) + 2;

      // Horizontal lines
      for (let r = 0; r <= rows; r++) {
        const y = r * TRI_H;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }

      // 60-degree & 120-degree diagonal lines forming exact equilateral triangles
      for (let r = 0; r < rows; r++) {
        const y0 = r * TRI_H;
        const y1 = (r + 1) * TRI_H;
        const offset = r % 2 === 0 ? 0 : HALF;
        for (let c = -1; c <= cols; c++) {
          const x = c * SIDE + offset;
          ctx.moveTo(x, y1);
          ctx.lineTo(x + HALF, y0);
          ctx.lineTo(x + SIDE, y1);
        }
      }

      ctx.strokeStyle = "rgba(102, 13, 34, 0.58)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // 2. Draw ambient + interactive filled triangles (strictly inside each cell)
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        // Compute interactive target glow from cursor distance
        let targetGlow = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dx = cell.cx - pointer.x;
          const dy = cell.cy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < hoverRadius) {
            targetGlow = Math.pow(1 - dist / hoverRadius, 1.5);
          }
        }

        // Smooth rise & calm decay
        if (targetGlow > cell.glow) {
          cell.glow += (targetGlow - cell.glow) * 0.28;
        } else {
          cell.glow *= 0.93;
          if (cell.glow < 0.004) cell.glow = 0;
        }

        // Autonomous ambient breathing alpha
        const ambientAlpha =
          cell.ambientMax > 0
            ? prefersReducedMotion
              ? cell.ambientMax * 0.75
              : cell.ambientMax * (0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t + cell.ambientPhase)))
            : 0;

        const interactiveAlpha = cell.glow * 0.42;
        const alpha = Math.min(0.55, ambientAlpha + interactiveAlpha);

        if (alpha > 0.008) {
          const [r, g, b] = cell.rgb;
          ctx.beginPath();
          ctx.moveTo(cell.pts[0], cell.pts[1]);
          ctx.lineTo(cell.pts[2], cell.pts[3]);
          ctx.lineTo(cell.pts[4], cell.pts[5]);
          ctx.closePath();
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
          ctx.fill();
        }
      }

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    function handleMouseMove(e: MouseEvent) {
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      if (x >= 0 && x <= rect.width && y >= 0 && y <= rect.height) {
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

    buildGrid();
    rafId = window.requestAnimationFrame(drawFrame);

    window.addEventListener("resize", buildGrid);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGrid);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
