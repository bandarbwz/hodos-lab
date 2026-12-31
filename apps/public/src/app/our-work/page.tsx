/**
 * @file apps/public/src/app/our-work/page.tsx
 * @description
 * Public Our Work Page (`/our-work`), styled seamlessly to match `/about` & `/workshops`:
 *   - Full-page Warm Ivory (`#F5F0E7`) + `AboutTriangleBackdrop` equilateral lattice
 *   - Order:
 *       1. **Achievements** FIRST — tall vertical portrait `ReadingMorphCard`
 *          grid (`440px` tall, left-to-right `lg:grid-cols-4`) with multi-scene
 *          photos, brief explanation, and direct external/reference link button.
 *       2. **Projects** SECOND — filterable `All / Software / AI / Other` pills
 *          using the unified `layoutId` style and existing `ProjectCard` grid.
 */
"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AboutTriangleBackdrop } from "@/components/sections/about/AboutShowcaseSection";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { ProjectCard } from "@/components/shared/ProjectCard";
import {
  ReadingMorphCard,
  type ReadingScene,
  type ReadingStat,
} from "@/components/ui/reading-morph-card";
import {
  getPublicAchievements,
  getPublicProjects,
} from "@/lib/contentService";
import type { AchievementItem, ProjectCategory } from "@hodos/shared";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Software",
  "AI",
  "Other",
];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Curated portrait-friendly high-res photography per achievement */
const ACHIEVEMENT_MEDIA: Record<string, ReadingScene[]> = {
  "ach-1": [
    {
      src: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=85",
      alt: "Winning student team presenting prototype on hackathon stage",
    },
    {
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=900&q=85",
      alt: "Team celebrating prototype milestone during innovation sprint",
    },
    {
      src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=85",
      alt: "Mentors evaluating technical architecture at demo table",
    },
  ],
  "ach-2": [
    {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85",
      alt: "HODOS LAB collaborating with Bridge Hub industry mentors",
    },
    {
      src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=85",
      alt: "Modern workspace inside innovation hub",
    },
    {
      src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=85",
      alt: "Kickoff session with student engineering leads",
    },
  ],
  "ach-3": [
    {
      src: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=85",
      alt: "Inaugural HODOS LAB Demo Day showcase audience",
    },
    {
      src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=85",
      alt: "Student teams preparing live product demos",
    },
    {
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=85",
      alt: "Live prototype walkthrough with faculty and reviewers",
    },
  ],
  "ach-4": [
    {
      src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=900&q=85",
      alt: "Applied AI hackathon architecture planning session",
    },
    {
      src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=900&q=85",
      alt: "AI evaluation prototype running live on screen",
    },
    {
      src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=85",
      alt: "Code implementation during regional AI track",
    },
  ],
};

/** Optional reference links for each achievement card */
const ACHIEVEMENT_LINKS: Record<string, string> = {
  "ach-1": "https://www.linkedin.com/in/bandarbawazir/",
  "ach-2": "https://bridgehub.my/",
  "ach-3": "https://github.com/bandarbwz/hodos-lab",
  "ach-4": "https://github.com/bandarbwz/hodos-lab",
};

function buildAchievementStats(item: AchievementItem): ReadingStat[] {
  return [
    { value: item.dateLabel.split(" ")[0].slice(0, 3) + " " + (item.dateLabel.split(" ")[1] ?? ""), label: "Date" },
    { value: item.badgeLabel === "Featured Milestone" ? "Featured" : (item.badgeLabel ?? "Award"), label: "Type" },
  ];
}

export default function OurWorkPage() {
  const [activeFilter, setActiveFilter] = useState<"All" | ProjectCategory>(
    "All",
  );

  const achievements = getPublicAchievements();
  const projects = getPublicProjects();
  const filteredProjects = projects.filter((project) =>
    activeFilter === "All" ? true : project.category === activeFilter,
  );

  const openAchievementLink = (id: string) => {
    const url = ACHIEVEMENT_LINKS[id];
    if (url && typeof window !== "undefined") {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div
      data-light-nav-surface="true"
      className="relative min-h-svh overflow-x-clip bg-[#F5F0E7]"
    >
      {/* Seamless Full-Page Equilateral Triangle Backdrop (matching /about & /workshops) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AboutTriangleBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,231,0.52)_0%,rgba(245,240,231,0.12)_65%,transparent_100%)]" />
      </div>

      {/* 1. ACHIEVEMENTS FIRST — Tall Vertical Portrait ReadingMorphCards */}
      <section className="relative z-10 mx-auto max-w-[1320px] px-5 pt-32 pb-20 sm:px-8 sm:pt-36 sm:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_CALM }}
          className="text-center"
        >
          <h1 className="font-display text-[clamp(2.2rem,5.2vw,4.25rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em]">
            <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.22em]">
              <span className="text-[#4B0118]">
                <SplitRollWord word="HODOS" />
              </span>
              <span className="text-[#D56630]">
                <SplitRollWord word="ACHIEVEMENTS" />
              </span>
            </span>
          </h1>
        </motion.div>

        {/* Left-to-Right Tall Portrait Achievement Cards (matching reference card height/ratio) */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: EASE_CALM,
              }}
              className="flex justify-center"
            >
              <ReadingMorphCard
                title={item.title}
                author={`${item.badgeLabel ?? "Milestone"} · ${item.dateLabel}`}
                synopsis={item.summary}
                stats={buildAchievementStats(item)}
                scenes={ACHIEVEMENT_MEDIA[item.id] ?? ACHIEVEMENT_MEDIA["ach-1"]}
                resumeLabel="View Link"
                width="100%"
                height="440px"
                fontHref={null}
                onResume={() => openAchievementLink(item.id)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      {/* 2. PROJECTS SECOND — Unified Theme + Rounded Filter Pills */}
      <section className="relative z-10 border-t border-[#4B0118]/10 bg-[#FBF7EF]/55 py-20 backdrop-blur-[2px] sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row sm:items-end">
            <div className="text-center sm:text-left">
              <h2 className="font-display text-[clamp(2rem,4vw,3.2rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em]">
                <span className="group/heading inline-flex flex-wrap gap-x-[0.22em]">
                  <span className="text-[#4B0118]">
                    <SplitRollWord word="OUR" />
                  </span>
                  <span className="text-[#D56630]">
                    <SplitRollWord word="PROJECTS" />
                  </span>
                </span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter projects"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#4B0118]/12 bg-[#FBF7EF]/90 p-1.5 shadow-[0_8px_28px_-14px_rgba(75,1,24,0.16)] backdrop-blur-md"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(filter)}
                    className={`relative cursor-pointer rounded-full px-5 py-2 font-heading text-xs font-bold uppercase tracking-[0.06em] transition-colors duration-300 ${
                      isActive
                        ? "text-[#FEE7D1]"
                        : "text-[#4B0118]/72 hover:text-[#4B0118]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="our-work-project-tab"
                        transition={{
                          type: "spring",
                          stiffness: 340,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#4B0118]"
                      />
                    )}
                    <span className="relative z-10">{filter}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeFilter}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.42, ease: EASE_CALM }}
              className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
