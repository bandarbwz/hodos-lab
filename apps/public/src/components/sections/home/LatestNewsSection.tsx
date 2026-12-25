"use client";

import type { NewsItem } from "@hodos/shared";
import { SplitRollWord } from "@/components/shared/SplitRollWord";
import { StatusBadge } from "@/components/shared/StatusBadge";
import {
  CardTransformed,
  CardsContainer,
  ContainerScroll,
} from "@/components/ui/animated-cards-stack";

interface LatestNewsSectionProps {
  news: NewsItem[];
}

const IMAGE_PALETTES = [
  "from-[#4B0118] via-[#660D22] to-[#A2432D]",
  "from-[#211D1C] via-[#4B0118] to-[#7A1530]",
  "from-[#660D22] via-[#8F1538] to-[#D56630]",
  "from-[#380718] via-[#4B0118] to-[#A2432D]",
];

/**
 * Section 7: Latest News
 * Keeps the centered header inside the sticky viewport right above the
 * portrait card stack so there is zero empty gap between heading and cards.
 */
export function LatestNewsSection({ news }: LatestNewsSectionProps) {
  return (
    <section
      id="latest-news"
      aria-label="Latest News"
      className="relative scroll-mt-16 bg-ivory"
    >
      <ContainerScroll className="h-[185svh] sm:h-[200svh]">
        <div className="sticky top-0 flex h-svh w-full flex-col justify-between overflow-hidden px-4 pt-18 pb-6 sm:px-6 sm:pt-20 sm:pb-8">
          {/* Compact Centered Header pinned cleanly above the card stack */}
          <div className="mx-auto w-full max-w-[1440px] px-2 sm:px-4 lg:px-8">
            <div className="border-t border-[#4B0118]/18 pt-4 text-center">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D56630]">
                Latest Updates
              </p>
              <h2 className="mt-1 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#4B0118] sm:text-4xl">
                <SplitRollWord word="Latest" />{" "}
                <span className="text-[#D56630]">
                  <SplitRollWord word="News" />
                </span>
              </h2>
            </div>
          </div>

          {/* Portrait Card Stack directly below the header */}
          <div className="flex flex-1 items-center justify-center pt-3">
            <CardsContainer className="mx-auto h-[460px] w-full max-w-[360px] sm:h-[500px] sm:max-w-[400px]">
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
        </div>
      </ContainerScroll>
    </section>
  );
}
