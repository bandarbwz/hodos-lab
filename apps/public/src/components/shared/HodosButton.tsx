/**
 * @file apps/public/src/components/shared/HodosButton.tsx
 * @description
 * Unified HODOS LAB signature CTA button matching the Home page's editorial
 * underline-reveal style (`Discover Our Identity` / folder `Explore` links).
 * Supports both internal route transitions and in-page `#anchor` scrolling.
 */
"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePageTransition } from "@/components/layout/TransitionProvider";
import { cn } from "@/lib/utils";

interface HodosButtonProps {
  href?: string;
  label: string;
  pageTitle?: string;
  variant?: "light" | "dark";
  className?: string;
  onClick?: () => void;
}

export function HodosButton({
  href,
  label,
  pageTitle,
  variant = "light",
  className = "",
  onClick,
}: HodosButtonProps) {
  const { navigateWithTransition } = usePageTransition();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.();
    if (!href) return;
    if (href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    e.preventDefault();
    navigateWithTransition(href, pageTitle ?? label.toUpperCase(), e);
  };

  const isDark = variant === "dark";
  const sharedClassName = cn(
    "group/hbtn relative inline-flex cursor-pointer items-center gap-3 pb-2 font-heading text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 sm:text-[13px]",
    isDark
      ? "text-[#FEE7D1] hover:text-[#D88A4B]"
      : "text-[#4B0118] hover:text-[#D56630]",
    className,
  );

  const innerContent = (
    <>
      {/* Subtle geometric tick mark */}
      <span
        aria-hidden="true"
        className={cn(
          "inline-block h-2 w-2 rotate-45 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hbtn:rotate-90",
          isDark ? "bg-[#D88A4B]" : "bg-[#D56630]",
        )}
      />

      <span>{label}</span>

      <ArrowRight className="h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hbtn:translate-x-1.5" />

      {/* Signature underline that draws in cleanly from left on hover */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/hbtn:scale-x-100",
          isDark ? "bg-[#D88A4B]" : "bg-[#D56630]",
        )}
      />
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 h-px transition-opacity duration-300 group-hover/hbtn:opacity-0",
          isDark ? "bg-[#FEE7D1]/30" : "bg-[#4B0118]/22",
        )}
      />
    </>
  );

  if (!href) {
    return (
      <button type="button" onClick={onClick} className={sharedClassName}>
        {innerContent}
      </button>
    );
  }

  return (
    <Link href={href} onClick={handleLinkClick} className={sharedClassName}>
      {innerContent}
    </Link>
  );
}
