import React, { useId } from "react";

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
 * Inline pure-vector subtle 3D-styled HODOS LAB "H" emblem.
 * Keeps softened rounded corners and smooth S-curve transitions with a
 * whisper-light 2.5px dimensional rim and gentle satin-ivory gradient that
 * integrates cleanly with the Deep Burgundy (#4B0118) background.
 */
export function HodosEmblem({ className = "" }: { className?: string }) {
  const uid = useId().replace(/:/g, "");
  const faceId = `hodos-h-face-${uid}`;
  const shadowId = `hodos-h-shadow-${uid}`;

  const topRightPillar =
    "M 415 202 C 415 210 409 211 403 203 A 128 128 0 0 0 314 148 C 308 146 306 142 306 135 L 306 14 A 14 14 0 0 1 320 0 L 401 0 A 14 14 0 0 1 415 14 Z";
  const mainSCurve =
    "M 0 14 A 14 14 0 0 1 14 0 L 95 0 A 14 14 0 0 1 109 14 L 109 112 A 46 46 0 0 0 155 158 L 302 158 A 113 113 0 0 1 415 271 L 415 388 A 14 14 0 0 1 401 402 L 320 402 A 14 14 0 0 1 306 388 L 306 290 A 46 46 0 0 0 260 244 L 113 244 A 113 113 0 0 1 0 131 Z";
  const bottomLeftPillar =
    "M 0 200 C 0 192 6 191 12 199 A 128 128 0 0 0 101 254 C 107 256 109 260 109 267 L 109 388 A 14 14 0 0 1 95 402 L 14 402 A 14 14 0 0 1 0 388 Z";

  return (
    <svg
      viewBox="-4 -4 426 414"
      shapeRendering="geometricPrecision"
      role="img"
      aria-label="HODOS LAB Emblem"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Gentle satin Warm Ivory gradient */}
        <linearGradient
          id={faceId}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFF8F0" />
          <stop offset="55%" stopColor="#FEE7D1" />
          <stop offset="100%" stopColor="#F2D4B8" />
        </linearGradient>

        {/* Whisper-soft integrated shadow */}
        <filter
          id={shadowId}
          x="-10%"
          y="-10%"
          width="125%"
          height="125%"
        >
          <feDropShadow
            dx="0"
            dy="4"
            stdDeviation="5"
            floodColor="#2A000C"
            floodOpacity="0.22"
          />
        </filter>
      </defs>

      {/* Subtle 2.5px warm-copper dimensional rim */}
      <g transform="translate(2.5, 3)" opacity="0.34" filter={`url(#${shadowId})`}>
        <path d={topRightPillar} fill="#A2432D" />
        <path d={mainSCurve} fill="#A2432D" />
        <path d={bottomLeftPillar} fill="#A2432D" />
      </g>

      {/* Clean foreground satin-ivory face */}
      <g
        fill={`url(#${faceId})`}
        stroke="#FFFDF9"
        strokeOpacity="0.25"
        strokeWidth="0.75"
      >
        <path d={topRightPillar} />
        <path d={mainSCurve} />
        <path d={bottomLeftPillar} />
      </g>
    </svg>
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
