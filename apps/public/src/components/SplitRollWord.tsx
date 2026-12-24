/**
 * @file apps/public/src/components/SplitRollWord.tsx
 * @description
 * Per-character staggered vertical slot-roll hover animation.
 * Preserves 100% of the parent element's font, size, color, tracking, and
 * line-height while rolling each letter smoothly on mouse hover.
 */
import React from "react";

interface SplitRollWordProps {
  word: string;
  className?: string;
}

export function SplitRollWord({ word, className = "" }: SplitRollWordProps) {
  const chars = Array.from(word);

  return (
    <span
      className={`group/word relative inline-flex cursor-default overflow-hidden ${className}`}
      aria-label={word}
    >
      {chars.map((char, idx) => (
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
            {char}
          </span>

          {/* Duplicate glyph — rolls up from below into place on hover */}
          <span
            style={{ transitionDelay: `${idx * 24}ms` }}
            className="absolute left-0 top-0 inline-block translate-y-full transition-transform duration-[480ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover/word:translate-y-0"
          >
            {char}
          </span>
        </span>
      ))}
    </span>
  );
}
