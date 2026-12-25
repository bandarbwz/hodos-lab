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
 * Section 7: Latest News (Updates & Events)
 * Centered heading (no categories/filters, no Get Involved button),
 * scroll-stacked cards (`animated-cards-stack`) with:
 * - Date & status at the top
 * - Visual/image container with the news title inside it
 * - Summary description underneath
 */
export function LatestNewsSection({ news }: LatestNewsSectionProps) {
  return (
    <section
      id="latest-news"
      aria-label="Latest News"
      className="relative scroll-mt-16 bg-ivory pt-16 pb-16 sm:pt-10 sm:pb-24"
    >
      {/* Centered Header */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">
        <div className="border-t border-[#4B0118]/18 pt-6 text-center">
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.24em] text-[#D56630]">
            Updates &amp; Events
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#4B0118] sm:text-5xl">
            <SplitRollWord word="Latest" />{" "}
            <span className="text-[#D56630]">
              <SplitRollWord word="News" />
            </span>
          </h2>
        </div>
      </div>

      {/* Scroll-Driven Stacked News Cards */}
      <ContainerScroll className="mt-4 h-[230svh] sm:h-[250svh]">
        <div className="sticky top-0 flex h-svh w-full items-center justify-center overflow-hidden px-4 pt-16 sm:px-6 sm:pt-20">
          <CardsContainer className="mx-auto h-[410px] w-full max-w-[440px] sm:h-[440px] sm:max-w-[500px]">
            {news.map((item, index) => (
              <CardTransformed
                key={item.id}
                arrayLength={news.length}
                index={index}
                variant="light"
                incrementY={12}
                incrementZ={12}
                incrementRotation={index % 2 === 0 ? -3.5 : 3.5}
                role="article"
                className="items-stretch justify-between p-5 sm:p-6"
              >
                {/* Top: Date + Status */}
                <div className="flex w-full items-center justify-between gap-3">
                  <span className="font-heading text-xs font-semibold uppercase tracking-[0.14em] text-[#5A4746]">
                    {item.publishedAt}
                  </span>
                  <StatusBadge status={item.status} />
                </div>

                {/* Middle: Image / Visual Container with Title Inside */}
                <div
                  className={`relative flex h-44 w-full flex-col justify-end overflow-hidden rounded-2xl bg-gradient-to-br p-5 text-[#FEE7D1] sm:h-48 sm:p-6 ${
                    IMAGE_PALETTES[index % IMAGE_PALETTES.length]
                  }`}
                >
                  {/* Subtle HODOS geometric corner lines */}
                  <svg
                    viewBox="0 0 180 120"
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 right-0 h-28 w-40 opacity-20"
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

                {/* Bottom: Description */}
                <p className="font-body text-xs leading-relaxed text-[#5A4746] sm:text-sm">
                  {item.summary}
                </p>
              </CardTransformed>
            ))}
          </CardsContainer>
        </div>
      </ContainerScroll>
    </section>
  );
}
