import React from "react";
import { ConcentricArcs, DotGrid } from "./BrandMark";

interface PageHeroProps {
  eyebrow: string;
  title: string;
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

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
