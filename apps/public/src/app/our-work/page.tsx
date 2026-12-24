/**
 * @file apps/public/src/app/our-work/page.tsx
 * @description
 * Public Our Work Page (`/our-work`).
 * Unifies HODOS LAB's practical output and impact into one cohesive experience:
 *   1. Projects (filterable by `All`, `Software`, `AI`, `Other` with website
 *      previews, GitHub/LinkedIn/Site links, and expandable builder profiles)
 *   2. Achievements, Awards & Recognition, & Success Stories (4-stat strip,
 *      Featured Milestone with award mark, and achievement cards)
 */
"use client";

import React, { useState } from "react";
import { Award, Star } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  getAchievementStats,
  getFeaturedAchievement,
  getPublicAchievements,
  getPublicProjects,
} from "@/lib/contentService";
import type { ProjectCategory } from "@hodos/shared";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Software",
  "AI",
  "Other",
];

export default function OurWorkPage() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );

  const projects = getPublicProjects();
  const filteredProjects = projects.filter((project) =>
    activeFilter === "All" ? true : project.category === activeFilter
  );

  const stats = getAchievementStats();
  const featuredAchievement = getFeaturedAchievement();
  const otherAchievements = getPublicAchievements().filter(
    (item) => item.id !== featuredAchievement?.id
  );

  return (
    <div>
      <PageHero
        eyebrow="Our Work"
        title="Projects, Achievements & Real Impact."
        subtitle="Explore student-built software and AI prototypes alongside the awards, milestones, and success stories earned by HODOS LAB teams."
      />

      {/* 1. PROJECTS SECTION */}
      <section className="border-b border-burgundy/10 bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Projects
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Student-Built Prototypes
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {FILTERS.map((filter) => (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                    activeFilter === filter
                      ? "bg-burgundy text-ivory"
                      : "border border-burgundy/15 bg-cream text-charcoal hover:border-burgundy/40"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 2. ACHIEVEMENTS, AWARDS & SUCCESS STORIES */}
      <section className="bg-cream/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Achievements &amp; Recognition
          </p>
          <h2 className="mt-2 text-3xl font-bold text-burgundy">
            Awards &amp; Success Stories
          </h2>

          {/* Highlights / Stats */}
          <div className="mt-8 grid grid-cols-2 divide-y divide-burgundy/12 overflow-hidden rounded-2xl border border-burgundy/12 bg-cream sm:grid-cols-4 sm:divide-x sm:divide-y-0">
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

          {/* Featured Achievement with prominent Award Badge */}
          {featuredAchievement && (
            <div className="mt-10 rounded-3xl border border-burgundy/15 bg-burgundy p-8 text-ivory sm:p-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-3xl">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-copper px-3.5 py-1 text-xs font-bold text-charcoal">
                      <Star className="h-3.5 w-3.5 fill-charcoal" />
                      {featuredAchievement.badgeLabel ?? "Featured Achievement"}
                    </span>
                    <span className="text-xs font-medium text-ivory/70">
                      {featuredAchievement.dateLabel}
                    </span>
                  </div>
                  <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                    {featuredAchievement.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-ivory/80 sm:text-base">
                    {featuredAchievement.summary}
                  </p>
                </div>

                <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl border border-copper/40 bg-burgundy-dark text-copper shadow-lg">
                  <Award className="h-12 w-12" />
                </div>
              </div>
            </div>
          )}

          {/* Achievements & Success Stories Grid */}
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {otherAchievements.map((item) => (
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
        </div>
      </section>
    </div>
  );
}
