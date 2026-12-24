/**
 * @file apps/public/src/app/page.tsx
 * @description
 * HODOS LAB Public Home Page (`/`).
 * Renders the 9 wireframe sections in order:
 *   1. Hero
 *   2. About Preview (Who We Are)
 *   3. Featured Workshops
 *   4. Featured Projects
 *   5. Achievements Highlight
 *   6. Members Preview
 *   7. Latest News Preview
 *   8. Partner Logo Bar (Home-only scrolling marquee)
 *   9. Join Us CTA
 *
 * Data Access: All content is fetched via `src/lib/contentService.ts`
 * so swapping to live Supabase/API data in Phase 3 requires zero UI changes.
 */
import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Calendar,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";
import { ConcentricArcs, HodosEmblem } from "@/components/BrandMark";
import { HeroIntroPreloader } from "@/components/HeroIntroPreloader";
import { HeroTriangleGrid } from "@/components/HeroTriangleGrid";
import { ProjectCard } from "@/components/ProjectCard";
import { StatusBadge } from "@/components/StatusBadge";
import {
  getAchievementStats,
  getFeaturedAchievement,
  getFeaturedMembers,
  getFeaturedProjects,
  getFeaturedWorkshops,
  getPublicNews,
  getVisiblePartnerLogos,
} from "@/lib/contentService";

export default function HomePage() {
  const featuredWorkshops = getFeaturedWorkshops(3);
  const featuredProjects = getFeaturedProjects(3);
  const achievementStats = getAchievementStats();
  const featuredAchievement = getFeaturedAchievement();
  const previewMembers = getFeaturedMembers(4);
  const latestNews = getPublicNews().slice(0, 3);
  const visiblePartners = getVisiblePartnerLogos();

  return (
    <div>
      {/* Branded intro reveal (BridgeHub-style choreography) */}
      <HeroIntroPreloader />

      {/* 1. HERO SECTION — Full-screen opening screen matching approved reference */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#4B0118] text-[#FEE7D1]">
        {/* Full-screen geometric equilateral triangle grid with calm brand accents */}
        <HeroTriangleGrid />

        <div className="relative mx-auto flex w-full max-w-[1440px] flex-col px-6 pb-16 pt-28 sm:px-10 lg:px-14 lg:py-24">
          {/* Eyebrow above the aligned headline + emblem row */}
          <p className="font-body text-xs font-medium uppercase tracking-[0.24em] text-[#FEE7D1]/65 sm:text-sm">
            HODOS LAB &nbsp;·&nbsp; CYBER JAYA &nbsp;·&nbsp; EST. 2027
          </p>

          {/* Aligned 2-column row: headline height & vertical center match the 3D H emblem */}
          <div className="mt-5 flex w-full flex-col items-start justify-between gap-12 lg:flex-row lg:items-center lg:gap-12">
            <h1 className="font-display text-[3.5rem] font-extrabold uppercase leading-[0.94] tracking-[-0.02em] sm:text-[4.8rem] md:text-[5.6rem] lg:text-[6.2rem] xl:text-[6.85rem]">
              <span className="block text-[#FEE7D1]">WHERE</span>
              <span className="block text-[#FEE7D1]">SKILLS</span>
              <span className="block text-[#FEE7D1]">MEET</span>
              <span className="block text-[#D56630]">INDUSTRY</span>
            </h1>

            {/* Right column: Inline crisp 3D vector H emblem with gentle vertical float */}
            <div className="flex w-full justify-center lg:w-auto lg:justify-end lg:pr-4">
              <HodosEmblem className="animate-hodos-float h-auto w-[230px] select-none sm:w-[290px] lg:w-[355px] xl:w-[390px]" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. ABOUT PREVIEW (WHO WE ARE) */}
      <section className="border-b border-burgundy/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                01 — Who We Are
              </p>
              <h2 className="mt-3 text-3xl font-bold text-burgundy sm:text-4xl">
                Bridging university talent with real-world industry needs.
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-5">
              <p className="text-base leading-relaxed text-charcoal/85">
                Our mission is to develop capable, confident, and industry-ready
                graduates who can demonstrate their abilities through real
                working projects and tangible outcomes — not just theory on
                paper.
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
                  className="inline-flex items-center gap-2 text-sm font-semibold text-burgundy hover:text-copper transition-colors"
                >
                  Read more about HODOS LAB
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED WORKSHOPS */}
      <section className="border-b border-burgundy/10 bg-cream/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                02 — Hands-On Learning
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Featured Workshops
              </h2>
            </div>
            <Link
              href="/workshops"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              View all workshops
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {featuredWorkshops.map((ws) => (
              <article
                key={ws.id}
                className="flex flex-col rounded-2xl border border-burgundy/12 bg-cream p-6 transition-shadow hover:shadow-md"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-burgundy/8 px-3 py-1 text-xs font-semibold capitalize text-burgundy">
                    {ws.timing}
                  </span>
                  <StatusBadge status={ws.status} />
                </div>
                <h3 className="mt-4 text-lg font-bold text-charcoal">
                  {ws.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                  {ws.summary}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-burgundy/10 pt-4 text-xs text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-copper" />
                    {ws.dateLabel}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-copper" />
                    {ws.location}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FEATURED PROJECTS */}
      <section className="border-b border-burgundy/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                03 — Student-Built. Real Impact.
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Featured Projects
              </h2>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              View all projects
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

      {/* 5. ACHIEVEMENTS HIGHLIGHT */}
      <section className="border-b border-burgundy/10 bg-cream/70">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                04 — Proof of Skill
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Achievements Highlight
              </h2>
            </div>
            <Link
              href="/achievements"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              See all achievements
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* 4-cell hairline stat strip */}
          <div className="mt-10 grid grid-cols-2 divide-y divide-burgundy/12 overflow-hidden rounded-2xl border border-burgundy/12 bg-cream sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            {achievementStats.map((stat) => (
              <div key={stat.id} className="p-6 text-center">
                <p className="font-heading text-3xl font-extrabold text-burgundy sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs font-medium uppercase tracking-wider text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          {/* Featured Achievement with badge/mark */}
          {featuredAchievement && (
            <div className="mt-8 rounded-2xl border border-burgundy/15 bg-burgundy p-8 text-ivory sm:p-10">
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-copper px-3.5 py-1 text-xs font-bold text-charcoal">
                  <Award className="h-4 w-4" />
                  {featuredAchievement.badgeLabel ?? "Featured Achievement"}
                </span>
                <span className="text-xs font-medium text-ivory/70">
                  {featuredAchievement.dateLabel}
                </span>
              </div>
              <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                {featuredAchievement.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ivory/80 sm:text-base">
                {featuredAchievement.summary}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* 6. MEMBERS PREVIEW */}
      <section className="border-b border-burgundy/10 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                05 — The Builders
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Members Preview
              </h2>
            </div>
            <Link
              href="/members"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              Meet the full team
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {previewMembers.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl border border-burgundy/12 bg-cream p-6"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-burgundy text-sm font-bold text-ivory">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")
                    .slice(0, 2)}
                </div>
                <h3 className="mt-4 text-base font-bold text-charcoal">
                  {member.name}
                </h3>
                <p className="text-xs font-semibold text-copper">
                  {member.role}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-muted">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. LATEST NEWS PREVIEW (NO CATEGORIES/FILTERS) */}
      <section className="border-b border-burgundy/10 bg-cream/60">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-copper">
                06 — Updates
              </p>
              <h2 className="mt-2 text-3xl font-bold text-burgundy">
                Latest News
              </h2>
            </div>
            <Link
              href="/news"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-burgundy hover:text-copper"
            >
              All news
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

      {/* 8. PARTNER LOGO BAR (HOME ONLY — SCROLLING MARQUEE) */}
      <section
        aria-label="Partners and Collaborators"
        className="overflow-hidden border-b border-burgundy/12 bg-ivory py-10"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-semibold uppercase tracking-[0.22em] text-muted">
            Industry &amp; Academic Collaborators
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

      {/* 9. JOIN US CTA */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-burgundy px-6 py-14 text-center text-ivory sm:px-12 sm:py-18">
            <ConcentricArcs
              className="pointer-events-none absolute -bottom-20 -left-16 h-72 w-72 rotate-90"
              stroke="#D88A4B"
              opacity={0.35}
            />
            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory/10 px-3.5 py-1 text-xs font-semibold text-copper">
                <Sparkles className="h-3.5 w-3.5" />
                Build. Innovate. Collaborate.
              </span>
              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Build with Mentors. Connect with Industry. Communicate with
                Confidence.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
                Ready to turn classroom concepts into working prototypes and
                verified experience? Apply to join the next HODOS LAB cohort.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Link
                  href="/join"
                  className="inline-flex items-center gap-2 rounded-full bg-copper px-7 py-3.5 text-sm font-bold text-charcoal transition-colors hover:bg-ivory"
                >
                  <Users className="h-4 w-4" />
                  Apply to Join Us
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-ivory/30 px-7 py-3.5 text-sm font-semibold text-ivory transition-colors hover:bg-ivory/10"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
