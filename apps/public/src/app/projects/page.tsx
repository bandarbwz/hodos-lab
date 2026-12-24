/**
 * @file apps/public/src/app/projects/page.tsx
 * @description
 * Public Projects Page (`/projects`).
 * Confirmed filter tabs: `All`, `Software`, `AI`, `Other`.
 * Each `ProjectCard` includes website preview, GitHub/LinkedIn/Site links,
 * and an expandable list of student builders who created the project.
 */
"use client";

import React, { useState } from "react";
import { PageHero } from "@/components/PageHero";
import { ProjectCard } from "@/components/ProjectCard";
import { getPublicProjects } from "@/lib/contentService";
import type { ProjectCategory } from "@hodos/shared";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Software",
  "AI",
  "Other",
];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All"
  );
  const projects = getPublicProjects();

  const filtered = projects.filter((project) =>
    activeFilter === "All" ? true : project.category === activeFilter
  );

  return (
    <div>
      <PageHero
        eyebrow="Projects"
        title="Student-Built. Real Impact."
        subtitle="Explore functional prototypes and deployed systems built by HODOS LAB student teams with GitHub repositories, live previews, and team profiles."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Filter tabs: All / Software / AI / Other */}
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

        {/* Projects Grid */}
        <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
