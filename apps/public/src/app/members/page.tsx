/**
 * @file apps/public/src/app/members/page.tsx
 * @description
 * Public Members Page (`/members`).
 * Displays HODOS LAB team members with department filters:
 * `All`, `Core Team`, `Technical`, `Creative`, `Operations`.
 */
"use client";

import React, { useState } from "react";
import { Github, Linkedin } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { getPublicMembers } from "@/lib/contentService";
import type { MemberDepartment } from "@hodos/shared";

const DEPARTMENTS: Array<"All" | MemberDepartment> = [
  "All",
  "Core Team",
  "Technical",
  "Creative",
  "Operations",
];

export default function MembersPage() {
  const [activeDept, setActiveDept] = useState<"All" | MemberDepartment>("All");
  const members = getPublicMembers();

  const filtered = members.filter((member) =>
    activeDept === "All" ? true : member.department === activeDept
  );

  return (
    <div>
      <PageHero
        eyebrow="Members"
        title="The People Behind HODOS LAB"
        subtitle="Meet the student leaders, engineers, designers, and organizers driving workshops, prototypes, and industry collaboration."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-2">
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
          {filtered.map((member) => (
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
                  <h2 className="text-lg font-bold text-charcoal">
                    {member.name}
                  </h2>
                  <p className="text-xs font-semibold text-copper">
                    {member.role}
                  </p>
                  <p className="text-[11px] text-muted">{member.department}</p>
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
      </section>
    </div>
  );
}
