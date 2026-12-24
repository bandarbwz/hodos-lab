/**
 * @file apps/public/src/app/page.tsx
 * @description
 * HODOS LAB Standalone Public Home Page (`/`).
 * Contains zero subpages or dropdowns; renders the 7 required sections in order:
 *   1. Hero Section ("Where Skills Meet Industry")
 *   2. Who We Are
 *   3. What We Offer
 *   4. From Learning to Building
 *   5. Our Partners (Partner Logo Bar)
 *   6. Featured Projects
 *   7. Latest News
 */
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HodosEmblem } from "@/components/BrandMark";
import { HeroTriangleGrid } from "@/components/HeroTriangleGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { SplitRollWord } from "@/components/SplitRollWord";
import { StatusBadge } from "@/components/StatusBadge";
import {
  getFeaturedProjects,
  getPublicNews,
  getVisiblePartnerLogos,
} from "@/lib/contentService";

const OFFERINGS = [
  {
    num: "01",
    title: "Hands-on Technical Workshops",
    description:
      "Practical learning sessions using modern tools and industry-relevant technologies.",
  },
  {
    num: "02",
    title: "Expert Mentorship",
    description:
      "Direct technical guidance and project supervision from experienced industry professionals.",
  },
  {
    num: "03",
    title: "Real-World Projects",
    description:
      "Opportunities to work on practical project briefs and develop functional prototypes.",
  },
  {
    num: "04",
    title: "Technical Competitions",
    description:
      "Team-based challenges and technical sprints that encourage innovation, creativity, and problem-solving.",
  },
  {
    num: "05",
    title: "Professional Portfolio Development",
    description:
      "Working demonstrations and documented projects that showcase students' technical abilities and practical experience.",
  },
  {
    num: "06",
    title: "Industry & Academic Collaboration",
    description:
      "Connections with industry partners, university faculties, and external organisations to create opportunities for learning, innovation, and growth.",
  },
];

const JOURNEY_STAGES = [
  {
    stage: "Stage 01",
    title: "Practice",
    desc: "Sessions to build and test projects.",
  },
  {
    stage: "Stage 02",
    title: "Mentors",
    desc: "Direct guidance from vetted experts.",
  },
  {
    stage: "Stage 03",
    title: "Industry",
    desc: "Real project briefs through Bridge Hub.",
  },
  {
    stage: "Stage 04",
    title: "Proof",
    desc: "Working demonstrations and documented projects that showcase students' abilities.",
  },
];

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(3);
  const latestNews = getPublicNews().slice(0, 3);
  const visiblePartners = getVisiblePartnerLogos();

  return (
    <div>
      {/* 1. HERO SECTION — Full-screen opening screen */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#4B0118] text-[#FEE7D1]">
        <HeroTriangleGrid />

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-16 pt-28 sm:px-10 lg:px-14 lg:py-24">
          <p className="font-body text-xs font-medium uppercase tracking-[0.24em] text-[#FEE7D1]/65 sm:text-sm">
            HODOS LAB &nbsp;·&nbsp; CYBER JAYA &nbsp;·&nbsp; EST. 2027
          </p>

          <div className="mt-5 flex w-full flex-col items-start justify-between gap-12 lg:flex-row lg:items-center lg:gap-12">
            <h1 className="font-display text-[3.5rem] font-extrabold uppercase leading-[0.94] tracking-[-0.02em] sm:text-[4.8rem] md:text-[5.6rem] lg:text-[6.2rem] xl:text-[6.85rem]">
              <span className="block text-[#FEE7D1]">
                <SplitRollWord word="WHERE" />
              </span>
              <span className="block text-[#FEE7D1]">
                <SplitRollWord word="SKILLS" />
              </span>
              <span className="block text-[#FEE7D1]">
                <SplitRollWord word="MEET" />
              </span>
              <span className="block text-[#D56630]">
                <SplitRollWord word="INDUSTRY" />
              </span>
            </h1>

            <div className="flex w-full justify-center lg:w-auto lg:justify-end lg:pr-4">
              <HodosEmblem className="animate-hodos-float h-auto w-[230px] select-none sm:w-[290px] lg:w-[355px] xl:w-[390px]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. WHO WE ARE */}
      <section className="border-b border-burgundy/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Who We Are
              </p>
              <h2 className="mt-3 text-3xl font-bold text-burgundy sm:text-4xl">
                Bridging classroom theory with real-world industry experience.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base leading-relaxed text-charcoal/85">
                HODOS LAB is a student-driven technical innovation lab that
                empowers university talent to transform academic knowledge into
                practical skills through hands-on projects, expert mentorship,
                industry exposure, and collaborative learning.
              </p>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  "Technical Innovation",
                  "Practical Skills",
                  "Industry Experience",
                  "Student Development",
                ].map((pillar) => (
                  <div
                    key={pillar}
                    className="rounded-xl border border-burgundy/12 bg-cream px-3.5 py-3 text-xs font-semibold text-burgundy"
                  >
                    {pillar}
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy transition-colors hover:text-copper"
                >
                  Discover our identity &amp; team
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. WHAT WE OFFER */}
      <section className="border-b border-burgundy/10 bg-cream/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                What We Offer
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Built for Practical Growth
              </h2>
            </div>
            <Link
              href="/workshops"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              Explore workshops
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OFFERINGS.map((item) => (
              <div
                key={item.num}
                className="rounded-2xl border border-burgundy/12 bg-cream p-6"
              >
                <span className="font-heading text-sm font-bold text-copper">
                  {item.num}
                </span>
                <h3 className="mt-2 text-lg font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FROM LEARNING TO BUILDING */}
      <section className="border-b border-burgundy/10 bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Our Journey
          </p>
          <h2 className="mt-2 text-3xl font-bold text-burgundy">
            From Learning to Building
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STAGES.map((step) => (
              <div
                key={step.stage}
                className="rounded-2xl border border-burgundy/12 bg-cream p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-widest text-copper">
                  {step.stage}
                </p>
                <h3 className="mt-2 text-xl font-bold text-burgundy">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. OUR PARTNERS (Partner Logo Bar) */}
      <section
        aria-label="Our Partners"
        className="overflow-hidden border-b border-burgundy/12 bg-cream/60 py-12"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Our Partners &amp; Collaborators
          </p>
        </div>
        <div className="mt-6 overflow-hidden">
          <div className="animate-hodos-marquee gap-6">
            {[...visiblePartners, ...visiblePartners].map((partner, index) => (
              <div
                key={`${partner.id}-${index}`}
                className="flex h-14 min-w-[200px] items-center justify-center rounded-xl border border-burgundy/12 bg-cream px-6 text-sm font-semibold text-burgundy/80"
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS */}
      <section className="border-b border-burgundy/10 bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Student-Built. Real Impact.
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/our-work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              View all our work
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 items-start gap-6 md:grid-cols-3">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS (No categories/filters) */}
      <section className="bg-cream/60 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Updates &amp; Events
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Latest News
              </h2>
            </div>
            <Link
              href="/get-involved"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              Get involved
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {latestNews.map((item) => (
              <article
                key={item.id}
                className="flex flex-col rounded-2xl border border-burgundy/12 bg-cream p-6"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-muted">
                    {item.publishedAt}
                  </span>
                  <StatusBadge status={item.status} />
                </div>
                <h3 className="mt-3 text-lg font-bold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {item.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
