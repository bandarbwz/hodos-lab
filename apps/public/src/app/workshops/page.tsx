/**
 * @file apps/public/src/app/workshops/page.tsx
 * @description
 * Public Workshops Page (`/workshops`).
 * Displays publicly eligible workshops with `All`, `Upcoming`, and `Past` tabs.
 * Note: Workshop registration is intentionally excluded per project scope.
 */
"use client";

import React, { useState } from "react";
import { Calendar, MapPin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { StatusBadge } from "@/components/StatusBadge";
import { getPublicWorkshops } from "@/lib/contentService";

const TABS = ["All", "Upcoming", "Past"] as const;
type Tab = (typeof TABS)[number];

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
        eyebrow="Workshops"
        title="Hands-On Technical Sessions"
        subtitle="Practical workshops focused on modern engineering tools, collaborative workflows, and real-world prototyping."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Filter tabs */}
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
              {tab}
            </button>
          ))}
        </div>

        {/* Workshops Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((ws) => (
            <article
              key={ws.id}
              className="flex flex-col rounded-2xl border border-burgundy/12 bg-cream p-6 transition-shadow hover:shadow-md"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-burgundy/8 px-3 py-1 text-xs font-semibold capitalize text-burgundy">
                  {ws.timing}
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
    </div>
  );
}
