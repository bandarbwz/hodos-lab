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
 * Inline pure-vector 3D-styled HODOS LAB "H" emblem.
 * Features softened rounded outer corners, smooth S-curve transitions,
 * a subtle extruded 3D depth layer, and a warm-ivory satin surface gradient.
 */
export function HodosEmblem({ className = "" }: { className?: string }) {
  // Exact concentric S-curve H geometry with softened 14px outer corners & 8px tip fillets
  const topRightPillar =
    "M 415 202 C 415 210 409 211 403 203 A 128 128 0 0 0 314 148 C 308 146 306 142 306 135 L 306 14 A 14 14 0 0 1 320 0 L 401 0 A 14 14 0 0 1 415 14 Z";
  const mainSCurve =
    "M 0 14 A 14 14 0 0 1 14 0 L 95 0 A 14 14 0 0 1 109 14 L 109 112 A 46 46 0 0 0 155 158 L 302 158 A 113 113 0 0 1 415 271 L 415 388 A 14 14 0 0 1 401 402 L 320 402 A 14 14 0 0 1 306 388 L 306 290 A 46 46 0 0 0 260 244 L 113 244 A 113 113 0 0 1 0 131 Z";
  const bottomLeftPillar =
    "M 0 200 C 0 192 6 191 12 199 A 128 128 0 0 0 101 254 C 107 256 109 260 109 267 L 109 388 A 14 14 0 0 1 95 402 L 14 402 A 14 14 0 0 1 0 388 Z";

  return (
    <svg
      viewBox="-8 -8 442 432"
      shapeRendering="geometricPrecision"
      role="img"
      aria-label="HODOS LAB Emblem"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        {/* Subtle warm-ivory satin 3D face gradient */}
        <linearGradient
          id="hodos-h-face"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFF7ED" />
          <stop offset="52%" stopColor="#FEE7D1" />
          <stop offset="100%" stopColor="#DFBFA2" />
        </linearGradient>

        {/* Extruded 3D side/depth gradient */}
        <linearGradient
          id="hodos-h-depth"
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#A2432D" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#26000B" stopOpacity="0.95" />
        </linearGradient>

        {/* Soft ambient shadow behind the 3D emblem */}
        <filter
          id="hodos-h-shadow"
          x="-15%"
          y="-15%"
          width="140%"
          height="140%"
        >
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="12"
            floodColor="#1C0008"
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      {/* Extruded 3D depth back-layer */}
      <g transform="translate(8, 10)" filter="url(#hodos-h-shadow)">
        <path d={topRightPillar} fill="url(#hodos-h-depth)" />
        <path d={mainSCurve} fill="url(#hodos-h-depth)" />
        <path d={bottomLeftPillar} fill="url(#hodos-h-depth)" />
      </g>

      {/* Intermediate bevel step for smooth 3D edge */}
      <g transform="translate(4, 5)">
        <path d={topRightPillar} fill="#C69D7E" fillOpacity="0.45" />
        <path d={mainSCurve} fill="#C69D7E" fillOpacity="0.45" />
        <path d={bottomLeftPillar} fill="#C69D7E" fillOpacity="0.45" />
      </g>

      {/* Crisp foreground satin-ivory 3D face */}
      <g
        fill="url(#hodos-h-face)"
        stroke="#FFFDF9"
        strokeOpacity="0.35"
        strokeWidth="1"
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
