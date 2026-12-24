/**
 * @file apps/public/src/app/news/page.tsx
 * @description
 * Public News Page (`/news`).
 * Confirmed product rule: NO category tabs or filters — all eligible news items
 * are displayed directly (featured story first, followed by the news grid).
 */
import React from "react";
import { PageHero } from "@/components/PageHero";
import { StatusBadge } from "@/components/StatusBadge";
import { getPublicNews } from "@/lib/contentService";

export default function NewsPage() {
  const allNews = getPublicNews();
  const featured = allNews.find((item) => item.isFeatured) ?? allNews[0];
  const rest = allNews.filter((item) => item.id !== featured?.id);

  return (
    <div>
      <PageHero
        eyebrow="News & Announcements"
        title="Latest from HODOS LAB"
        subtitle="Cohort updates, workshop recaps, mentor announcements, and community news — all in one place."
      />

      {/* Per specification: NO categories or filters on News */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {featured && (
          <article className="rounded-3xl border border-burgundy/15 bg-cream p-8 sm:p-10">
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-burgundy px-3 py-1 text-xs font-semibold text-ivory">
                Featured Story
              </span>
              <span className="text-xs font-medium text-muted">
                {featured.publishedAt}
              </span>
              <StatusBadge status={featured.status} />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-burgundy sm:text-3xl">
              {featured.title}
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              {featured.summary}
            </p>
          </article>
        )}

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {rest.map((item) => (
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
      </section>
    </div>
  );
}
