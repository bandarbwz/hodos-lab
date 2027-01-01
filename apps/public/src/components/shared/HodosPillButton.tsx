/**
 * @file apps/public/src/components/shared/HodosPillButton.tsx
 * @description
 * Unified HODOS LAB signature rounded pill button matching the `JOIN US` /
 * `START A PROJECT` prefooter CTA animation site-wide:
 *   - Rising dome fill on hover (`y: 105% -> 0%`, `borderRadius: 50% -> 0%`)
 *   - Dual-layer vertical rolling uppercase `Sora` label
 *   - Subtle elastic hover squish (`scaleX / scaleY`)
 *   - Preserves caller-selected size (`sm`, `md`, `lg`) without enlarging
 * Supports rendering as a `<button>`, internal route `<a href>` (via
 * `usePageTransition`), or external link (`target="_blank"`).
 */
"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { usePageTransition } from "@/components/layout/TransitionProvider";
import { cn } from "@/lib/utils";

type PillVariant = "burgundy" | "ivory" | "outline";
type PillSize = "sm" | "md" | "lg";

interface HodosPillButtonProps {
  label: string;
  href?: string;
  pageTitle?: string;
  target?: string;
  rel?: string;
  type?: "button" | "submit" | "reset";
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: PillVariant;
  size?: PillSize;
  leadingIcon?: React.ReactNode;
  trailingIcon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

const SIZE_CLASSES: Record<PillSize, string> = {
  sm: "px-5 py-2 text-xs tracking-[0.08em]",
  md: "px-7 py-3 text-xs tracking-[0.1em]",
  lg: "px-12 py-4.5 text-base tracking-[0.08em] sm:px-14 sm:py-5 sm:text-lg",
};

const VARIANT_STYLES: Record<
  PillVariant,
  {
    base: string;
    dome: string;
    labelRest: string;
    labelHover: string;
    border: string;
  }
> = {
  burgundy: {
    base: "bg-[#4B0118] text-[#FEE7D1]",
    dome: "bg-[#F5F0E7]",
    labelRest: "text-[#FEE7D1]",
    labelHover: "text-[#4B0118]",
    border: "border-[#4B0118]",
  },
  ivory: {
    base: "bg-[#F5F0E7] text-[#4B0118]",
    dome: "bg-[#4B0118]",
    labelRest: "text-[#4B0118]",
    labelHover: "text-[#FEE7D1]",
    border: "border-[#4B0118]/20",
  },
  outline: {
    base: "bg-transparent text-[#4B0118]",
    dome: "bg-[#4B0118]",
    labelRest: "text-[#4B0118]",
    labelHover: "text-[#FEE7D1]",
    border: "border-[#4B0118]/28",
  },
};

export function HodosPillButton({
  label,
  href,
  pageTitle,
  target,
  rel,
  type = "button",
  onClick,
  variant = "burgundy",
  size = "md",
  leadingIcon,
  trailingIcon,
  className = "",
  disabled = false,
  ariaLabel,
}: HodosPillButtonProps) {
  const [hovered, setHovered] = useState(false);
  const { navigateWithTransition } = usePageTransition();

  const styles = VARIANT_STYLES[variant];
  const isLg = size === "lg";

  const sharedClasses = cn(
    "group relative inline-flex cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-full font-display font-extrabold uppercase whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-55",
    isLg
      ? "border-[2.5px] shadow-[0_18px_38px_-18px_rgba(75,1,24,0.45)]"
      : "border-[1.5px]",
    styles.base,
    styles.border,
    SIZE_CLASSES[size],
    className,
  );

  const innerContent = (
    <>
      {/* Rising Dome Fill */}
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={
          hovered && !disabled
            ? { y: "0%", borderRadius: "0% 0% 0% 0%" }
            : { y: "105%", borderRadius: "50% 50% 0% 0%" }
        }
        transition={{ duration: 0.55, ease: [0.31, 0.88, 0.52, 1] }}
        className={cn("pointer-events-none absolute inset-0", styles.dome)}
      />

      {/* Leading icon */}
      {leadingIcon && (
        <span
          className={cn(
            "relative z-10 inline-flex shrink-0 transition-colors duration-300",
            hovered && !disabled ? styles.labelHover : styles.labelRest,
          )}
        >
          {leadingIcon}
        </span>
      )}

      {/* Dual-Layer Rolling Label */}
      <span className="relative z-10 block h-[1.25em] overflow-hidden leading-[1.25em]">
        <motion.span
          initial={false}
          animate={{ y: hovered && !disabled ? "-130%" : "0%" }}
          transition={{ duration: 0.5, ease: [0.17, 1, 0.32, 1] }}
          className={cn("block leading-[1.25em]", styles.labelRest)}
        >
          {label}
        </motion.span>
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ y: hovered && !disabled ? "-100%" : "30%" }}
          transition={{ duration: 0.5, ease: [0.17, 1, 0.32, 1] }}
          className={cn("block leading-[1.25em]", styles.labelHover)}
        >
          {label}
        </motion.span>
      </span>

      {/* Trailing icon */}
      {trailingIcon && (
        <span
          className={cn(
            "relative z-10 inline-flex shrink-0 transition-all duration-300",
            hovered && !disabled
              ? cn(styles.labelHover, "translate-x-0.5")
              : styles.labelRest,
          )}
        >
          {trailingIcon}
        </span>
      )}
    </>
  );

  const hoverAnim =
    hovered && !disabled
      ? {
          scaleX: [1, 1.05, 0.978, 1.01, 1],
          scaleY: [1, 0.935, 1.028, 0.99, 1],
        }
      : { scaleX: 1, scaleY: 1 };

  const hoverTransition = {
    duration: 0.65,
    ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
  };

  if (href) {
    const isExternal =
      target === "_blank" ||
      href.startsWith("http://") ||
      href.startsWith("https://") ||
      href.startsWith("mailto:");

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      onClick?.(e);
      if (isExternal) return;
      if (href.startsWith("#")) {
        e.preventDefault();
        document
          .querySelector(href)
          ?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      e.preventDefault();
      navigateWithTransition(href, pageTitle ?? label.toUpperCase(), e);
    };

    return (
      <motion.a
        href={href}
        target={target}
        rel={rel ?? (target === "_blank" ? "noreferrer" : undefined)}
        aria-label={ariaLabel}
        onClick={handleLinkClick}
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        animate={hoverAnim}
        transition={hoverTransition}
        className={sharedClasses}
      >
        {innerContent}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      disabled={disabled}
      aria-label={ariaLabel}
      onClick={onClick}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      animate={hoverAnim}
      transition={hoverTransition}
      className={sharedClasses}
    >
      {innerContent}
    </motion.button>
  );
}
