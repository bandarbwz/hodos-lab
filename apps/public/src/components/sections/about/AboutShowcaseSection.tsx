/**
 * @file apps/public/src/components/sections/about/AboutShowcaseSection.tsx
 * @description
 * Interactive pill-tab showcase for the `/about` page with uniform fixed-size
 * card stage, interactive sidebar index inside every floating sheet, playable
 * checklist in Mission -> Outcomes, unified `HodosButton` CTAs, and smooth
 * spring-driven scroll animations.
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
 * Exported so `/about` can render it seamlessly across the entire page.
 */
const ACCENT_TRIANGLES = [
  { points: "96,166.3 144,83.1 192,166.3", fill: "#D56630", opacity: 0.2 },
  { points: "144,83.1 192,166.3 240,83.1", fill: "#D98D6E", opacity: 0.24 },
  { points: "48,249.4 96,166.3 144,249.4", fill: "#4B0118", opacity: 0.12 },
  { points: "192,332.6 240,249.4 288,332.6", fill: "#A2432D", opacity: 0.18 },
  { points: "288,166.3 336,83.1 384,166.3", fill: "#4B0118", opacity: 0.08 },
  { points: "1056,166.3 1104,83.1 1152,166.3", fill: "#4B0118", opacity: 0.14 },
  { points: "1152,166.3 1200,83.1 1248,166.3", fill: "#D56630", opacity: 0.24 },
  { points: "1104,249.4 1152,166.3 1200,249.4", fill: "#D98D6E", opacity: 0.26 },
  { points: "1200,249.4 1248,166.3 1296,249.4", fill: "#A2432D", opacity: 0.18 },
  { points: "1248,166.3 1296,83.1 1344,166.3", fill: "#4B0118", opacity: 0.1 },
  { points: "1200,415.7 1248,332.6 1296,415.7", fill: "#D56630", opacity: 0.16 },
  { points: "144,415.7 192,332.6 240,415.7", fill: "#D98D6E", opacity: 0.22 },
  { points: "96,582.0 144,498.8 192,582.0", fill: "#D56630", opacity: 0.18 },
  { points: "1248,582.0 1296,498.8 1344,582.0", fill: "#4B0118", opacity: 0.12 },
  { points: "1152,582.0 1200,498.8 1248,582.0", fill: "#D98D6E", opacity: 0.2 },
  { points: "48,498.8 96,415.7 144,498.8", fill: "#A2432D", opacity: 0.14 },
  { points: "192,748.2 240,665.1 288,748.2", fill: "#4B0118", opacity: 0.1 },
  { points: "1056,748.2 1104,665.1 1152,748.2", fill: "#D56630", opacity: 0.16 },
];

export function AboutTriangleBackdrop() {
  return (
    <svg
      viewBox="0 0 1440 860"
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
            strokeOpacity="0.085"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </pattern>
      </defs>
      <rect width="1440" height="860" fill="url(#about-equilateral-grid)" />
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
      <polygon
        points="32,125 96,14 160,125"
        stroke="#4B0118"
        strokeOpacity="0.12"
        strokeWidth="1"
      />
      <polygon points="128,180 192,69 256,180" fill="#D98D6E" fillOpacity="0.18" />
    </svg>
  );
}

/** Fixed-height floating sheet with animated, clickable sidebar index */
function FloatingSheet({
  sheetId,
  sidebarTitle,
  activeItem,
  sidebarItems,
  onSelectItem,
  children,
}: {
  sheetId: string;
  sidebarTitle: string;
  activeItem: string;
  sidebarItems: string[];
  onSelectItem: (item: string) => void;
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-[348px] flex-col overflow-hidden rounded-2xl border border-[#4B0118]/14 bg-[#FBF7EF] shadow-[0_28px_60px_-28px_rgba(75,1,24,0.3)] sm:h-[354px]">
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

      <div className="grid flex-1 grid-cols-1 overflow-hidden sm:grid-cols-12">
        {/* Clickable animated sidebar */}
        <aside className="hidden border-r border-[#4B0118]/10 bg-[#F5F0E7]/75 p-4 sm:col-span-4 sm:block">
          <p className="mb-3 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#4B0118]/50">
            Index
          </p>
          <ul className="space-y-1">
            {sidebarItems.map((item) => {
              const isActive = item === activeItem;
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => onSelectItem(item)}
                    className={`relative w-full cursor-pointer rounded-lg px-2.5 py-2 text-left font-body text-xs font-semibold transition-colors duration-200 ${
                      isActive
                        ? "text-[#FEE7D1]"
                        : "text-[#4B0118]/70 hover:bg-[#4B0118]/5 hover:text-[#4B0118]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId={`sheet-index-${sheetId}`}
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-[#D56630]"
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </aside>

        {/* Main animated sheet body */}
        <div className="relative flex flex-col justify-between overflow-hidden p-5 sm:col-span-8 sm:p-6">
          {/* Mobile quick-switcher row */}
          <div className="mb-3 flex flex-wrap gap-1.5 sm:hidden">
            {sidebarItems.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => onSelectItem(item)}
                className={`rounded-full px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.06em] ${
                  item === activeItem
                    ? "bg-[#D56630] text-[#FEE7D1]"
                    : "bg-[#4B0118]/8 text-[#4B0118]/75"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`${sheetId}-${activeItem}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_CALM }}
              className="flex flex-1 flex-col justify-between"
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

const DEFAULT_CHECKLIST = [
  { id: "workshops", done: true, label: "Weekly hands-on technical workshops" },
  { id: "mentors", done: true, label: "Mentor feedback on active student builds" },
  { id: "sprints", done: true, label: "Team sprints on real partner briefs" },
  { id: "demo", done: false, label: "Public demo day & portfolio showcase" },
  { id: "collab", done: false, label: "Cross-university innovation collaborations" },
];

function TabPreviewCard({ tab }: { tab: AboutTabId }) {
  const [aboutIdx, setAboutIdx] = useState("Overview");
  const [identityIdx, setIdentityIdx] = useState("Etymology");
  const [visionIdx, setVisionIdx] = useState("2027 Horizon");
  const [missionIdx, setMissionIdx] = useState("Outcomes");
  const [checklist, setChecklist] = useState(DEFAULT_CHECKLIST);

  const toggleCheck = (id: string) => {
    setChecklist((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  if (tab === "about") {
    return (
      <FloatingSheet
        sheetId="about"
        sidebarTitle="HODOS LAB · STUDIO"
        activeItem={aboutIdx}
        sidebarItems={["Overview", "Tracks", "Mentorship", "Cyberjaya"]}
        onSelectItem={setAboutIdx}
      >
        {aboutIdx === "Overview" && (
          <>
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
          </>
        )}

        {aboutIdx === "Tracks" && (
          <>
            <div>
              <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
                Core Technical Tracks
              </h4>
              <p className="mt-1 font-body text-xs text-[#5A4746]">
                Focused pathways designed around real engineering output.
              </p>
              <div className="mt-4 space-y-2.5">
                {[
                  { num: "01", title: "Software Engineering", sub: "Web apps, APIs & clean architecture" },
                  { num: "02", title: "Applied AI & Data", sub: "LLM workflows, RAG & analytics" },
                  { num: "03", title: "UI/UX & Product Design", sub: "Systems, prototypes & brand polish" },
                ].map((track) => (
                  <div key={track.num} className="flex items-center gap-3 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 px-3.5 py-2.5">
                    <span className="font-display text-xs font-extrabold text-[#D56630] tabular-nums">{track.num}</span>
                    <div>
                      <p className="font-display text-xs font-bold text-[#4B0118]">{track.title}</p>
                      <p className="font-body text-[11px] text-[#5A4746]">{track.sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D56630]">
              Practical · Portfolio-Ready · Peer Reviewed
            </p>
          </>
        )}

        {aboutIdx === "Mentorship" && (
          <>
            <div>
              <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
                Industry Mentorship
              </h4>
              <p className="mt-1 font-body text-xs text-[#5A4746]">
                Direct feedback loops from practitioners shipping production systems.
              </p>
              <div className="mt-4 space-y-2.5">
                {[
                  { title: "Architecture Reviews", desc: "Clear technical critiques before code hits main." },
                  { title: "Weekly Office Hours", desc: "Unblock bugs and sharpen engineering judgment." },
                  { title: "Demo Defense", desc: "Present decisions like a real product team." },
                ].map((m) => (
                  <div key={m.title} className="rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3">
                    <p className="font-display text-xs font-bold text-[#4B0118]">{m.title}</p>
                    <p className="mt-0.5 font-body text-[11px] text-[#5A4746]">{m.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#4B0118]/55">
              Vetted Partners & Senior Engineers
            </p>
          </>
        )}

        {aboutIdx === "Cyberjaya" && (
          <>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#D56630]/12 px-2.5 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#D56630]">
                <MapPin className="h-3 w-3" /> Selangor, Malaysia
              </span>
              <h4 className="mt-3 font-display text-xl font-extrabold tracking-[-0.02em] text-[#4B0118]">
                Rooted in Cyberjaya&rsquo;s Tech Hub
              </h4>
              <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
                Operating where universities, startups, and innovation communities intersect — turning campus ambition into ecosystem-ready talent.
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3">
                  <p className="font-heading text-[10px] uppercase tracking-[0.12em] text-[#4B0118]/50">Base</p>
                  <p className="mt-1 font-display text-sm font-bold text-[#4B0118]">City University</p>
                </div>
                <div className="rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3">
                  <p className="font-heading text-[10px] uppercase tracking-[0.12em] text-[#4B0118]/50">Network</p>
                  <p className="mt-1 font-display text-sm font-bold text-[#4B0118]">Industry Partners</p>
                </div>
              </div>
            </div>
            <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D56630]">
              EST. 2027 · Open to Collaborators
            </p>
          </>
        )}
      </FloatingSheet>
    );
  }

  if (tab === "identity") {
    return (
      <FloatingSheet
        sheetId="identity"
        sidebarTitle="HODOS · IDENTITY"
        activeItem={identityIdx}
        sidebarItems={["Etymology", "Symbol", "Palette", "Voice"]}
        onSelectItem={setIdentityIdx}
      >
        {identityIdx === "Etymology" && (
          <>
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
                  <svg viewBox="0 0 100 100" aria-hidden="true" className="h-6 w-6" fill="currentColor">
                    <path d="M 41 4 L 59 4 L 98 98 L 76 98 L 50 32 L 24 98 L 2 98 Z" />
                  </svg>
                </div>
              </div>
              <p className="mt-3 font-body text-xs leading-relaxed text-[#5A4746]">
                Literally translated as <em>&ldquo;the way&rdquo;</em> or <em>&ldquo;the path&rdquo;</em> — symbolizing structured progression from curiosity to real engineering mastery.
              </p>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[
                { name: "Burgundy", hex: "#4B0118", text: "text-[#FEE7D1]" },
                { name: "Copper", hex: "#D56630", text: "text-[#FEE7D1]" },
                { name: "Rose", hex: "#D98D6E", text: "text-[#4B0118]" },
                { name: "Ivory", hex: "#FEE7D1", text: "text-[#4B0118]" },
              ].map((s) => (
                <div key={s.hex} className={`rounded-lg border border-[#4B0118]/12 p-2.5 ${s.text}`} style={{ backgroundColor: s.hex }}>
                  <p className="font-heading text-[9px] font-bold uppercase tracking-[0.06em]">{s.name}</p>
                  <p className="mt-2 font-mono text-[9px] opacity-85">{s.hex}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {identityIdx === "Symbol" && (
          <>
            <div className="flex flex-1 flex-col items-center justify-center rounded-xl bg-[#4B0118] p-6 text-center text-[#FEE7D1]">
              <svg viewBox="0 0 100 100" aria-hidden="true" className="h-16 w-16" fill="currentColor">
                <path d="M 41 4 L 59 4 L 98 98 L 76 98 L 50 32 L 24 98 L 2 98 Z" />
              </svg>
              <p className="mt-4 font-display text-sm font-extrabold uppercase tracking-[0.14em]">
                The Apex (Λ)
              </p>
              <p className="mt-1 max-w-xs font-body text-xs text-[#FEE7D1]/75">
                Crossbar-less geometry representing upward momentum and an unobstructed path forward.
              </p>
            </div>
          </>
        )}

        {identityIdx === "Palette" && (
          <>
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Color System</h4>
              <p className="mt-1 font-body text-xs text-[#5A4746]">Warm authority grounded in burgundy, copper, and ivory.</p>
              <div className="mt-4 space-y-2">
                {[
                  { name: "Deep Burgundy", role: "Primary Canvas & Headings", hex: "#4B0118" },
                  { name: "Copper Orange", role: "Accents & Key Highlights", hex: "#D56630" },
                  { name: "Soft Rose", role: "Geometric Layers", hex: "#D98D6E" },
                  { name: "Warm Ivory", role: "Light Surfaces & Ink", hex: "#FEE7D1" },
                ].map((c) => (
                  <div key={c.hex} className="flex items-center justify-between rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/75 px-3 py-2">
                    <div className="flex items-center gap-3">
                      <span className="h-6 w-6 rounded-md border border-[#4B0118]/15" style={{ backgroundColor: c.hex }} />
                      <div>
                        <p className="font-display text-xs font-bold text-[#4B0118]">{c.name}</p>
                        <p className="font-body text-[10px] text-[#5A4746]">{c.role}</p>
                      </div>
                    </div>
                    <span className="font-mono text-[10px] text-[#4B0118]/70">{c.hex}</span>
                  </div>
                ))}
              </div>
            </div>
            <div />
          </>
        )}

        {identityIdx === "Voice" && (
          <>
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Brand Voice</h4>
              <p className="mt-1 font-body text-xs text-[#5A4746]">How HODOS LAB speaks across workshops, code, and events.</p>
              <div className="mt-4 grid grid-cols-2 gap-3">
                {[
                  { word: "Direct", desc: "Clear facts, zero empty buzzwords." },
                  { word: "Builder-First", desc: "Proof over promises every time." },
                  { word: "Grounded", desc: "Serious engineering without arrogance." },
                  { word: "Ambitious", desc: "Built for global technical standards." },
                ].map((v) => (
                  <div key={v.word} className="rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3">
                    <p className="font-display text-sm font-extrabold text-[#D56630]">{v.word}</p>
                    <p className="mt-1 font-body text-[11px] text-[#5A4746]">{v.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div />
          </>
        )}
      </FloatingSheet>
    );
  }

  if (tab === "vision") {
    return (
      <FloatingSheet
        sheetId="vision"
        sidebarTitle="HODOS · VISION"
        activeItem={visionIdx}
        sidebarItems={["2027 Horizon", "Ecosystem", "Portfolios", "Bridge"]}
        onSelectItem={setVisionIdx}
      >
        {visionIdx === "2027 Horizon" && (
          <>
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
                { step: "01", title: "Verified Technical Portfolios", desc: "Every member leaves with shipped, documented systems." },
                { step: "02", title: "Production Engineering Habits", desc: "Code reviews, clean Git workflows, and architecture clarity." },
                { step: "03", title: "Direct Industry Network", desc: "Real exposure to tech partners across Cyberjaya." },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 p-3">
                  <span className="font-display text-xs font-extrabold text-[#D56630] tabular-nums">{item.step}</span>
                  <div>
                    <p className="font-display text-xs font-bold text-[#4B0118]">{item.title}</p>
                    <p className="mt-0.5 font-body text-[11px] text-[#5A4746]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {visionIdx === "Ecosystem" && (
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Connected Ecosystem</h4>
              <p className="mt-1 font-body text-xs leading-relaxed text-[#5A4746]">
                Uniting student developers, university faculties, and industry partners under one active build culture.
              </p>
              <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
                {["Students", "Mentors", "Partners"].map((node) => (
                  <div key={node} className="rounded-xl border border-[#4B0118]/12 bg-[#4B0118] px-2 py-4 font-display text-xs font-bold text-[#FEE7D1]">
                    {node}
                  </div>
                ))}
              </div>
            </div>
            <p className="rounded-xl bg-[#D56630]/10 px-3 py-2 font-body text-xs text-[#4B0118]">
              Shared sprints create mutual value for every partner in Cyberjaya.
            </p>
          </div>
        )}

        {visionIdx === "Portfolios" && (
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Proof Over Certificates</h4>
              <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
                Employers hire builders who can explain real trade-offs. Every cohort documents live repositories, demos, and architecture notes.
              </p>
              <div className="mt-4 space-y-2">
                {["Live Deployed Demo URL", "Clean Open-Source Repository", "Technical Write-Up & Metrics"].map((p) => (
                  <div key={p} className="flex items-center gap-2 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 px-3 py-2.5 font-body text-xs font-medium text-[#4B0118]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#D56630]" /> {p}
                  </div>
                ))}
              </div>
            </div>
            <div />
          </div>
        )}

        {visionIdx === "Bridge" && (
          <div className="flex flex-1 flex-col justify-between">
            <div>
              <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Classroom → Industry</h4>
              <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
                Closing the gap between academic assignments and the pace, quality bar, and collaboration of modern engineering teams.
              </p>
              <div className="mt-5 flex items-center justify-between gap-2">
                <div className="flex-1 rounded-xl border border-[#4B0118]/12 bg-[#F5F0E7] p-3 text-center">
                  <p className="font-heading text-[10px] font-bold uppercase text-[#4B0118]/50">Start</p>
                  <p className="mt-1 font-display text-xs font-bold text-[#4B0118]">Theory</p>
                </div>
                <span className="font-display text-sm font-extrabold text-[#D56630]">→</span>
                <div className="flex-1 rounded-xl bg-[#D56630] p-3 text-center text-[#FEE7D1]">
                  <p className="font-heading text-[10px] font-bold uppercase opacity-80">Lab</p>
                  <p className="mt-1 font-display text-xs font-bold">Practice</p>
                </div>
                <span className="font-display text-sm font-extrabold text-[#D56630]">→</span>
                <div className="flex-1 rounded-xl bg-[#4B0118] p-3 text-center text-[#FEE7D1]">
                  <p className="font-heading text-[10px] font-bold uppercase opacity-75">Goal</p>
                  <p className="mt-1 font-display text-xs font-bold">Industry</p>
                </div>
              </div>
            </div>
            <div />
          </div>
        )}
      </FloatingSheet>
    );
  }

  return (
    <FloatingSheet
      sheetId="mission"
      sidebarTitle="HODOS · MISSION"
      activeItem={missionIdx}
      sidebarItems={["Outcomes", "Workshops", "Sprints", "Demos"]}
      onSelectItem={setMissionIdx}
    >
      {missionIdx === "Outcomes" && (
        <>
          <div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="h-4 w-4 text-[#D56630]" />
                <h4 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#4B0118]">
                  Execution Checklist
                </h4>
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#4B0118]/8 px-2 py-0.5 font-heading text-[10px] font-bold text-[#4B0118] tabular-nums">
                <Sparkles className="h-3 w-3 text-[#D56630]" />
                {checklist.filter((c) => c.done).length}/{checklist.length}
              </span>
            </div>
            <p className="mt-1 font-body text-xs text-[#5A4746]">
              Tap any milestone to toggle your progress.
            </p>
          </div>

          <ul className="space-y-2">
            {checklist.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/75 px-3 py-2 text-left transition-colors duration-200 hover:border-[#D56630]/40 hover:bg-[#F5F0E7]"
                >
                  <motion.span
                    key={String(item.done)}
                    initial={{ scale: 0.75 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 500, damping: 24 }}
                    className="shrink-0"
                  >
                    {item.done ? (
                      <CheckCircle2 className="h-4 w-4 text-[#D56630]" />
                    ) : (
                      <Circle className="h-4 w-4 text-[#4B0118]/35" />
                    )}
                  </motion.span>
                  <span
                    className={`font-body text-xs transition-colors ${
                      item.done
                        ? "text-[#4B0118]/50 line-through"
                        : "font-medium text-[#4B0118]"
                    }`}
                  >
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </>
      )}

      {missionIdx === "Workshops" && (
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Hands-On Workshops</h4>
            <p className="mt-1 font-body text-xs text-[#5A4746]">Every session ends with something running in your browser or terminal.</p>
            <div className="mt-4 space-y-2.5">
              {["Modern Full-Stack & TypeScript", "Applied AI, Prompting & RAG", "Git Workflows & Code Reviews"].map((w, i) => (
                <div key={w} className="flex items-center justify-between rounded-xl border border-[#4B0118]/10 bg-[#F5F0E7]/80 px-3.5 py-2.5">
                  <span className="font-display text-xs font-bold text-[#4B0118]">{w}</span>
                  <span className="font-heading text-[10px] font-bold text-[#D56630]">0{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
          <div />
        </div>
      )}

      {missionIdx === "Sprints" && (
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Collaborative Sprints</h4>
            <p className="mt-1 font-body text-xs text-[#5A4746]">Rapid team execution under realistic deadlines and technical constraints.</p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-xl bg-[#4B0118] p-4 text-[#FEE7D1]">
                <p className="font-display text-2xl font-extrabold">48h</p>
                <p className="mt-1 font-body text-[11px] opacity-80">Build Sprints</p>
              </div>
              <div className="rounded-xl bg-[#D56630] p-4 text-[#FEE7D1]">
                <p className="font-display text-2xl font-extrabold">100%</p>
                <p className="mt-1 font-body text-[11px] opacity-90">Team Shipped</p>
              </div>
            </div>
          </div>
          <div />
        </div>
      )}

      {missionIdx === "Demos" && (
        <div className="flex flex-1 flex-col justify-between">
          <div>
            <h4 className="font-display text-lg font-extrabold text-[#4B0118]">Public Demo Days</h4>
            <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
              No slide-only presentations. Builders demo working software live in front of peers, faculty, and industry mentors.
            </p>
            <div className="mt-4 rounded-xl border border-[#D56630]/25 bg-[#D56630]/10 p-4 font-body text-xs font-medium text-[#4B0118]">
              Real demos turn student effort into memorable credibility.
            </div>
          </div>
          <div />
        </div>
      )}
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
      className="relative pt-32 pb-20 sm:pt-36 sm:pb-24"
    >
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
            className="mt-9 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#4B0118]/12 bg-[#FBF7EF]/90 p-1.5 backdrop-blur-md"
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
          className="relative mt-10 flex min-h-[468px] items-center overflow-hidden rounded-[2rem] border border-[#4B0118]/14 bg-gradient-to-br from-[#F0E6DA]/95 via-[#ECE0D3]/95 to-[#E5D3C2]/95 px-6 py-10 backdrop-blur-[2px] will-change-transform sm:mt-12 sm:px-10 lg:h-[468px] lg:px-14"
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
