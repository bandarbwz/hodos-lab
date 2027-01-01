/**
 * @file apps/public/src/components/shared/HodosIconButton.tsx
 * @description
 * Unified HODOS LAB circular icon button (GitHub, LinkedIn, Instagram, YouTube,
 * Mail, Portfolio, etc.) matching `HodosPillButton` site-wide:
 *   - Rising dome fill on hover (`y: 105% -> 0%`, `borderRadius: 50% -> 0%`)
 *   - Subtle elastic hover squish
 *   - 4 crisp equilateral HODOS triangles bursting outward radially on hover
 *   - Preserves exact circle dimensions (`sm`: 32px, `md`: 36px)
 */
"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type IconVariant = "light" | "dark";
type IconSize = "sm" | "md";

interface HodosIconButtonProps {
  href?: string;
  target?: string;
  rel?: string;
  ariaLabel: string;
  title?: string;
  variant?: IconVariant;
  size?: IconSize;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  className?: string;
  disabled?: boolean;
  children: React.ReactNode;
}

const SIZE_CLASSES: Record<IconSize, string> = {
  sm: "h-8 w-8",
  md: "h-9 w-9",
};

const VARIANT_STYLES: Record<
  IconVariant,
  {
    base: string;
    dome: string;
    iconRest: string;
    iconHover: string;
    triColors: [string, string, string, string];
  }
> = {
  light: {
    base: "border-[#4B0118]/20 text-[#4B0118]",
    dome: "bg-[#4B0118]",
    iconRest: "text-[#4B0118]",
    iconHover: "text-[#FEE7D1]",
    triColors: ["#D56630", "#4B0118", "#A2432D", "#D98D6E"],
  },
  dark: {
    base: "border-[#FEE7D1]/30 text-[#FEE7D1]/90",
    dome: "bg-[#D56630]",
    iconRest: "text-[#FEE7D1]/90",
    iconHover: "text-[#FEE7D1]",
    triColors: ["#FEE7D1", "#D56630", "#D98D6E", "#FEE7D1"],
  },
};

function RadialIconBursts({
  active,
  colors,
}: {
  active: boolean;
  colors: [string, string, string, string];
}) {
  const bursts = [
    { x: -22, y: -20, rot: -35, size: 9, delay: 0 },
    { x: 22, y: -20, rot: 35, size: 9, delay: 0.03 },
    { x: -22, y: 20, rot: -140, size: 8, delay: 0.06 },
    { x: 22, y: 20, rot: 140, size: 8, delay: 0.09 },
  ];

  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      {bursts.map((t, i) => (
        <motion.svg
          key={i}
          viewBox="0 0 16 14"
          fill="none"
          style={{ width: t.size, height: t.size }}
          className="absolute"
          initial={{ x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }}
          animate={
            active
              ? {
                  x: [0, t.x * 0.72, t.x * 1.1],
                  y: [0, t.y * 0.72, t.y * 1.1],
                  scale: [0.4, 1.18, 0],
                  opacity: [0, 1, 1, 0],
                  rotate: [0, t.rot, t.rot + 30],
                }
              : { x: 0, y: 0, scale: 0, opacity: 0, rotate: 0 }
          }
          transition={{
            duration: 0.72,
            delay: t.delay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <polygon points="8,1 15,13 1,13" fill={colors[i]} />
        </motion.svg>
      ))}
    </span>
  );
}

export function HodosIconButton({
  href,
  target,
  rel,
  ariaLabel,
  title,
  variant = "light",
  size = "md",
  onClick,
  className = "",
  disabled = false,
  children,
}: HodosIconButtonProps) {
  const [hovered, setHovered] = useState(false);
  const styles = VARIANT_STYLES[variant];

  const circleClasses = cn(
    "relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-full border transition-colors",
    SIZE_CLASSES[size],
    styles.base,
    disabled && "cursor-default opacity-40",
    className,
  );

  const innerContent = (
    <>
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          hovered && !disabled
            ? { y: "0%", borderRadius: "0% 0% 0% 0%" }
            : { y: "105%", borderRadius: "50% 50% 0% 0%" }
        }
        transition={{ duration: 0.45, ease: [0.31, 0.88, 0.52, 1] }}
        className={cn("pointer-events-none absolute inset-0", styles.dome)}
      />
      <span
        className={cn(
          "relative z-10 inline-flex items-center justify-center transition-colors duration-300",
          hovered && !disabled ? styles.iconHover : styles.iconRest,
        )}
      >
        {children}
      </span>
    </>
  );

  const hoverAnim =
    hovered && !disabled
      ? {
          scale: [1, 1.12, 0.96, 1.04],
        }
      : { scale: 1 };

  const hoverTransition = {
    duration: 0.45,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  };

  const control = href && !disabled ? (
    <motion.a
      href={href}
      target={target}
      rel={rel ?? (target === "_blank" ? "noreferrer" : undefined)}
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hoverAnim}
      transition={hoverTransition}
      className={circleClasses}
    >
      {innerContent}
    </motion.a>
  ) : onClick && !disabled ? (
    <motion.button
      type="button"
      aria-label={ariaLabel}
      title={title}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hoverAnim}
      transition={hoverTransition}
      className={circleClasses}
    >
      {innerContent}
    </motion.button>
  ) : (
    <span aria-label={ariaLabel} title={title} className={circleClasses}>
      {innerContent}
    </span>
  );

  return (
    <span className="relative inline-flex shrink-0 items-center justify-center">
      <RadialIconBursts
        active={hovered && !disabled}
        colors={styles.triColors}
      />
      {control}
    </span>
  );
}
