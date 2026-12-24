/**
 * @file apps/public/src/components/ui/triangle-transition.tsx
 * @description
 * HODOS LAB 60fps Canvas Equilateral Triangle Page Transition.
 *
 * Why Canvas:
 * - Animating 600+ individual SVG <polygon> DOM nodes simultaneously causes
 *   frame drops and subpixel edge flashes. A single HiDPI <canvas> renders all
 *   triangles in <1ms per frame with zero start/end glitches.
 *
 * Timing & Motion:
 * - Cover wave:   520ms total (340ms triangle grow + 180ms radial spread)
 * - Covered beat: 200ms while Next.js swaps the route underneath
 * - Uncover wave: 640ms total (420ms triangle shrink + 220ms radial spread) —
 *   calm, silky, and easy on the eye.
 * - Colors drift gently through HODOS LAB's Intro palette (#4B0118 -> #D56630 -> #FEE7D1).
 */
"use client";

import React, { useImperativeHandle, useRef, type Ref } from "react";

export type TriangleTransitionHandle = {
  run: (
    swap: () => void | Promise<void>,
    options?: { x?: number; y?: number; label?: string }
  ) => Promise<void>;
};

type Props = {
  ref?: Ref<TriangleTransitionHandle>;
  className?: string;
};

interface CanvasTri {
  cx: number;
  cy: number;
  /** Vertices relative to (cx, cy) so scaling around center is trivial. */
  v0x: number;
  v0y: number;
  v1x: number;
  v1y: number;
  v2x: number;
  v2y: number;
  spatial: number;
  jitter: number;
  distNorm: number;
}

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

/** Smooth cubic ease-in-out for organic triangle grow/shrink. */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function TriangleTransition({ ref, className = "" }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const busy = useRef(false);

  useImperativeHandle(ref, () => ({
    run: async (swap, options = {}) => {
      if (busy.current) return;
      busy.current = true;

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) {
        await swap();
        busy.current = false;
        return;
      }

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (reduced) {
        await swap();
        busy.current = false;
        return;
      }

      const w = window.innerWidth;
      const h = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));

      const ox = options.x ?? w / 2;
      const oy = options.y ?? h / 2;
      const far = Math.max(
        ...[0, w].flatMap((x) => [0, h].map((y) => Math.hypot(x - ox, y - oy)))
      );

      // Build exact 72px equilateral triangle lattice covering the viewport
      const rows = Math.ceil(h / TRI_H) + 1;
      const cols = Math.ceil(w / HALF) + 1;
      const tris: CanvasTri[] = [];

      for (let row = 0; row < rows; row++) {
        const yTop = row * TRI_H;
        const yBot = (row + 1) * TRI_H;
        for (let col = -1; col <= cols; col++) {
          const xCenter = col * HALF;
          const isUp = (((col + row) % 2) + 2) % 2 === 1;
          const cx = xCenter;
          const cy = isUp ? yTop + TRI_H * 0.66 : yTop + TRI_H * 0.34;

          const p0x = isUp ? xCenter : xCenter - HALF;
          const p0y = yTop;
          const p1x = isUp ? xCenter - HALF : xCenter + HALF;
          const p1y = isUp ? yBot : yTop;
          const p2x = isUp ? xCenter + HALF : xCenter;
          const p2y = yBot;

          const distNorm = Math.hypot(cx - ox, cy - oy) / Math.max(1, far);
          const spatial = (cx / Math.max(1, w)) * 0.55 + (1 - cy / Math.max(1, h)) * 0.45;
          const jitter = (hashCell(col, row) - 0.5) * 0.08;

          tris.push({
            cx,
            cy,
            v0x: p0x - cx,
            v0y: p0y - cy,
            v1x: p1x - cx,
            v1y: p1y - cy,
            v2x: p2x - cx,
            v2y: p2y - cy,
            spatial,
            jitter,
            distNorm,
          });
        }
      }

      const COVER_DUR = 340;
      const COVER_SPREAD = 180;
      const HOLD_DUR = 200;
      const UNCOVER_DUR = 420;
      const UNCOVER_SPREAD = 220;

      const COVER_TOTAL = COVER_DUR + COVER_SPREAD;
      const UNCOVER_TOTAL = UNCOVER_DUR + UNCOVER_SPREAD;

      canvas.style.visibility = "visible";
      canvas.style.pointerEvents = "auto";

      let stage: "cover" | "hold" | "uncover" = "cover";
      let stageStart = performance.now();
      const globalStart = stageStart;
      let swapped = false;

      await new Promise<void>((resolve) => {
        const frame = (now: number) => {
          const globalElapsed = (now - globalStart) / 1000;
          const shift = globalElapsed * 0.16;
          const stageElapsed = now - stageStart;

          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
          ctx.clearRect(0, 0, w, h);

          for (let i = 0; i < tris.length; i++) {
            const tr = tris[i];
            let scale = 1.04;

            if (stage === "cover") {
              const local = Math.min(
                1,
                Math.max(0, (stageElapsed - tr.distNorm * COVER_SPREAD) / COVER_DUR)
              );
              scale = easeInOutCubic(local) * 1.04;
            } else if (stage === "uncover") {
              const local = Math.min(
                1,
                Math.max(
                  0,
                  (stageElapsed - tr.distNorm * UNCOVER_SPREAD) / UNCOVER_DUR
                )
              );
              scale = (1 - easeInOutCubic(local)) * 1.04;
            }

            if (scale > 0.005) {
              const [r, g, b] = sampleSmoothGradient(
                tr.spatial * 0.85 + 0.06 + shift + tr.jitter
              );
              ctx.fillStyle = `rgb(${r},${g},${b})`;
              ctx.beginPath();
              ctx.moveTo(tr.cx + tr.v0x * scale, tr.cy + tr.v0y * scale);
              ctx.lineTo(tr.cx + tr.v1x * scale, tr.cy + tr.v1y * scale);
              ctx.lineTo(tr.cx + tr.v2x * scale, tr.cy + tr.v2y * scale);
              ctx.closePath();
              ctx.fill();
            }
          }

          if (stage === "cover" && stageElapsed >= COVER_TOTAL) {
            stage = "hold";
            stageStart = now;
            if (!swapped) {
              swapped = true;
              void swap();
            }
          } else if (stage === "hold" && stageElapsed >= HOLD_DUR) {
            stage = "uncover";
            stageStart = now;
          } else if (stage === "uncover" && stageElapsed >= UNCOVER_TOTAL) {
            ctx.clearRect(0, 0, w, h);
            canvas.style.visibility = "hidden";
            canvas.style.pointerEvents = "";
            busy.current = false;
            resolve();
            return;
          }

          window.requestAnimationFrame(frame);
        };

        window.requestAnimationFrame(frame);
      });
    },
  }));

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] h-full w-full ${className}`}
      style={{ visibility: "hidden" }}
    />
  );
}

export default TriangleTransition;
