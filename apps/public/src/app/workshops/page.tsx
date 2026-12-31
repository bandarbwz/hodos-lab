/**
 * @file apps/public/src/app/workshops/page.tsx
 * @description
 * Public Workshops Page (`/workshops`), styled seamlessly to match `/about`:
 *   - Full-page Warm Ivory (`#F5F0E7`) + `AboutTriangleBackdrop` equilateral lattice
 *   - Centered `SplitRollWord` display heading (`HODOS WORKSHOPS`)
 *   - Rounded `layoutId` pill tab switcher (`All` · `Upcoming` · `Previous`)
 *   - HODOS-themed `ReadingMorphCard` grid with critically-damped spring morph,
 *     inset multi-scene photo carousel, dual-ink clipping, and smooth tab glides.
 *   - Training Activities section intentionally removed per product direction.
 */
"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AboutTriangleBackdrop } from "@/components/sections/about/AboutShowcaseSection";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import {
  ReadingMorphCard,
  type ReadingScene,
  type ReadingStat,
} from "@/components/ui/reading-morph-card";
import { usePageTransition } from "@/components/layout/TransitionProvider";
import { getPublicWorkshops } from "@/lib/contentService";
import type { WorkshopItem } from "@hodos/shared";

const TABS = ["All", "Upcoming", "Past"] as const;
type Tab = (typeof TABS)[number];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Curated high-res Unsplash workshop scene sets per workshop ID */
const WORKSHOP_MEDIA: Record<string, ReadingScene[]> = {
  "ws-1": [
    {
      src: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=85",
      alt: "Students collaborating in a full-stack sprint workshop",
    },
    {
      src: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
      alt: "Engineering team reviewing architecture diagrams around laptops",
    },
    {
      src: "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
      alt: "Mentors coaching student builders during live coding session",
    },
  ],
  "ws-2": [
    {
      src: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&w=1200&q=85",
      alt: "Applied AI systems workshop interface and code screen",
    },
    {
      src: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=1200&q=85",
      alt: "Team mapping AI agent workflows on studio board",
    },
    {
      src: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1200&q=85",
      alt: "Modern innovation studio setup for AI prototyping lab",
    },
  ],
  "ws-3": [
    {
      src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1200&q=85",
      alt: "Clean code review and Git workflow session on screen",
    },
    {
      src: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=1200&q=85",
      alt: "Student developer working through deployment checklist",
    },
    {
      src: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85",
      alt: "Collaborative engineering cohort at laptops",
    },
  ],
  "ws-4": [
    {
      src: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
      alt: "Design systems component exploration in studio",
    },
    {
      src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1200&q=85",
      alt: "UI/UX handoff session between designers and engineers",
    },
    {
      src: "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
      alt: "Workshop group presenting design system prototypes",
    },
  ],
};

const WORKSHOP_META: Record<
  string,
  { duration: string; level: string; seats: string; format: string }
> = {
  "ws-1": { duration: "3 hrs", level: "All Levels", seats: "32 Seats", format: "Hands-On" },
  "ws-2": { duration: "2.5 hrs", level: "Applied AI", seats: "28 Seats", format: "Lab Sprint" },
  "ws-3": { duration: "2 hrs", level: "Foundations", seats: "40 Done", format: "Recap" },
  "ws-4": { duration: "2.5 hrs", level: "UI / UX", seats: "35 Done", format: "Studio" },
};

function buildStats(ws: WorkshopItem): ReadingStat[] {
  const meta = WORKSHOP_META[ws.id] ?? {
    duration: "2 hrs",
    level: "Practical",
    seats: "Open",
    format: "In-Person",
  };
  return [
    { value: ws.dateLabel.replace(" 2027", "").replace(" 2026", ""), label: "Date" },
    { value: meta.duration, label: "Duration" },
    { value: meta.level, label: "Track" },
    { value: meta.seats, label: meta.format, restOnly: true },
  ];
}

export default function WorkshopsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const { navigateWithTransition } = usePageTransition();
  const workshops = getPublicWorkshops();

  const filtered = workshops.filter((ws) => {
    if (activeTab === "All") return true;
    return ws.timing === activeTab.toLowerCase();
  });

  return (
    <div
      data-light-nav-surface="true"
      className="relative min-h-svh overflow-x-clip bg-[#F5F0E7]"
    >
      {/* Exact /about Seamless Full-Page Equilateral Triangle Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AboutTriangleBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,231,0.52)_0%,rgba(245,240,231,0.12)_65%,transparent_100%)]" />
      </div>

      {/* Main Content */}
      <section className="relative z-10 mx-auto max-w-6xl px-5 pt-32 pb-24 sm:px-8 sm:pt-36 sm:pb-28">
        {/* Centered Header (matching /about style) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: EASE_CALM }}
          className="text-center"
        >
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#4B0118]/65">
            Cyberjaya · Hands-On Sessions
          </p>

          <h1 className="mt-3 font-display text-[clamp(2.2rem,5.2vw,4.25rem)] font-extrabold uppercase leading-[0.98] tracking-[-0.03em]">
            <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.22em]">
              <span className="text-[#4B0118]">
                <SplitRollWord word="HODOS" />
              </span>
              <span className="text-[#D56630]">
                <SplitRollWord word="WORKSHOPS" />
              </span>
            </span>
          </h1>
        </motion.div>

        {/* Centered Pill Tab Switcher (exact /about layoutId style) */}
        <div className="mt-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Filter workshops"
            className="inline-flex items-center gap-1 rounded-full border border-[#4B0118]/12 bg-[#FBF7EF]/85 p-1.5 shadow-[0_8px_28px_-14px_rgba(75,1,24,0.18)] backdrop-blur-md"
          >
            {TABS.map((tab) => {
              const isActive = activeTab === tab;
              const label = tab === "Past" ? "Previous" : tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveTab(tab)}
                  className={`relative cursor-pointer rounded-full px-5 py-2 font-heading text-xs font-bold uppercase tracking-[0.06em] transition-colors duration-300 sm:px-6 ${
                    isActive
                      ? "text-[#FEE7D1]"
                      : "text-[#4B0118]/72 hover:text-[#4B0118]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="workshops-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#4B0118]"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ReadingMorphCard Grid */}
        <div className="mt-12 sm:mt-14">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45, ease: EASE_CALM }}
              className="mx-auto grid max-w-[1000px] grid-cols-1 gap-8 md:grid-cols-2"
            >
              {filtered.map((ws) => {
                const actionLabel =
                  ws.status === "coming_soon"
                    ? "Notify Me"
                    : ws.timing === "upcoming"
                      ? "Register"
                      : "Join Next";

                return (
                  <div key={ws.id} className="flex justify-center">
                    <ReadingMorphCard
                      title={ws.title}
                      author={`${ws.location} · ${ws.timing === "past" ? "Previous" : "Upcoming"}`}
                      synopsis={ws.summary}
                      stats={buildStats(ws)}
                      scenes={WORKSHOP_MEDIA[ws.id] ?? WORKSHOP_MEDIA["ws-1"]}
                      resumeLabel={actionLabel}
                      width="100%"
                      height="510px"
                      fontHref={null}
                      onResume={() =>
                        navigateWithTransition("/get-involved", "GET INVOLVED")
                      }
                    />
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
