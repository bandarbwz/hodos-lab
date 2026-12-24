/**
 * @file apps/public/src/components/Navbar.tsx
 * @description
 * Minimal top bar matching the approved HODOS LAB opening screen:
 * - Far left: original HODOS LAB light wordmark (`BrandLogo variant="ivory"`).
 * - Far right: plain `MENU` text in Warm Ivory + 3 unequal horizontal bars
 *   (no pill, no box, no background, and no inline page links).
 * - Clicking `MENU` opens a clean full-screen navigation overlay for all 9
 *   public website routes.
 */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X } from "lucide-react";
import { BrandLogo } from "./BrandMark";
import { PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/config/site";

const OVERLAY_LINKS = [
  ...PRIMARY_NAV_LINKS,
  { href: "/join", label: "Join Us" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu on Escape key and lock background scroll while open
  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      {/* Transparent minimal top bar overlaid on the dark hero header */}
      <header className="absolute inset-x-0 top-0 z-40">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Far left: Original light HODOS LAB wordmark */}
          <Link
            href="/"
            aria-label="HODOS LAB Home"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70 rounded-sm"
          >
            <span
              role="img"
              aria-label="HODOS LAB"
              className="inline-block h-6 w-[150px] shrink-0 bg-[#FEE7D1] sm:h-7 sm:w-[172px]"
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
          </Link>

          {/* Far right: Plain MENU text + 3 unequal horizontal bars (no capsule/box) */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="hodos-navigation-overlay"
            aria-label="Open navigation menu"
            className="group inline-flex cursor-pointer items-center gap-3.5 text-[#FEE7D1] transition-opacity hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70 rounded-sm"
          >
            <span className="font-body text-sm font-semibold uppercase tracking-[0.16em] text-[#FEE7D1]">
              MENU
            </span>
            <span
              aria-hidden="true"
              className="flex flex-col items-start gap-[5px]"
            >
              <span className="block h-[2.5px] w-6 bg-[#FEE7D1] transition-all duration-200 group-hover:w-7" />
              <span className="block h-[2.5px] w-8 bg-[#FEE7D1]" />
              <span className="block h-[2.5px] w-4.5 bg-[#FEE7D1] transition-all duration-200 group-hover:w-6" />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen editorial navigation overlay */}
      {menuOpen && (
        <div
          id="hodos-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-burgundy text-ivory"
        >
          {/* Overlay top bar */}
          <div className="mx-auto flex h-24 w-full max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="HODOS LAB Home"
            >
              <BrandLogo variant="ivory" className="h-6 w-[150px] sm:h-7 sm:w-[172px]" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex cursor-pointer items-center gap-2.5 text-sm font-semibold uppercase tracking-[0.16em] text-ivory transition-opacity hover:opacity-80"
            >
              <span>CLOSE</span>
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Navigation links grid */}
          <nav
            aria-label="Full navigation"
            className="mx-auto w-full max-w-[1440px] flex-1 overflow-y-auto px-6 py-6 sm:px-10 lg:px-14 flex items-center"
          >
            <ul className="grid w-full grid-cols-1 gap-y-2 sm:grid-cols-2 sm:gap-x-12 sm:gap-y-4">
              {OVERLAY_LINKS.map((link, index) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <li
                    key={link.href}
                    className="border-b border-ivory/10 pb-3 sm:pb-4"
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMenuOpen(false)}
                      className="group flex items-baseline justify-between gap-4"
                    >
                      <span className="flex items-baseline gap-4">
                        <span className="text-xs font-medium tracking-[0.2em] text-copper/80">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-display text-2xl font-extrabold uppercase tracking-tight transition-colors sm:text-4xl ${
                            isActive
                              ? "text-copper"
                              : "text-ivory group-hover:text-copper"
                          }`}
                        >
                          {link.label}
                        </span>
                      </span>
                      <ArrowUpRight className="h-5 w-5 text-ivory/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-copper" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Overlay footer strip */}
          <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-ivory/10 px-6 py-6 text-xs uppercase tracking-[0.18em] text-ivory/60 sm:px-10 lg:px-14">
            <span>HODOS LAB · CYBER JAYA · EST. 2027</span>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="hover:text-ivory transition-colors"
            >
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
