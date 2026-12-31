/**
 * @file apps/public/src/components/sections/about/AboutShowcaseSection.tsx
 * @description
 * Interactive pill-tab showcase for the `/about` page with HODOS LAB's
 * equilateral triangle geometric backdrop, uniform fixed-size card stage,
 * unified `HodosButton` CTAs, and smooth spring-driven scroll animations.
 * Tabs: About -> Identity -> Vision -> Mission.
 */
"use client";

import React, { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  CheckCircle2,
  Circle,
  Compass,
  Layers,
  MapPin,
  Sparkles,
  Target,
} from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { HodosButton } from "@/components/shared/HodosButton";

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
    label: "Identity",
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

/**
 * Light-surface equilateral triangle lattice echoing the Home Hero geometry,
 * with sparse colored brand triangles (#4B0118, #D56630, #D98D6E, #A2432D).
 */
const ACCENT_TRIANGLES = [
  { points: "96,166.3 144,83.1 192,166.3", fill: "#D56630", opacity: 0.22 },
  { points: "144,83.1 192,166.3 240,83.1", fill: "#D98D6E", opacity: 0.28 },
  { points: "48,249.4 96,166.3 144,249.4", fill: "#4B0118", opacity: 0.14 },
  { points: "192,332.6 240,249.4 288,332.6", fill: "#A2432D", opacity: 0.2 },
  { points: "288,166.3 336,83.1 384,166.3", fill: "#4B0118", opacity: 0.08 },
  { points: "1056,166.3 1104,83.1 1152,166.3", fill: "#4B0118", opacity: 0.16 },
  { points: "1152,166.3 1200,83.1 1248,166.3", fill: "#D56630", opacity: 0.26 },
  { points: "1104,249.4 1152,166.3 1200,249.4", fill: "#D98D6E", opacity: 0.3 },
  { points: "1200,249.4 1248,166.3 1296,249.4", fill: "#A2432D", opacity: 0.2 },
  { points: "1248,166.3 1296,83.1 1344,166.3", fill: "#4B0118", opacity: 0.1 },
  { points: "1200,415.7 1248,332.6 1296,415.7", fill: "#D56630", opacity: 0.18 },
  { points: "144,415.7 192,332.6 240,415.7", fill: "#D98D6E", opacity: 0.24 },
  { points: "96,582.0 144,498.8 192,582.0", fill: "#D56630", opacity: 0.2 },
  { points: "1248,582.0 1296,498.8 1344,582.0", fill: "#4B0118", opacity: 0.14 },
  { points: "1152,582.0 1200,498.8 1248,582.0", fill: "#D98D6E", opacity: 0.22 },
  { points: "48,498.8 96,415.7 144,498.8", fill: "#A2432D", opacity: 0.16 },
];

function AboutTriangleBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 820"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="pointer-events-none size-full"
    >
      <defs>
        <pattern
          id="about-equilateral-grid"
          width="96"
          height="83.1384"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M 0 83.1384 L 48 0 L 96 83.1384 M 0 0 L 96 0 M 0 83.1384 L 96 83.1384"
            fill="none"
            stroke="#4B0118"
            strokeOpacity="0.09"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </pattern>
      </defs>
      <rect width="1440" height="820" fill="url(#about-equilateral-grid)" />
      {ACCENT_TRIANGLES.map((tri, idx) => (
        <polygon
          key={idx}
          points={tri.points}
          fill={tri.fill}
          fillOpacity={tri.opacity}
          className="animate-hodos-geo-pulse"
          style={{ animationDelay: `${idx * 180}ms` }}
        />
      ))}
    </svg>
  );
}

/** Subtle colored triangle accent tucked in the corner of the showcase panel */
function PanelTriangleAccent() {
  return (
    <svg
      viewBox="0 0 260 180"
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-2 -left-2 h-40 w-60 opacity-90"
      fill="none"
    >
      <polygon points="0,180 64,69 128,180" fill="#4B0118" fillOpacity="0.08" />
      <polygon points="64,180 128,69 192,180" fill="#D56630" fillOpacity="0.14" />
      <polygon points="32,125 96,14 160,125" stroke="#4B0118" strokeOpacity="0.12" strokeWidth="1" />
      <polygon points="128,180 192,69 256,180" fill="#D98D6E" fillOpacity="0.18" />
    </svg>
  );
}

/** Fixed-height floating sheet matching HODOS LAB's ivory/burgundy palette */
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
    <div className="flex h-[340px] flex-col overflow-hidden rounded-2xl border border-[#4B0118]/14 bg-[#FBF7EF] shadow-[0_28px_60px_-28px_rgba(75,1,24,0.3)] sm:h-[350px]">
      {/* Top chrome bar */}
      <div className="flex shrink-0 items-center justify-between border-b border-[#4B0118]/10 bg-[#4B0118] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#D56630]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#D98D6E]/80" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FEE7D1]/35" />
        </div>
        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#FEE7D1]/85">
          {sidebarTitle}
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 sm:grid-cols-12">
        {/* Compact sidebar */}
        <aside className="hidden border-r border-[#4B0118]/10 bg-[#F5F0E7]/70 p-4 sm:col-span-4 sm:block">
          <p className="mb-3 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#4B0118]/50">
            Index
          </p>
          <ul className="space-y-1.5">
            {sidebarItems.map((item) => {
              const isActive = item === activeItem;
              return (
                <li
                  key={item}
                  className={`rounded-lg px-2.5 py-1.5 font-body text-xs font-medium ${
                    isActive
                      ? "bg-[#D56630] text-[#FEE7D1]"
                      : "text-[#4B0118]/70"
                  }`}
                >
                  {item}
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Main sheet body */}
        <div className="flex flex-col justify-between p-5 sm:col-span-8 sm:p-6">
          {children}
        </div>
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
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
                Studio Overview
              </h4>
              <p className="mt-1 font-body text-xs text-[#5A4746]">
                How student teams learn, collaborate, and ship.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#4B0118]/8 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#4B0118]">
              <MapPin className="h-3 w-3 text-[#D56630]" />
              Cyberjaya
            </span>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {[
              { label: "Operating Mode", value: "Project Studio" },
              { label: "Focus Areas", value: "AI & Software" },
              { label: "Guidance", value: "Industry Mentors" },
              { label: "Established", value: "EST. 2027" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3"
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
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-[#D56630]/25 bg-[#D56630]/10 px-3.5 py-2.5 font-body text-xs font-medium text-[#4B0118]">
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
        <div>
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
        </div>

        <div>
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
                className={`rounded-lg border border-[#4B0118]/12 p-2.5 ${swatch.text}`}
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
        <div>
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-[#D56630]" />
            <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
              The Bridge to Industry
            </h4>
          </div>
          <p className="mt-1 font-body text-xs text-[#5A4746]">
            Long-term outcomes we build toward every semester.
          </p>
        </div>

        <div className="space-y-2.5">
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
              className="flex items-start gap-3 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3"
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
      <div>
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
      </div>

      <ul className="space-y-2">
        {[
          { done: true, label: "Weekly hands-on technical workshops" },
          { done: true, label: "Mentor feedback on active student builds" },
          { done: true, label: "Team sprints on real partner briefs" },
          { done: false, label: "Public demo day & portfolio showcase" },
          { done: false, label: "Cross-university innovation collaborations" },
        ].map((item) => (
          <li
            key={item.label}
            className="flex items-center gap-2.5 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/75 px-3 py-2"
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
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });

  // Smooth spring-damped scroll progress for unmistakable, silky scroll animation
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });

  const bgY = useTransform(smoothProgress, [0, 1], [0, -72]);
  const cardY = useTransform(smoothProgress, [0, 1], [0, -34]);
  const cardScale = useTransform(smoothProgress, [0, 0.7, 1], [1, 0.99, 0.965]);
  const sheetY = useTransform(smoothProgress, [0, 1], [18, -56]);
  const sheetRotate = useTransform(smoothProgress, [0, 0.5, 1], [2.8, 0.6, -2.2]);

  const activeTab =
    ABOUT_TABS.find((t) => t.id === activeId) ?? ABOUT_TABS[0];

  return (
    <section
      ref={stageRef}
      data-light-nav-surface="true"
      className="relative overflow-x-clip bg-[#F5F0E7] pt-32 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Animated Equilateral Triangle Geometric Backdrop */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 will-change-transform"
      >
        <AboutTriangleBackdrop />
      </motion.div>

      {/* Soft center vignette so typography stays ultra-crisp */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,231,0.72)_0%,rgba(245,240,231,0.22)_58%,transparent_100%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE_CALM }}
          className="text-center"
        >
          <p className="font-heading text-[11px] font-bold uppercase tracking-[0.28em] text-[#4B0118]/65">
            Cyberjaya · Est. 2027
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.4rem,5.8vw,4.6rem)] font-extrabold uppercase leading-[1.02] tracking-[-0.03em] text-[#4B0118]">
            <span className="group/heading inline-flex flex-wrap items-center justify-center gap-x-[0.24em]">
              <SplitRollWord word="ABOUT" />
              <span className="text-[#D56630]">
                <SplitRollWord word="HODOS" />
              </span>
              <span className="text-[#D56630]">
                <SplitRollWord word="LAB" useLogoA />
              </span>
            </span>
          </h1>

          {/* Centered Pill Switcher: About · Identity · Vision · Mission */}
          <div
            role="tablist"
            aria-label="About HODOS LAB sections"
            className="mt-9 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#4B0118]/12 bg-[#FBF7EF]/85 p-1.5 backdrop-blur-md"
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
                  className={`relative cursor-pointer rounded-full px-5 py-2 font-heading text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-300 sm:px-6 sm:text-[13px] ${
                    isActive
                      ? "text-[#FEE7D1]"
                      : "text-[#4B0118]/70 hover:text-[#4B0118]"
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
                      className="absolute inset-0 rounded-full bg-[#4B0118]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Fixed-Size Rounded Showcase Card with Scroll Parallax & Triangle Accents */}
        <motion.div
          style={{ y: cardY, scale: cardScale }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.78, delay: 0.12, ease: EASE_CALM }}
          className="relative mt-10 flex min-h-[460px] items-center overflow-hidden rounded-[2rem] border border-[#4B0118]/14 bg-gradient-to-br from-[#F0E6DA] via-[#ECE0D3] to-[#E5D3C2] px-6 py-10 will-change-transform sm:mt-12 sm:px-10 lg:h-[468px] lg:px-14"
        >
          <PanelTriangleAccent />

          <div className="relative z-10 grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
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
                  <p className="mt-4 max-w-md font-body text-sm leading-relaxed text-[#4B0118]/80 sm:text-base">
                    {activeTab.body}
                  </p>

                  <div className="mt-8">
                    <HodosButton
                      href={activeTab.ctaHref}
                      label={activeTab.ctaLabel}
                      pageTitle={activeTab.ctaPageTitle}
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Floating Tilted Sheet with Smooth Scroll Motion */}
            <motion.div
              style={{ y: sheetY, rotate: sheetRotate }}
              className="lg:col-span-7 will-change-transform"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, x: 22, scale: 0.985 }}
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
