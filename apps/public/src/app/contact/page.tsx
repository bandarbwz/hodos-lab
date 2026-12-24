/**
 * @file apps/public/src/app/contact/page.tsx
 * @description
 * Public Contact Us Page (`/contact`).
 * Displays official HODOS LAB channels from `src/config/site.ts` and submits
 * messages via `submitContactMessage()` in `src/lib/contentService.ts`
 * (wired to `POST /api/v1/public/contact-messages` in Phase 3).
 */
"use client";

import React, { useState } from "react";
import { CheckCircle2, Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SITE_CONFIG } from "@/config/site";
import { submitContactMessage } from "@/lib/contentService";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    await submitContactMessage({
      name: String(formData.get("name") ?? ""),
      email: String(formData.get("email") ?? ""),
      message: String(formData.get("message") ?? ""),
    });
    setSent(true);
  }

  return (
    <div>
      <PageHero
        eyebrow="Contact Us"
        title="Get in Touch with HODOS LAB"
        subtitle="Have a question about workshops, partnerships, or student projects? Reach out to our team directly."
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-burgundy">
                Direct Channels
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Connect with us via email or follow our latest announcements and
                project highlights across social platforms.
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

          {/* Contact Form */}
          <div className="lg:col-span-7 rounded-3xl border border-burgundy/12 bg-cream p-8 sm:p-10">
            <h2 className="text-2xl font-bold text-burgundy">Send a Message</h2>
            <p className="mt-1 text-sm text-muted">
              We&apos;ll get back to you as soon as possible.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl border border-burgundy/15 bg-ivory p-6 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-burgundy" />
                <h3 className="mt-3 text-lg font-bold text-burgundy">
                  Message Received (Frontend Preview)
                </h3>
                <p className="mt-2 text-sm text-muted">
                  Thanks for reaching out to HODOS LAB. Backend message delivery
                  will be connected in the Supabase phase.
                </p>
                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-5 rounded-full bg-burgundy px-5 py-2 text-xs font-semibold text-ivory hover:bg-burgundy-dark"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
      </section>
    </div>
  );
}
