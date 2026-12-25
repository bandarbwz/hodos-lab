"use client";

import { useState } from "react";
import { ArrowUpRight, Building2, Globe, MapPin, Sparkles } from "lucide-react";
import { SplitRollWord } from "@/components/shared/SplitRollWord";

type PartnerEntry = {
  id: string;
  name: string;
  role: string;
  location: string;
  description: string;
  highlights: string[];
  website?: string;
  comingSoon?: boolean;
  logo: React.ReactNode;
};

function CreativityHouseLogo() {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <svg viewBox="0 0 48 36" className="h-7 w-9" fill="none" aria-hidden="true">
        <path
          d="M8 28L24 8L40 28"
          stroke="#4B0118"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 28L24 18L32 28"
          stroke="#D56630"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="font-heading text-xs font-extrabold tracking-[-0.01em] text-[#4B0118] sm:text-sm">
        Creativity House
      </span>
    </div>
  );
}

function BridgeHubLogo() {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <svg viewBox="0 0 44 36" className="h-7 w-8" fill="none" aria-hidden="true">
        <polygon
          points="22,3 38,12 38,24 22,33 6,24 6,12"
          stroke="#4B0118"
          strokeWidth="2.6"
        />
        <polygon
          points="22,10 31,15 31,21 22,26 13,21 13,15"
          stroke="#D56630"
          strokeWidth="2.2"
        />
      </svg>
      <span className="font-heading text-xs font-extrabold tracking-[0.04em] text-[#4B0118] sm:text-sm">
        BRIDGE HUB
      </span>
    </div>
  );
}

function CityUniversityLogo() {
  return (
    <div className="flex flex-col items-center gap-1.5 text-center">
      <svg viewBox="0 0 44 36" className="h-7 w-8" fill="none" aria-hidden="true">
        <path
          d="M22 4L38 11V19C38 26.5 31 31.5 22 34C13 31.5 6 26.5 6 19V11L22 4Z"
          stroke="#4B0118"
          strokeWidth="2.5"
        />
        <path d="M16 18H28M22 12V24" stroke="#D56630" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
      <span className="font-heading text-xs font-extrabold tracking-[-0.01em] text-[#4B0118] sm:text-sm">
        City University
      </span>
    </div>
  );
}

function AwsPlaceholderLogo() {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="font-display text-lg font-extrabold tracking-tight text-[#211D1C]">
        AWS
      </span>
      <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.14em] text-[#D56630]">
        Amazon Web Services
      </span>
    </div>
  );
}

function GdgPlaceholderLogo() {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="font-display text-base font-extrabold tracking-tight text-[#4B0118]">
        &lt;GDG&gt;
      </span>
      <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.1em] text-[#5A4746]">
        Google Developer Groups
      </span>
    </div>
  );
}

function ClubPlaceholderLogo() {
  return (
    <div className="flex flex-col items-center gap-1 text-center">
      <span className="font-display text-base font-extrabold tracking-tight text-[#4B0118]">
        TECH CLUB
      </span>
      <span className="font-heading text-[10px] font-semibold uppercase tracking-[0.12em] text-[#A2432D]">
        University Chapter
      </span>
    </div>
  );
}

const PARTNERS: PartnerEntry[] = [
  {
    id: "creativity-house",
    name: "Creativity House",
    role: "PMI Authorized Training Partner",
    location: "Professional Certification & Training",
    description:
      "An accredited professional training provider and Project Management Institute (PMI) Authorized Training Partner specializing in PMP® and PMI-RMP® certification, live virtual cohorts, and practical career growth.",
    highlights: [
      "PMI Authorized Training Partner",
      "PMP® & PMI-RMP® Certification Programs",
      "Live Virtual & Corporate Training",
    ],
    website: "https://www.creativity-house.com/en",
    logo: <CreativityHouseLogo />,
  },
  {
    id: "bridge-hub",
    name: "Bridge Hub",
    role: "Technology & Digital Products",
    location: "Cyberjaya, Malaysia",
    description:
      "A Cyberjaya-based technology company building digital products, web and mobile platforms, education systems, and workflow automation connecting institutions, students, and real-world industry.",
    highlights: [
      "Web, Mobile & Automation Systems",
      "Bridge Lab & Education Platforms",
      "Industry Briefs for Student Teams",
    ],
    website: "https://bridgehub.my/",
    logo: <BridgeHubLogo />,
  },
  {
    id: "city-university",
    name: "City University Malaysia",
    role: "Higher Education Institution",
    location: "Petaling Jaya & Cyberjaya",
    description:
      "Established in 1984 and awarded full university status in 2016, City University Malaysia offers industry-driven programs across IT, Engineering, Design, and Business with a dedicated Cyberjaya campus.",
    highlights: [
      "Established 1984 · Cyberjaya Campus",
      "IT, Engineering & Design Faculties",
      "Industry-Driven Student Pathways",
    ],
    website: "https://city.edu.my/",
    logo: <CityUniversityLogo />,
  },
  {
    id: "aws-upcoming",
    name: "Amazon Web Services (AWS)",
    role: "Cloud Infrastructure Partner",
    location: "Coming Soon",
    description:
      "Cloud architecture workshops, hands-on sandbox labs, and student cloud certification pathways are currently in preparation.",
    highlights: ["Cloud Architecture Labs", "Student Certification Track"],
    comingSoon: true,
    logo: <AwsPlaceholderLogo />,
  },
  {
    id: "gdg-campus-upcoming",
    name: "Google Developer Groups on Campus",
    role: "University Developer Community",
    location: "Coming Soon",
    description:
      "Joint campus developer sessions, study jams, and community hackathons with Google Developer Groups on Campus are coming soon.",
    highlights: ["Campus Study Jams", "Community Hackathons"],
    comingSoon: true,
    logo: <GdgPlaceholderLogo />,
  },
  {
    id: "campus-club-upcoming",
    name: "University Tech Club",
    role: "Student Innovation Partner",
    location: "Coming Soon",
    description:
      "Cross-campus student engineering collaborations, shared workshops, and technical showcases are currently being finalized.",
    highlights: ["Student Collaborations", "Joint Tech Showcases"],
    comingSoon: true,
    logo: <ClubPlaceholderLogo />,
  },
];

/**
 * Section 5: Our Partners & Collaborators
 * Interactive partner spotlight panel above 6 partner logo cards:
 * 3 active partners (Creativity House, Bridge Hub, City University) with
 * official website links + 3 frosted/blurred Coming Soon slots (AWS, GDG, Club).
 */
export function OurPartnersSection() {
  const [selectedId, setSelectedId] = useState<string>("creativity-house");
  const active = PARTNERS.find((p) => p.id === selectedId) ?? PARTNERS[0];

  return (
    <section
      id="our-partners"
      aria-label="Our Partners and Collaborators"
      className="relative bg-[#F5F0E7] pt-4 pb-20 sm:pt-6 sm:pb-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        {/* Top Divider + Eyebrow */}
        <div className="border-t border-[#4B0118]/18 pt-6">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#4B0118]/45 sm:text-sm">
            OUR PARTNERS
          </p>
        </div>

        {/* Centered Two-Line Heading */}
        <div className="pt-5 pb-8 text-center sm:pt-6 sm:pb-10">
          <h2 className="font-display text-[clamp(1.75rem,7.2vw,4.15rem)] font-extrabold uppercase leading-[0.95] tracking-[-0.02em]">
            <span className="flex flex-wrap items-center justify-center gap-x-2.5 text-[#4B0118] sm:gap-x-5">
              <SplitRollWord word="PARTNERS" useLogoA />
              <SplitRollWord word="&" />
            </span>
            <span className="mt-1 flex flex-wrap items-center justify-center text-[#D56630]">
              <SplitRollWord word="COLLABORATORS" useLogoA />
            </span>
          </h2>
        </div>

        {/* Spotlight Info Card (updates smoothly on hover or click, inspired by reference) */}
        <div className="mx-auto max-w-4xl rounded-3xl border border-[#4B0118]/16 bg-[#FBF7EF] p-6 shadow-[0_20px_50px_-28px_rgba(75,1,24,0.22)] transition-all duration-300 sm:p-8 lg:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.16em]">
                <span className="inline-flex items-center gap-1.5 text-[#D56630]">
                  <Building2 className="h-3.5 w-3.5" />
                  {active.role}
                </span>
                <span className="text-[#4B0118]/25">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#5A4746]">
                  <MapPin className="h-3.5 w-3.5 text-[#A2432D]" />
                  {active.location}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-[-0.02em] text-[#4B0118] sm:text-3xl">
                {active.name}
              </h3>

              <p className="mt-3 max-w-2xl font-body text-sm leading-relaxed text-[#5A4746] sm:text-base">
                {active.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {active.highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-[#4B0118]/12 bg-[#F5F0E7] px-3 py-1.5 font-heading text-xs font-semibold text-[#4B0118]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="shrink-0 lg:pt-2">
              {active.comingSoon ? (
                <span className="inline-flex items-center gap-2 rounded-full border border-[#D56630]/35 bg-[#D56630]/10 px-5 py-2.5 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#A2432D]">
                  <Sparkles className="h-3.5 w-3.5" />
                  Partnership Coming Soon
                </span>
              ) : active.website ? (
                <a
                  href={active.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#4B0118] px-5 py-3 font-heading text-xs font-bold uppercase tracking-[0.14em] text-[#FEE7D1] transition-colors duration-300 hover:bg-[#D56630]"
                >
                  <Globe className="h-3.5 w-3.5" />
                  <span>Official Website</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : null}
            </div>
          </div>
        </div>

        {/* 6 Partner Selector Cards (3 Active + 3 Blurred Coming Soon) */}
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {PARTNERS.map((partner) => {
            const isSelected = partner.id === active.id;
            return (
              <button
                key={partner.id}
                type="button"
                onClick={() => setSelectedId(partner.id)}
                onMouseEnter={() => setSelectedId(partner.id)}
                aria-pressed={isSelected}
                className={`group relative flex h-28 cursor-pointer items-center justify-center overflow-hidden rounded-2xl border p-4 transition-all duration-300 sm:h-32 ${
                  isSelected
                    ? "-translate-y-1 border-[#D56630] bg-[#FBF7EF] shadow-[0_14px_32px_-16px_rgba(213,102,48,0.4)]"
                    : "border-[#4B0118]/14 bg-[#FBF7EF]/75 hover:-translate-y-0.5 hover:border-[#4B0118]/30 hover:bg-[#FBF7EF]"
                }`}
              >
                {partner.comingSoon ? (
                  <>
                    {/* Blurred partner mark underneath */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none select-none blur-[5px] opacity-55 transition-opacity duration-300 group-hover:opacity-70"
                    >
                      {partner.logo}
                    </div>
                    {/* Frosted Coming Soon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-[#F5F0E7]/35 backdrop-blur-[1.5px]">
                      <span className="rounded-full border border-[#4B0118]/20 bg-[#4B0118] px-3 py-1 font-heading text-[10px] font-bold uppercase tracking-[0.14em] text-[#FEE7D1] shadow-sm">
                        Coming Soon
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                    {partner.logo}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
