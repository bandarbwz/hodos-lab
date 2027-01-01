/**
 * @file apps/public/src/app/get-involved/page.tsx
 * @description
 * Public Get Involved Page (`/get-involved`).
 * Matches the `/about` Warm Ivory + equilateral triangle visual system:
 *   - Seamless `#F5F0E7` canvas with `AboutTriangleBackdrop`
 *   - Centered 2-tone `Sora` heading with `SplitRollWord`
 *   - Unified pill switcher merging **Join Us** and **Send Message** into one
 *     interactive showcase panel with smooth `AnimatePresence` + `layoutId` motion
 *   - Compact **Partner with HODOS LAB** editorial note tucked cleanly inside the panel
 *   - No `Step 01 / Step 02 / Step 03` cards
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
  ArrowUpRight,
  CheckCircle2,
  Handshake,
  Instagram,
  Linkedin,
  Mail,
  Send,
  Youtube,
} from "lucide-react";
import { AboutTriangleBackdrop } from "@/components/sections/about/AboutShowcaseSection";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { SITE_CONFIG } from "@/config/site";
import {
  submitContactMessage,
  submitJoinApplication,
} from "@/lib/contentService";

type InvolvedTabId = "join" | "message";

const INTEREST_OPTIONS = [
  "Software Engineering",
  "Applied AI",
  "UI/UX & Product Design",
  "Hardware & Prototyping",
  "Operations & Events",
  "Other",
];

/**
 * Staggered word mask-roll reveal matching the site's vertical slot-roll
 * motion language on tab switches + hover per-letter roll via `SplitRollWord`.
 */
function HeadlineSlotReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const words = text.split(" ");
  return (
    <span className={`group/heading inline-flex flex-wrap gap-x-[0.26em] ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="inline-block overflow-hidden pb-[0.06em]"
        >
          <motion.span
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-110%" }}
            transition={{
              duration: 0.42,
              delay: idx * 0.045,
              ease: [0.76, 0, 0.24, 1],
            }}
            className="inline-block"
          >
            <SplitRollWord word={word} />
          </motion.span>
        </span>
      ))}
    </span>
  );
}

const TABS: {
  id: InvolvedTabId;
  label: string;
  eyebrow: string;
  headline: string;
  body: string;
  chromeTitle: string;
}[] = [
  {
    id: "join",
    label: "Join Us",
    eyebrow: "Membership Applications",
    headline: "Build with a real student studio.",
    body: "Apply to join HODOS LAB as a student builder. Our team reviews applications on a rolling basis and matches you with active briefs.",
    chromeTitle: "HODOS LAB · APPLY",
  },
  {
    id: "message",
    label: "Send Message",
    eyebrow: "Direct Contact",
    headline: "Questions, ideas, or collaborations.",
    body: "Reach out directly to our core team about workshops, mentorship, partnerships, or upcoming project cohorts.",
    chromeTitle: "HODOS LAB · MESSAGE",
  },
];

const EASE_CALM: [number, number, number, number] = [0.22, 1, 0.36, 1];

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

const INPUT_CLASS =
  "mt-1.5 w-full rounded-xl border border-[#4B0118]/16 bg-[#F5F0E7]/75 px-3.5 py-2.5 font-body text-sm text-[#211D1C] placeholder:text-[#4B0118]/40 transition-colors focus:border-[#D56630] focus:bg-[#FBF7EF] focus:outline-none";

const LABEL_CLASS =
  "block font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#4B0118]/75";

export default function GetInvolvedPage() {
  const [activeTabId, setActiveTabId] = useState<InvolvedTabId>("join");
  const [joinSubmitted, setJoinSubmitted] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [otherInterest, setOtherInterest] = useState("");
  const [contactSent, setContactSent] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end start"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.45,
  });
  const cardY = useTransform(smoothProgress, [0, 1], [0, -24]);
  const sheetY = useTransform(smoothProgress, [0, 1], [8, -28]);

  const activeTab = TABS.find((t) => t.id === activeTabId) ?? TABS[0];

  function toggleInterest(option: string) {
    setSelectedInterests((prev) => {
      const exists = prev.includes(option);
      if (exists && option === "Other") {
        setOtherInterest("");
      }
      return exists ? prev.filter((item) => item !== option) : [...prev, option];
    });
  }

  async function handleJoinSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const trimmedOther = otherInterest.trim();
    const finalInterests = selectedInterests.map((item) =>
      item === "Other" && trimmedOther ? `Other: ${trimmedOther}` : item
    );
    await submitJoinApplication({
      fullName: String(formData.get("fullName") ?? ""),
      universityEmail: String(formData.get("universityEmail") ?? ""),
      facultyProgramme: String(formData.get("faculty") ?? ""),
      yearOfStudy: String(formData.get("yearOfStudy") ?? ""),
      areasOfInterest: finalInterests,
      motivation: String(formData.get("motivation") ?? ""),
    });
    setJoinSubmitted(true);
  }

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await submitContactMessage({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    });
    setContactSent(true);
  }

  const socialLinks = [
    {
      label: "Email",
      value: SITE_CONFIG.contact.email,
      href: `mailto:${SITE_CONFIG.contact.email}`,
      icon: Mail,
      external: false,
    },
    {
      label: "Instagram",
      value: SITE_CONFIG.contact.instagramHandle,
      href: SITE_CONFIG.contact.instagramUrl,
      icon: Instagram,
      external: true,
    },
    {
      label: "LinkedIn",
      value: SITE_CONFIG.name,
      href: SITE_CONFIG.contact.linkedinUrl,
      icon: Linkedin,
      external: true,
    },
    {
      label: "YouTube",
      value: SITE_CONFIG.name,
      href: SITE_CONFIG.contact.youtubeUrl,
      icon: Youtube,
      external: true,
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#F5F0E7]">
      {/* Seamless Full-Page Equilateral Triangle Backdrop (matches /about) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <AboutTriangleBackdrop />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(245,240,231,0.52)_0%,rgba(245,240,231,0.12)_65%,transparent_100%)]" />
      </div>

      <section
        ref={stageRef}
        data-light-nav-surface="true"
        className="relative z-10 pt-32 pb-24 sm:pt-36 sm:pb-28"
      >
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          {/* Centered Header (matches /about) */}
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
                <SplitRollWord word="GET" />
                <span className="text-[#D56630]">
                  <SplitRollWord word="INVOLVED" />
                </span>
              </span>
            </h1>

            {/* Unified Pill Switcher: Join Us · Send Message */}
            <div
              role="tablist"
              aria-label="Get involved options"
              className="mt-9 inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-full border border-[#4B0118]/12 bg-[#FBF7EF]/90 p-1.5 backdrop-blur-md"
            >
              {TABS.map((tab) => {
                const isActive = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`relative cursor-pointer rounded-full px-6 py-2 font-heading text-xs font-bold uppercase tracking-[0.08em] transition-colors duration-300 sm:px-7 sm:text-[13px] ${
                      isActive
                        ? "text-[#FEE7D1]"
                        : "text-[#4B0118]/70 hover:text-[#4B0118]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="get-involved-tab-pill"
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

          {/* Rounded Showcase Panel (exact /about panel surface & geometry) */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.78, delay: 0.12, ease: EASE_CALM }}
            className="relative mt-10 overflow-hidden rounded-[2rem] border border-[#4B0118]/14 bg-gradient-to-br from-[#F0E6DA]/95 via-[#ECE0D3]/95 to-[#E5D3C2]/95 px-6 py-8 backdrop-blur-[2px] will-change-transform sm:mt-12 sm:px-10 sm:py-10 lg:px-12 lg:py-12"
          >
            <PanelTriangleAccent />

            <div className="relative z-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
              {/* Left Column: Active Intro (slot-roll animation) + Direct Channels + Editorial Partnership Note */}
              <div className="flex flex-col justify-between gap-7 lg:col-span-5">
                <div className="min-h-[170px]">
                  <AnimatePresence mode="wait">
                    <motion.div key={activeTab.id}>
                      <div className="overflow-hidden">
                        <motion.p
                          initial={{ y: "105%" }}
                          animate={{ y: "0%" }}
                          exit={{ y: "-105%" }}
                          transition={{
                            duration: 0.36,
                            ease: [0.76, 0, 0.24, 1],
                          }}
                          className="font-heading text-xs font-bold uppercase tracking-[0.2em] text-[#D56630]"
                        >
                          {activeTab.eyebrow}
                        </motion.p>
                      </div>
                      <h2 className="mt-3 font-display text-3xl font-extrabold leading-[1.1] tracking-[-0.025em] text-[#4B0118] sm:text-[2.15rem]">
                        <HeadlineSlotReveal text={activeTab.headline} />
                      </h2>
                      <motion.p
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.3, delay: 0.08, ease: EASE_CALM }}
                        className="mt-3.5 max-w-md font-body text-sm leading-relaxed text-[#4B0118]/80 sm:text-[15px]"
                      >
                        {activeTab.body}
                      </motion.p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="flex flex-col gap-6">
                  {/* Compact Direct Contact Links */}
                  <div>
                    <p className="mb-2.5 font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#4B0118]/55">
                      Direct Channels
                    </p>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {socialLinks.map((item) => {
                        const Icon = item.icon;
                        return (
                          <a
                            key={item.label}
                            href={item.href}
                            target={item.external ? "_blank" : undefined}
                            rel={item.external ? "noreferrer" : undefined}
                            className="group flex items-center gap-2.5 rounded-xl border border-[#4B0118]/10 bg-[#FBF7EF]/65 px-3 py-2.5 transition-colors hover:border-[#D56630]/50 hover:bg-[#FBF7EF]"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#4B0118] text-[#FEE7D1] transition-colors group-hover:bg-[#D56630]">
                              <Icon className="h-3.5 w-3.5" />
                            </span>
                            <div className="min-w-0">
                              <p className="font-heading text-[9px] font-bold uppercase tracking-[0.14em] text-[#4B0118]/55">
                                {item.label}
                              </p>
                              <p className="truncate font-body text-xs font-semibold text-[#4B0118]">
                                {item.value}
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Minimal Editorial Partnership Strip (no generic boxed callout) */}
                  <div className="flex items-start justify-between gap-4 border-t border-[#4B0118]/14 pt-4">
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 font-heading text-xs font-bold text-[#4B0118]">
                        <Handshake className="h-3.5 w-3.5 shrink-0 text-[#D56630]" />
                        Partner with HODOS LAB
                      </p>
                      <p className="mt-1 font-body text-xs leading-relaxed text-[#4B0118]/72">
                        Industry briefs, co-hosted workshops, and student
                        challenges.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTabId("message")}
                      className="inline-flex shrink-0 cursor-pointer items-center gap-1 border-b border-[#4B0118]/35 pb-0.5 font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#4B0118] transition-colors hover:border-[#D56630] hover:text-[#D56630]"
                    >
                      Inquire
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Column: Fixed-Height Floating Sheet with Merged Join Us / Send Message Forms */}
              <motion.div
                style={{ y: sheetY }}
                className="lg:col-span-7 will-change-transform"
              >
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#4B0118]/14 bg-[#FBF7EF] shadow-[0_28px_60px_-28px_rgba(75,1,24,0.3)] lg:min-h-[560px]">
                  {/* Top chrome bar matching /about floating sheet */}
                  <div className="flex shrink-0 items-center justify-between border-b border-[#4B0118]/10 bg-[#4B0118] px-4 py-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#D56630]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#D98D6E]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEE7D1]/35" />
                    </div>
                    <span className="font-heading text-[10px] font-bold uppercase tracking-[0.2em] text-[#FEE7D1]/85">
                      {activeTab.chromeTitle}
                    </span>
                  </div>

                  {/* Form Body */}
                  <div className="flex flex-1 flex-col p-5 sm:p-7">
                    <AnimatePresence mode="wait">
                      {activeTabId === "join" ? (
                        <motion.div
                          key="join-form"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -14 }}
                          transition={{ duration: 0.32, ease: EASE_CALM }}
                          className="flex flex-1 flex-col"
                        >
                          {joinSubmitted ? (
                            <div className="my-auto rounded-2xl border border-[#4B0118]/12 bg-[#F5F0E7] p-8 text-center">
                              <CheckCircle2 className="mx-auto h-10 w-10 text-[#D56630]" />
                              <h3 className="mt-3 font-display text-xl font-bold text-[#4B0118]">
                                Application Received
                              </h3>
                              <p className="mt-2 font-body text-sm text-[#4B0118]/75">
                                Thank you for applying to HODOS LAB. Our team
                                reviews applications on a rolling basis.
                              </p>
                              <button
                                type="button"
                                onClick={() => setJoinSubmitted(false)}
                                className="mt-5 cursor-pointer rounded-full bg-[#4B0118] px-5 py-2 font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#FEE7D1] transition-colors hover:bg-[#D56630]"
                              >
                                Submit another response
                              </button>
                            </div>
                          ) : (
                            <form
                              onSubmit={handleJoinSubmit}
                              className="flex flex-1 flex-col gap-4"
                            >
                              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                  <label
                                    htmlFor="fullName"
                                    className={LABEL_CLASS}
                                  >
                                    Full Name
                                  </label>
                                  <input
                                    id="fullName"
                                    name="fullName"
                                    type="text"
                                    required
                                    placeholder="Your full name"
                                    className={INPUT_CLASS}
                                  />
                                </div>

                                <div>
                                  <label
                                    htmlFor="universityEmail"
                                    className={LABEL_CLASS}
                                  >
                                    University Email
                                  </label>
                                  <input
                                    id="universityEmail"
                                    name="universityEmail"
                                    type="email"
                                    required
                                    placeholder="name@university.edu"
                                    className={INPUT_CLASS}
                                  />
                                </div>
                              </div>

                              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                  <label
                                    htmlFor="faculty"
                                    className={LABEL_CLASS}
                                  >
                                    Faculty / Programme
                                  </label>
                                  <input
                                    id="faculty"
                                    name="faculty"
                                    type="text"
                                    required
                                    placeholder="e.g. Computer Science"
                                    className={INPUT_CLASS}
                                  />
                                </div>

                                <div>
                                  <label
                                    htmlFor="yearOfStudy"
                                    className={LABEL_CLASS}
                                  >
                                    Year of Study
                                  </label>
                                  <select
                                    id="yearOfStudy"
                                    name="yearOfStudy"
                                    required
                                    defaultValue=""
                                    className={INPUT_CLASS}
                                  >
                                    <option value="" disabled>
                                      Select year
                                    </option>
                                    <option value="Year 1">Year 1</option>
                                    <option value="Year 2">Year 2</option>
                                    <option value="Year 3">Year 3</option>
                                    <option value="Year 4+">Year 4+</option>
                                    <option value="Postgraduate">
                                      Postgraduate
                                    </option>
                                  </select>
                                </div>
                              </div>

                              <div>
                                <span className={LABEL_CLASS}>
                                  Areas of Interest
                                </span>
                                <div className="mt-2 flex flex-wrap gap-2">
                                  {INTEREST_OPTIONS.map((option) => {
                                    const active =
                                      selectedInterests.includes(option);
                                    return (
                                      <button
                                        key={option}
                                        type="button"
                                        onClick={() => toggleInterest(option)}
                                        className={`cursor-pointer rounded-full px-3.5 py-1.5 font-body text-xs font-semibold transition-all duration-200 ${
                                          active
                                            ? "bg-[#4B0118] text-[#FEE7D1]"
                                            : "border border-[#4B0118]/16 bg-[#F5F0E7]/70 text-[#4B0118]/80 hover:border-[#D56630] hover:text-[#4B0118]"
                                        }`}
                                      >
                                        {option}
                                      </button>
                                    );
                                  })}
                                </div>
                                <AnimatePresence initial={false}>
                                  {selectedInterests.includes("Other") && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                                      animate={{ opacity: 1, height: "auto", marginTop: 10 }}
                                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                                      transition={{ duration: 0.24, ease: EASE_CALM }}
                                      className="overflow-hidden"
                                    >
                                      <label
                                        htmlFor="otherInterest"
                                        className={LABEL_CLASS}
                                      >
                                        Specify Other Interest
                                      </label>
                                      <input
                                        id="otherInterest"
                                        name="otherInterest"
                                        type="text"
                                        required
                                        value={otherInterest}
                                        onChange={(e) => setOtherInterest(e.target.value)}
                                        placeholder="e.g. Cybersecurity, Data Engineering, Robotics..."
                                        className={INPUT_CLASS}
                                      />
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>

                              <div>
                                <label
                                  htmlFor="motivation"
                                  className={LABEL_CLASS}
                                >
                                  Why do you want to join HODOS LAB?
                                </label>
                                <textarea
                                  id="motivation"
                                  name="motivation"
                                  rows={3}
                                  required
                                  placeholder="Share what you hope to learn, build, or contribute..."
                                  className={INPUT_CLASS}
                                />
                              </div>

                              <div className="mt-auto pt-2">
                                <button
                                  type="submit"
                                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4B0118] px-7 py-3 font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#FEE7D1] transition-colors hover:bg-[#D56630] sm:w-auto"
                                >
                                  Submit Application
                                  <ArrowUpRight className="h-4 w-4" />
                                </button>
                              </div>
                            </form>
                          )}
                        </motion.div>
                      ) : (
                        <motion.div
                          key="message-form"
                          initial={{ opacity: 0, x: 18 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -14 }}
                          transition={{ duration: 0.32, ease: EASE_CALM }}
                          className="flex flex-1 flex-col"
                        >
                          {contactSent ? (
                            <div className="my-auto rounded-2xl border border-[#4B0118]/12 bg-[#F5F0E7] p-8 text-center">
                              <CheckCircle2 className="mx-auto h-10 w-10 text-[#D56630]" />
                              <h3 className="mt-3 font-display text-xl font-bold text-[#4B0118]">
                                Message Received
                              </h3>
                              <p className="mt-2 font-body text-sm text-[#4B0118]/75">
                                Thanks for reaching out to HODOS LAB. Our team
                                will get back to you soon.
                              </p>
                              <button
                                type="button"
                                onClick={() => setContactSent(false)}
                                className="mt-5 cursor-pointer rounded-full bg-[#4B0118] px-5 py-2 font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#FEE7D1] transition-colors hover:bg-[#D56630]"
                              >
                                Send another message
                              </button>
                            </div>
                          ) : (
                            <form
                              onSubmit={handleContactSubmit}
                              className="flex flex-1 flex-col gap-4"
                            >
                              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                  <label
                                    htmlFor="contactName"
                                    className={LABEL_CLASS}
                                  >
                                    Your Name
                                  </label>
                                  <input
                                    id="contactName"
                                    name="name"
                                    type="text"
                                    required
                                    placeholder="Your name"
                                    className={INPUT_CLASS}
                                  />
                                </div>

                                <div>
                                  <label
                                    htmlFor="contactEmail"
                                    className={LABEL_CLASS}
                                  >
                                    Your Email
                                  </label>
                                  <input
                                    id="contactEmail"
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="you@example.com"
                                    className={INPUT_CLASS}
                                  />
                                </div>
                              </div>

                              <div className="flex flex-1 flex-col">
                                <label
                                  htmlFor="contactMessage"
                                  className={LABEL_CLASS}
                                >
                                  Your Message
                                </label>
                                <textarea
                                  id="contactMessage"
                                  name="message"
                                  required
                                  placeholder="Tell us about your question, workshop idea, or partnership brief..."
                                  className={`${INPUT_CLASS} min-h-[240px] flex-1 resize-none`}
                                />
                              </div>

                              <div className="mt-auto pt-2">
                                <button
                                  type="submit"
                                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#4B0118] px-7 py-3 font-heading text-xs font-bold uppercase tracking-[0.1em] text-[#FEE7D1] transition-colors hover:bg-[#D56630] sm:w-auto"
                                >
                                  Send Message
                                  <Send className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </form>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
