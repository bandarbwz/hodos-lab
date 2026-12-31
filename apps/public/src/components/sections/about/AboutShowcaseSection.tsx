/**
 * @file apps/public/src/components/sections/about/AboutShowcaseSection.tsx
 * @description
 * Interactive pill-tab showcase for the `/about` page inspired by the user's
 * centered switcher reference, tailored to HODOS LAB's visual identity.
 * Tabs (in logical order): About -> HODOS Identity -> Vision -> Mission.
 */
"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  Compass,
  Layers,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { usePageTransition } from "@/components/layout/TransitionProvider";

type AboutTabId = "about" | "identity" | "vision" | "mission";

interface AboutTabItem {
  id: AboutTabId;
  label: string;
  eyebrow: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  ctaPageTitle?: string;
}

const ABOUT_TABS: AboutTabItem[] = [
  {
    id: "about",
    label: "About",
    eyebrow: "About HODOS LAB",
    headline: "Built like a real technical studio.",
    body: "Founded in Cyberjaya, HODOS LAB connects ambitious university students with practical briefs, structured engineering habits, and mentors who build real systems.",
    ctaLabel: "Meet the team",
    ctaHref: "#our-members",
  },
  {
    id: "identity",
    label: "HODOS Identity",
    eyebrow: "HODOS LAB Identity",
    headline: "The meaning behind “Hodos”.",
    body: "Derived from the Greek word ὁδός — meaning the way or the path — our name reflects a clear route from classroom theory to industry-verified capability.",
    ctaLabel: "Explore our work",
    ctaHref: "/our-work",
    ctaPageTitle: "OUR WORK",
  },
  {
    id: "vision",
    label: "Vision",
    eyebrow: "Our Vision",
    headline: "Industry-ready student builders.",
    body: "To be the bridge where university students consistently graduate with verified technical portfolios, real engineering judgment, and lasting industry connections.",
    ctaLabel: "See workshops",
    ctaHref: "/workshops",
    ctaPageTitle: "WORKSHOPS",
  },
  {
    id: "mission",
    label: "Mission",
    eyebrow: "Our Mission",
    headline: "Tangible outcomes through practice.",
    body: "To develop capable, confident graduates who prove their skills through documented prototypes, collaborative sprints, and real-world deliverables.",
    ctaLabel: "Get involved",
    ctaHref: "/get-involved",
    ctaPageTitle: "GET INVOLVED",
  },
];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Clean floating window chrome matching HODOS LAB's ivory/burgundy palette */
function FloatingSheet({
  sidebarTitle,
  activeItem,
  sidebarItems,
  children,
}: {
  sidebarTitle: string;
  activeItem: string;
  sidebarItems: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#4B0118]/12 bg-[#FBF7EF] shadow-[0_28px_60px_-28px_rgba(75,1,24,0.28)]">
      {/* Subtle top bar */}
      <div className="flex items-center justify-between border-b border-[#4B0118]/10 bg-[#F5F0E7]/80 px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4B0118]/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D56630]/35" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#4B0118]/12" />
        </div>
        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#4B0118]/50">
          {sidebarTitle}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12">
        {/* Compact sidebar */}
        <aside className="hidden border-r border-[#4B0118]/8 bg-[#F5F0E7]/45 p-4 sm:col-span-4 sm:block">
          <p className="mb-3 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#4B0118]/45">
            Index
          </p>
          <ul className="space-y-1.5">
            {sidebarItems.map((item) => {
              const isActive = item === activeItem;
              return (
                <li
                  key={item}
                  className={`rounded-lg px-2.5 py-1.5 font-body text-xs font-medium transition-colors ${
                    isActive
                      ? "bg-[#4B0118] text-[#FEE7D1]"
                      : "text-[#4B0118]/65"
                  }`}
                >
                  {item}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Main sheet body */}
        <div className="p-5 sm:col-span-8 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

function TabPreviewCard({ tab }: { tab: AboutTabId }) {
  if (tab === "about") {
    return (
      <FloatingSheet
        sidebarTitle="HODOS LAB · STUDIO"
        activeItem="Overview"
        sidebarItems={["Overview", "Tracks", "Mentorship", "Cyberjaya"]}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
              Studio Overview
            </h4>
            <p className="mt-1 font-body text-xs text-[#5A4746]">
              How student teams learn, collaborate, and ship.
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#4B0118]/6 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#4B0118]">
            <MapPin className="h-3 w-3 text-[#D56630]" />
            Cyberjaya
          </span>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3">
          {[
            { label: "Operating Mode", value: "Project Studio" },
            { label: "Focus Areas", value: "AI & Software" },
            { label: "Guidance", value: "Industry Mentors" },
            { label: "Established", value: "EST. 2027" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/65 p-3"
            >
              <p className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-[#4B0118]/50">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-sm font-bold text-[#4B0118]">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center gap-2 rounded-xl border border-[#D56630]/20 bg-[#D56630]/8 px-3.5 py-2.5 font-body text-xs text-[#4B0118]">
          <Layers className="h-3.5 w-3.5 shrink-0 text-[#D56630]" />
          Hands-on briefs replace passive lectures with shippable proof.
        </div>
      </FloatingSheet>
    );
  }

  if (tab === "identity") {
    return (
      <FloatingSheet
        sidebarTitle="HODOS · IDENTITY"
        activeItem="Etymology"
        sidebarItems={["Etymology", "Symbol", "Palette", "Voice"]}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D56630]">
              Greek Root · ὁδός
            </p>
            <h4 className="mt-0.5 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#4B0118]">
              HODOS
            </h4>
          </div>
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#4B0118] text-[#FEE7D1]">
            <svg
              viewBox="0 0 100 100"
              aria-hidden="true"
              className="h-6 w-6"
              fill="currentColor"
            >
              <path d="M 41 4 L 59 4 L 98 98 L 76 98 L 50 32 L 24 98 L 2 98 Z" />
            </svg>
          </div>
        </div>

        <p className="mt-3 font-body text-xs leading-relaxed text-[#5A4746]">
          Literally translated as <em>&ldquo;the way&rdquo;</em> or{" "}
          <em>&ldquo;the path&rdquo;</em> — symbolizing structured progression
          from curiosity to real engineering mastery.
        </p>

        <div className="mt-5">
          <p className="mb-2 font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#4B0118]/50">
            Brand Palette
          </p>
          <div className="grid grid-cols-4 gap-2">
            {[
              { name: "Burgundy", hex: "#4B0118", text: "text-[#FEE7D1]" },
              { name: "Copper", hex: "#D56630", text: "text-[#FEE7D1]" },
              { name: "Rose", hex: "#D98D6E", text: "text-[#4B0118]" },
              { name: "Ivory", hex: "#FEE7D1", text: "text-[#4B0118]" },
            ].map((swatch) => (
              <div
                key={swatch.hex}
                className={`rounded-lg border border-[#4B0118]/10 p-2 ${swatch.text}`}
                style={{ backgroundColor: swatch.hex }}
              >
                <p className="font-heading text-[9px] font-bold uppercase tracking-[0.06em]">
                  {swatch.name}
                </p>
                <p className="mt-2 font-mono text-[9px] opacity-85">
                  {swatch.hex}
                </p>
              </div>
            ))}
          </div>
        </div>
      </FloatingSheet>
    );
  }

  if (tab === "vision") {
    return (
      <FloatingSheet
        sidebarTitle="HODOS · VISION"
        activeItem="2027 Horizon"
        sidebarItems={["2027 Horizon", "Ecosystem", "Portfolios", "Bridge"]}
      >
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[#D56630]" />
          <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
            The Bridge to Industry
          </h4>
        </div>
        <p className="mt-1 font-body text-xs text-[#5A4746]">
          Long-term outcomes we build toward every semester.
        </p>

        <div className="mt-4 space-y-2.5">
          {[
            {
              step: "01",
              title: "Verified Technical Portfolios",
              desc: "Every member leaves with shipped, documented systems.",
            },
            {
              step: "02",
              title: "Production Engineering Habits",
              desc: "Code reviews, clean Git workflows, and architecture clarity.",
            },
            {
              step: "03",
              title: "Direct Industry Network",
              desc: "Real exposure to tech partners across Cyberjaya.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/65 p-3"
            >
              <span className="font-display text-xs font-extrabold text-[#D56630] tabular-nums">
                {item.step}
              </span>
              <div>
                <p className="font-display text-xs font-bold text-[#4B0118]">
                  {item.title}
                </p>
                <p className="mt-0.5 font-body text-[11px] text-[#5A4746]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </FloatingSheet>
    );
  }

  return (
    <FloatingSheet
      sidebarTitle="HODOS · MISSION"
      activeItem="Outcomes"
      sidebarItems={["Outcomes", "Workshops", "Sprints", "Demos"]}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Target className="h-4 w-4 text-[#D56630]" />
          <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
            Execution Checklist
          </h4>
        </div>
        <Sparkles className="h-4 w-4 text-[#D56630]" />
      </div>
      <p className="mt-1 font-body text-xs text-[#5A4746]">
        The core habits that turn learners into builders.
      </p>

      <ul className="mt-4 space-y-2.5">
        {[
          { done: true, label: "Weekly hands-on technical workshops" },
          { done: true, label: "Mentor feedback on active student builds" },
          { done: true, label: "Team sprints on real partner briefs" },
          { done: false, label: "Public demo day & portfolio showcase" },
          { done: false, label: "Cross-university innovation collaborations" },
        ].map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2.5 rounded-xl border border-[#4B0118]/8 bg-[#F5F0E7]/55 px-3 py-2"
          >
            {item.done ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D56630]" />
            ) : (
              <Circle className="h-4 w-4 shrink-0 text-[#4B0118]/30" />
            )}
            <span
              className={`font-body text-xs ${
                item.done
                  ? "text-[#4B0118]/55 line-through"
                  : "font-medium text-[#4B0118]"
              }`}
            >
              {item.label}
            </span>
          </li>
        ))}
      </ul>
    </FloatingSheet>
  );
}

export function AboutShowcaseSection() {
  const [activeId, setActiveId] = useState<AboutTabId>("about");
  const { navigateWithTransition } = usePageTransition();
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  // Calm scroll-linked float & slight straighten on the preview sheet
  const sheetY = useTransform(scrollYProgress, [0, 0.5, 1], [28, 0, -24]);
  const sheetRotate = useTransform(scrollYProgress, [0, 0.5, 1], [2.4, 0.8, -0.8]);

  const activeTab =
    ABOUT_TABS.find((t) => t.id === activeId) ?? ABOUT_TABS[0];

  const handleCtaClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: AboutTabItem,
  ) => {
    if (tab.ctaHref.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(tab.ctaHref);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    e.preventDefault();
    navigateWithTransition(
      tab.ctaHref,
      tab.ctaPageTitle ?? tab.label.toUpperCase(),
      e,
    );
  };

  return (
    <section
      ref={stageRef}
      data-light-nav-surface="true"
      className="relative overflow-x-clip bg-[#F5F0E7] pt-32 pb-16 sm:pt-36 sm:pb-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_CALM }}
          className="text-center"
        >
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.26em] text-[#D56630]">
            About HODOS LAB
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.25rem,5.2vw,4rem)] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#4B0118]">
            <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.22em]">
              <SplitRollWord word="Identity," />
              <SplitRollWord word="Vision." />
            </span>
            <br />
            <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.22em] text-[#D56630]">
              <SplitRollWord word="One" />
              <SplitRollWord word="Path" />
              <SplitRollWord word="Forward." />
            </span>
          </h1>

          {/* Centered Pill Switcher */}
          <div
            role="tablist"
            aria-label="About HODOS LAB sections"
            className="mt-9 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full bg-[#E8E0D5]/90 p-1.5"
          >
            {ABOUT_TABS.map((tab) => {
              const isActive = tab.id === activeId;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveId(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-2 font-heading text-xs font-bold tracking-[0.02em] transition-colors duration-300 sm:px-5 sm:text-sm ${
                    isActive
                      ? "text-[#4B0118]"
                      : "text-[#5A4746]/80 hover:text-[#4B0118]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="about-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[#FBF7EF] shadow-[0_6px_18px_-8px_rgba(75,1,24,0.22)]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Rounded Showcase Panel */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.12, ease: EASE_CALM }}
          className="mt-10 overflow-hidden rounded-[2rem] border border-[#4B0118]/10 bg-[#ECE3D8] px-6 py-10 sm:mt-12 sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.34, ease: EASE_CALM }}
                >
                  <p className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D56630]">
                    {activeTab.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.025em] text-[#4B0118] sm:text-4xl">
                    {activeTab.headline}
                  </h2>
                  <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-[#4B0118]/78 sm:text-base">
                    {activeTab.body}
                  </p>

                  <Link
                    href={activeTab.ctaHref}
                    onClick={(e) => handleCtaClick(e, activeTab)}
                    className="group/cta mt-7 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#D56630] to-[#A2432D] px-6 py-3 font-heading text-sm font-bold text-[#FEE7D1] shadow-[0_12px_26px_-12px_rgba(162,67,45,0.55)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
                  >
                    {activeTab.ctaLabel}
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Floating Tilted Sheet with Calm Scroll Parallax */}
            <motion.div
              style={{ y: sheetY, rotate: sheetRotate }}
              className="lg:col-span-7 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, x: 20, scale: 0.985 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: -16, scale: 0.985 }}
                  transition={{ duration: 0.38, ease: EASE_CALM }}
                >
                  <TabPreviewCard tab={activeTab.id} />
                </motion.div>
              </AnimatePresence>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
