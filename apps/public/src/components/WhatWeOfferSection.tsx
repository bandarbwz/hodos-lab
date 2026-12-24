"use client";

import { useRef } from "react";
import { ArrowRight } from "lucide-react";
import { usePageTransition } from "@/components/TransitionProvider";

type OfferingCard = {
  num: string;
  title: string;
  tags: string[];
  description: string;
  ctaLabel: string;
  ctaHref: string;
  ctaPageTitle: string;
  /** Folder surface & ink tokens (strictly HODOS LAB palette) */
  surface: string;
  tabSurface: string;
  ink: string;
  mutedInk: string;
  accent: string;
  border: string;
  pillBg: string;
  pillBorder: string;
  isDark: boolean;
  /** Horizontal tab offset (%) on desktop so stacked tabs interlock cleanly */
  tabOffsetPct: number;
};

const OFFERING_CARDS: OfferingCard[] = [
  {
    num: "01",
    title: "Hands-on Technical Workshops",
    tags: ["PRACTICAL LABS", "MODERN STACK", "GUIDED"],
    description:
      "Practical learning sessions using modern engineering tools, frameworks, and real workflows that bridge classroom theory with production habits.",
    ctaLabel: "Explore workshops",
    ctaHref: "/workshops",
    ctaPageTitle: "WORKSHOPS",
    surface: "#FBF7EF",
    tabSurface: "#FBF7EF",
    ink: "#4B0118",
    mutedInk: "#5A4746",
    accent: "#D56630",
    border: "rgba(75, 1, 24, 0.16)",
    pillBg: "rgba(75, 1, 24, 0.04)",
    pillBorder: "rgba(75, 1, 24, 0.2)",
    isDark: false,
    tabOffsetPct: 0,
  },
  {
    num: "02",
    title: "Expert Mentorship",
    tags: ["CODE REVIEWS", "1-ON-1 GUIDANCE", "INDUSTRY"],
    description:
      "Direct technical guidance, architecture feedback, and project supervision from experienced practitioners and senior student leads.",
    ctaLabel: "Meet our mentors",
    ctaHref: "/about",
    ctaPageTitle: "ABOUT",
    surface: "#F4E8DC",
    tabSurface: "#F4E8DC",
    ink: "#4B0118",
    mutedInk: "#573E3A",
    accent: "#A2432D",
    border: "rgba(75, 1, 24, 0.18)",
    pillBg: "rgba(162, 67, 45, 0.08)",
    pillBorder: "rgba(162, 67, 45, 0.28)",
    isDark: false,
    tabOffsetPct: 12,
  },
  {
    num: "03",
    title: "Real-World Projects",
    tags: ["TEAM SPRINTS", "PRODUCTION", "APPLIED"],
    description:
      "Opportunities to work on practical project briefs, ship real software and AI systems, and solve genuine industry-style technical challenges.",
    ctaLabel: "View our work",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
    surface: "#EAD7C7",
    tabSurface: "#EAD7C7",
    ink: "#4B0118",
    mutedInk: "#4E3430",
    accent: "#A2432D",
    border: "rgba(75, 1, 24, 0.22)",
    pillBg: "rgba(75, 1, 24, 0.06)",
    pillBorder: "rgba(75, 1, 24, 0.22)",
    isDark: false,
    tabOffsetPct: 24,
  },
  {
    num: "04",
    title: "Technical Competitions",
    tags: ["HACKATHONS", "PROBLEMS", "TEAMWORK"],
    description:
      "Structured engineering sprints and competitions that sharpen rapid problem-solving, systems thinking, and high-pressure collaboration.",
    ctaLabel: "See achievements",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
    surface: "#660D22",
    tabSurface: "#660D22",
    ink: "#FEE7D1",
    mutedInk: "rgba(254, 231, 209, 0.78)",
    accent: "#D98D6E",
    border: "rgba(254, 231, 209, 0.18)",
    pillBg: "rgba(254, 231, 209, 0.08)",
    pillBorder: "rgba(254, 231, 209, 0.24)",
    isDark: true,
    tabOffsetPct: 36,
  },
  {
    num: "05",
    title: "Professional Portfolio Development",
    tags: ["CASE STUDIES", "GITHUB", "CAREER READY"],
    description:
      "Turning completed lab builds into documented engineering case studies, verified GitHub repositories, and measurable proof of capability.",
    ctaLabel: "See member work",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
    surface: "#4B0118",
    tabSurface: "#4B0118",
    ink: "#FEE7D1",
    mutedInk: "rgba(254, 231, 209, 0.78)",
    accent: "#D88A4B",
    border: "rgba(254, 231, 209, 0.18)",
    pillBg: "rgba(216, 138, 75, 0.12)",
    pillBorder: "rgba(216, 138, 75, 0.35)",
    isDark: true,
    tabOffsetPct: 48,
  },
  {
    num: "06",
    title: "Industry & Academic Collaboration",
    tags: ["PARTNERSHIPS", "CYBERJAYA", "ECOSYSTEM"],
    description:
      "Connecting university talent with technology partners, mentors, and applied innovation initiatives across Cyberjaya and beyond.",
    ctaLabel: "Partner with us",
    ctaHref: "/get-involved",
    ctaPageTitle: "GET INVOLVED",
    surface: "#211D1C",
    tabSurface: "#211D1C",
    ink: "#F5F0E7",
    mutedInk: "rgba(245, 240, 231, 0.76)",
    accent: "#D56630",
    border: "rgba(245, 240, 231, 0.16)",
    pillBg: "rgba(213, 102, 48, 0.14)",
    pillBorder: "rgba(213, 102, 48, 0.38)",
    isDark: true,
    tabOffsetPct: 60,
  },
];

/**
 * Custom right-side visual preview for each offering folder,
 * styled strictly with HODOS LAB tokens.
 */
function OfferingVisual({ num }: { num: string }) {
  if (num === "01") {
    return (
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#4B0118]/15 bg-[#4B0118] p-6 text-[#FEE7D1] shadow-inner">
        <div className="flex items-center justify-between border-b border-[#FEE7D1]/12 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D98D6E]">
          <span>LAB_MODULE // 01</span>
          <span className="inline-flex items-center gap-1.5 text-[#FEE7D1]">
            <span className="h-2 w-2 rounded-full bg-[#D56630]" />
            ACTIVE SESSION
          </span>
        </div>
        <div className="my-5 space-y-2.5 font-mono text-xs sm:text-sm">
          <div className="flex items-center justify-between rounded-lg bg-[#FEE7D1]/8 px-3.5 py-2.5">
            <span className="text-[#FEE7D1]">01. System Architecture &amp; Git</span>
            <span className="text-[#D88A4B]">DONE</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#FEE7D1]/8 px-3.5 py-2.5">
            <span className="text-[#FEE7D1]">02. Full-Stack TypeScript Lab</span>
            <span className="text-[#D88A4B]">LIVE</span>
          </div>
          <div className="flex items-center justify-between rounded-lg bg-[#FEE7D1]/5 px-3.5 py-2.5 opacity-75">
            <span className="text-[#FEE7D1]">03. AI Integration &amp; Deploy</span>
            <span className="text-[#D98D6E]">NEXT</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#FEE7D1]/60">
          <span>CYBERJAYA STUDIO</span>
          <span>HANDS-ON BUILD</span>
        </div>
      </div>
    );
  }

  if (num === "02") {
    return (
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#4B0118]/18 bg-[#211D1C] p-6 text-[#F5F0E7]">
        <div className="flex items-center justify-between border-b border-[#F5F0E7]/12 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D88A4B]">
          <span>MENTORSHIP // REVIEW</span>
          <span>1-ON-1</span>
        </div>
        <div className="my-5 space-y-3">
          <div className="rounded-xl border border-[#F5F0E7]/10 bg-[#F5F0E7]/6 p-3.5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D98D6E]">
              Architecture Feedback
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#F5F0E7]/85 sm:text-sm">
              &ldquo;Separate domain contracts into shared packages before scaling the API layer.&rdquo;
            </p>
          </div>
          <div className="flex items-center gap-2.5 text-xs text-[#F5F0E7]/75">
            <span className="rounded-full border border-[#D88A4B]/40 bg-[#D88A4B]/15 px-3 py-1 font-semibold text-[#FEE7D1]">
              Code Quality
            </span>
            <span className="rounded-full border border-[#F5F0E7]/15 px-3 py-1">
              Weekly Checkpoint
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#F5F0E7]/55">
          <span>SENIOR LEADS</span>
          <span>INDUSTRY MENTORS</span>
        </div>
      </div>
    );
  }

  if (num === "03") {
    return (
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#4B0118]/20 bg-[#4B0118] p-6 text-[#FEE7D1]">
        <div className="flex items-center justify-between border-b border-[#FEE7D1]/12 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D98D6E]">
          <span>PROJECT_PIPELINE</span>
          <span>SHIPPING</span>
        </div>
        <div className="my-5 grid grid-cols-3 gap-2.5 text-center">
          {[
            { label: "BRIEF", val: "Scope" },
            { label: "BUILD", val: "Sprint" },
            { label: "SHIP", val: "Prod" },
          ].map((stage, i) => (
            <div
              key={stage.label}
              className={`rounded-xl border p-3.5 ${
                i === 2
                  ? "border-[#D56630] bg-[#D56630]/20"
                  : "border-[#FEE7D1]/15 bg-[#FEE7D1]/6"
              }`}
            >
              <p className="text-[10px] font-semibold tracking-[0.2em] text-[#D98D6E]">
                {stage.label}
              </p>
              <p className="mt-1.5 font-heading text-sm font-bold text-[#FEE7D1]">
                {stage.val}
              </p>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#FEE7D1]/60">
          <span>SOFTWARE · AI · SYSTEMS</span>
          <span>REAL BRIEFS</span>
        </div>
      </div>
    );
  }

  if (num === "04") {
    return (
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#FEE7D1]/15 bg-[#211D1C] p-6 text-[#FEE7D1]">
        <div className="flex items-center justify-between border-b border-[#FEE7D1]/12 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D88A4B]">
          <span>COMPETITION // SPRINT</span>
          <span>TEAM MODE</span>
        </div>
        <div className="my-5 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-[#D88A4B]/35 bg-[#D88A4B]/12 px-4 py-3">
            <span className="font-heading text-sm font-bold">Prototype &amp; Demo</span>
            <span className="font-mono text-xs text-[#D88A4B]">48H SPRINT</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 text-xs">
            <div className="rounded-lg bg-[#FEE7D1]/6 px-3.5 py-2.5 text-[#FEE7D1]/85">
              Rapid Problem Solving
            </div>
            <div className="rounded-lg bg-[#FEE7D1]/6 px-3.5 py-2.5 text-[#FEE7D1]/85">
              Live Pitch Defense
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#FEE7D1]/55">
          <span>NATIONAL &amp; CAMPUS</span>
          <span>BENCHMARKED</span>
        </div>
      </div>
    );
  }

  if (num === "05") {
    return (
      <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#FEE7D1]/18 bg-[#F5F0E7] p-6 text-[#4B0118]">
        <div className="flex items-center justify-between border-b border-[#4B0118]/12 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A2432D]">
          <span>PORTFOLIO // VERIFIED</span>
          <span>PROOF OF WORK</span>
        </div>
        <div className="my-5 space-y-2.5">
          <div className="flex items-center justify-between rounded-xl border border-[#4B0118]/14 bg-[#FBF7EF] px-4 py-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#4B0118]">
                GitHub + Live Demo
              </p>
              <p className="mt-0.5 text-xs text-[#5A4746]">
                Documented architecture &amp; outcomes
              </p>
            </div>
            <span className="rounded-full bg-[#4B0118] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#FEE7D1]">
              SHIPPED
            </span>
          </div>
          <div className="flex items-center justify-between rounded-xl border border-[#4B0118]/12 bg-[#FBF7EF] px-4 py-2.5 text-xs text-[#5A4746]">
            <span>Contributors &amp; Role Attribution</span>
            <span className="font-semibold text-[#D56630]">100%</span>
          </div>
        </div>
        <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#4B0118]/55">
          <span>CASE STUDIES</span>
          <span>INDUSTRY READY</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full min-h-[240px] flex-col justify-between overflow-hidden rounded-2xl border border-[#F5F0E7]/15 bg-[#4B0118] p-6 text-[#FEE7D1]">
      <div className="flex items-center justify-between border-b border-[#FEE7D1]/14 pb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#D98D6E]">
        <span>ECOSYSTEM // BRIDGE</span>
        <span>CYBERJAYA</span>
      </div>
      <div className="my-5 flex items-center justify-between gap-3">
        <div className="flex-1 rounded-xl border border-[#FEE7D1]/18 bg-[#FEE7D1]/8 p-3.5 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D98D6E]">
            ACADEMIA
          </p>
          <p className="mt-1 font-heading text-sm font-bold">Student Talent</p>
        </div>
        <div className="font-mono text-sm font-bold text-[#D56630]">⇄</div>
        <div className="flex-1 rounded-xl border border-[#D56630]/50 bg-[#D56630]/20 p-3.5 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FEE7D1]">
            INDUSTRY
          </p>
          <p className="mt-1 font-heading text-sm font-bold">Tech Partners</p>
        </div>
      </div>
      <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#FEE7D1]/60">
        <span>SHARED INITIATIVES</span>
        <span>REAL IMPACT</span>
      </div>
    </div>
  );
}

/**
 * Section 3: What We Offer
 * Full-viewport sticky-cascade folder cards in HODOS LAB brand palette.
 * As the user scrolls, each folder card slides up and locks into a stepped
 * cascade so all 6 angled folder tabs interlock cleanly across the top.
 */
export function WhatWeOfferSection() {
  const { navigateWithTransition } = usePageTransition();
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const scrollToCard = (index: number) => {
    const el = cardRefs.current[index];
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="what-we-offer"
      aria-label="What We Offer"
      className="relative bg-[#F5F0E7] pt-16 pb-20 sm:pt-20 sm:pb-28"
    >
      {/* Section Header */}
      <div className="mx-auto max-w-7xl px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col gap-4 border-b border-[#4B0118]/12 pb-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-heading text-xs font-semibold uppercase tracking-[0.26em] text-[#D56630]">
              What We Offer
            </p>
            <h2 className="mt-2 font-display text-4xl font-extrabold uppercase tracking-[-0.025em] text-[#4B0118] sm:text-5xl">
              Built for Practical Growth
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#5A4746]">
            Six core pillars structured as a progressive lab system — scroll through each folder to explore how members grow.
          </p>
        </div>
      </div>

      {/* Full-width Sticky-Cascade Folder Stack */}
      <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-8 lg:px-12">
        <div className="relative flex flex-col gap-16 pb-8">
          {OFFERING_CARDS.map((card, index) => {
            // Stepped sticky top offset so all 6 folder tabs stay visible and interlock cleanly
            const stickyTopPx = 80 + index * 42;

            return (
              <article
                key={card.num}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-dark-nav-surface={card.isDark ? "true" : undefined}
                style={{
                  top: `${stickyTopPx}px`,
                  zIndex: index + 1,
                  scrollMarginTop: `${stickyTopPx}px`,
                }}
                className="sticky"
              >
                {/* Angled Folder Tab — horizontally staggered so stacked tabs interlock */}
                <div className="relative z-10 flex items-end">
                  <button
                    type="button"
                    onClick={() => scrollToCard(index)}
                    style={{
                      marginLeft: `clamp(0px, ${card.tabOffsetPct}%, 58%)`,
                      backgroundColor: card.tabSurface,
                      color: card.ink,
                      borderColor: card.border,
                    }}
                    className="group relative inline-flex cursor-pointer items-center gap-3 rounded-t-2xl border border-r-0 border-b-0 px-5 pt-3 pb-2.5 pr-8 text-left transition-transform duration-300"
                  >
                    <span
                      style={{ color: card.accent }}
                      className="font-heading text-xs font-bold tracking-[0.16em]"
                    >
                      {card.num}
                    </span>
                    <span className="font-heading text-sm font-bold tracking-[-0.01em] whitespace-nowrap sm:text-base">
                      {card.title}
                    </span>
                    {/* Angled folder-tab right bevel */}
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: card.tabSurface,
                        borderColor: card.border,
                      }}
                      className="pointer-events-none absolute top-[-1px] -right-5 bottom-0 w-7 origin-bottom-left skew-x-[28deg] rounded-tr-md border-t border-r"
                    />
                  </button>
                </div>

                {/* Folder Card Body */}
                <div
                  style={{
                    backgroundColor: card.surface,
                    color: card.ink,
                    borderColor: card.border,
                  }}
                  className={`relative -mt-px min-h-[420px] rounded-2xl border p-6 shadow-[0_-14px_38px_-18px_rgba(33,29,28,0.22)] sm:min-h-[440px] sm:p-10 lg:min-h-[450px] lg:p-12 ${
                    card.tabOffsetPct === 0 ? "rounded-tl-none" : ""
                  }`}
                >
                    <div className="grid h-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
                      {/* Left Column: Number, Tags, Title, Description, CTA */}
                      <div className="flex flex-col justify-between lg:col-span-6">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            {card.tags.map((tag) => (
                              <span
                                key={tag}
                                style={{
                                  backgroundColor: card.pillBg,
                                  borderColor: card.pillBorder,
                                  color: card.ink,
                                }}
                                className="rounded-full border px-3.5 py-1 font-heading text-[11px] font-semibold uppercase tracking-[0.12em]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>

                          <div className="mt-6 flex items-baseline gap-4">
                            <span
                              style={{ color: card.accent }}
                              className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl"
                            >
                              {card.num}
                            </span>
                            <h3 className="font-heading text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
                              {card.title}
                            </h3>
                          </div>

                          <p
                            style={{ color: card.mutedInk }}
                            className="mt-5 max-w-xl text-base leading-relaxed sm:text-[17px]"
                          >
                            {card.description}
                          </p>
                        </div>

                        <div className="mt-8">
                          <a
                            href={card.ctaHref}
                            onClick={(e) => {
                              e.preventDefault();
                              navigateWithTransition(
                                card.ctaHref,
                                card.ctaPageTitle,
                                e,
                              );
                            }}
                            style={{ color: card.ink }}
                            className="group inline-flex items-center gap-2 font-heading text-sm font-semibold tracking-wide transition-colors"
                          >
                            <span className="border-b border-transparent pb-0.5 transition-colors group-hover:border-current">
                              {card.ctaLabel}
                            </span>
                            <ArrowRight
                              style={{ color: card.accent }}
                              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                            />
                          </a>
                        </div>
                      </div>

                      {/* Right Column: Visual Preview */}
                      <div className="lg:col-span-6">
                        <OfferingVisual num={card.num} />
                      </div>
                    </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
