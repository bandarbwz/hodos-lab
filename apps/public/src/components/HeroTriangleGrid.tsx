/**
 * @file apps/public/src/components/HeroTriangleGrid.tsx
 * @description
 * BridgeHub-inspired luminous equilateral triangle grid for the HODOS LAB
 * opening Hero (`#4B0118`), keeping the exact HODOS LAB design & palette.
 *
 * Animation Behavior (matched to the reference video):
 * - Base lattice lines remain calm and understated across the full viewport.
 * - A soft, large luminous copper-rose radial spotlight glides autonomously
 *   across the grid (wandering smoothly across top-center, emblem, and center)
 *   illuminating the triangle lattice lines and a subtle radial aura.
 * - Moving the mouse smoothly shifts a second interactive spotlight to follow
 *   the cursor with silky inertia, fading gently when the cursor leaves.
 */
"use client";

import React, { useEffect, useRef } from "react";

const VIEW_W = 1440;
const VIEW_H = 840;
const SIDE = 72;
const HALF = SIDE / 2;
const TRI_H = (SIDE * Math.sqrt(3)) / 2; // ~62.3538

export function HeroTriangleGrid() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const autoMaskRef = useRef<SVGRadialGradientElement | null>(null);
  const autoAuraRef = useRef<SVGRadialGradientElement | null>(null);
  const mouseMaskRef = useRef<SVGRadialGradientElement | null>(null);
  const mouseAuraRef = useRef<SVGRadialGradientElement | null>(null);
  const mouseLayerRef = useRef<SVGGElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;

    // Smoothed cursor state in SVG viewBox coordinates
    const target = { x: VIEW_W * 0.5, y: VIEW_H * 0.45, active: false };
    const current = { x: VIEW_W * 0.5, y: VIEW_H * 0.45, opacity: 0 };

    function animate(timeMs: number) {
      const t = timeMs * 0.00042;

      // 1. Autonomous wandering spotlight (mimics BridgeHub's smooth drifting aura)
      const autoX =
        VIEW_W * (0.52 + 0.28 * Math.sin(t * 0.9) + 0.08 * Math.cos(t * 1.7));
      const autoY =
        VIEW_H * (0.42 + 0.22 * Math.cos(t * 0.72) + 0.08 * Math.sin(t * 1.3));

      if (autoMaskRef.current && autoAuraRef.current) {
        const cx = autoX.toFixed(1);
        const cy = autoY.toFixed(1);
        autoMaskRef.current.setAttribute("cx", cx);
        autoMaskRef.current.setAttribute("cy", cy);
        autoAuraRef.current.setAttribute("cx", cx);
        autoAuraRef.current.setAttribute("cy", cy);
      }

      // 2. Smooth interactive cursor spotlight with gentle inertia
      current.x += (target.x - current.x) * 0.1;
      current.y += (target.y - current.y) * 0.1;
      const targetOpacity = target.active ? 1 : 0;
      current.opacity += (targetOpacity - current.opacity) * 0.08;

      if (mouseMaskRef.current && mouseAuraRef.current && mouseLayerRef.current) {
        const mx = current.x.toFixed(1);
        const my = current.y.toFixed(1);
        mouseMaskRef.current.setAttribute("cx", mx);
        mouseMaskRef.current.setAttribute("cy", my);
        mouseAuraRef.current.setAttribute("cx", mx);
        mouseAuraRef.current.setAttribute("cy", my);
        mouseLayerRef.current.setAttribute(
          "opacity",
          current.opacity.toFixed(3)
        );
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
        target.x = x;
        target.y = y;
        target.active = true;
      } else {
        target.active = false;
      }
    }

    function handleMouseLeave() {
      target.active = false;
    }

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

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
          {/* Base calm equilateral triangle wireframe */}
          <pattern
            id="hodos-base-lattice"
            width={SIDE}
            height={TRI_H * 2}
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2={SIDE}
              y2="0"
              stroke="#6B1028"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
            <line
              x1="0"
              y1={TRI_H}
              x2={SIDE}
              y2={TRI_H}
              stroke="#6B1028"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
            <path
              d={`M 0 ${TRI_H} L ${HALF} 0 L ${SIDE} ${TRI_H} M 0 ${TRI_H} L ${HALF} ${TRI_H * 2} L ${SIDE} ${TRI_H}`}
              fill="none"
              stroke="#6B1028"
              strokeOpacity="0.45"
              strokeWidth="0.7"
            />
          </pattern>

          {/* Illuminated lattice lines revealed inside spotlight */}
          <pattern
            id="hodos-glow-lattice"
            width={SIDE}
            height={TRI_H * 2}
            patternUnits="userSpaceOnUse"
          >
            <line
              x1="0"
              y1="0"
              x2={SIDE}
              y2="0"
              stroke="#E58958"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
            <line
              x1="0"
              y1={TRI_H}
              x2={SIDE}
              y2={TRI_H}
              stroke="#E58958"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
            <path
              d={`M 0 ${TRI_H} L ${HALF} 0 L ${SIDE} ${TRI_H} M 0 ${TRI_H} L ${HALF} ${TRI_H * 2} L ${SIDE} ${TRI_H}`}
              fill="none"
              stroke="#E58958"
              strokeOpacity="0.65"
              strokeWidth="0.9"
            />
          </pattern>

          {/* Autonomous wandering spotlight mask & aura */}
          <radialGradient
            ref={autoMaskRef}
            id="hodos-auto-mask-grad"
            gradientUnits="userSpaceOnUse"
            cx="750"
            cy="350"
            r="340"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="45%" stopColor="white" stopOpacity="0.45" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="hodos-auto-mask">
            <rect
              width={VIEW_W}
              height={VIEW_H}
              fill="url(#hodos-auto-mask-grad)"
            />
          </mask>

          <radialGradient
            ref={autoAuraRef}
            id="hodos-auto-aura"
            gradientUnits="userSpaceOnUse"
            cx="750"
            cy="350"
            r="360"
          >
            <stop offset="0%" stopColor="#D56630" stopOpacity="0.22" />
            <stop offset="45%" stopColor="#A2432D" stopOpacity="0.1" />
            <stop offset="100%" stopColor="#4B0118" stopOpacity="0" />
          </radialGradient>

          {/* Interactive cursor spotlight mask & aura */}
          <radialGradient
            ref={mouseMaskRef}
            id="hodos-mouse-mask-grad"
            gradientUnits="userSpaceOnUse"
            cx="720"
            cy="420"
            r="270"
          >
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="50%" stopColor="white" stopOpacity="0.4" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>

          <mask id="hodos-mouse-mask">
            <rect
              width={VIEW_W}
              height={VIEW_H}
              fill="url(#hodos-mouse-mask-grad)"
            />
          </mask>

          <radialGradient
            ref={mouseAuraRef}
            id="hodos-mouse-aura"
            gradientUnits="userSpaceOnUse"
            cx="720"
            cy="420"
            r="280"
          >
            <stop offset="0%" stopColor="#FEE7D1" stopOpacity="0.14" />
            <stop offset="40%" stopColor="#D56630" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#4B0118" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* 1. Calm base triangle lattice */}
        <rect width={VIEW_W} height={VIEW_H} fill="url(#hodos-base-lattice)" />

        {/* 2. Autonomous wandering luminous spotlight (aura + glowing lattice lines) */}
        <g>
          <rect width={VIEW_W} height={VIEW_H} fill="url(#hodos-auto-aura)" />
          <rect
            width={VIEW_W}
            height={VIEW_H}
            fill="url(#hodos-glow-lattice)"
            mask="url(#hodos-auto-mask)"
          />
        </g>

        {/* 3. Interactive mouse-following luminous spotlight */}
        <g ref={mouseLayerRef} opacity="0">
          <rect width={VIEW_W} height={VIEW_H} fill="url(#hodos-mouse-aura)" />
          <rect
            width={VIEW_W}
            height={VIEW_H}
            fill="url(#hodos-glow-lattice)"
            mask="url(#hodos-mouse-mask)"
          />
        </g>
      </svg>
    </div>
  );
}
