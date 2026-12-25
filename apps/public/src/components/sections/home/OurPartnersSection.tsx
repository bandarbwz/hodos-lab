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
  redMaskLogo?: boolean;
  showBridgeWordmark?: boolean;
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
    id: "imas-upcoming",
    name: "IMAS International School",
    logoSrc: "/partners/imas.png",
    comingSoon: true,
    comingSoonSubtitle: "International Modern Arabic School",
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

/** Subtle HODOS LAB geometric triangle corner motif for frosted-glass popovers */
function PopoverGeometricAccent() {
  return (
    <svg
      viewBox="0 0 96 64"
      aria-hidden="true"
      className="pointer-events-none absolute top-0 right-0 h-14 w-20 opacity-35"
      fill="none"
    >
      <polygon points="48,0 72,40 24,40" stroke="#4B0118" strokeOpacity="0.22" strokeWidth="0.9" />
      <polygon points="72,0 96,40 48,40" fill="#D56630" fillOpacity="0.16" />
      <polygon points="72,40 96,0 96,40" stroke="#4B0118" strokeOpacity="0.16" strokeWidth="0.9" />
    </svg>
  );
}

/**
 * Section 5: Partners & Collaborators
 * Compact, seamless marquee with frosted-glass translucent cards & hover popovers:
 * - Active: Creativity House, Bridge Hub, City University (red mark on translucent card)
 * - Coming Soon: IMAS, AWS, Google Developer Groups, Microsoft (title-only popover)
 */
export function OurPartnersSection() {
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

      {/* Seamless Marquee (generous top clip inset so popovers are NEVER cut off) */}
      <div className="relative mt-7 [clip-path:inset(-420px_0px_-28px_0px)]">
        {/* Soft left/right edge fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-10 bg-gradient-to-r from-[#F5F0E7] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-10 bg-gradient-to-l from-[#F5F0E7] to-transparent sm:w-20"
        />

        {/* Pure CSS hover-pause + pr-5 instead of gap between halves for a glitch-free 50% loop */}
        <div className="animate-hodos-marquee py-2 will-change-transform">
          {marqueeItems.map((partner, idx) => {
            const itemKey = `${partner.id}-${idx}`;

            return (
              <div
                key={itemKey}
                onClick={() =>
                  setPinnedPartner((prev) =>
                    prev?.id === partner.id ? null : partner,
                  )
                }
                className="group/card relative shrink-0 pr-4 sm:pr-5"
              >
                {/* Frosted-Glass Floating Popover on Hover (Desktop/Pointer) */}
                <div className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-3.5 hidden w-72 -translate-x-1/2 translate-y-2 overflow-hidden rounded-2xl border border-[#4B0118]/16 bg-[#FBF7EF]/78 p-4 opacity-0 shadow-[0_20px_45px_-18px_rgba(75,1,24,0.28)] backdrop-blur-xl transition-all duration-200 group-hover/card:pointer-events-auto group-hover/card:translate-y-0 group-hover/card:opacity-100 sm:block">
                  <PopoverGeometricAccent />

                  {partner.comingSoon ? (
                    <div className="relative py-1 text-center">
                      <p className="font-heading text-[11px] font-bold uppercase tracking-[0.2em] text-[#D56630]">
                        Coming Soon
                      </p>
                      <h3 className="mt-1 font-display text-base font-extrabold uppercase tracking-[-0.01em] text-[#4B0118]">
                        {partner.name}
                      </h3>
                    </div>
                  ) : (
                    <div className="relative">
                      {/* Centered Logo directly on frosted glass */}
                      <div className="mb-3 flex justify-center border-b border-[#4B0118]/10 pb-3">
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
                        <div className="mt-3 border-t border-[#4B0118]/10 pt-2">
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
                    </div>
                  )}
                </div>

                {/* Translucent Frosted Partner Logo Tile */}
                <button
                  type="button"
                  aria-label={partner.name}
                  className="relative flex h-24 w-48 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-[#4B0118]/12 bg-[#FBF7EF]/55 px-5 py-3 backdrop-blur-md transition-all duration-300 group-hover/card:-translate-y-1 group-hover/card:border-[#D56630]/75 group-hover/card:bg-[#FBF7EF]/85 group-hover/card:shadow-[0_14px_30px_-14px_rgba(213,102,48,0.35)] sm:h-28 sm:w-56"
                >
                  {partner.comingSoon ? (
                    <>
                      {/* Official IMAS / AWS / Google Developers / Microsoft logo lightly blurred behind */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none flex flex-col items-center justify-center gap-1 blur-[2px] opacity-75 select-none"
                      >
                        {partner.logoSrc ? (
                          <img
                            src={partner.logoSrc}
                            alt=""
                            className="max-h-10 w-auto max-w-[140px] object-contain"
                          />
                        ) : null}
                        {partner.comingSoonSubtitle ? (
                          <span className="font-heading text-[9px] font-bold uppercase tracking-[0.1em] text-[#211D1C]/75">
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
                    <div className="flex w-full items-center justify-center transition-transform duration-300 group-hover/card:scale-105">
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
          <div className="relative overflow-hidden rounded-2xl border border-[#4B0118]/16 bg-[#FBF7EF]/80 p-4 shadow-sm backdrop-blur-xl">
            <PopoverGeometricAccent />
            {pinnedPartner.comingSoon ? (
              <div className="relative flex items-center justify-between gap-2">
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
              <div className="relative">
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
              </div>
            )}
          </div>
        </div>
      ) : null}
    </section>
  );
}
