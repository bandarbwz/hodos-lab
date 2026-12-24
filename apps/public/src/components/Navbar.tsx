/**
 * @file apps/public/src/components/Navbar.tsx
 * @description
 * Minimal top bar + full-screen editorial navigation overlay for HODOS LAB.
 *
 * Interaction & Motion (matched to reference recording):
 * - Far left: Crisp inline `<HodosWordmark />` with subtle moving sheen.
 * - Far right: Plain `MENU` text + 3 unequal horizontal bars in Warm Ivory (#FEE7D1).
 * - Clicking toggles the overlay smoothly in-place: the 3 bars morph into an `X`
 *   with smooth CSS transitions (`cubic-bezier(0.16, 1, 0.3, 1)`), `MENU`
 *   crossfades cleanly, and the full-screen Deep Burgundy (`#4B0118`) overlay
 *   glides in with staggered route items.
 */
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { HodosWordmark } from "./HodosWordmark";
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
      {/* Persistent minimal top bar sitting above both Hero and Menu Overlay */}
      <header className="absolute inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          {/* Far left: Crisp inline vector HODOS LAB wordmark with subtle sheen */}
          <Link
            href="/"
            aria-label="HODOS LAB Home"
            onClick={() => setMenuOpen(false)}
            className="inline-flex items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70"
          >
            <HodosWordmark className="h-6 w-auto select-none sm:h-[26px]" />
          </Link>

          {/* Far right: Morphing MENU <-> X toggle (no capsule/box) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="hodos-navigation-overlay"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="group relative inline-flex cursor-pointer items-center gap-3.5 rounded-sm text-[#FEE7D1] focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70"
          >
            {/* Crossfading MENU / CLOSE label (smooth, unhurried ease) */}
            <span className="relative h-5 w-14 overflow-hidden text-right font-body text-sm font-semibold uppercase tracking-[0.16em]">
              <span
                className={`absolute inset-0 flex items-center justify-end transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "-translate-y-2.5 opacity-0"
                    : "translate-y-0 opacity-100 group-hover:text-[#D56630]"
                }`}
              >
                MENU
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-end text-[#D56630] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2.5 opacity-0"
                }`}
              >
                CLOSE
              </span>
            </span>

            {/* 3 unequal horizontal bars that smoothly morph into an X */}
            <span
              aria-hidden="true"
              className="relative flex h-5 w-8 flex-col items-start justify-center"
            >
              <span
                className={`absolute left-0 h-[2.5px] rounded-full bg-[#FEE7D1] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "top-[9px] w-6 rotate-45 bg-[#FEE7D1]"
                    : "top-[2px] w-6 group-hover:w-7 group-hover:bg-[#D56630]"
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-[2.5px] rounded-full bg-[#FEE7D1] transition-all duration-350 ease-out ${
                  menuOpen
                    ? "w-0 opacity-0"
                    : "w-8 opacity-100 group-hover:bg-[#D56630]"
                }`}
              />
              <span
                className={`absolute left-0 h-[2.5px] rounded-full bg-[#FEE7D1] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "top-[9px] w-6 -rotate-45 bg-[#FEE7D1]"
                    : "top-[16px] w-4.5 group-hover:w-6 group-hover:bg-[#D56630]"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen editorial navigation overlay with smooth, unhurried choreography */}
      <div
        id="hodos-navigation-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#4B0118] pt-24 text-[#FEE7D1] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        {/* Navigation links grid */}
        <nav
          aria-label="Full navigation"
          className="mx-auto flex w-full max-w-[1440px] flex-1 items-center overflow-y-auto px-6 py-6 sm:px-10 lg:px-14"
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
                  style={{
                    transitionDelay: menuOpen ? `${index * 45}ms` : "0ms",
                  }}
                  className={`border-b border-[#FEE7D1]/12 pb-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:pb-4 ${
                    menuOpen
                      ? "translate-y-0 opacity-100"
                      : "translate-y-3 opacity-0"
                  }`}
                >
                  <Link
                    href={link.href}
                    tabIndex={menuOpen ? 0 : -1}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-baseline justify-between gap-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="text-xs font-medium tracking-[0.2em] text-[#D56630]/85">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`font-display text-2xl font-extrabold uppercase tracking-tight transition-colors sm:text-4xl ${
                          isActive
                            ? "text-[#D56630]"
                            : "text-[#FEE7D1] group-hover:text-[#D56630]"
                        }`}
                      >
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-[#FEE7D1]/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D56630]" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Overlay footer strip */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#FEE7D1]/12 px-6 py-6 text-xs uppercase tracking-[0.18em] text-[#FEE7D1]/60 sm:px-10 lg:px-14">
          <span>HODOS LAB · CYBER JAYA · EST. 2027</span>
          <a
            href={`mailto:${SITE_CONFIG.contact.email}`}
            tabIndex={menuOpen ? 0 : -1}
            className="transition-colors hover:text-[#FEE7D1]"
          >
            {SITE_CONFIG.contact.email}
          </a>
        </div>
      </div>
    </>
  );
}
