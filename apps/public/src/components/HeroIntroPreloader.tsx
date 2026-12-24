/**
 * @file apps/public/src/components/HeroIntroPreloader.tsx
 * @description
 * Original HODOS LAB opening intro inspired by the Jurni stepped-color-wipe
 * reveal:
 *   1. (0.0s–1.1s) Stepped bands of HODOS LAB brand colors rise sequentially
 *      from the bottom (`#2A000C` -> `#4B0118` -> `#7A1530` -> `#A2432D` -> `#D56630`).
 *   2. (0.9s–1.6s) The bands merge smoothly into a unified HODOS LAB gradient.
 *   3. (1.3s–2.4s) The `H` emblem reveals at center, followed by `HODOS LAB`
 *      sliding smoothly in beside the symbol.
 *   4. (2.9s–3.5s) The intro lifts/dissolves smoothly into the live Hero.
 *
 * Trigger Rule:
 * - Plays ONLY on a full browser page load or browser refresh when on `/`.
 * - Never replays during client-side SPA navigation (e.g., clicking `HOME`
 *   in the `MENU` from `/about`), tracked via module-level `hasBooted`.
 */
"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { HodosEmblem } from "./BrandMark";
import { HodosWordmark } from "./HodosWordmark";

const COLOR_STEPS = [
  { color: "#2A000C", delay: "0ms" },
  { color: "#4B0118", delay: "85ms" },
  { color: "#7A1530", delay: "170ms" },
  { color: "#A2432D", delay: "255ms" },
  { color: "#D56630", delay: "340ms" },
];

/** Module-level flag: resets only on a full browser reload/refresh. */
let hasBooted = false;

export function HeroIntroPreloader() {
  const pathname = usePathname();
  const [phase, setPhase] = useState<
    "idle" | "steps" | "merge" | "symbol" | "wordmark" | "exit" | "done"
  >("idle");

  useEffect(() => {
    // Only run on the very first mount of the browser document AND only on `/`
    if (hasBooted) {
      setPhase("done");
      return;
    }
    hasBooted = true;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (pathname !== "/" || prefersReducedMotion) {
      setPhase("done");
      return;
    }

    setPhase("steps");
    const tMerge = window.setTimeout(() => setPhase("merge"), 950);
    const tSymbol = window.setTimeout(() => setPhase("symbol"), 1250);
    const tWordmark = window.setTimeout(() => setPhase("wordmark"), 1650);
    const tExit = window.setTimeout(() => setPhase("exit"), 2900);
    const tDone = window.setTimeout(() => {
      setPhase("done");
    }, 3550);

    return () => {
      window.clearTimeout(tMerge);
      window.clearTimeout(tSymbol);
      window.clearTimeout(tWordmark);
      window.clearTimeout(tExit);
      window.clearTimeout(tDone);
    };
  }, [pathname]);

  if (phase === "done" || phase === "idle") return null;

  const isMerged =
    phase === "merge" ||
    phase === "symbol" ||
    phase === "wordmark" ||
    phase === "exit";
  const showSymbol =
    phase === "symbol" || phase === "wordmark" || phase === "exit";
  const showWordmark = phase === "wordmark" || phase === "exit";

  return (
    <div
      aria-hidden="true"
      onClick={() => {
        setPhase("done");
      }}
      className={`fixed inset-0 z-[60] cursor-pointer overflow-hidden bg-[#4B0118] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        phase === "exit"
          ? "pointer-events-none scale-[1.02] opacity-0"
          : "opacity-100"
      }`}
    >
      {/* 1. Stepped color bands rising from bottom */}
      <div
        className={`absolute inset-0 grid grid-cols-5 transition-opacity duration-700 ease-out ${
          isMerged ? "opacity-0" : "opacity-100"
        }`}
      >
        {COLOR_STEPS.map((step, idx) => (
          <div
            key={idx}
            style={{
              backgroundColor: step.color,
              animationDelay: step.delay,
            }}
            className="animate-hodos-step-rise h-full w-full"
          />
        ))}
      </div>

      {/* 2. Unified HODOS LAB gradient that the steps merge into */}
      <div
        style={{
          background:
            "linear-gradient(155deg, #D56630 0%, #A2432D 30%, #660D22 65%, #4B0118 100%)",
        }}
        className={`absolute inset-0 transition-opacity duration-700 ease-out ${
          isMerged ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* 3. Centered Symbol + Wordmark Lockup */}
      <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
        <div className="flex items-center gap-5 sm:gap-7">
          <div
            className={`transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showSymbol
                ? "scale-100 opacity-100"
                : "scale-75 opacity-0"
            }`}
          >
            <HodosEmblem className="h-14 w-14 sm:h-20 sm:w-20" />
          </div>

          <div
            className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              showWordmark
                ? "max-w-[360px] translate-x-0 opacity-100"
                : "max-w-0 -translate-x-4 opacity-0"
            }`}
          >
            <HodosWordmark className="h-7 w-auto sm:h-10" />
          </div>
        </div>
      </div>
    </div>
  );
}
