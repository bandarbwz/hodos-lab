"use client";

import { motion, useTransform } from "motion/react";
import type { NewsItem } from "@hodos/shared";
import { HodosWordmark } from "@/components/brand/HodosWordmark";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { HodosButton } from "@/components/shared/HodosButton";
import {
  CardTransformed,
  CardsContainer,
  ContainerScroll,
  useContainerScrollContext,
} from "@/components/ui/animated-cards-stack";

interface LatestNewsSectionProps {
  news: NewsItem[];
}

const NEWS_IMAGES = [
  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=85",
];

/**
 * Large, clear, translucent HODOS LAB wordmark centered below the card stack.
 * Shifts smoothly through HODOS LAB's brand colors as each news card peels up,
 * then settles cleanly on Deep Burgundy (#4B0118).
 */
function EngravedHodosMark() {
  const { scrollYProgress } = useContainerScrollContext();
  const brandColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75],
    ["#8C6B66", "#D98D6E", "#D56630", "#4B0118"],
  );

  return (
    <div
      aria-hidden="true"
      className="flex w-full flex-1 items-center justify-center py-2 select-none"
    >
      <motion.div
        style={{ color: brandColor }}
        className="w-[78vw] max-w-[740px] opacity-25"
      >
        <HodosWordmark disableSheen className="h-auto w-full" />
      </motion.div>
    </div>
  );
}

/**
 * Section 7: Latest News
 * Keeps the exact stacked scroll-lift card motion and color-shifting HODOS LAB
 * wordmark, while styling each card face like the portrait Achievement card:
 * full-bleed photo, featherlight shadow, crisp white typography, bottom metadata
 * divider, and a unified "More" link.
 */
export function LatestNewsSection({ news }: LatestNewsSectionProps) {
  return (
    <section
      id="latest-news"
      aria-label="Latest News"
      className="relative scroll-mt-16 bg-ivory"
    >
      <ContainerScroll className="h-[185svh] sm:h-[200svh]">
        <div className="sticky top-0 flex h-svh w-full flex-col items-center justify-start gap-6 overflow-hidden px-4 pt-18 pb-5 sm:gap-8 sm:px-6 sm:pt-20 sm:pb-6">
          {/* Compact Centered Header with clean breathing room */}
          <div className="mx-auto w-full max-w-[1440px] px-2 text-center sm:px-4 lg:px-8">
            <h2 className="font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#4B0118] sm:text-4xl">
              <SplitRollWord word="Latest" />{" "}
              <span className="text-[#D56630]">
                <SplitRollWord word="News" />
              </span>
            </h2>
          </div>

          {/* Portrait Card Stack — styled identically to portrait Achievement cards */}
          <div className="flex w-full items-center justify-center">
            <CardsContainer className="mx-auto h-[410px] w-full max-w-[350px] sm:h-[445px] sm:max-w-[390px]">
              {news.map((item, index) => {
                const statusLabel =
                  item.status === "coming_soon" ? "Coming Soon" : "Published";

                return (
                  <CardTransformed
                    key={item.id}
                    arrayLength={news.length}
                    index={index}
                    variant="dark"
                    incrementY={10}
                    incrementZ={10}
                    incrementRotation={index % 2 === 0 ? -3 : 3}
                    role="article"
                    className="items-stretch justify-between overflow-hidden rounded-[20px] border-0 bg-[#4B0118] p-0 shadow-[0_10px_28px_-20px_rgba(75,1,24,0.22)] [clip-path:inset(0_round_20px)]"
                  >
                    {/* Full-bleed portrait photo */}
                    <img
                      src={NEWS_IMAGES[index % NEWS_IMAGES.length]}
                      alt={item.title}
                      className="pointer-events-none absolute inset-0 size-full object-cover"
                    />

                    {/* Light, clean scrim keeping photo vivid & text razor-sharp */}
                    <div
                      aria-hidden="true"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(24,4,10,0.52) 0%, rgba(24,4,10,0.1) 36%, rgba(24,4,10,0.12) 56%, rgba(24,4,10,0.78) 100%)",
                      }}
                      className="pointer-events-none absolute inset-0"
                    />

                    {/* Top: Crisp white title + subtitle on left, "More" link on right */}
                    <div className="relative z-10 flex items-start justify-between gap-3 p-5 sm:p-6">
                      <div className="min-w-0">
                        <h3 className="line-clamp-2 font-display text-[17px] font-bold leading-[1.2] tracking-[-0.02em] text-white antialiased sm:text-[19px]">
                          {item.title}
                        </h3>
                        <p className="mt-1 font-body text-[11.5px] font-medium text-white/85 antialiased">
                          {statusLabel} · {item.publishedAt}
                        </p>
                      </div>

                      <HodosButton
                        href="/our-work"
                        label="More"
                        pageTitle="OUR WORK"
                        variant="dark"
                        className="shrink-0 text-[11px] sm:text-[11px]"
                      />
                    </div>

                    {/* Bottom: Matching portrait metadata divider row (Date | Type) */}
                    <div className="relative z-10 flex items-end justify-between gap-4 p-5 sm:p-6">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="pr-4 border-r border-white/25">
                          <p className="font-display text-sm font-bold leading-tight text-white antialiased">
                            {item.publishedAt}
                          </p>
                          <p className="mt-0.5 font-body text-[10.5px] font-semibold text-white/75">
                            Date
                          </p>
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold leading-tight text-white antialiased">
                            News
                          </p>
                          <p className="mt-0.5 font-body text-[10.5px] font-semibold text-white/75">
                            Type
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardTransformed>
                );
              })}
            </CardsContainer>
          </div>

          {/* Engraved HODOS LAB Wordmark shifting colors per card peel */}
          <EngravedHodosMark />
        </div>
      </ContainerScroll>
    </section>
  );
}
