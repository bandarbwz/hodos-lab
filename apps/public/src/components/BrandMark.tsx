import React from "react";

interface BrandLogoProps {
  variant?: "burgundy" | "ivory" | "charcoal";
  className?: string;
}

/**
 * Renders the authentic HODOS LAB wordmark using CSS mask so it stays crisp
 * in Deep Burgundy (#500D24), Warm Ivory (#F5F0E7), or Charcoal (#211D1C).
 */
export function BrandLogo({
  variant = "burgundy",
  className = "h-7 w-[156px]",
}: BrandLogoProps) {
  const colorClass =
    variant === "ivory"
      ? "bg-ivory"
      : variant === "charcoal"
        ? "bg-charcoal"
        : "bg-burgundy";

  return (
    <span
      role="img"
      aria-label="HODOS LAB"
      className={`inline-block shrink-0 ${colorClass} ${className}`}
      style={{
        WebkitMaskImage: "url('/brand/hodos-logo-white.png')",
        maskImage: "url('/brand/hodos-logo-white.png')",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "left center",
        maskPosition: "left center",
        WebkitMaskSize: "contain",
        maskSize: "contain",
      }}
    />
  );
}

/**
 * Decorative concentric copper arcs from the HODOS LAB brand identity sheet.
 */
export function ConcentricArcs({
  className = "",
  stroke = "#D88A4B",
  opacity = 0.55,
}: {
  className?: string;
  stroke?: string;
  opacity?: number;
}) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle
        cx="320"
        cy="320"
        r="140"
        stroke={stroke}
        strokeWidth="1.5"
        strokeOpacity={opacity}
      />
      <circle
        cx="320"
        cy="320"
        r="185"
        stroke={stroke}
        strokeWidth="1.25"
        strokeOpacity={opacity * 0.8}
      />
      <circle
        cx="320"
        cy="320"
        r="230"
        stroke={stroke}
        strokeWidth="1"
        strokeOpacity={opacity * 0.55}
      />
    </svg>
  );
}

/**
 * Brand dot grid motif from the HODOS LAB identity sheet.
 */
export function DotGrid({
  className = "",
  color = "#D88A4B",
}: {
  className?: string;
  color?: string;
}) {
  const dots: Array<{ cx: number; cy: number }> = [];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 7; col++) {
      dots.push({ cx: col * 14 + 4, cy: row * 14 + 4 });
    }
  }

  return (
    <svg
      viewBox="0 0 96 52"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {dots.map((d, idx) => (
        <circle key={idx} cx={d.cx} cy={d.cy} r="2" fill={color} fillOpacity="0.65" />
      ))}
    </svg>
  );
}
