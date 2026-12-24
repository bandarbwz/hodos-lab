/**
 * @file apps/public/src/components/Navbar.tsx
 * @description
 * Minimal top bar + full-screen split editorial navigation overlay for HODOS LAB.
 *
 * Choreography & Layout (matched to BridgeHub reference recording in HODOS LAB style):
 * - Top bar: `<HodosWordmark />` left, morphing `MENU <-> CLOSE` + 3-bar `X` right.
 * - Overlay entrance: Smooth top-down curtain slide (`-translate-y-full` -> `translate-y-0`).
 * - Split 2-column layout:
 *   - Left column: Clean vertical list of the 9 public routes (NO numbers).
 *   - Right column: Centered editorial preview blocks separated by thin hairlines,
 *     dynamically updating as the user hovers or focuses any route.
 * - Palette: Deep Burgundy (`#4B0118`), Warm Ivory (`#FEE7D1`), Copper (`#D56630`).
 */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HodosWordmark } from "./HodosWordmark";
import { PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/config/site";

const OVERLAY_LINKS = [
  ...PRIMARY_NAV_LINKS,
  { href: "/join", label: "Join Us" },
] as const;

interface PreviewBlock {
  title: string;
  subtitle: string;
}

const ROUTE_PREVIEWS: Record<
  string,
  { blocks: PreviewBlock[]; ctaLabel: string }
> = {
  "/": {
    blocks: [
      {
        title: "WHERE SKILLS MEET",
        subtitle: "Bridging classroom theory with industry-verified proof of skill.",
      },
      {
        title: "HANDS-ON LAB",
        subtitle: "Student-driven engineering sprints, mentorship, and real prototypes.",
      },
      {
        title: "BUILT FOR INDUSTRY",
        subtitle: "Working demonstrations and documented portfolios that stand out.",
      },
    ],
    ctaLabel: "EXPLORE HOME",
  },
  "/about": {
    blocks: [
      {
        title: "VISION",
        subtitle: "Developing capable, confident, and industry-ready student builders.",
      },
      {
        title: "WHAT WE OFFER",
        subtitle: "Technical workshops, expert mentorship, competitions, and real briefs.",
      },
      {
        title: "OUR JOURNEY",
        subtitle: "From Practice and Mentors to Industry collaboration and Proof.",
      },
    ],
    ctaLabel: "READ ABOUT HODOS LAB",
  },
  "/workshops": {
    blocks: [
      {
        title: "UPCOMING SESSIONS",
        subtitle: "Hands-on technical sprints using modern engineering tools.",
      },
      {
        title: "PRACTICAL LEARNING",
        subtitle: "Move from architecture sketches to deployed prototypes in one session.",
      },
      {
        title: "PAST ARCHIVE",
        subtitle: "Explore previous Git, design systems, and applied AI workshops.",
      },
    ],
    ctaLabel: "VIEW ALL WORKSHOPS",
  },
  "/projects": {
    blocks: [
      {
        title: "SOFTWARE & AI",
        subtitle: "Functional web platforms and applied AI tools built by student teams.",
      },
      {
        title: "OPEN REPOSITORIES",
        subtitle: "Every project showcases live previews, GitHub code, and LinkedIn links.",
      },
      {
        title: "THE BUILDERS",
        subtitle: "Meet the students behind each prototype and explore their roles.",
      },
    ],
    ctaLabel: "VIEW ALL PROJECTS",
  },
  "/achievements": {
    blocks: [
      {
        title: "FEATURED MILESTONES",
        subtitle: "Hackathon wins, national innovation sprints, and demo day honors.",
      },
      {
        title: "MEASURED IMPACT",
        subtitle: "Workshops delivered, prototypes shipped, and active student builders.",
      },
      {
        title: "INDUSTRY RECOGNITION",
        subtitle: "Real project briefs validated alongside vetted industry mentors.",
      },
    ],
    ctaLabel: "EXPLORE ACHIEVEMENTS",
  },
  "/members": {
    blocks: [
      {
        title: "CORE TEAM",
        subtitle: "Student leadership guiding technical direction and lab culture.",
      },
      {
        title: "TECHNICAL & CREATIVE",
        subtitle: "Software engineers, AI builders, and product designers collaborating.",
      },
      {
        title: "OPERATIONS",
        subtitle: "Organizing venues, mentor sessions, and community demo days.",
      },
    ],
    ctaLabel: "MEET THE TEAM",
  },
  "/news": {
    blocks: [
      {
        title: "COHORT UPDATES",
        subtitle: "Announcements on applications, demo days, and new initiatives.",
      },
      {
        title: "EVENT RECAPS",
        subtitle: "Highlights from recent technical sprints and campus workshops.",
      },
      {
        title: "MENTOR NETWORK",
        subtitle: "Industry practitioners joining HODOS LAB to guide student teams.",
      },
    ],
    ctaLabel: "READ LATEST NEWS",
  },
  "/contact": {
    blocks: [
      {
        title: "WRITE TO US",
        subtitle: SITE_CONFIG.contact.email,
      },
      {
        title: "FOLLOW HODOS LAB",
        subtitle: `${SITE_CONFIG.contact.instagramHandle} · LinkedIn · YouTube`,
      },
      {
        title: "COLLABORATE",
        subtitle: "Partner with student builders on real-world industry briefs.",
      },
    ],
    ctaLabel: "OPEN CONTACT PAGE",
  },
  "/join": {
    blocks: [
      {
        title: "APPLY TO BUILD",
        subtitle: "Join a student squad and work on practical technical briefs.",
      },
      {
        title: "MENTOR GUIDANCE",
        subtitle: "Receive direct feedback from experienced industry professionals.",
      },
      {
        title: "PROOF OF SKILL",
        subtitle: "Graduate with deployed projects and a verified engineering portfolio.",
      },
    ],
    ctaLabel: "APPLY TO JOIN US",
  },
};

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  // Close menu on Escape key and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) {
      setHoveredHref(null);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const activePreviewKey =
    hoveredHref ??
    (OVERLAY_LINKS.find((l) =>
      l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
    )?.href ??
      "/");
  const preview = ROUTE_PREVIEWS[activePreviewKey] ?? ROUTE_PREVIEWS["/"];

  return (
    <>
      {/* Persistent minimal top bar sitting above both Hero and Menu Overlay */}
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Far left: Crisp inline vector HODOS LAB wordmark with subtle sheen */}
          <Link
            href="/"
            aria-label="HODOS LAB Home"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70"
          >
            <HodosWordmark className="h-6 w-auto select-none sm:h-[26px]" />
          </Link>

          {/* Far right: Morphing MENU <-> CLOSE toggle (no capsule/box) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="hodos-navigation-overlay"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="group relative inline-flex cursor-pointer items-center gap-3.5 rounded-sm text-[#FEE7D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70"
          >
            {/* Crossfading MENU / CLOSE label */}
            <span className="relative h-5 w-14 overflow-hidden text-right font-body text-sm font-semibold uppercase tracking-[0.16em]">
              <span
                className={`absolute inset-0 flex items-center justify-end transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "-translate-y-2.5 opacity-0"
                    : "translate-y-0 opacity-100 group-hover:text-[#D56630]"
                }`}
              >
                MENU
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-end text-[#D56630] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2.5 opacity-0"
                }`}
              >
                CLOSE
              </span>
            </span>

            {/* 3 unequal horizontal bars that smoothly morph into an X */}
            <span
              aria-hidden="true"
              className="relative flex h-5 w-8 flex-col items-start justify-center"
            >
              <span
                className={`absolute left-0 h-[2.5px] rounded-full bg-[#FEE7D1] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "top-[9px] w-6 rotate-45 bg-[#FEE7D1]"
                    : "top-[2px] w-6 group-hover:w-7 group-hover:bg-[#D56630]"
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-[2.5px] rounded-full bg-[#FEE7D1] transition-all duration-350 ease-out ${
                  menuOpen
                    ? "w-0 opacity-0"
                    : "w-8 opacity-100 group-hover:bg-[#D56630]"
                }`}
              />
              <span
                className={`absolute left-0 h-[2.5px] rounded-full bg-[#FEE7D1] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "top-[9px] w-6 -rotate-45 bg-[#FEE7D1]"
                    : "top-[16px] w-4.5 group-hover:w-6 group-hover:bg-[#D56630]"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen BridgeHub-style top-down curtain overlay */}
      <div
        id="hodos-navigation-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#4B0118] pt-24 text-[#FEE7D1] transition-all duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-full opacity-0"
        }`}
      >
        {/* Split 2-column editorial body */}
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 overflow-y-auto px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          {/* Left column: Clean vertical navigation links (NO numbers) */}
          <nav
            aria-label="Full navigation"
            className="flex flex-col justify-center py-6 lg:col-span-4 lg:border-r lg:border-[#FEE7D1]/12 lg:pr-10"
          >
            <ul className="space-y-2.5 sm:space-y-3">
              {OVERLAY_LINKS.map((link, index) => {
                const isCurrent =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                const isHighlighted =
                  hoveredHref === link.href || (!hoveredHref && isCurrent);

                return (
                  <li
                    key={link.href}
                    style={{
                      transitionDelay: menuOpen ? `${120 + index * 35}ms` : "0ms",
                    }}
                    className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      menuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0"
                    }`}
                  >
                    <Link
                      href={link.href}
                      tabIndex={menuOpen ? 0 : -1}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      onFocus={() => setHoveredHref(link.href)}
                      onClick={() => setMenuOpen(false)}
                      className={`inline-block font-display text-2xl font-bold uppercase tracking-tight transition-colors duration-200 sm:text-3xl ${
                        isHighlighted
                          ? "text-[#D56630]"
                          : "text-[#FEE7D1]/45 hover:text-[#FEE7D1]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right column: Centered editorial preview blocks (BridgeHub-style) */}
          <div className="hidden lg:col-span-8 lg:flex lg:flex-col lg:items-center lg:justify-center lg:pl-12">
            <div className="w-full max-w-2xl divide-y divide-[#FEE7D1]/10 text-center">
              {preview.blocks.map((block, idx) => (
                <div
                  key={`${activePreviewKey}-${idx}`}
                  style={{
                    transitionDelay: menuOpen ? `${180 + idx * 55}ms` : "0ms",
                  }}
                  className={`py-7 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0"
                  }`}
                >
                  <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#FEE7D1] xl:text-3xl">
                    {block.title}
                  </h3>
                  <p className="mt-2 font-body text-xs tracking-wide text-[#FEE7D1]/55 sm:text-sm">
                    {block.subtitle}
                  </p>
                </div>
              ))}
            </div>

            <Link
              href={activePreviewKey}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="mt-4 inline-block border-b border-[#FEE7D1]/45 pb-1 font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#FEE7D1]/85 transition-colors hover:border-[#D56630] hover:text-[#D56630]"
            >
              {preview.ctaLabel}
            </Link>
          </div>
        </div>

        {/* Overlay footer strip */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#FEE7D1]/10 px-6 py-5 text-[11px] uppercase tracking-[0.2em] text-[#FEE7D1]/50 sm:px-10 lg:px-14">
          <span>HODOS LAB · CYBER JAYA · EST. 2027</span>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            tabIndex={menuOpen ? 0 : -1}
            className="transition-colors hover:text-[#FEE7D1]"
          >
            {SITE_CONFIG.contact.email}
          </a>
        </div>
      </div>
    </>
  );
}
