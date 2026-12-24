/**
 * @file apps/public/src/app/about/page.tsx
 * @description
 * Public About Page (`/about`).
 * Presents HODOS LAB's identity, Vision & Mission, 6 core offerings, and the
 * 4-stage "From Learning to Building" journey derived from official brand docs.
 */
import React from "react";
import { PageHero } from "@/components/PageHero";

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

const JOURNEY = [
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

export default function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow="About HODOS LAB"
        title="Where Academic Learning Meets Real-World Engineering."
        subtitle="HODOS LAB is a student-driven technical innovation lab dedicated to transforming classroom theory into industry-verified proof of skill."
      />

      {/* Who We Are + Vision & Mission */}
      <section className="border-b border-burgundy/10 bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl font-bold text-burgundy sm:text-3xl">
              Who We Are
            </h2>
            <p className="mt-4 text-base leading-relaxed text-charcoal/85">
              We empower students to transform classroom knowledge into
              practical skills through hands-on projects, expert mentorship,
              industry exposure, and collaborative learning.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-burgundy/12 bg-cream p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Vision
              </p>
              <h3 className="mt-2 text-xl font-bold text-burgundy">
                Industry-Ready Student Builders
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                To be the bridge where university students consistently graduate
                with verified technical portfolios, real engineering habits, and
                meaningful industry connections.
              </p>
            </div>
            <div className="rounded-2xl border border-burgundy/12 bg-cream p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                Mission
              </p>
              <h3 className="mt-2 text-xl font-bold text-burgundy">
                Tangible Outcomes Through Practice
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                To develop capable, confident, and industry-ready graduates who
                can demonstrate their skills through real projects and tangible
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="border-b border-burgundy/10 bg-cream/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            What We Do
          </p>
          <h2 className="mt-2 text-3xl font-bold text-burgundy">
            What We Offer
          </h2>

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

      {/* From Learning to Building */}
      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Our Journey
          </p>
          <h2 className="mt-2 text-3xl font-bold text-burgundy">
            From Learning to Building
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY.map((step) => (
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
    </div>
  );
}
