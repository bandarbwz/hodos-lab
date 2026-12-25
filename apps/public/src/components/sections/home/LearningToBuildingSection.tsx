"use client";

import { useState } from "react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { Timeline, type TimelineEvent } from "@/components/ui/timeline";

function PracticeVisual() {
  return (
    <div className="flex size-full flex-col justify-between bg-[#4B0118] p-4 text-[#FEE7D1] sm:p-5">
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D98D6E]">
        <span>LAB SESSIONS</span>
        <span>01</span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {["Build", "Test", "Iterate"].map((step, i) => (
          <div
            key={step}
            className={`rounded-xl border px-2.5 py-3 text-center font-heading text-xs font-bold ${
              i === 2
                ? "border-[#D56630] bg-[#D56630]/20 text-[#FEE7D1]"
                : "border-[#FEE7D1]/15 bg-[#FEE7D1]/8 text-[#FEE7D1]/90"
            }`}
          >
            {step}
          </div>
        ))}
      </div>
      <div className="h-1.5 w-2/3 rounded-full bg-[#D56630]/75" />
    </div>
  );
}

function MentorsVisual() {
  return (
    <div className="flex size-full flex-col justify-between bg-[#660D22] p-4 text-[#FEE7D1] sm:p-5">
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D98D6E]">
        <span>VETTED EXPERTS</span>
        <span>02</span>
      </div>
      <div className="space-y-2">
        <div className="rounded-xl border border-[#FEE7D1]/15 bg-[#FEE7D1]/8 px-3 py-2 text-xs text-[#FEE7D1]/90">
          Architecture &amp; code review checkpoints
        </div>
        <div className="ml-6 rounded-xl border border-[#D88A4B]/40 bg-[#D88A4B]/15 px-3 py-2 text-xs text-[#FEE7D1]">
          Direct guidance from practicing engineers
        </div>
      </div>
      <div className="h-1.5 w-1/2 rounded-full bg-[#D88A4B]/80" />
    </div>
  );
}

function IndustryVisual() {
  return (
    <div className="flex size-full flex-col justify-between bg-[#F4E8DC] p-4 text-[#4B0118] sm:p-5">
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A2432D]">
        <span>BRIDGE HUB BRIEFS</span>
        <span>03</span>
      </div>
      <div className="flex items-center justify-between gap-2.5">
        <div className="flex-1 rounded-xl border border-[#4B0118]/15 bg-[#FBF7EF] p-3 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#A2432D]">
            STUDENT TEAM
          </p>
          <p className="mt-1 font-heading text-xs font-bold">HODOS LAB</p>
        </div>
        <span className="font-heading text-sm font-bold text-[#D56630]">→</span>
        <div className="flex-1 rounded-xl border border-[#4B0118]/20 bg-[#4B0118] p-3 text-center text-[#FEE7D1]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D98D6E]">
            PARTNER
          </p>
          <p className="mt-1 font-heading text-xs font-bold">Bridge Hub</p>
        </div>
      </div>
      <div className="h-1.5 w-3/4 rounded-full bg-[#A2432D]/70" />
    </div>
  );
}

function ProofVisual() {
  return (
    <div className="flex size-full flex-col justify-between bg-[#211D1C] p-4 text-[#F5F0E7] sm:p-5">
      <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D88A4B]">
        <span>DOCUMENTED PROOF</span>
        <span>04</span>
      </div>
      <div className="flex items-center justify-between rounded-xl border border-[#F5F0E7]/15 bg-[#F5F0E7]/8 px-3.5 py-3">
        <div>
          <p className="font-heading text-xs font-bold">Live Demo &amp; Repo</p>
          <p className="mt-0.5 text-[11px] text-[#F5F0E7]/70">
            Verified student engineering work
          </p>
        </div>
        <span className="rounded-full bg-[#D56630] px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#FBF7EF]">
          SHIPPED
        </span>
      </div>
      <div className="h-1.5 w-full rounded-full bg-[#D56630]/85" />
    </div>
  );
}

const JOURNEY_EVENTS: TimelineEvent[] = [
  {
    id: "practice",
    date: "2027-01-01",
    eyebrow: "STAGE 01",
    watermark: "01",
    title: "Practice",
    media: <PracticeVisual />,
    meta: "Sessions to build and test projects.",
  },
  {
    id: "mentors",
    date: "2027-02-01",
    eyebrow: "STAGE 02",
    watermark: "02",
    title: "Mentors",
    media: <MentorsVisual />,
    meta: "Direct guidance from vetted experts.",
  },
  {
    id: "industry",
    date: "2027-03-01",
    eyebrow: "STAGE 03",
    watermark: "03",
    title: "Industry",
    media: <IndustryVisual />,
    meta: "Real project briefs through Bridge Hub.",
  },
  {
    id: "proof",
    date: "2027-04-01",
    eyebrow: "STAGE 04",
    watermark: "04",
    title: "Proof",
    media: <ProofVisual />,
    meta: "Working demonstrations and documented projects that showcase students' abilities.",
  },
];

/**
 * Section 4: Our Journey — From Learning to Building
 * Draggable, flickable, keyboard-navigable Timeline styled in HODOS LAB's palette.
 */
export function LearningToBuildingSection() {
  const [activeStage, setActiveStage] = useState("practice");

  return (
    <section
      id="our-journey"
      aria-label="Our Journey: From Learning to Building"
      className="relative bg-[#F5F0E7] pt-6 pb-20 sm:pt-8 sm:pb-28"
    >
      {/* Top Divider + Section Header matching Section 3 */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="border-t border-[#4B0118]/18 pt-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#4B0118]/45 sm:text-sm">
              OUR JOURNEY
            </p>
            <div className="flex items-center gap-1.5">
              {JOURNEY_EVENTS.map((ev, idx) => {
                const isActive = ev.id === activeStage;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setActiveStage(ev.id)}
                    className={`cursor-pointer rounded-full px-3 py-1 font-heading text-[11px] font-bold tracking-[0.12em] transition-colors ${
                      isActive
                        ? "bg-[#4B0118] text-[#FEE7D1]"
                        : "bg-[#4B0118]/8 text-[#4B0118]/65 hover:bg-[#4B0118]/15"
                    }`}
                  >
                    0{idx + 1}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-5 pb-4 text-center sm:pt-6 sm:pb-6">
          <h2 className="font-display text-[clamp(1.75rem,7.5vw,4.35rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
            <span className="flex flex-wrap items-center justify-center gap-x-2.5 text-[#4B0118] sm:gap-x-5">
              <SplitRollWord word="FROM" />
              <SplitRollWord word="LEARNING" useLogoA />
            </span>
            <span className="mt-1 flex flex-wrap items-center justify-center gap-x-2.5 text-[#D56630] sm:gap-x-5">
              <SplitRollWord word="TO" />
              <SplitRollWord word="BUILDING" />
            </span>
          </h2>
        </div>
      </div>

      {/* Draggable Event Timeline */}
      <div className="mx-auto max-w-[1440px]">
        <Timeline
          events={JOURNEY_EVENTS}
          value={activeStage}
          onValueChange={setActiveStage}
          itemWidth={380}
          height={520}
          aria-label="HODOS LAB Journey from Learning to Building"
        />
      </div>
    </section>
  );
}
