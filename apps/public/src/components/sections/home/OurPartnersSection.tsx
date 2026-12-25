"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin, Sparkles } from "lucide-react";

type PartnerEntry = {
  id: string;
  name: string;
  role: string;
  location: string;
  summary: string;
  website?: string;
  logoSrc?: string;
  tileTheme?: "light" | "red";
  showBridgeWordmark?: boolean;
  comingSoon?: boolean;
  upcomingBrand?: { title: string; subtitle: string; accent: string };
};

const PARTNERS: PartnerEntry[] = [
  {
    id: "creativity-house",
    name: "Creativity House",
    role: "PMI Authorized Training Partner",
    location: "Professional Certification",
    summary:
      "Accredited training provider delivering PMP® & PMI-RMP® certification programs and live virtual cohorts.",
    website: "https://www.creativity-house.com/en",
    logoSrc: "/partners/creativity-house.png",
    tileTheme: "light",
  },
  {
    id: "bridge-hub",
    name: "Bridge Hub",
    role: "Technology & Digital Products",
    location: "Cyberjaya, Malaysia",
    summary:
      "Cyberjaya technology company building digital products, education platforms, and automation systems.",
    website: "https://bridgehub.my/",
    logoSrc: "/partners/bridgehub.png",
    tileTheme: "light",
    showBridgeWordmark: true,
  },
  {
    id: "city-university",
    name: "City University Malaysia",
    role: "Higher Education Institution",
    location: "Petaling Jaya & Cyberjaya",
    summary:
      "Established in 1984 with a Cyberjaya campus offering industry-driven IT, Engineering, and Design programs.",
    website: "https://city.edu.my/",
    logoSrc: "/partners/city-university.png",
    tileTheme: "red",
  },
  {
    id: "aws-upcoming",
    name: "Amazon Web Services",
    role: "Cloud Infrastructure Partner",
    location: "Coming Soon",
    summary:
      "Cloud architecture workshops, sandbox labs, and student certification pathways are currently in preparation.",
    comingSoon: true,
    upcomingBrand: {
      title: "AWS",
      subtitle: "Amazon Web Services",
      accent: "#D56630",
    },
  },
  {
    id: "gdg-campus-upcoming",
    name: "Google Developer Groups",
    role: "University Developer Community",
    location: "Coming Soon",
    summary:
      "Joint campus study jams, developer sessions, and community hackathons are coming soon.",
    comingSoon: true,
    upcomingBrand: {
      title: "Google Developers",
      subtitle: "On Campus",
      accent: "#4B0118",
    },
  },
  {
    id: "campus-club-upcoming",
    name: "University Tech Club",
    role: "Student Innovation Partner",
    location: "Coming Soon",
    summary:
      "Cross-campus student engineering collaborations and joint technical showcases are coming soon.",
    comingSoon: true,
    upcomingBrand: {
      title: "TECH CLUB",
      subtitle: "University Chapter",
      accent: "#A2432D",
    },
  },
];

function PartnerTileLogo({
  partner,
  compact = false,
}: {
  partner: PartnerEntry;
  compact?: boolean;
}) {
  if (partner.showBridgeWordmark && partner.logoSrc) {
    return (
      <div className="flex items-center justify-center gap-2.5">
        <img
          src={partner.logoSrc}
          alt={partner.name}
          className={compact ? "h-7 w-7 object-contain" : "h-10 w-10 object-contain sm:h-11 sm:w-11"}
        />
        <span
          className={`font-heading font-extrabold uppercase tracking-[0.14em] text-[#211D1C] ${
            compact ? "text-[11px]" : "text-xs sm:text-sm"
          }`}
        >
          BRIDGE HUB
        </span>
      </div>
    );
  }

  if (partner.logoSrc) {
    return (
      <img
        src={partner.logoSrc}
        alt={partner.name}
        className={`mx-auto object-contain object-center ${
          compact
            ? "max-h-7 w-auto max-w-[110px]"
            : "max-h-12 w-full max-w-[152px] sm:max-h-14 sm:max-w-[168px]"
        }`}
      />
    );
  }

  return null;
}

/**
 * Section 5: Partners & Collaborators
 * Compact, continuously scrolling marquee with official partner logos
 * (Creativity House, Bridge Hub + wordmark, City University on red) and 3
 * lightly blurred Coming Soon cards (AWS, Google Developers, Tech Club) under
 * a large translucent Coming Soon overlay. Hovering pauses and shows a popover
 * with the partner's official logo, info, and website link.
 */
export function OurPartnersSection() {
  const [hoveredKey, setHoveredKey] = useState<string | null>(null);
  const [pinnedPartner, setPinnedPartner] = useState<PartnerEntry | null>(null);

  const marqueeItems = [...PARTNERS, ...PARTNERS];

  return (
    <section
      id="our-partners"
      aria-label="Partners and Collaborators"
      className="relative bg-[#F5F0E7] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="border-t border-[#4B0118]/18 pt-6 text-center">
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#4B0118] sm:text-3xl">
            Partners &amp; <span className="text-[#D56630]">Collaborators</span>
          </h2>
        </div>
      </div>

      {/* Horizontal Marquee with vertical headroom so hover popovers never clip */}
      <div className="relative mt-7 [clip-path:inset(-300px_0px_-24px_0px)]">
        {/* Soft left/right edge fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#F5F0E7] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#F5F0E7] to-transparent sm:w-20"
        />

        <div
          className="animate-hodos-marquee gap-4 py-2 sm:gap-5"
          style={{
            animationPlayState: hoveredKey ? "paused" : "running",
          }}
        >
          {marqueeItems.map((partner, idx) => {
            const itemKey = `${partner.id}-${idx}`;
            const isActive = hoveredKey === itemKey;
            const isRedTile = partner.tileTheme === "red";

            return (
              <div
                key={itemKey}
                onMouseEnter={() => setHoveredKey(itemKey)}
                onMouseLeave={() => setHoveredKey(null)}
                onClick={() =>
                  setPinnedPartner((prev) =>
                    prev?.id === partner.id ? null : partner,
                  )
                }
                className="relative shrink-0"
              >
                {/* Floating Popover Card on Hover (Desktop/Pointer) */}
                <div
                  className={`pointer-events-none absolute bottom-full left-1/2 z-30 mb-3.5 hidden w-72 -translate-x-1/2 rounded-2xl border border-[#4B0118]/18 bg-[#FBF7EF] p-4 shadow-[0_20px_45px_-18px_rgba(75,1,24,0.32)] transition-all duration-200 sm:block ${
                    isActive
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0"
                  }`}
                >
                  {/* Official Logo inside Popover */}
                  {!partner.comingSoon && partner.logoSrc ? (
                    <div
                      className={`mb-3 inline-flex items-center rounded-xl px-3 py-2 ${
                        isRedTile
                          ? "bg-[#C8102E]"
                          : "border border-[#4B0118]/10 bg-white"
                      }`}
                    >
                      <PartnerTileLogo partner={partner} compact />
                    </div>
                  ) : null}

                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D56630]">
                    {partner.role}
                  </p>
                  <h3 className="mt-1 font-display text-base font-extrabold uppercase tracking-[-0.01em] text-[#4B0118]">
                    {partner.name}
                  </h3>
                  <p className="mt-1 flex items-center gap-1 font-body text-[11px] text-[#5A4746]">
                    <MapPin className="h-3 w-3 shrink-0 text-[#A2432D]" />
                    {partner.location}
                  </p>
                  <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
                    {partner.summary}
                  </p>
                  <div className="mt-3 border-t border-[#4B0118]/10 pt-2">
                    {partner.comingSoon ? (
                      <span className="inline-flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-[#A2432D]">
                        <Sparkles className="h-3 w-3" />
                        Partnership Coming Soon
                      </span>
                    ) : partner.website ? (
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#4B0118] transition-colors hover:text-[#D56630]"
                      >
                        <span>Visit Official Website</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                  {/* Pointer caret */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-[#4B0118]/18 bg-[#FBF7EF]"
                  />
                </div>

                {/* Partner Logo Tile */}
                <button
                  type="button"
                  aria-label={partner.name}
                  className={`group relative flex h-24 w-48 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border px-5 py-3 transition-all duration-300 sm:h-28 sm:w-56 ${
                    isRedTile
                      ? isActive
                        ? "-translate-y-1 border-[#D56630] bg-[#C8102E] shadow-[0_14px_30px_-14px_rgba(200,16,46,0.5)]"
                        : "border-[#C8102E] bg-[#C8102E] hover:border-[#FEE7D1]/60"
                      : isActive
                        ? "-translate-y-1 border-[#D56630] bg-white shadow-[0_14px_30px_-14px_rgba(213,102,48,0.45)]"
                        : "border-[#4B0118]/14 bg-[#FBF7EF] hover:border-[#4B0118]/30 hover:bg-white"
                  }`}
                >
                  {partner.comingSoon && partner.upcomingBrand ? (
                    <>
                      {/* Lightly blurred underlying brand so AWS / Google Developers / Tech Club remain recognizable */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none flex flex-col items-center text-center blur-[2.2px] opacity-75 select-none"
                      >
                        <span
                          style={{ color: partner.upcomingBrand.accent }}
                          className="font-display text-lg font-extrabold tracking-tight sm:text-xl"
                        >
                          {partner.upcomingBrand.title}
                        </span>
                        <span className="font-heading text-[10px] font-bold uppercase tracking-[0.12em] text-[#211D1C]/75">
                          {partner.upcomingBrand.subtitle}
                        </span>
                      </div>
                      {/* Large translucent Coming Soon overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-[#F5F0E7]/25 backdrop-blur-[1px]">
                        <span className="font-display text-base font-extrabold uppercase tracking-[0.12em] text-[#4B0118]/45 sm:text-lg">
                          Coming Soon
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <PartnerTileLogo partner={partner} />
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Tap Info Card */}
      {pinnedPartner ? (
        <div className="mx-auto mt-4 max-w-md px-6 sm:hidden">
          <div className="rounded-2xl border border-[#4B0118]/18 bg-[#FBF7EF] p-4 shadow-sm">
            <div className="flex items-start justify-between gap-2">
              <div>
                {!pinnedPartner.comingSoon && pinnedPartner.logoSrc ? (
                  <div
                    className={`mb-2 inline-flex items-center rounded-lg px-2.5 py-1.5 ${
                      pinnedPartner.tileTheme === "red"
                        ? "bg-[#C8102E]"
                        : "border border-[#4B0118]/10 bg-white"
                    }`}
                  >
                    <PartnerTileLogo partner={pinnedPartner} compact />
                  </div>
                ) : null}
                <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D56630]">
                  {pinnedPartner.role}
                </p>
                <h3 className="mt-0.5 font-display text-base font-extrabold uppercase text-[#4B0118]">
                  {pinnedPartner.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPinnedPartner(null)}
                className="font-heading text-xs font-bold text-[#5A4746]"
              >
                ✕
              </button>
            </div>
            <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
              {pinnedPartner.summary}
            </p>
            {pinnedPartner.website ? (
              <a
                href={pinnedPartner.website}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1 font-heading text-xs font-bold text-[#4B0118]"
              >
                <span>Visit Official Website</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#D56630]" />
              </a>
            ) : (
              <p className="mt-3 font-heading text-[11px] font-bold uppercase tracking-[0.12em] text-[#A2432D]">
                Partnership Coming Soon
              </p>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
