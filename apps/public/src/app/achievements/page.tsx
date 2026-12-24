/**
 * @file apps/public/src/app/achievements/page.tsx
 * @description
 * Public Achievements Page (`/achievements`).
 * Renders the 4-metric stats strip, a highlighted Featured Achievement card
 * with an award badge/mark beside it, and the remaining achievements grid.
 */
import React from "react";
import { Award, Star } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatusBadge } from "@/components/StatusBadge";
import {
  getAchievementStats,
  getFeaturedAchievement,
  getPublicAchievements,
} from "@/lib/contentService";

export default function AchievementsPage() {
  const stats = getAchievementStats();
  const featured = getFeaturedAchievement();
  const others = getPublicAchievements().filter(
    (item) => item.id !== featured?.id
  );

  return (
    <div>
      <PageHero
        eyebrow="Achievements"
        title="Verified Milestones & Recognition"
        subtitle="Competitions, partnerships, demo days, and technical milestones achieved by HODOS LAB student builders."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Highlights / Stats */}
        <div className="grid grid-cols-2 divide-y divide-burgundy/12 overflow-hidden rounded-2xl border border-burgundy/12 bg-cream sm:grid-cols-4 sm:divide-x sm:divide-y-0">
          {stats.map((stat) => (
            <div key={stat.id} className="p-6 text-center">
              <p className="font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Achievement with prominent badge/mark next to it */}
        {featured && (
          <div className="mt-10 rounded-3xl border border-burgundy/15 bg-burgundy p-8 text-ivory sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-copper px-3.5 py-1 text-xs font-bold text-charcoal">
                    <Star className="h-3.5 w-3.5 fill-charcoal" />
                    {featured.badgeLabel ?? "Featured Achievement"}
                  </span>
                  <span className="text-xs font-medium text-ivory/70">
                    {featured.dateLabel}
                  </span>
                </div>
                <h2 className="mt-4 text-2xl font-bold sm:text-3xl">
                  {featured.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ivory/80 sm:text-base">
                  {featured.summary}
                </p>
              </div>

              {/* Distinct Featured Mark */}
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-copper/40 bg-burgundy-dark text-copper shadow-lg">
                <Award className="h-12 w-12" />
              </div>
            </div>
          </div>
        )}

        {/* Achievements Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {others.map((item) => (
            <article
              key={item.id}
              className="flex flex-col rounded-2xl border border-burgundy/12 bg-cream p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-copper">
                  {item.dateLabel}
                </span>
                <StatusBadge status={item.status} />
              </div>
              <h3 className="mt-3 text-lg font-bold text-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
