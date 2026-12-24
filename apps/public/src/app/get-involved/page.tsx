/**
 * @file apps/public/src/app/get-involved/page.tsx
 * @description
 * Public Get Involved Page (`/get-involved`).
 * Unifies all participation & communication paths into one structured page:
 *   1. Join HODOS LAB & Membership Application Form
 *   2. Partnerships & Collaboration
 *   3. Contact Information & Contact Form
 */
"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Handshake,
  Instagram,
  Linkedin,
  Mail,
  Youtube,
} from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SITE_CONFIG } from "@/config/site";
import {
  submitContactMessage,
  submitJoinApplication,
} from "@/lib/contentService";

const INTEREST_OPTIONS = [
  "Software Engineering",
  "Applied AI",
  "UI/UX & Product Design",
  "Hardware & Prototyping",
  "Operations & Events",
];

export default function GetInvolvedPage() {
  const [joinSubmitted, setJoinSubmitted] = useState(false);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [contactSent, setContactSent] = useState(false);

  function toggleInterest(option: string) {
    setSelectedInterests((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  }

  async function handleJoinSubmit(e: React.FormEvent<HTMLFormElement>) {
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
    setJoinSubmitted(true);
  }

  async function handleContactSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await submitContactMessage({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    });
    setContactSent(true);
  }

  return (
    <div>
      <PageHero
        eyebrow="Get Involved"
        title="Build, Collaborate, or Reach Out."
        subtitle="Apply to join HODOS LAB as a student builder, partner with us on real industry briefs, or send a direct message to our team."
      />

      {/* 1. JOIN HODOS LAB & MEMBERSHIP APPLICATION */}
      <section className="border-b border-burgundy/10 bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "Submit Your Application",
                desc: "Share your academic background, curiosity, and the technical tracks you want to build in.",
              },
              {
                step: "02",
                title: "Short Intro Chat",
                desc: "Meet our core team to align on active project briefs and weekly lab sessions.",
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

          {/* Membership Application Form */}
          <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-burgundy/12 bg-cream p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              Membership Applications
            </p>
            <h2 className="mt-2 text-2xl font-bold text-burgundy">
              Join HODOS LAB
            </h2>
            <p className="mt-1 text-sm text-muted">
              Fill in your details below. Our team reviews applications on a
              rolling basis.
            </p>

            {joinSubmitted ? (
              <div className="mt-8 rounded-2xl border border-burgundy/15 bg-ivory p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-burgundy" />
                <h3 className="mt-3 text-lg font-bold text-burgundy">
                  Application Received (Frontend Preview)
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Thank you for applying to HODOS LAB. Backend submission storage
                  will be connected in the Supabase phase.
                </p>
                <button
                  type="button"
                  onClick={() => setJoinSubmitted(false)}
                  className="mt-5 rounded-full bg-burgundy px-5 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-dark"
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <form onSubmit={handleJoinSubmit} className="mt-6 space-y-5">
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
        </div>
      </section>

      {/* 2. PARTNERSHIPS & COLLABORATION + 3. CONTACT INFO & FORM */}
      <section className="bg-cream/60 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Partnerships banner */}
          <div className="mb-12 rounded-3xl border border-burgundy/15 bg-burgundy p-8 text-ivory sm:p-10">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-copper">
              <Handshake className="h-4 w-4" />
              Partnerships &amp; Collaboration
            </div>
            <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
              Partner with HODOS LAB on Real Industry Briefs
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ivory/80 sm:text-base">
              We collaborate with tech companies, mentors, and university
              faculties to co-host workshops, sponsor technical competitions,
              and provide real-world project briefs for student squads.
            </p>
          </div>

          {/* Contact Info + Contact Form */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-burgundy">
                  Contact Information
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Reach out directly via email or connect with us on our
                  official channels.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="flex items-center gap-3.5 rounded-2xl border border-burgundy/12 bg-cream p-4 transition-colors hover:border-burgundy/35"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy text-ivory">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-charcoal">
                      {SITE_CONFIG.contact.email}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-burgundy/12 bg-cream p-4 transition-colors hover:border-burgundy/35"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy text-ivory">
                    <Instagram className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      Instagram
                    </p>
                    <p className="text-sm font-semibold text-charcoal">
                      {SITE_CONFIG.contact.instagramHandle}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-burgundy/12 bg-cream p-4 transition-colors hover:border-burgundy/35"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy text-ivory">
                    <Linkedin className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      LinkedIn
                    </p>
                    <p className="text-sm font-semibold text-charcoal">
                      {SITE_CONFIG.name}
                    </p>
                  </div>
                </a>

                <a
                  href={SITE_CONFIG.contact.youtubeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3.5 rounded-2xl border border-burgundy/12 bg-cream p-4 transition-colors hover:border-burgundy/35"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-burgundy text-ivory">
                    <Youtube className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                      YouTube
                    </p>
                    <p className="text-sm font-semibold text-charcoal">
                      {SITE_CONFIG.name}
                    </p>
                  </div>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-3xl border border-burgundy/12 bg-cream p-8 sm:p-10">
              <h2 className="text-2xl font-bold text-burgundy">
                Send a Message
              </h2>
              <p className="mt-1 text-sm text-muted">
                Questions about partnerships, workshops, or collaborations?
                We&apos;ll reply soon.
              </p>

              {contactSent ? (
                <div className="mt-8 rounded-2xl border border-burgundy/15 bg-ivory p-6 text-center">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-burgundy" />
                  <h3 className="mt-3 text-lg font-bold text-burgundy">
                    Message Received (Frontend Preview)
                  </h3>
                  <p className="mt-2 text-sm text-muted">
                    Thanks for reaching out to HODOS LAB. Backend message
                    delivery will be connected in the Supabase phase.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSent(false)}
                    className="mt-5 rounded-full bg-burgundy px-5 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-dark"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="mt-6 space-y-5">
                  <div>
                    <label
                      htmlFor="contactName"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                    >
                      Your Name
                    </label>
                    <input
                      id="contactName"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactEmail"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                    >
                      Your Email
                    </label>
                    <input
                      id="contactEmail"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contactMessage"
                      className="block text-xs font-semibold uppercase tracking-wider text-charcoal"
                    >
                      Your Message
                    </label>
                    <textarea
                      id="contactMessage"
                      name="message"
                      rows={5}
                      required
                      placeholder="How can we help?"
                      className="mt-1.5 w-full rounded-xl border border-burgundy/18 bg-ivory px-4 py-2.5 text-sm text-charcoal focus:border-burgundy focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full bg-burgundy px-6 py-3 text-sm font-semibold text-ivory transition-colors hover:bg-burgundy-dark sm:w-auto"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
