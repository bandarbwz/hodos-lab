/**
 * @file apps/public/src/components/HeroIntroPreloader.tsx
 * @description
 * Branded opening reveal inspired by the BridgeHub intro sequence:
 *   1. Shows the HODOS LAB H emblem centered on Deep Burgundy (#4B0118).
 *   2. Smoothly reveals the HODOS LAB wordmark & "WHERE SKILLS MEET INDUSTRY"
 *      tagline beside/below it.
 *   3. Fades cleanly out (~1.6s total) to unveil the live Hero section.
 *
 * Plays once per browser session (`sessionStorage`) and skips immediately
 * when `prefers-reduced-motion: reduce` is enabled.
 */
"use client";

import React, { useEffect, useState } from "react";
import { HodosEmblem } from "./BrandMark";
import { HodosWordmark } from "./HodosWordmark";

export function HeroIntroPreloader() {
  const [phase, setPhase] = useState<"idle" | "emblem" | "wordmark" | "exit" | "done">("idle");

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || sessionStorage.getItem("hodos_intro_seen")) {
      setPhase("done");
      return;
    }

    setPhase("emblem");
    const t1 = window.setTimeout(() => setPhase("wordmark"), 380);
    const t2 = window.setTimeout(() => setPhase("exit"), 1350);
    const t3 = window.setTimeout(() => {
      sessionStorage.setItem("hodos_intro_seen", "1");
      setPhase("done");
    }, 1850);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  if (phase === "done" || phase === "idle") return null;

  return (
    <div
      aria-hidden="true"
      onClick={() => {
        sessionStorage.setItem("hodos_intro_seen", "1");
        setPhase("done");
      }}
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#4B0118] px-6 transition-opacity duration-500 ${
        phase === "exit" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center gap-6 sm:flex-row sm:gap-7">
        <div
          className={`transition-all duration-500 ease-out ${
            phase === "emblem" || phase === "wordmark" || phase === "exit"
              ? "scale-100 opacity-100"
              : "scale-90 opacity-0"
          }`}
        >
          <HodosEmblem className="h-16 w-16 sm:h-20 sm:w-20" />
        </div>

        <div
          className={`flex flex-col items-center sm:items-start transition-all duration-500 ease-out ${
            phase === "wordmark" || phase === "exit"
              ? "translate-x-0 opacity-100"
              : "-translate-x-4 opacity-0"
          }`}
        >
          <HodosWordmark className="h-7 w-auto sm:h-9" />
          <p className="mt-2.5 font-body text-[11px] font-medium uppercase tracking-[0.28em] text-[#FEE7D1]/70">
            WHERE SKILLS MEET INDUSTRY
          </p>
        </div>
      </div>
    </div>
  );
}
