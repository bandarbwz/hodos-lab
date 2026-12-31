/**
 * @file apps/public/src/app/our-work/page.tsx
 * @description
 * Public Our Work Page (`/our-work`), styled seamlessly with `/about` & `/workshops`:
 *   - Full-page Warm Ivory (`#F5F0E7`) + `AboutTriangleBackdrop` equilateral lattice
 *     showing continuously behind BOTH sections with generous breathing space.
 *   - Order:
 *       1. **HODOS ACHIEVEMENTS** FIRST — tall vertical portrait `ReadingMorphCard`
 *          grid (`440px` tall, `lg:grid-cols-4`).
 *       2. **OUR PROJECTS** SECOND — matching heading size & seamless backdrop,
 *          NO filter tabs, tall vertical cards (`440px`) displaying `GitHub`,
 *          `LinkedIn`, and `Site`. Clicking opens a silky animated detail modal
 *          with a multi-image carousel, crisp rounded edges, project `GitHub`/`Site`
 *          links, and team members showing thumbnail + name + role + personal
 *          `LinkedIn` and `Portfolio` links (no bio text).
 */
"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Github,
  Globe,
  Linkedin,
  X,
} from "lucide-react";
import { AboutTriangleBackdrop } from "@/components/sections/about/AboutShowcaseSection";
import { AboutPrefooterSection } from "@/components/sections/about/AboutPrefooterSection";
import { HeroTriangleGrid } from "@/components/brand/HeroTriangleGrid";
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

/** Multi-image galleries per project (card cover uses index 0; modal exposes full carousel) */
const PROJECT_GALLERIES: Record<string, ReadingScene[]> = {
  "pr-1": [
    {
      src: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=85",
      alt: "SkillProof Portfolio Engine dashboard overview",
    },
    {
      src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85",
      alt: "SkillProof analytics and verified milestones view",
    },
    {
      src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1200&q=85",
      alt: "SkillProof source architecture and code view",
    },
  ],
  "pr-2": [
    {
      src: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
      alt: "BriefSense AI Reviewer conceptual hero visual",
    },
    {
      src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=85",
      alt: "BriefSense evaluation prompt pipeline interface",
    },
    {
      src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=85",
      alt: "BriefSense rubric mapping board session",
    },
  ],
  "pr-3": [
    {
      src: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85",
      alt: "LabPulse Space Monitor hardware sensor board",
    },
    {
      src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85",
      alt: "LabPulse monitored studio workspace",
    },
    {
      src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
      alt: "LabPulse occupancy insights during lab session",
    },
  ],
};

/** Structured case-study details per project: Introduction, Problem & Solution */
const PROJECT_DETAILS: Record<
  string,
  { intro: string; problem: string; solution: string }
> = {
  "pr-1": {
    intro:
      "SkillProof turns every completed HODOS LAB sprint and mentor review into a structured, verifiable engineering portfolio ready to share with employers.",
    problem:
      "Students graduate with scattered coursework repositories and hackathon slides, making it hard for recruiters to verify real engineering ownership and execution.",
    solution:
      "A unified verification engine that links shipped prototypes, mentor rubrics, and team roles into clean, shareable portfolio pages backed by real build artifacts.",
  },
  "pr-2": {
    intro:
      "BriefSense assists student teams in scoping real industry briefs and checking technical progress against structured engineering rubrics.",
    problem:
      "Early student teams often misjudge project scope, miss edge cases, or spend weeks building features disconnected from actual brief requirements.",
    solution:
      "An AI-assisted review workflow that breaks briefs into actionable milestones, highlights technical gaps early, and keeps mentor feedback focused on high-impact decisions.",
  },
  "pr-3": {
    intro:
      "LabPulse tracks workspace occupancy, workshop check-ins, and room utilization across campus innovation spaces in real time.",
    problem:
      "Organizers lack clear visibility into peak study hours and workshop attendance, leading to overcrowded sprints or underused studio rooms.",
    solution:
      "A lightweight sensor and dashboard toolkit that visualizes live room usage, streamlines workshop check-ins, and helps lab leads schedule sessions smarter.",
  },
};

function buildProjectStats(project: ProjectItem): ReadingStat[] {
  return [
    { value: project.category, label: "Category" },
    {
      value: `${project.builders.length} ${project.builders.length === 1 ? "Builder" : "Builders"}`,
      label: "Team",
    },
    {
      value: project.status === "coming_soon" ? "Soon" : "Live",
      label: "Status",
    },
  ];
}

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
  const [slideIdx, setSlideIdx] = useState(0);
  const [slideDir, setSlideDir] = useState<1 | -1>(1);

  useEffect(() => {
    setSlideIdx(0);
    setSlideDir(1);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  const gallery = project
    ? (PROJECT_GALLERIES[project.id] ??
      (project.coverImage
        ? [{ src: project.coverImage, alt: project.title }]
        : PROJECT_GALLERIES["pr-1"]))
    : [];

  const goSlide = (delta: -1 | 1) => {
    if (gallery.length <= 1) return;
    setSlideDir(delta);
    setSlideIdx((prev) => (prev + delta + gallery.length) % gallery.length);
  };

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
          transition={{ duration: 0.28, ease: EASE_CALM }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#4B0118]/74 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 26 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 18 }}
            transition={{ duration: 0.44, ease: EASE_CALM }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-2xl overflow-hidden rounded-[1.75rem] bg-[#FBF7EF] shadow-[0_36px_90px_-24px_rgba(0,0,0,0.58)] ring-1 ring-inset ring-[#4B0118]/10 [clip-path:inset(0_round_1.75rem)] [transform:translateZ(0)]"
          >
            <div className="max-h-[90svh] overflow-y-auto">
              {/* Close Button */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-4 right-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#4B0118]/78 text-[#FEE7D1] backdrop-blur-md transition-colors hover:bg-[#D56630]"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Multi-Image Smooth Carousel */}
              <div className="relative h-60 w-full overflow-hidden bg-[#4B0118] sm:h-72">
                <AnimatePresence mode="popLayout" initial={false}>
                  {gallery[slideIdx] && (
                    <motion.img
                      key={gallery[slideIdx].src}
                      src={gallery[slideIdx].src}
                      alt={gallery[slideIdx].alt}
                      initial={{ opacity: 0, x: slideDir * 44, scale: 1.03 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: slideDir * -32 }}
                      transition={{ duration: 0.46, ease: EASE_CALM }}
                      className="absolute inset-0 size-full object-cover"
                    />
                  )}
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4B0118]/92 via-[#4B0118]/24 to-transparent" />

                {/* Carousel Controls */}
                {gallery.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => goSlide(-1)}
                      aria-label="Previous project image"
                      className="absolute top-1/2 left-4 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/35 bg-[#4B0118]/55 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => goSlide(1)}
                      aria-label="Next project image"
                      className="absolute top-1/2 right-4 z-20 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/35 bg-[#4B0118]/55 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>

                    <div className="absolute right-6 bottom-5 z-20 flex items-center gap-1.5">
                      {gallery.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          onClick={() => {
                            setSlideDir(i >= slideIdx ? 1 : -1);
                            setSlideIdx(i);
                          }}
                          aria-label={`Show image ${i + 1}`}
                          className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                            i === slideIdx
                              ? "w-5 bg-[#FEE7D1]"
                              : "w-2 bg-[#FEE7D1]/45 hover:bg-[#FEE7D1]/75"
                          }`}
                        />
                      ))}
                    </div>
                  </>
                )}

                <div className="absolute right-20 bottom-5 left-6 z-20">
                  <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                    {project.category}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-extrabold tracking-[-0.02em] text-[#FEE7D1] sm:text-3xl">
                    {project.title}
                  </h2>
                </div>
              </div>

              {/* Body: 3 Core Sections (Introduction, Problem, Solution) + Project Links + Team */}
              <div className="p-6 sm:p-8">
                {(() => {
                  const detail = PROJECT_DETAILS[project.id] ?? {
                    intro: project.summary,
                    problem:
                      "Student teams needed a practical, real-world way to bridge classroom concepts with production-ready execution.",
                    solution:
                      "Delivered a focused, mentor-reviewed prototype built iteratively with modern engineering standards.",
                  };
                  return (
                    <div className="space-y-4">
                      <div>
                        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                          Introduction
                        </p>
                        <p className="mt-1.5 font-body text-sm leading-relaxed text-[#5A4746] sm:text-[15px]">
                          {detail.intro}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-2xl border border-[#4B0118]/10 bg-[#F5F0E7] p-4">
                          <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#4B0118]">
                            Problem
                          </p>
                          <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5A4746] sm:text-[13px]">
                            {detail.problem}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-[#D56630]/20 bg-[#D56630]/8 p-4">
                          <p className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                            Solution
                          </p>
                          <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5A4746] sm:text-[13px]">
                            {detail.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })()}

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

                {/* Project Team: Thumbnail + Name + Role + LinkedIn + Portfolio (NO description) */}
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

                          <div className="flex shrink-0 items-center gap-1.5">
                            {builder.linkedinUrl ? (
                              <a
                                href={builder.linkedinUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${builder.name} LinkedIn`}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4B0118]/20 text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
                              >
                                <Linkedin className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span
                                aria-label={`${builder.name} LinkedIn (coming soon)`}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4B0118]/15 text-[#4B0118] opacity-40"
                              >
                                <Linkedin className="h-3.5 w-3.5" />
                              </span>
                            )}

                            {builder.portfolioUrl ? (
                              <a
                                href={builder.portfolioUrl}
                                target="_blank"
                                rel="noreferrer"
                                aria-label={`${builder.name} Portfolio`}
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4B0118]/20 text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
                              >
                                <Globe className="h-3.5 w-3.5" />
                              </a>
                            ) : (
                              <span
                                aria-label={`${builder.name} Portfolio (coming soon)`}
                                title="Portfolio coming soon"
                                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#4B0118]/15 text-[#4B0118] opacity-40"
                              >
                                <Globe className="h-3.5 w-3.5" />
                              </span>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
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
  const [achPage, setAchPage] = useState(0);
  const [projPage, setProjPage] = useState(0);
  const topWrapRef = useRef<HTMLDivElement>(null);
  const projectsRef = useRef<HTMLElement>(null);

  const achievements = getPublicAchievements();
  const projects = getPublicProjects();

  // Auto-pagination logic: show prev/next arrows automatically once items exceed 4 (achievements) / 3 (projects)
  const ACH_PER_PAGE = 4;
  const PROJ_PER_PAGE = 3;
  const achTotalPages = Math.max(1, Math.ceil(achievements.length / ACH_PER_PAGE));
  const projTotalPages = Math.max(1, Math.ceil(projects.length / PROJ_PER_PAGE));
  const visibleAchievements = achievements.slice(
    achPage * ACH_PER_PAGE,
    (achPage + 1) * ACH_PER_PAGE,
  );
  const visibleProjects = projects.slice(
    projPage * PROJ_PER_PAGE,
    (projPage + 1) * PROJ_PER_PAGE,
  );

  // Track Sheet 2 rising over Sheet 1 so sticky Achievements truly recedes (scale, fade, round)
  const { scrollYProgress: topProgress } = useScroll({
    target: projectsRef,
    offset: ["start end", "start 12%"],
  });
  const smoothTop = useSpring(topProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });
  const heroScale = useTransform(smoothTop, [0, 1], [1, 0.92]);
  const heroOpacity = useTransform(smoothTop, [0, 0.72, 1], [1, 0.72, 0.12]);
  const heroRadius = useTransform(smoothTop, [0, 0.7], ["0rem", "3rem"]);

  // Exact /about rounded Deep Burgundy sheet morph on Sheet 2 (Projects)
  const { scrollYProgress: spanProgress } = useScroll({
    target: projectsRef,
    offset: ["start end", "end start"],
  });
  const smoothSpan = useSpring(spanProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.45,
  });
  const outerScale = useTransform(
    smoothSpan,
    [0, 0.25, 0.75, 1],
    [0.955, 1, 1, 0.975],
  );
  const outerRadius = useTransform(
    smoothSpan,
    [0, 0.25, 0.72, 1],
    ["3.5rem", "0rem", "0rem", "4.5rem"],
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
      {/* Seamless Full-Page Equilateral Triangle Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AboutTriangleBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,231,0.52)_0%,rgba(245,240,231,0.12)_65%,transparent_100%)]" />
      </div>

      {/* Page-over-Page Pair (exact /about scroll transition!) */}
      <div className="relative">
        {/* Sheet 1: Sticky Achievements Showcase (recedes smoothly beneath Sheet 2) */}
        <div ref={topWrapRef} className="relative z-10 lg:sticky lg:top-0">
          <motion.div
            style={{
              scale: heroScale,
              opacity: heroOpacity,
              borderRadius: heroRadius,
            }}
            className="origin-top overflow-hidden will-change-transform"
          >
            <section className="mx-auto max-w-[1320px] px-5 pt-32 pb-20 sm:px-8 sm:pt-36 sm:pb-24">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, ease: EASE_CALM }}
                className="text-center"
              >
                <h1 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em]">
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
                {visibleAchievements.map((item, idx) => (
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

              {/* Pagination Arrows — appear automatically when Achievements > 4 */}
              {achTotalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous achievements"
                    onClick={() =>
                      setAchPage((p) => (p - 1 + achTotalPages) % achTotalPages)
                    }
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#4B0118]/20 bg-[#FBF7EF] text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-heading text-xs font-bold tabular-nums text-[#4B0118]/70">
                    {achPage + 1} / {achTotalPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Next achievements"
                    onClick={() => setAchPage((p) => (p + 1) % achTotalPages)}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#4B0118]/20 bg-[#FBF7EF] text-[#4B0118] transition-colors hover:border-[#D56630] hover:bg-[#D56630] hover:text-[#FEE7D1]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </section>
          </motion.div>
        </div>

        {/* Sheet 2: Deep Burgundy OUR PROJECTS Sheet (exact /about colors + page-over-page rise) */}
        <section
          ref={projectsRef}
          className="relative z-30 scroll-mt-12 overflow-x-clip bg-transparent pt-10 pb-0 sm:pt-14 sm:pb-0"
        >
          <motion.div
            data-dark-nav-surface="true"
            style={{ scale: outerScale, borderRadius: outerRadius }}
            className="relative overflow-hidden bg-[#4B0118] pt-20 pb-24 shadow-[0_-28px_70px_-28px_rgba(75,1,24,0.45)] will-change-transform sm:pt-24 sm:pb-28"
          >
            {/* Exact /about & Home Hero Deep Burgundy Triangle Lattice */}
            <HeroTriangleGrid interactive={false} />

            <div className="relative z-10 mx-auto max-w-[1260px] px-5 sm:px-8">
              <div className="text-center">
                <h2 className="font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold uppercase leading-[1] tracking-[-0.03em]">
                  <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.22em]">
                    <span className="text-[#FEE7D1]">
                      <SplitRollWord word="OUR" />
                    </span>
                    <span className="text-[#D56630]">
                      <SplitRollWord word="PROJECTS" />
                    </span>
                  </span>
                </h2>
              </div>

              {/* Landscape ReadingMorphCards with View More button opening full Intro/Problem/Solution modal */}
              <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {visibleProjects.map((project, idx) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.55,
                      delay: idx * 0.07,
                      ease: EASE_CALM,
                    }}
                    className="flex justify-center"
                  >
                    <ReadingMorphCard
                      title={project.title}
                      author={`${project.category} · ${project.status === "coming_soon" ? "Coming Soon" : "Published"}`}
                      synopsis={project.summary}
                      stats={buildProjectStats(project)}
                      scenes={
                        PROJECT_GALLERIES[project.id] ??
                        PROJECT_GALLERIES["pr-1"]
                      }
                      resumeLabel="View More"
                      width="100%"
                      height="324px"
                      fontHref={null}
                      onResume={() => setSelectedProject(project)}
                    />
                  </motion.div>
                ))}
              </div>

              {/* Pagination Arrows — appear automatically when Projects > 3 */}
              {projTotalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-3">
                  <button
                    type="button"
                    aria-label="Previous projects"
                    onClick={() =>
                      setProjPage(
                        (p) => (p - 1 + projTotalPages) % projTotalPages,
                      )
                    }
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/25 bg-[#FEE7D1]/8 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="font-heading text-xs font-bold tabular-nums text-[#FEE7D1]/78">
                    {projPage + 1} / {projTotalPages}
                  </span>
                  <button
                    type="button"
                    aria-label="Next projects"
                    onClick={() =>
                      setProjPage((p) => (p + 1) % projTotalPages)
                    }
                    className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#FEE7D1]/25 bg-[#FEE7D1]/8 text-[#FEE7D1] backdrop-blur-md transition-colors hover:border-[#D56630] hover:bg-[#D56630]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </section>
      </div>

      {/* Prefooter Character Drop Stage — START A PROJECT */}
      <AboutPrefooterSection
        ctaLabel="START A PROJECT"
        ctaHref="/get-involved"
        ctaPageTitle="GET INVOLVED"
      />

      {/* Project Detail Modal with Multi-Image Carousel */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
