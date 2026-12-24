/**
 * @file apps/public/src/components/ui/triangle-transition.tsx
 * @description
 * HODOS LAB Equilateral Triangle Page Transition.
 *
 * Behavior:
 * - Snappy, glitch-free 72px SVG equilateral triangle wave (`300ms` + `150ms`
 *   spread) expanding from click origin with GPU-accelerated transforms.
 * - While covered (`140ms` beat), triangles drift calmly (`0.16/s`) through
 *   HODOS LAB's Intro gradient (`#4B0118` -> `#D56630` -> `#FEE7D1`).
 * - Hides host BEFORE cancelling animations to guarantee zero end-frame flash.
 */
"use client";

import React, {
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type Ref,
} from "react";

export type TriangleTransitionHandle = {
  run: (
    swap: () => void | Promise<void>,
    options?: { x?: number; y?: number; label?: string }
  ) => Promise<void>;
};

type Props = {
  ref?: Ref<TriangleTransitionHandle>;
  /** Milliseconds for one triangle to grow or shrink. */
  duration?: number;
  className?: string;
};

interface SvgTriCell {
  id: number;
  cx: number;
  cy: number;
  points: string;
  spatial: number;
  jitter: number;
}

const VIEW_W = 1440;
const VIEW_H = 840;
const SIDE = 72;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2;

const SCENE = "cubic-bezier(0.76, 0, 0.24, 1)";

const GRADIENT_STOPS: [number, number, number][] = [
  [75, 1, 24],     // #4B0118 Deep Burgundy
  [122, 21, 48],   // #7A1530 Berry Burgundy
  [162, 67, 45],   // #A2432D Muted Copper
  [213, 102, 48],  // #D56630 Warm Copper
  [217, 141, 110], // #D98D6E Soft Rose
  [254, 231, 209], // #FEE7D1 Warm Ivory
];

function sampleSmoothGradient(u: number): string {
  const wave = 0.5 - 0.5 * Math.cos(u * Math.PI);
  const scaled = wave * (GRADIENT_STOPS.length - 1);
  const idx = Math.floor(scaled);
  const next = Math.min(GRADIENT_STOPS.length - 1, idx + 1);
  const f = scaled - idx;
  const c0 = GRADIENT_STOPS[idx];
  const c1 = GRADIENT_STOPS[next];
  const r = Math.round(c0[0] + (c1[0] - c0[0]) * f);
  const g = Math.round(c0[1] + (c1[1] - c0[1]) * f);
  const b = Math.round(c0[2] + (c1[2] - c0[2]) * f);
  return `rgb(${r},${g},${b})`;
}

function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function TriangleTransition({
  ref,
  duration = 300,
  className = "",
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const polyRefs = useRef<(SVGPolygonElement | null)[]>([]);
  const busy = useRef(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cells = useMemo<SvgTriCell[]>(() => {
    const rows = Math.ceil(VIEW_H / TRI_H) + 1;
    const cols = Math.ceil(VIEW_W / HALF) + 1;
    const list: SvgTriCell[] = [];
    let id = 0;

    for (let row = 0; row < rows; row++) {
      const yTop = row * TRI_H;
      const yBot = (row + 1) * TRI_H;

      for (let col = -1; col <= cols; col++) {
        const xCenter = col * HALF;
        const isUp = (((col + row) % 2) + 2) % 2 === 1;
        const cx = xCenter;
        const cy = isUp ? yTop + TRI_H * 0.66 : yTop + TRI_H * 0.34;
        const points = isUp
          ? `${xCenter.toFixed(1)},${yTop.toFixed(1)} ${(xCenter - HALF).toFixed(1)},${yBot.toFixed(1)} ${(xCenter + HALF).toFixed(1)},${yBot.toFixed(1)}`
          : `${(xCenter - HALF).toFixed(1)},${yTop.toFixed(1)} ${(xCenter + HALF).toFixed(1)},${yTop.toFixed(1)} ${xCenter.toFixed(1)},${yBot.toFixed(1)}`;

        const spatial = (cx / VIEW_W) * 0.55 + (1 - cy / VIEW_H) * 0.45;
        const jitter = (hashCell(col, row) - 0.5) * 0.08;

        list.push({ id: id++, cx, cy, points, spatial, jitter });
      }
    }

    return list;
  }, []);

  useImperativeHandle(ref, () => ({
    run: async (swap, options = {}) => {
      if (busy.current) return;
      busy.current = true;

      const host = hostRef.current;
      const svg = svgRef.current;
      if (!host || !svg) {
        await swap();
        busy.current = false;
        return;
      }

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const nodes = [...svg.querySelectorAll<SVGPolygonElement>("[data-tri]")];

      const rect = svg.getBoundingClientRect();
      const scaleX = VIEW_W / Math.max(1, rect.width);
      const scaleY = VIEW_H / Math.max(1, rect.height);
      const ox = (options.x ?? window.innerWidth / 2) * scaleX;
      const oy = (options.y ?? window.innerHeight / 2) * scaleY;

      const far = Math.max(
        ...[0, VIEW_W].flatMap((x) =>
          [0, VIEW_H].map((y) => Math.hypot(x - ox, y - oy))
        )
      );

      const delay = (i: number) => {
        const c = cells[i];
        if (!c) return 0;
        return (Math.hypot(c.cx - ox, c.cy - oy) / far) * 150;
      };

      // Reset all polygons cleanly to initial colors and scale(0) before showing host
      nodes.forEach((n, i) => {
        n.getAnimations().forEach((a) => a.cancel());
        n.style.transform = "scale(0)";
        const c = cells[i];
        if (c) {
          n.setAttribute("fill", sampleSmoothGradient(c.spatial * 0.85 + 0.06 + c.jitter));
        }
      });

      // Calm, gentle color drift across the triangles
      let rafId = 0;
      const startTime = performance.now();
      const tickColors = (now: number) => {
        const elapsed = (now - startTime) / 1000;
        const shift = elapsed * 0.16;
        for (let i = 0; i < cells.length; i++) {
          const poly = polyRefs.current[i];
          if (!poly) continue;
          const c = cells[i];
          poly.setAttribute(
            "fill",
            sampleSmoothGradient(c.spatial * 0.85 + 0.06 + shift + c.jitter)
          );
        }
        rafId = window.requestAnimationFrame(tickColors);
      };

      const play = (forward: boolean) =>
        Promise.all(
          nodes.map(
            (n, i) =>
              n.animate(
                forward
                  ? [{ transform: "scale(0)" }, { transform: "scale(1.06)" }]
                  : [{ transform: "scale(1.06)" }, { transform: "scale(0)" }],
                {
                  duration: reduced ? 1 : duration,
                  delay: reduced ? 0 : delay(i),
                  easing: SCENE,
                  fill: "forwards",
                }
              ).finished
          )
        );

      // Wait one paint frame so initial scale(0) is committed before revealing host
      await new Promise((r) => window.requestAnimationFrame(r));
      host.style.visibility = "visible";
      host.style.pointerEvents = "auto";
      if (!reduced) {
        rafId = window.requestAnimationFrame(tickColors);
      }

      await play(true);
      await swap();

      // Short, smooth beat while covered
      if (!reduced) {
        await new Promise((r) => window.setTimeout(r, 140));
      }

      await play(false);

      // Hide host FIRST before cancelling animations to prevent any 1-frame flash
      host.style.visibility = "hidden";
      host.style.pointerEvents = "";
      window.cancelAnimationFrame(rafId);
      nodes.forEach((n) => {
        n.getAnimations().forEach((a) => a.cancel());
        n.style.transform = "scale(0)";
      });
      busy.current = false;
    },
  }));

  if (!mounted) return null;

  return (
    <div
      ref={hostRef}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden ${className}`}
      style={{ visibility: "hidden" }}
    >
      <svg
        ref={svgRef}
        className="h-full w-full"
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <g>
          {cells.map((cell, idx) => (
            <polygon
              key={cell.id}
              ref={(el) => {
                polyRefs.current[idx] = el;
              }}
              data-tri
              points={cell.points}
              fill={sampleSmoothGradient(cell.spatial * 0.85 + 0.06 + cell.jitter)}
              style={{
                transformOrigin: `${cell.cx.toFixed(1)}px ${cell.cy.toFixed(1)}px`,
                transformBox: "view-box",
                transform: "scale(0)",
                willChange: "transform",
              }}
            />
          ))}
        </g>
      </svg>
    </div>
  );
}

export default TriangleTransition;
