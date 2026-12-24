/**
 * @file apps/public/src/components/HeroTriangleGrid.tsx
 * @description
 * Dynamic, interactive equilateral triangle lattice for the HODOS LAB
 * opening Hero section (`#4B0118`).
 *
 * Behavior:
 * 1. Pure single-density equilateral triangle wireframe lattice (`#660D22`)
 *    so every filled triangle stays 100% inside its exact cell.
 * 2. Autonomous top-to-bottom wave animation + automatic color shifting:
 *    A smooth diagonal/vertical wave sweeps from top to bottom across the
 *    grid while triangles smoothly cycle through Muted Copper (#A2432D),
 *    Warm Copper (#D56630), Soft Rose (#D98D6E), and Dark Burgundy (#660D22).
 * 3. Interactive mouse response: moving the cursor illuminates nearby
 *    triangles with the same luminous brand colors and fades smoothly.
 */
"use client";

import React, { useEffect, useRef } from "react";

interface TriangleCell {
  col: number;
  row: number;
  cx: number;
  cy: number;
  pts: [number, number, number, number, number, number];
  /** Interactive hover glow intensity [0..1]. */
  glow: number;
  /** Per-cell phase offset for organic wave & color cycling. */
  phase: number;
  /** Per-cell sparsity factor so not every cell lights up at once. */
  sparsity: number;
}

const SIDE = 74;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2;

// Approved reference palette RGB tuples
const COLOR_STOPS: [number, number, number][] = [
  [102, 13, 34],   // #660D22 Dark Burgundy
  [162, 67, 45],   // #A2432D Muted Copper
  [213, 102, 48],  // #D56630 Warm Copper
  [217, 141, 110], // #D98D6E Soft Rose
];

/** Deterministic hash in [0, 1) for non-repeating cell variation. */
function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

/** Smoothly interpolates across COLOR_STOPS for a parameter u in [0, 1]. */
function samplePalette(u: number): [number, number, number] {
  const wrapped = ((u % 1) + 1) % 1;
  const scaled = wrapped * COLOR_STOPS.length;
  const idx = Math.floor(scaled) % COLOR_STOPS.length;
  const next = (idx + 1) % COLOR_STOPS.length;
  const f = scaled - Math.floor(scaled);
  const c0 = COLOR_STOPS[idx];
  const c1 = COLOR_STOPS[next];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * f),
    Math.round(c0[1] + (c1[1] - c0[1]) * f),
    Math.round(c0[2] + (c1[2] - c0[2]) * f),
  ];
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
          const isUp = (((col + row) % 2) + 2) % 2 === 1;

          const pts: [number, number, number, number, number, number] = isUp
            ? [xCenter, yTop, xCenter - HALF, yBot, xCenter + HALF, yBot]
            : [xCenter - HALF, yTop, xCenter + HALF, yTop, xCenter, yBot];

          const cx = xCenter;
          const cy = isUp ? yTop + TRI_H * 0.66 : yTop + TRI_H * 0.34;

          nextCells.push({
            col,
            row,
            cx,
            cy,
            pts,
            glow: 0,
            phase: hashCell(col + 5, row + 31) * Math.PI * 2,
            sparsity: hashCell(col, row),
          });
        }
      }

      cells = nextCells;
    }

    function drawFrame(timeMs: number) {
      if (!ctx) return;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const t = timeMs * 0.001;
      const hoverRadius = 185;

      // 1. Draw pure equilateral triangle wireframe lattice
      ctx.beginPath();
      const rows = Math.ceil(height / TRI_H) + 2;
      const cols = Math.ceil(width / SIDE) + 2;

      for (let r = 0; r <= rows; r++) {
        const y = r * TRI_H;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }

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

      ctx.strokeStyle = "rgba(102, 13, 34, 0.56)";
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // 2. Top-to-bottom flowing wave + automatic color shifting + mouse glow
      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];

        // Smooth cursor illumination
        let targetGlow = 0;
        if (pointer.active && !prefersReducedMotion) {
          const dist = Math.hypot(cell.cx - pointer.x, cell.cy - pointer.y);
          if (dist < hoverRadius) {
            targetGlow = Math.pow(1 - dist / hoverRadius, 1.45);
          }
        }

        if (targetGlow > cell.glow) {
          cell.glow += (targetGlow - cell.glow) * 0.28;
        } else {
          cell.glow *= 0.92;
          if (cell.glow < 0.004) cell.glow = 0;
        }

        // Top-to-bottom wave with gentle horizontal ripple
        // Subtracting t*1.15 from cy*0.0065 moves crests downward from top to bottom
        const waveArg =
          cell.cy * 0.0065 -
          t * 1.15 +
          Math.sin(cell.cx * 0.004 + t * 0.6) * 0.8 +
          cell.phase * 0.25;
        const wave = 0.5 + 0.5 * Math.sin(waveArg);

        // Keep wave calm & selective (only cells above sparsity threshold glow strongly)
        const waveAlpha =
          cell.sparsity > 0.68
            ? prefersReducedMotion
              ? 0.14
              : Math.pow(wave, 2.2) * (0.14 + (cell.sparsity - 0.68) * 0.55)
            : prefersReducedMotion
              ? 0
              : Math.pow(wave, 3.4) * 0.09;

        const interactiveAlpha = cell.glow * 0.48;
        const alpha = Math.min(0.58, waveAlpha + interactiveAlpha);

        if (alpha > 0.008) {
          // Automatic smooth color cycling over time + wave position
          const colorCycle =
            t * 0.14 + cell.cy * 0.0005 + cell.cx * 0.0003 + cell.phase * 0.1;
          const [r, g, b] = samplePalette(colorCycle);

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
