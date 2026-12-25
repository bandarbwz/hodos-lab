"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";

type PartnerEntry = {
  id: string;
  name: string;
  role?: string;
  location?: string;
  summary?: string;
  website?: string;
  logoSrc?: string;
  /** Render PNG silhouette in City University red (#C8102E) on light surface */
  redMaskLogo?: boolean;
  showBridgeWordmark?: boolean;
  showImasWordmark?: boolean;
  comingSoon?: boolean;
  comingSoonSubtitle?: string;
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
    redMaskLogo: true,
  },
  {
    id: "imas",
    name: "IMAS International School",
    role: "Academic Partner",
    location: "Putrajaya, Malaysia",
    summary:
      "International Modern Arabic School offering bilingual Arabic & English British curriculum through Cambridge A-Levels.",
    website: "https://imas.edu.my/",
    logoSrc: "/partners/imas.png",
    showImasWordmark: true,
  },
  {
    id: "aws-upcoming",
    name: "Amazon Web Services",
    logoSrc: "/partners/aws.svg",
    comingSoon: true,
    comingSoonSubtitle: "AWS Cloud Club",
  },
  {
    id: "gdg-campus-upcoming",
    name: "Google Developer Groups",
    logoSrc: "/partners/google-dev.svg",
    comingSoon: true,
    comingSoonSubtitle: "On Campus",
  },
  {
    id: "microsoft-upcoming",
    name: "Microsoft Student",
    logoSrc: "/partners/microsoft.svg",
    comingSoon: true,
    comingSoonSubtitle: "Microsoft Learn Student",
  },
];

function PartnerLogoDisplay({
  partner,
  large = false,
}: {
  partner: PartnerEntry;
  large?: boolean;
}) {
  if (partner.redMaskLogo && partner.logoSrc) {
    return (
      <div
        role="img"
        aria-label={partner.name}
        style={{
          WebkitMaskImage: `url(${partner.logoSrc})`,
          maskImage: `url(${partner.logoSrc})`,
          WebkitMaskRepeat: "no-repeat",
          maskRepeat: "no-repeat",
          WebkitMaskPosition: "center",
          maskPosition: "center",
          WebkitMaskSize: "contain",
          maskSize: "contain",
          backgroundColor: "#C8102E",
        }}
        className={
          large ? "mx-auto h-14 w-40 sm:h-16 sm:w-44" : "mx-auto h-12 w-36 sm:h-14 sm:w-40"
        }
      />
    );
  }

  if (partner.showBridgeWordmark && partner.logoSrc) {
    return (
      <div className="flex items-center justify-center gap-2.5">
        <img
          src={partner.logoSrc}
          alt=""
          className={large ? "h-10 w-10 object-contain" : "h-9 w-9 object-contain sm:h-10 sm:w-10"}
        />
        <span
          className={`font-heading font-semibold uppercase tracking-[0.18em] text-[#3A3F45] ${
            large ? "text-sm sm:text-base" : "text-xs sm:text-[13px]"
          }`}
        >
          BRIDGE HUB
        </span>
      </div>
    );
  }

  if (partner.showImasWordmark && partner.logoSrc) {
    return (
      <div className="flex items-center justify-center gap-2.5">
        <img
          src={partner.logoSrc}
          alt=""
          className={large ? "h-12 w-12 object-contain" : "h-10 w-10 object-contain sm:h-11 sm:w-11"}
        />
        <div className="text-left">
          <span
            className={`block font-display font-extrabold uppercase tracking-[0.06em] text-[#1E3A5F] ${
              large ? "text-base" : "text-sm"
            }`}
          >
            IMAS
          </span>
          <span className="block font-heading text-[9px] font-semibold uppercase tracking-[0.12em] text-[#5A4746]">
            International School
          </span>
        </div>
      </div>
    );
  }

  if (partner.logoSrc) {
    return (
      <img
        src={partner.logoSrc}
        alt={partner.name}
        className={`mx-auto object-contain object-center ${
          large
            ? "max-h-14 w-auto max-w-[190px]"
            : "max-h-12 w-auto max-w-[156px] sm:max-h-14 sm:max-w-[168px]"
        }`}
      />
    );
  }

  return null;
}

/**
 * Section 5: Partners & Collaborators
 * Compact, continuously scrolling marquee using official partner logos:
 * - Active: Creativity House, Bridge Hub, City University (red mark on light tile), IMAS
 * - Coming Soon: AWS, Google Developers, Microsoft (official SVGs lightly blurred under
 *   large translucent COMING SOON; hover/tap shows only "Coming Soon" + company name).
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
      <div className="relative mt-7 [clip-path:inset(-320px_0px_-24px_0px)]">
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
                  className={`pointer-events-none absolute bottom-full left-1/2 z-30 mb-3.5 hidden w-72 -translate-x-1/2 rounded-2xl border border-[#4B0118]/18 bg-[#FBF7EF] p-5 shadow-[0_20px_45px_-18px_rgba(75,1,24,0.32)] transition-all duration-200 sm:block ${
                    isActive
                      ? "pointer-events-auto translate-y-0 opacity-100"
                      : "translate-y-2 opacity-0"
                  }`}
                >
                  {partner.comingSoon ? (
                    <div className="py-1 text-center">
                      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                        Coming Soon
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-extrabold uppercase tracking-[-0.01em] text-[#4B0118]">
                        {partner.name}
                      </h3>
                    </div>
                  ) : (
                    <>
                      {/* Large Centered Logo directly on popover (no white box) */}
                      <div className="mb-4 flex justify-center border-b border-[#4B0118]/10 pb-4">
                        <PartnerLogoDisplay partner={partner} large />
                      </div>

                      {partner.role ? (
                        <p className="font-heading text-[10px] font-bold uppercase tracking-[0.16em] text-[#D56630]">
                          {partner.role}
                        </p>
                      ) : null}
                      <h3 className="mt-1 font-display text-base font-extrabold uppercase tracking-[-0.01em] text-[#4B0118]">
                        {partner.name}
                      </h3>
                      {partner.location ? (
                        <p className="mt-1 flex items-center gap-1 font-body text-[11px] text-[#5A4746]">
                          <MapPin className="h-3 w-3 shrink-0 text-[#A2432D]" />
                          {partner.location}
                        </p>
                      ) : null}
                      {partner.summary ? (
                        <p className="mt-2 font-body text-xs leading-relaxed text-[#5A4746]">
                          {partner.summary}
                        </p>
                      ) : null}
                      {partner.website ? (
                        <div className="mt-3 border-t border-[#4B0118]/10 pt-2.5">
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 font-heading text-xs font-bold text-[#4B0118] transition-colors hover:text-[#D56630]"
                          >
                            <span>Visit Official Website</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      ) : null}
                    </>
                  )}
                  {/* Pointer caret */}
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border-r border-b border-[#4B0118]/18 bg-[#FBF7EF]"
                  />
                </div>

                {/* Partner Logo Tile (all clean light/white surface) */}
                <button
                  type="button"
                  aria-label={partner.name}
                  className={`group relative flex h-24 w-48 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border px-5 py-3 transition-all duration-300 sm:h-28 sm:w-56 ${
                    isActive
                      ? "-translate-y-1 border-[#D56630] bg-white shadow-[0_14px_30px_-14px_rgba(213,102,48,0.45)]"
                      : "border-[#4B0118]/14 bg-[#FBF7EF] hover:border-[#4B0118]/30 hover:bg-white"
                  }`}
                >
                  {partner.comingSoon ? (
                    <>
                      {/* Official AWS / Google Developers / Microsoft logo lightly blurred behind */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none flex flex-col items-center justify-center gap-1 blur-[2px] opacity-70 select-none"
                      >
                        {partner.logoSrc ? (
                          <img
                            src={partner.logoSrc}
                            alt=""
                            className="max-h-9 w-auto max-w-[125px] object-contain"
                          />
                        ) : null}
                        {partner.comingSoonSubtitle ? (
                          <span className="font-heading text-[9px] font-bold uppercase tracking-[0.12em] text-[#211D1C]/75">
                            {partner.comingSoonSubtitle}
                          </span>
                        ) : null}
                      </div>
                      {/* Large translucent Coming Soon overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-[#F5F0E7]/20 backdrop-blur-[1px]">
                        <span className="font-display text-base font-extrabold uppercase tracking-[0.12em] text-[#4B0118]/45 sm:text-lg">
                          Coming Soon
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="flex w-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
                      <PartnerLogoDisplay partner={partner} />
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
            {pinnedPartner.comingSoon ? (
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="font-heading text-[10px] font-bold uppercase tracking-[0.18em] text-[#D56630]">
                    Coming Soon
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
            ) : (
              <>
                <div className="mb-3 flex items-center justify-between border-b border-[#4B0118]/10 pb-3">
                  <PartnerLogoDisplay partner={pinnedPartner} large />
                  <button
                    type="button"
                    onClick={() => setPinnedPartner(null)}
                    className="font-heading text-xs font-bold text-[#5A4746]"
                  >
                    ✕
                  </button>
                </div>
                <h3 className="font-display text-base font-extrabold uppercase text-[#4B0118]">
                  {pinnedPartner.name}
                </h3>
                {pinnedPartner.summary ? (
                  <p className="mt-1.5 font-body text-xs leading-relaxed text-[#5A4746]">
                    {pinnedPartner.summary}
                  </p>
                ) : null}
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
                ) : null}
              </>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
