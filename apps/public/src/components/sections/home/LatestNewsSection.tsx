"use client";

import { motion, useTransform } from "motion/react";
import type { NewsItem } from "@hodos/shared";
import { HodosWordmark } from "@/components/brand/HodosWordmark";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  CardTransformed,
  CardsContainer,
  ContainerScroll,
  useContainerScrollContext,
} from "@/components/ui/animated-cards-stack";

interface LatestNewsSectionProps {
  news: NewsItem[];
}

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

const IMAGE_PALETTES = [
  "from-[#4B0118] via-[#660D22] to-[#A2432D]",
  "from-[#211D1C] via-[#4B0118] to-[#7A1530]",
  "from-[#660D22] via-[#8F1538] to-[#D56630]",
  "from-[#380718] via-[#4B0118] to-[#A2432D]",
];

/**
 * Section 7: Latest News
 * Centered compact header, portrait stacked cards, and an engraved HODOS LAB
 * wordmark underneath that shifts through brand colors as each card peels up.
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

          {/* Portrait Card Stack */}
          <div className="flex w-full items-center justify-center">
            <CardsContainer className="mx-auto h-[410px] w-full max-w-[350px] sm:h-[445px] sm:max-w-[390px]">
              {news.map((item, index) => (
                <CardTransformed
                  key={item.id}
                  arrayLength={news.length}
                  index={index}
                  variant="light"
                  incrementY={10}
                  incrementZ={10}
                  incrementRotation={index % 2 === 0 ? -3 : 3}
                  role="article"
                  className="items-stretch justify-between gap-3 p-4 sm:p-5"
                >
                  {/* Top: Date + Status */}
                  <div className="flex w-full shrink-0 items-center justify-between gap-3">
                    <span className="font-heading text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5A4746]">
                      {item.publishedAt}
                    </span>
                    <StatusBadge status={item.status} />
                  </div>

                  {/* Middle: Tall Portrait Image / Visual Box with Title Inside */}
                  <div
                    className={`relative flex min-h-0 flex-1 flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-[#FEE7D1] sm:p-6 ${
                      IMAGE_PALETTES[index % IMAGE_PALETTES.length]
                    }`}
                  >
                    <svg
                      viewBox="0 0 180 120"
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 h-32 w-44 opacity-20"
                      fill="none"
                    >
                      <polygon
                        points="90,0 135,75 45,75"
                        stroke="#FEE7D1"
                        strokeWidth="1.2"
                      />
                      <polygon
                        points="135,0 180,75 90,75"
                        fill="#FEE7D1"
                        fillOpacity="0.25"
                      />
                    </svg>

                    <h3 className="relative z-10 font-display text-lg font-extrabold leading-[1.2] tracking-[-0.015em] text-[#FEE7D1] sm:text-xl">
                      {item.title}
                    </h3>
                  </div>

                  {/* Bottom: Simple concise description */}
                  <p className="line-clamp-2 shrink-0 font-body text-xs leading-relaxed text-[#5A4746] sm:text-[13px]">
                    {item.summary}
                  </p>
                </CardTransformed>
              ))}
            </CardsContainer>
          </div>

          {/* Engraved HODOS LAB Wordmark shifting colors per card peel */}
          <EngravedHodosMark />
        </div>
      </ContainerScroll>
    </section>
  );
}
