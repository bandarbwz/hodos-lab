/**
 * @file apps/public/src/components/PageHero.tsx
 * @description
 * Reusable dark Deep Burgundy hero header shared across inner public pages
 * (About, Workshops, Projects, Achievements, Members, News, Join Us, Contact).
 */
import React from "react";
import { ConcentricArcs, DotGrid } from "@/components/brand/BrandMark";
import { SplitRollWord } from "@/components/shared/SplitRollWord";

interface PageHeroProps {
  /** Small uppercase section label displayed in Copper Orange. */
  eyebrow: string;
  /** Main page H1 headline. */
  title: string;
  /** Concise supporting description beneath the title. */
  subtitle: string;
}

export function PageHero({ eyebrow, title, subtitle }: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-burgundy text-ivory">
      <ConcentricArcs
        className="pointer-events-none absolute -bottom-16 -right-12 h-80 w-80"
        stroke="#D88A4B"
        opacity={0.4}
      />
      <DotGrid
        className="pointer-events-none absolute top-10 right-12 hidden w-24 md:block"
        color="#D88A4B"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
          {eyebrow}
        </p>
        <h1 className="mt-3 flex max-w-3xl flex-wrap gap-x-3 gap-y-1 text-3xl font-bold tracking-tight sm:text-5xl">
          {title.split(/\s+/).map((word, idx) => (
            <SplitRollWord key={`${word}-${idx}`} word={word} />
          ))}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
