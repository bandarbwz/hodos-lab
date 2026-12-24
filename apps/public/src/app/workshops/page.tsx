/**
 * @file apps/public/src/app/workshops/page.tsx
 * @description
 * Public Workshops Page (`/workshops`).
 * Gathers all learning & training activities in one place:
 *   - Upcoming Workshops & Previous Workshops (`All`, `Upcoming`, `Past` tabs)
 *   - Training Activities & Workshop Details (date, venue, summary, status)
 */
"use client";

import React, { useState } from "react";
import { Calendar, Layers, MapPin } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { StatusBadge } from "@/components/shared/StatusBadge";
import { getPublicWorkshops } from "@/lib/contentService";

const TABS = ["All", "Upcoming", "Past"] as const;
type Tab = (typeof TABS)[number];

const TRAINING_ACTIVITIES = [
  {
    title: "Technical Sprints",
    detail:
      "Focused 2–3 hour build sessions taking students from problem framing to working code.",
  },
  {
    title: "Code & Architecture Reviews",
    detail:
      "Guided walkthroughs on Git workflows, clean code structure, and deployment readiness.",
  },
  {
    title: "Design-to-Engineering Handoff",
    detail:
      "Practical collaboration between UI/UX designers and frontend engineers on live components.",
  },
];

export default function WorkshopsPage() {
  const [activeTab, setActiveTab] = useState<Tab>("All");
  const workshops = getPublicWorkshops();

  const filtered = workshops.filter((ws) => {
    if (activeTab === "All") return true;
    return ws.timing === activeTab.toLowerCase();
  });

  return (
    <div>
      <PageHero
        eyebrow="Workshops & Training"
        title="Hands-On Technical Sessions"
        subtitle="Explore upcoming workshops, past engineering sessions, and practical training activities across HODOS LAB."
      />

      {/* Upcoming & Previous Workshops */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  activeTab === tab
                    ? "bg-burgundy text-ivory"
                    : "border border-burgundy/15 bg-cream text-charcoal hover:border-burgundy/40"
                }`}
              >
                {tab === "Past" ? "Previous" : tab}
              </button>
            ))}
          </div>
          <p className="text-xs font-medium uppercase tracking-wider text-muted">
            Showing {filtered.length}{" "}
            {filtered.length === 1 ? "Workshop" : "Workshops"}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ws) => (
            <article
              key={ws.id}
              className="flex flex-col rounded-2xl border border-burgundy/12 bg-cream p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-burgundy/8 px-3 py-1 text-xs font-semibold capitalize text-burgundy">
                  {ws.timing === "past" ? "Previous" : "Upcoming"}
                </span>
                <StatusBadge status={ws.status} />
              </div>
              <h2 className="mt-4 text-xl font-bold text-charcoal">
                {ws.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {ws.summary}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-burgundy/10 pt-4 text-xs text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-copper" />
                  {ws.dateLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-copper" />
                  {ws.location}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Training Activities */}
      <section className="border-t border-burgundy/10 bg-cream/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            <Layers className="h-4 w-4" />
            Training Activities
          </div>
          <h2 className="mt-2 text-3xl font-bold text-burgundy">
            How We Run Lab Training
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {TRAINING_ACTIVITIES.map((act) => (
              <div
                key={act.title}
                className="rounded-2xl border border-burgundy/12 bg-cream p-6"
              >
                <h3 className="text-lg font-bold text-charcoal">{act.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {act.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
