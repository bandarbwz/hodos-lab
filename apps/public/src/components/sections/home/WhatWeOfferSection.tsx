"use client";

import { useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { usePageTransition } from "@/components/layout/TransitionProvider";

type InteractiveItem = {
  title: string;
  detail: string;
};

type OfferingCard = {
  num: string;
  tabTitle: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  ctaPageTitle: string;
  items: InteractiveItem[];
  /** Folder surface & ink tokens (strictly HODOS LAB palette) */
  surface: string;
  tabSurface: string;
  ink: string;
  mutedInk: string;
  accent: string;
  border: string;
  rowBg: string;
  rowActiveBg: string;
  isDark: boolean;
  /** Horizontal tab offset (%) on desktop so stacked tabs interlock cleanly */
  tabOffsetPct: number;
};

const OFFERING_CARDS: OfferingCard[] = [
  {
    num: "01",
    tabTitle: "Workshops",
    title: "Hands-on Technical Workshops",
    description:
      "Practical learning sessions using modern engineering tools, frameworks, and real workflows that bridge classroom theory with production habits.",
    ctaLabel: "Explore workshops",
    ctaHref: "/workshops",
    ctaPageTitle: "WORKSHOPS",
    items: [
      {
        title: "Frontend & UI Engineering",
        detail:
          "Component architecture, responsive layouts, and accessible interfaces built from real design specs.",
      },
      {
        title: "Backend & Data Systems",
        detail:
          "REST and RPC APIs, relational schemas, authentication flows, and clean server boundaries.",
      },
      {
        title: "Applied AI & Automation",
        detail:
          "Integrating language models, structured outputs, and evaluation pipelines into usable products.",
      },
    ],
    surface: "#FBF7EF",
    tabSurface: "#FBF7EF",
    ink: "#4B0118",
    mutedInk: "#5A4746",
    accent: "#D56630",
    border: "rgba(75, 1, 24, 0.16)",
    rowBg: "rgba(75, 1, 24, 0.03)",
    rowActiveBg: "rgba(75, 1, 24, 0.07)",
    isDark: false,
    tabOffsetPct: 0,
  },
  {
    num: "02",
    tabTitle: "Mentorship",
    title: "Expert Mentorship",
    description:
      "Direct technical guidance, architecture feedback, and project supervision from experienced practitioners and senior student leads.",
    ctaLabel: "Meet our mentors",
    ctaHref: "/about",
    ctaPageTitle: "ABOUT",
    items: [
      {
        title: "Architecture & Code Reviews",
        detail:
          "Line-by-line feedback on structure, readability, and maintainability before code ships.",
      },
      {
        title: "Weekly Technical Checkpoints",
        detail:
          "Structured milestone reviews to unblock engineering challenges and keep teams moving.",
      },
      {
        title: "Career & Portfolio Guidance",
        detail:
          "Honest advice from working engineers on technical interviews and presenting real work.",
      },
    ],
    surface: "#F4E8DC",
    tabSurface: "#F4E8DC",
    ink: "#4B0118",
    mutedInk: "#573E3A",
    accent: "#A2432D",
    border: "rgba(75, 1, 24, 0.18)",
    rowBg: "rgba(75, 1, 24, 0.04)",
    rowActiveBg: "rgba(75, 1, 24, 0.09)",
    isDark: false,
    tabOffsetPct: 14,
  },
  {
    num: "03",
    tabTitle: "Real Projects",
    title: "Real-World Projects",
    description:
      "Opportunities to work on practical project briefs, ship real software and AI systems, and solve genuine industry-style technical challenges.",
    ctaLabel: "View our work",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
    items: [
      {
        title: "Cross-Functional Build Teams",
        detail:
          "Collaborate across frontend, backend, AI, and design roles just like a product engineering team.",
      },
      {
        title: "Industry-Style Project Briefs",
        detail:
          "Work from defined requirements, constraints, and deadlines rather than toy classroom exercises.",
      },
      {
        title: "End-to-End Deployment",
        detail:
          "Take projects from repository setup through testing, staging, and live public deployment.",
      },
    ],
    surface: "#EAD7C7",
    tabSurface: "#EAD7C7",
    ink: "#4B0118",
    mutedInk: "#4E3430",
    accent: "#A2432D",
    border: "rgba(75, 1, 24, 0.22)",
    rowBg: "rgba(75, 1, 24, 0.04)",
    rowActiveBg: "rgba(75, 1, 24, 0.09)",
    isDark: false,
    tabOffsetPct: 28,
  },
  {
    num: "04",
    tabTitle: "Competitions",
    title: "Technical Competitions",
    description:
      "Structured engineering sprints and competitions that sharpen rapid problem-solving, systems thinking, and high-pressure collaboration.",
    ctaLabel: "See achievements",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
    items: [
      {
        title: "Rapid Prototyping Sprints",
        detail:
          "Scope, architect, and build working demos under tight 24-to-48-hour hackathon timelines.",
      },
      {
        title: "Technical Pitch & Defense",
        detail:
          "Present system decisions and live product demos clearly to technical judges and mentors.",
      },
      {
        title: "National & Campus Challenges",
        detail:
          "Represent HODOS LAB in inter-university and industry-sponsored engineering competitions.",
      },
    ],
    surface: "#660D22",
    tabSurface: "#660D22",
    ink: "#FEE7D1",
    mutedInk: "rgba(254, 231, 209, 0.8)",
    accent: "#D98D6E",
    border: "rgba(254, 231, 209, 0.2)",
    rowBg: "rgba(254, 231, 209, 0.05)",
    rowActiveBg: "rgba(254, 231, 209, 0.11)",
    isDark: true,
    tabOffsetPct: 42,
  },
  {
    num: "05",
    tabTitle: "Portfolio",
    title: "Professional Portfolio Development",
    description:
      "Turning completed lab builds into documented engineering case studies, verified GitHub repositories, and measurable proof of capability.",
    ctaLabel: "See member work",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
    items: [
      {
        title: "Documented Case Studies",
        detail:
          "Publish clear write-ups covering problem framing, technical trade-offs, and final outcomes.",
      },
      {
        title: "Verified GitHub Contributions",
        detail:
          "Maintain clean commit histories, pull requests, and architecture docs employers can inspect.",
      },
      {
        title: "Role & Impact Attribution",
        detail:
          "Every shipped project lists each contributor, their specific responsibilities, and live links.",
      },
    ],
    surface: "#4B0118",
    tabSurface: "#4B0118",
    ink: "#FEE7D1",
    mutedInk: "rgba(254, 231, 209, 0.8)",
    accent: "#D88A4B",
    border: "rgba(254, 231, 209, 0.2)",
    rowBg: "rgba(254, 231, 209, 0.05)",
    rowActiveBg: "rgba(254, 231, 209, 0.11)",
    isDark: true,
    tabOffsetPct: 56,
  },
  {
    num: "06",
    tabTitle: "Collaboration",
    title: "Industry & Academic Collaboration",
    description:
      "Connecting university talent with technology partners, mentors, and applied innovation initiatives across Cyberjaya and beyond.",
    ctaLabel: "Partner with us",
    ctaHref: "/get-involved",
    ctaPageTitle: "GET INVOLVED",
    items: [
      {
        title: "Technology Partner Briefs",
        detail:
          "Co-create real-world technical challenges with companies looking to mentor emerging talent.",
      },
      {
        title: "Cyberjaya Innovation Network",
        detail:
          "Bridge student engineers with local startups, research groups, and engineering leaders.",
      },
      {
        title: "Shared Workshops & Talks",
        detail:
          "Host guest engineering sessions and joint technical showcases open to the campus community.",
      },
    ],
    surface: "#211D1C",
    tabSurface: "#211D1C",
    ink: "#F5F0E7",
    mutedInk: "rgba(245, 240, 231, 0.78)",
    accent: "#D56630",
    border: "rgba(245, 240, 231, 0.18)",
    rowBg: "rgba(245, 240, 231, 0.05)",
    rowActiveBg: "rgba(245, 240, 231, 0.11)",
    isDark: true,
    tabOffsetPct: 70,
  },
];

/**
 * Interactive accordion/list panel inside each folder card so users can
 * click through real topics without generic AI-style mock widgets.
 */
function InteractiveFocusList({ card }: { card: OfferingCard }) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div
      style={{ borderColor: card.border }}
      className="divide-y rounded-2xl border overflow-hidden"
    >
      {card.items.map((item, idx) => {
        const isOpen = activeIndex === idx;
        return (
          <div
            key={item.title}
            style={{
              borderColor: card.border,
              backgroundColor: isOpen ? card.rowActiveBg : card.rowBg,
            }}
            className="transition-colors duration-300"
          >
            <button
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-expanded={isOpen}
              className="flex w-full cursor-pointer items-center justify-between gap-2.5 px-3.5 py-2.5 text-left sm:gap-4 sm:px-6 sm:py-5"
            >
              <div className="flex items-center gap-2.5 sm:gap-3.5">
                <span
                  style={{ color: card.accent }}
                  className="font-heading text-[11px] font-bold tracking-[0.14em] sm:text-xs"
                >
                  0{idx + 1}
                </span>
                <span
                  style={{ color: card.ink }}
                  className="font-heading text-[12px] font-bold tracking-[-0.01em] sm:text-base"
                >
                  {item.title}
                </span>
              </div>
              <ChevronDown
                style={{ color: card.accent }}
                className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 sm:h-4 sm:w-4 ${
                  isOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p
                  style={{ color: card.mutedInk }}
                  className="px-3.5 pb-3 pl-9 font-body text-[11.5px] leading-relaxed sm:px-6 sm:pb-5 sm:pl-13 sm:text-sm"
                >
                  {item.detail}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Section 3: What We Offer
 * Full-viewport sticky-cascade folder cards in HODOS LAB brand palette.
 * Typography & CTA hover animations match Section 2 (WHO WE ARE).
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
      className="relative scroll-mt-20 bg-[#F5F0E7] pt-0 pb-20 sm:pb-28"
    >
      {/* Section Header — top divider, left-aligned muted label, centered two-line heading */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="border-t border-[#4B0118]/18 pt-6">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#4B0118]/45 sm:text-sm">
            WHAT WE OFFER
          </p>
        </div>

        {/* Centered Two-Line Display Heading (long top line, shorter bottom line, no period) */}
        <div className="pt-5 pb-6 text-center sm:pt-6 sm:pb-8">
          <h2 className="font-display text-[clamp(1.75rem,7.8vw,4.35rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
            <span className="flex flex-wrap items-center justify-center gap-x-2.5 text-[#4B0118] sm:gap-x-5">
              <SplitRollWord word="BUILT" />
              <SplitRollWord word="FOR" />
              <SplitRollWord word="PRACTICAL" useLogoA />
            </span>
            <span className="mt-1 flex flex-wrap items-center justify-center text-[#D56630]">
              <SplitRollWord word="GROWTH" />
            </span>
          </h2>
        </div>
      </div>

      {/* Full-width Sticky-Cascade Folder Stack */}
      <div className="mx-auto mt-2 max-w-[1440px] px-4 sm:px-10 lg:px-14">
        <div className="relative flex flex-col gap-8 pb-6 md:gap-14">
          {OFFERING_CARDS.map((card, index) => {
            const mobileStickyTopPx = 64 + index * 28;
            const desktopStickyTopPx = 80 + index * 42;
            const mobileOffsetPct = index * 13;

            return (
              <article
                key={card.num}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                data-dark-nav-surface={card.isDark ? "true" : undefined}
                style={
                  {
                    "--sticky-top-mobile": `${mobileStickyTopPx}px`,
                    "--sticky-top-desktop": `${desktopStickyTopPx}px`,
                    zIndex: index + 1,
                    scrollMarginTop: `${desktopStickyTopPx}px`,
                  } as React.CSSProperties
                }
                className="sticky top-[var(--sticky-top-mobile)] md:top-[var(--sticky-top-desktop)]"
              >
                {/* Angled Folder Tab — number-only on mobile (< md) so all 6 fit cleanly, number + label on md+ */}
                <div className="relative z-10 flex items-end">
                  <button
                    type="button"
                    onClick={() => scrollToCard(index)}
                    style={
                      {
                        "--tab-offset-mobile": `${mobileOffsetPct}%`,
                        "--tab-offset-desktop": `${card.tabOffsetPct}%`,
                        backgroundColor: card.tabSurface,
                        color: card.ink,
                        borderColor: card.border,
                      } as React.CSSProperties
                    }
                    className="group relative ml-[var(--tab-offset-mobile)] inline-flex cursor-pointer items-center gap-2 rounded-t-xl border border-r-0 border-b-0 px-3 pt-2 pb-1.5 pr-4 text-left transition-colors duration-300 md:ml-[var(--tab-offset-desktop)] md:gap-2.5 md:rounded-t-2xl md:px-5 md:pt-3 md:pb-2.5 md:pr-7"
                  >
                    <span
                      style={{ color: card.accent }}
                      className="font-heading text-[11px] font-bold tracking-[0.14em] md:text-xs md:tracking-[0.16em]"
                    >
                      {card.num}
                    </span>
                    <span className="hidden font-heading text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap md:inline md:text-sm">
                      {card.tabTitle}
                    </span>
                    {/* Angled folder-tab right bevel */}
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: card.tabSurface,
                        borderColor: card.border,
                      }}
                      className="pointer-events-none absolute top-[-1px] -right-3.5 bottom-0 w-4 origin-bottom-left skew-x-[28deg] rounded-tr-md border-t border-r md:-right-5 md:w-7"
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
                  className={`relative -mt-px min-h-[410px] rounded-2xl border p-4 shadow-[0_-14px_38px_-18px_rgba(33,29,28,0.22)] sm:p-8 md:min-h-[430px] md:p-10 lg:min-h-[440px] lg:p-12 ${
                    card.tabOffsetPct === 0 ? "rounded-tl-none" : ""
                  }`}
                >
                  <div className="grid h-full grid-cols-1 items-start gap-4 sm:gap-7 lg:grid-cols-12 lg:gap-12">
                    {/* Left Column: Inline Number with Dot beside Title at matching scale, Description, CTA */}
                    <div className="flex h-full flex-col justify-between lg:col-span-6">
                      <div>
                        <div className="flex items-start gap-2 sm:gap-4">
                          <span
                            style={{ color: card.accent }}
                            className="shrink-0 font-display text-lg font-extrabold leading-[1.08] tracking-[-0.02em] sm:text-3xl lg:text-[2.1rem]"
                          >
                            {card.num}.
                          </span>
                          <h3 className="font-display text-lg font-extrabold uppercase leading-[1.08] tracking-[-0.02em] sm:text-3xl lg:text-[2.1rem]">
                            {card.title}
                          </h3>
                        </div>

                        <p
                          style={{ color: card.mutedInk }}
                          className="mt-2.5 max-w-xl font-body text-xs leading-relaxed sm:mt-5 sm:text-base lg:text-[17px]"
                        >
                          {card.description}
                        </p>
                      </div>

                      <div className="mt-3.5 pt-1 sm:mt-8 sm:pt-2">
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
                          className="group relative inline-flex w-fit items-center gap-2.5 pb-1.5 font-heading text-sm font-bold sm:text-base"
                        >
                          <span>{card.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                          <span
                            aria-hidden="true"
                            className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-[#D56630] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                          />
                        </a>
                      </div>
                    </div>

                    {/* Right Column: Interactive Expandable Pillar Breakdown */}
                    <div className="lg:col-span-6">
                      <InteractiveFocusList card={card} />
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
