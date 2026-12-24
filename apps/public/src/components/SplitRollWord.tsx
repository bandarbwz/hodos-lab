/**
 * @file apps/public/src/components/SplitRollWord.tsx
 * @description
 * Per-character staggered vertical slot-roll hover animation.
 * Supports `useLogoA` to render the letter `A` using HODOS LAB's geometric
 * crossbar-less apex (`Λ`) matching the `LAB` wordmark.
 */
import React from "react";

interface SplitRollWordProps {
  word: string;
  className?: string;
  /** Render uppercase 'A' as the signature HODOS LAB crossbar-less apex. */
  useLogoA?: boolean;
}

function LogoAGlyph() {
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      className="inline-block h-[0.76em] w-[0.82em] align-baseline"
      fill="currentColor"
    >
      <path d="M 41 4 L 59 4 L 98 98 L 76 98 L 50 32 L 24 98 L 2 98 Z" />
    </svg>
  );
}

export function SplitRollWord({
  word,
  className = "",
  useLogoA = false,
}: SplitRollWordProps) {
  const chars = Array.from(word);

  return (
    <span
      className={`group/word relative inline-flex cursor-default overflow-hidden ${className}`}
      aria-label={word}
    >
      {chars.map((char, idx) => {
        const glyph =
          useLogoA && char === "A" ? <LogoAGlyph /> : char;

        return (
          <span
            key={idx}
            aria-hidden="true"
            className="relative inline-block overflow-hidden"
          >
            {/* Primary visible glyph — rolls up and out on hover */}
            <span
              style={{ transitionDelay: `${idx * 24}ms` }}
              className="inline-block transition-transform duration-[480ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/word:-translate-y-full"
            >
              {glyph}
            </span>

            {/* Duplicate glyph — rolls up from below into place on hover */}
            <span
              style={{ transitionDelay: `${idx * 24}ms` }}
              className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-[480ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/word:translate-y-0"
            >
              {glyph}
            </span>
          </span>
        );
      })}
    </span>
  );
}
