/**
 * @file apps/public/src/app/our-work/page.tsx
 * @description
 * Public Our Work Page (`/our-work`), styled seamlessly to match `/about` & `/workshops`:
 *   - Full-page Warm Ivory (`#F5F0E7`) + `AboutTriangleBackdrop` equilateral lattice
 *   - Order:
 *       1. **Achievements** FIRST — tall vertical portrait `ReadingMorphCard`
 *          grid (`440px` tall, left-to-right `lg:grid-cols-4`).
 *       2. **Projects** SECOND — NO category filter tabs; tall vertical portrait
 *          cards (`440px`) displaying `GitHub`, `LinkedIn`, and `Site`. Clicking
 *          a project card opens an animated detail modal with project overview,
 *          project-level `GitHub` / `Site` links, and team members showing
 *          thumbnail photo + name + role + personal `LinkedIn` (no bio text).
 */
"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ExternalLink, Github, Globe, Linkedin, X } from "lucide-react";
import { AboutTriangleBackdrop } from "@/components/sections/about/AboutShowcaseSection";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import {
  ReadingMorphCard,
  type ReadingScene,
  type ReadingStat,
} from "@/components/ui/reading-morph-card";
import {
  getPublicAchievements,
  getPublicProjects,
} from "@/lib/contentService";
import type { AchievementItem, ProjectItem } from "@hodos/shared";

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

/** Curated cover visuals for tall vertical project cards */
const PROJECT_COVERS: Record<string, string> = {
  "pr-1":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85",
  "pr-2":
    "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=85",
  "pr-3":
    "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=85",
};

function buildAchievementStats(item: AchievementItem): ReadingStat[] {
  return [
    {
      value:
        item.dateLabel.split(" ")[0].slice(0, 3) +
        " " +
        (item.dateLabel.split(" ")[1] ?? ""),
      label: "Date",
    },
    {
      value:
        item.badgeLabel === "Featured Milestone"
          ? "Featured"
          : (item.badgeLabel ?? "Award"),
      label: "Type",
    },
  ];
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4B0118]/72 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.35, ease: EASE_CALM }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-2xl overflow-y-auto rounded-[1.75rem] border border-[#4B0118]/12 bg-[#FBF7EF] shadow-[0_32px_80px_-20px_rgba(0,0,0,0.5)]"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#4B0118]/75 text-[#FEE7D1] backdrop-blur-md transition-colors hover:bg-[#D56630]"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Cover Banner */}
            <div className="relative h-52 w-full overflow-hidden bg-[#4B0118] sm:h-64">
              <img
                src={
                  project.coverImage ??
                  PROJECT_COVERS[project.id] ??
                  PROJECT_COVERS["pr-1"]
                }
                alt={project.title}
                className="size-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4B0118]/90 via-[#4B0118]/25 to-transparent" />
              <div className="absolute right-6 bottom-5 left-6">
                <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                  {project.category}
                </p>
                <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#FEE7D1] sm:text-3xl">
                  {project.title}
                </h2>
              </div>
            </div>

            {/* Body: Brief Info + Project Links + Team (thumbnail + name + role + personal LinkedIn) */}
            <div className="p-6 sm:p-8">
              <p className="font-body text-sm leading-relaxed text-[#5A4746] sm:text-base">
                {project.summary}
              </p>

              {/* Project-level GitHub & Site Links */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4B0118] px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#FEE7D1] transition-colors hover:bg-[#D56630]"
                  >
                    <Github className="h-4 w-4" />
                    GitHub
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#4B0118]/20 bg-[#F5F0E7] px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.06em] text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
                  >
                    <Globe className="h-4 w-4" />
                    Site
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              {/* Project Team: Thumbnail + Name + What they did (Role) + Personal LinkedIn (NO description) */}
              <div className="mt-8 border-t border-[#4B0118]/12 pt-6">
                <h3 className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#4B0118]/65">
                  Project Team
                </h3>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {project.builders.map((builder) => {
                    const initials = builder.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2);

                    return (
                      <div
                        key={builder.id}
                        className="flex items-center gap-3.5 rounded-2xl border border-[#4B0118]/10 bg-[#F5F0E7] p-3.5"
                      >
                        {builder.avatarUrl ? (
                          <img
                            src={builder.avatarUrl}
                            alt={builder.name}
                            className="h-12 w-12 shrink-0 rounded-full object-cover object-top"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#4B0118] font-display text-sm font-bold text-[#FEE7D1]">
                            {initials}
                          </div>
                        )}

                        <div className="min-w-0 flex-1">
                          <p className="truncate font-display text-sm font-bold text-[#4B0118]">
                            {builder.name}
                          </p>
                          <p className="truncate font-body text-xs font-medium text-[#D56630]">
                            {builder.role}
                          </p>
                        </div>

                        {builder.linkedinUrl && (
                          <a
                            href={builder.linkedinUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${builder.name} LinkedIn`}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#4B0118]/20 text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
                          >
                            <Linkedin className="h-4 w-4" />
                          </a>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function OurWorkPage() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  const achievements = getPublicAchievements();
  const projects = getPublicProjects();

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
      {/* Seamless Full-Page Equilateral Triangle Backdrop */}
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

      {/* 2. PROJECTS SECOND — Tall Vertical Cards, NO Filter Tabs, Click Opens Detail Modal */}
      <section className="relative z-10 border-t border-[#4B0118]/10 bg-[#FBF7EF]/55 py-20 backdrop-blur-[2px] sm:py-24">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="text-center">
            <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em]">
              <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.22em]">
                <span className="text-[#4B0118]">
                  <SplitRollWord word="OUR" />
                </span>
                <span className="text-[#D56630]">
                  <SplitRollWord word="PROJECTS" />
                </span>
              </span>
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {projects.map((project, idx) => (
              <motion.article
                key={project.id}
                role="button"
                tabIndex={0}
                onClick={() => setSelectedProject(project)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedProject(project);
                  }
                }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.07,
                  ease: EASE_CALM,
                }}
                className="group relative flex h-[440px] cursor-pointer flex-col justify-end overflow-hidden rounded-[1.5rem] bg-[#4B0118] p-6 ring-1 ring-inset ring-[#FEE7D1]/16 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 [clip-path:inset(0_round_1.5rem)] [transform:translateZ(0)]"
              >
                <img
                  src={
                    project.coverImage ??
                    PROJECT_COVERS[project.id] ??
                    PROJECT_COVERS["pr-1"]
                  }
                  alt={project.title}
                  className="pointer-events-none absolute inset-0 size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4B0118]/94 via-[#4B0118]/36 to-transparent"
                />

                <div className="relative z-10">
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                    {project.category}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#FEE7D1]">
                    {project.title}
                  </h3>

                  {/* 3 Circular Links: GitHub (repo), LinkedIn (lead), Site (live URL) */}
                  <div
                    className="mt-4 flex items-center gap-2"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} GitHub`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FEE7D1]/35 bg-[#4B0118]/45 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                      >
                        <Github className="h-4 w-4" />
                      </a>
                    )}
                    {project.linkedinUrl && (
                      <a
                        href={project.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} LinkedIn`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FEE7D1]/35 bg-[#4B0118]/45 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                      >
                        <Linkedin className="h-4 w-4" />
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${project.title} Site`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FEE7D1]/35 bg-[#4B0118]/45 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                      >
                        <Globe className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
