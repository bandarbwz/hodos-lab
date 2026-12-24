/**
 * @file apps/public/src/app/join/page.tsx
 * @description
 * Public Join Us Page (`/join`).
 * Explains the 3-step onboarding flow and collects student applications.
 * Submits through `submitJoinApplication()` in `src/lib/contentService.ts`
 * (wired to `POST /api/v1/public/join-applications` in Phase 3).
 */
"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { submitJoinApplication } from "@/lib/contentService";

const INTEREST_OPTIONS = [
  "Software Engineering",
  "Applied AI",
  "UI/UX & Product Design",
  "Hardware & Prototyping",
  "Operations & Events",
];

export default function JoinPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  function toggleInterest(option: string) {
    setSelectedInterests((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await submitJoinApplication({
      fullName: String(formData.get("fullName") ?? ""),
      universityEmail: String(formData.get("universityEmail") ?? ""),
      facultyProgramme: String(formData.get("faculty") ?? ""),
      yearOfStudy: String(formData.get("yearOfStudy") ?? ""),
      areasOfInterest: selectedInterests,
      motivation: String(formData.get("motivation") ?? ""),
    });
    setSubmitted(true);
  }

  return (
    <div>
      <PageHero
        eyebrow="Join Us"
        title="Become a HODOS LAB Builder"
        subtitle="Work on real technical briefs, learn directly from industry mentors, and graduate with verified proof of skill."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Why Join + How to Join */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            {
              step: "01",
              title: "Submit Your Application",
              desc: "Tell us about your academic background, curiosity, and the technical areas you want to build in.",
            },
            {
              step: "02",
              title: "Short Intro Chat",
              desc: "Meet our core team to align on tracks, active project briefs, and weekly lab sessions.",
            },
            {
              step: "03",
              title: "Start Building",
              desc: "Join a student squad, attend workshops, and ship documented work with mentor feedback.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="rounded-2xl border border-burgundy/12 bg-cream p-6"
            >
              <span className="font-heading text-sm font-bold text-copper">
                Step {item.step}
              </span>
              <h2 className="mt-2 text-lg font-bold text-burgundy">
                {item.title}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Join Us Application Form */}
        <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-burgundy/12 bg-cream p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-burgundy">
            Application Form
          </h2>
          <p className="mt-1 text-sm text-muted">
            Fill in your details below. Our team reviews applications on a
            rolling basis.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-2xl border border-burgundy/15 bg-ivory p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-burgundy" />
              <h3 className="mt-3 text-lg font-bold text-burgundy">
                Application Received (Frontend Preview)
              </h3>
              <p className="mt-2 text-sm text-muted">
                Thank you for applying to HODOS LAB. Backend submission storage
                will be wired in the Supabase phase.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-5 rounded-full bg-burgundy px-5 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-dark"
              >
                Submit another response
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    placeholder="Your full name"
                    className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="universityEmail"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    University Email
                  </label>
                  <input
                    id="universityEmail"
                    name="universityEmail"
                    type="email"
                    required
                    placeholder="name@university.edu"
                    className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="faculty"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    Faculty / Programme
                  </label>
                  <input
                    id="faculty"
                    name="faculty"
                    type="text"
                    required
                    placeholder="e.g. Computer Science"
                    className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="yearOfStudy"
                    className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                  >
                    Year of Study
                  </label>
                  <select
                    id="yearOfStudy"
                    name="yearOfStudy"
                    required
                    defaultValue=""
                    className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                  >
                    <option value="" disabled>
                      Select year
                    </option>
                    <option value="Year 1">Year 1</option>
                    <option value="Year 2">Year 2</option>
                    <option value="Year 3">Year 3</option>
                    <option value="Year 4+">Year 4+</option>
                    <option value="Postgraduate">Postgraduate</option>
                  </select>
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-wider text-charcoal">
                  Areas of Interest
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((option) => {
                    const active = selectedInterests.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => toggleInterest(option)}
                        className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? "bg-burgundy text-ivory"
                            : "border border-burgundy/18 bg-ivory text-charcoal hover:border-burgundy"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="motivation"
                  className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                >
                  Why do you want to join HODOS LAB?
                </label>
                <textarea
                  id="motivation"
                  name="motivation"
                  rows={4}
                  required
                  placeholder="Share what you hope to learn, build, or contribute..."
                  className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-burgundy-dark sm:w-auto"
              >
                Submit Application
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
