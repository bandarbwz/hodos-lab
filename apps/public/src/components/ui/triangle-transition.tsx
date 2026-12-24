/**
 * @file apps/public/src/components/ui/triangle-transition.tsx
 * @description
 * HODOS LAB Equilateral Triangle Page Transition (adapted from @reacthive/tile-transition).
 *
 * Behavior:
 * - From the exact (x, y) click point, equilateral triangles grow outward in a
 *   circular wave using HODOS LAB's burgundy & copper palette (`#4B0118`,
 *   `#5E0820`, `#6E0F27`, `#7A1530`, `#942B2D`).
 * - Once the screen is covered, the destination route swaps underneath, the
 *   new page's name (`HOME`, `ABOUT`, `WORKSHOPS`, `OUR WORK`, `GET INVOLVED`)
 *   appears cleanly in Warm Ivory (`#FEE7D1`), and the triangles shrink back
 *   outward in the same wave to reveal the new page.
 */
"use client";

import React, {
  useEffect,
  useImperativeHandle,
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
  /** Approximate number of triangle columns across the wider viewport edge. */
  tiles?: number;
  /** Milliseconds for one triangle to grow or shrink. */
  duration?: number;
  className?: string;
};

interface TriSpec {
  left: number;
  top: number;
  cx: number;
  cy: number;
  isUp: boolean;
  color: string;
}

const SCENE = "cubic-bezier(0.76, 0, 0.24, 1)";

const HODOS_TRI_COLORS = [
  "#4B0118",
  "#4B0118",
  "#5B061F",
  "#680D25",
  "#7A1530",
  "#8C262E",
];

function hashCell(col: number, row: number): number {
  const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

export function TriangleTransition({
  ref,
  tiles = 10,
  duration = 520,
  className = "",
}: Props) {
  const host = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLParagraphElement>(null);
  const busy = useRef(false);
  const [layout, setLayout] = useState<{
    size: number;
    triH: number;
    items: TriSpec[];
  }>({ size: 140, triH: 121.24, items: [] });

  useEffect(() => {
    const fit = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = Math.max(110, Math.max(w, h) / tiles);
      const half = size / 2;
      const triH = (size * Math.sqrt(3)) / 2;
      const cols = Math.ceil(w / half) + 2;
      const rows = Math.ceil(h / triH) + 1;
      const items: TriSpec[] = [];

      for (let row = 0; row < rows; row++) {
        const top = row * triH;
        for (let col = -1; col <= cols; col++) {
          const left = col * half - half;
          const isUp = (((col + row) % 2) + 2) % 2 === 1;
          const cIdx = Math.floor(
            hashCell(col + 7, row + 13) * HODOS_TRI_COLORS.length
          );
          items.push({
            left,
            top,
            cx: left + half,
            cy: top + (isUp ? triH * 0.66 : triH * 0.34),
            isUp,
            color: HODOS_TRI_COLORS[cIdx],
          });
        }
      }

      setLayout({ size, triH, items });
    };

    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [tiles]);

  useImperativeHandle(ref, () => ({
    run: async (swap, options = {}) => {
      if (busy.current) return;
      busy.current = true;

      const el = host.current;
      if (!el) {
        await swap();
        busy.current = false;
        return;
      }

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const nodes = [...el.querySelectorAll<HTMLElement>("[data-tri]")];

      const ox = options.x ?? window.innerWidth / 2;
      const oy = options.y ?? window.innerHeight / 2;
      const far = Math.max(
        ...[0, window.innerWidth].flatMap((x) =>
          [0, window.innerHeight].map((y) => Math.hypot(x - ox, y - oy))
        )
      );

      const delay = (i: number) => {
        const item = layout.items[i];
        if (!item) return 0;
        return (Math.hypot(item.cx - ox, item.cy - oy) / far) * duration * 0.85;
      };

      const play = (forward: boolean) =>
        Promise.all(
          nodes.map(
            (n, i) =>
              n.animate(
                forward
                  ? [
                      { transform: "scale(0)", opacity: 0.9 },
                      { transform: "scale(1.12)", opacity: 1 },
                    ]
                  : [
                      { transform: "scale(1.12)", opacity: 1 },
                      { transform: "scale(0)", opacity: 0.9 },
                    ],
                {
                  duration: reduced ? 1 : duration,
                  delay: reduced ? 0 : delay(i),
                  easing: SCENE,
                  fill: "forwards",
                }
              ).finished
          )
        );

      el.style.visibility = "visible";
      el.style.pointerEvents = "auto";

      await play(true);
      await swap();

      if (labelRef.current && options.label && !reduced) {
        labelRef.current.textContent = options.label;
        await labelRef.current.animate(
          [
            { opacity: 0, transform: "translateY(24%)" },
            { opacity: 1, transform: "translateY(0%)", offset: 0.32 },
            { opacity: 1, transform: "translateY(0%)", offset: 0.72 },
            { opacity: 0, transform: "translateY(-24%)" },
          ],
          { duration: 880, easing: "cubic-bezier(0.22, 1, 0.36, 1)" }
        ).finished;
      }

      await play(false);
      nodes.forEach((n) => n.getAnimations().forEach((a) => a.cancel()));
      el.style.visibility = "hidden";
      el.style.pointerEvents = "";
      busy.current = false;
    },
  }));

  return (
    <div
      ref={host}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] overflow-hidden ${className}`}
      style={{ visibility: "hidden" }}
    >
      {layout.items.map((item, i) => (
        <div
          key={i}
          data-tri
          style={{
            position: "absolute",
            left: `${item.left}px`,
            top: `${item.top}px`,
            width: `${layout.size}px`,
            height: `${layout.triH}px`,
            backgroundColor: item.color,
            clipPath: item.isUp
              ? "polygon(50% 0%, 0% 100%, 100% 100%)"
              : "polygon(0% 0%, 100% 0%, 50% 100%)",
            transformOrigin: item.isUp ? "50% 66%" : "50% 34%",
            transform: "scale(0)",
          }}
        />
      ))}

      {/* Destination page title shown briefly while covered */}
      <p
        ref={labelRef}
        className="pointer-events-none absolute inset-0 m-auto h-fit px-6 text-center font-display text-[clamp(2.5rem,7vw,5.75rem)] font-extrabold uppercase leading-none tracking-[-0.03em] text-[#FEE7D1] opacity-0"
      />
    </div>
  );
}

export default TriangleTransition;
