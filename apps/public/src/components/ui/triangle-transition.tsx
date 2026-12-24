/**
 * @file apps/public/src/components/ui/triangle-transition.tsx
 * @description
 * HODOS LAB Equilateral Triangle Page Transition.
 *
 * Visual & Motion Fidelity:
 * - Uses the EXACT same 72px SVG equilateral triangle lattice as the Intro and
 *   Hero so triangles fit edge-to-edge with zero gaps or scaling artifacts.
 * - Colors match the full HODOS LAB Intro palette (`#4B0118`, `#7A1530`,
 *   `#A2432D`, `#D56630`, `#D98D6E`, `#FEE7D1`) in a smooth diagonal gradient.
 * - Triangles expand in a circular wave from the click origin, hold while the
 *   destination page name (`ABOUT`, `WORKSHOPS`, `OUR WORK`, `GET INVOLVED`,
 *   `HOME`) appears calmly in Montserrat ExtraBold (`#FEE7D1`), then shrink
 *   outward to reveal the new page.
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
  fill: string;
}

const VIEW_W = 1440;
const VIEW_H = 840;
const SIDE = 72;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2; // ~62.3538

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
  duration = 580,
  className = "",
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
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
        const fill = sampleSmoothGradient(spatial * 0.95 + 0.12 + jitter);

        list.push({ id: id++, cx, cy, points, fill });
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

      // Convert viewport click coordinates to SVG viewBox coordinates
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
        return (Math.hypot(c.cx - ox, c.cy - oy) / far) * duration * 0.75;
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

      host.style.visibility = "visible";
      host.style.pointerEvents = "auto";

      await play(true);
      await swap();

      // Calm, unhurried page name reveal in Montserrat ExtraBold (#FEE7D1)
      if (labelRef.current && options.label && !reduced) {
        labelRef.current.textContent = options.label;
        await labelRef.current.animate(
          [
            { opacity: 0, transform: "translateY(18px) scale(0.96)" },
            { opacity: 1, transform: "translateY(0px) scale(1)", offset: 0.34 },
            { opacity: 1, transform: "translateY(0px) scale(1)", offset: 0.72 },
            { opacity: 0, transform: "translateY(-14px) scale(0.98)" },
          ],
          { duration: 1450, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        ).finished;
      }

      await play(false);
      nodes.forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
      host.style.visibility = "hidden";
      host.style.pointerEvents = "";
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
        <defs>
          {/* Subtle center vignette so Warm Ivory page title always pops cleanly */}
          <radialGradient id="hodos-trans-vignette" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#3B0012" stopOpacity="0.48" />
            <stop offset="65%" stopColor="#4B0118" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#4B0118" stopOpacity="0" />
          </radialGradient>
        </defs>

        <g>
          {cells.map((cell) => (
            <polygon
              key={cell.id}
              data-tri
              points={cell.points}
              fill={cell.fill}
              style={{
                transformOrigin: `${cell.cx.toFixed(1)}px ${cell.cy.toFixed(1)}px`,
                transformBox: "view-box",
                transform: "scale(0)",
              }}
            />
          ))}
        </g>

        <rect
          width={VIEW_W}
          height={VIEW_H}
          fill="url(#hodos-trans-vignette)"
        />
      </svg>

      {/* Destination page title in Hero Montserrat ExtraBold (#FEE7D1) */}
      <p
        ref={labelRef}
        className="pointer-events-none absolute inset-0 m-auto h-fit px-6 text-center font-display text-[clamp(3rem,8vw,6.5rem)] font-extrabold uppercase leading-none tracking-[-0.025em] text-[#FEE7D1] opacity-0"
      />
    </div>
  );
}

export default TriangleTransition;
