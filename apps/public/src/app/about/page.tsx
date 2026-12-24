/**
 * @file apps/public/src/app/about/page.tsx
 * @description
 * Public About Page (`/about`).
 * Presents HODOS LAB's organizational & identity details without repeating
 * the Home page's "Who We Are" or "What We Offer" sections:
 *   - HODOS LAB Identity (meaning of the name & founding background)
 *   - Vision & Mission
 *   - Leadership / Team & Our Members (with department filters)
 */
"use client";

import React, { useState } from "react";
import { Github, Linkedin } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { getPublicMembers } from "@/lib/contentService";
import type { MemberDepartment } from "@hodos/shared";

const DEPARTMENTS: Array<"All" | MemberDepartment> = [
  "All",
  "Core Team",
  "Technical",
  "Creative",
  "Operations",
];

export default function AboutPage() {
  const [activeDept, setActiveDept] = useState<"All" | MemberDepartment>("All");
  const members = getPublicMembers();

  const leadership = members.filter((m) => m.department === "Core Team");
  const filteredMembers = members.filter((member) =>
    activeDept === "All" ? true : member.department === activeDept
  );

  return (
    <div>
      <PageHero
        eyebrow="About HODOS LAB"
        title="Identity, Vision & The People Building It."
        subtitle="Discover the story behind the HODOS LAB name, our long-term mission, and the student leadership and members driving the lab."
      />

      {/* 1. HODOS LAB Identity */}
      <section className="border-b border-burgundy/10 bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                HODOS LAB Identity
              </p>
              <h2 className="mt-3 text-3xl font-bold text-burgundy">
                The Meaning Behind &ldquo;Hodos&rdquo;
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-4 text-base leading-relaxed text-charcoal/85">
              <p>
                Derived from the Greek word <strong>&ldquo;Hodos&rdquo;</strong>{" "}
                — meaning <em>the way</em> or <em>the path</em> — HODOS LAB was
                founded in Cyberjaya to give ambitious university students a
                clear, structured pathway from classroom fundamentals to
                industry-verified engineering capability.
              </p>
              <p className="text-muted">
                Rather than treating student projects as isolated coursework,
                our lab operates like a real technical studio: teams work on
                practical briefs, ship documented prototypes, and collaborate
                directly with vetted industry mentors.
              </p>
            </div>
          </div>

          {/* 2. Vision & Mission */}
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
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

      {/* 3. Leadership / Core Team */}
      {leadership.length > 0 && (
        <section className="border-b border-burgundy/10 bg-cream/60 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Leadership
            </p>
            <h2 className="mt-2 text-3xl font-bold text-burgundy">
              Lab Leadership &amp; Direction
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {leadership.map((leader) => (
                <article
                  key={leader.id}
                  className="rounded-2xl border border-burgundy/15 bg-cream p-6"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-burgundy text-base font-bold text-ivory">
                      {leader.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-charcoal">
                        {leader.name}
                      </h3>
                      <p className="text-xs font-semibold text-copper">
                        {leader.role}
                      </p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">
                    {leader.bio}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 4. Our Members (Filterable Directory) */}
      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
            Our Members
          </p>
          <h2 className="mt-2 text-3xl font-bold text-burgundy">
            Meet the HODOS LAB Team
          </h2>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            {DEPARTMENTS.map((dept) => (
              <button
                key={dept}
                type="button"
                onClick={() => setActiveDept(dept)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition-colors ${
                  activeDept === dept
                    ? "bg-burgundy text-ivory"
                    : "border border-burgundy/15 bg-cream text-charcoal hover:border-burgundy/40"
                }`}
              >
                {dept}
              </button>
            ))}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredMembers.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-2xl border border-burgundy/12 bg-cream p-6"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-burgundy text-base font-bold text-ivory">
                    {member.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-charcoal">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-copper">
                      {member.role}
                    </p>
                    <p className="text-[11px] text-muted">
                      {member.department}
                    </p>
                  </div>
                </div>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">
                  {member.bio}
                </p>

                {(member.githubUrl || member.linkedinUrl) && (
                  <div className="mt-5 flex items-center gap-2 border-t border-burgundy/10 pt-4">
                    {member.githubUrl && (
                      <a
                        href={member.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/15 bg-ivory px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-burgundy hover:text-burgundy"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {member.linkedinUrl && (
                      <a
                        href={member.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-burgundy/15 bg-ivory px-3 py-1.5 text-xs font-semibold text-charcoal hover:border-burgundy hover:text-burgundy"
                      >
                        <Linkedin className="h-3.5 w-3.5" />
                        LinkedIn
                      </a>
                    )}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
