/**
 * @file apps/public/src/components/Navbar.tsx
 * @description
 * Minimal top bar + full-screen split editorial navigation overlay for HODOS LAB.
 *
 * Structure (5-Page Architecture):
 *   1. Home (`/`)
 *   2. About (`/about`)
 *   3. Workshops (`/workshops`)
 *   4. Our Work (`/our-work`)
 *   5. Get Involved (`/get-involved`)
 *
 * Motion & Timing:
 * - Unhurried 850ms top-down curtain open/close (`cubic-bezier(0.22, 1, 0.36, 1)`).
 * - Smooth 700ms `MENU <-> CLOSE` crossfade and 3-bar -> `X` morph.
 * - Right-column editorial preview blocks animate smoothly (`animate-hodos-preview`)
 *   with staggered delays whenever switching between hovered routes.
 */
"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { HodosWordmark } from "@/components/brand/HodosWordmark";
import { usePageTransition } from "./TransitionProvider";
import { PRIMARY_NAV_LINKS, SITE_CONFIG } from "@/config/site";

const ROUTE_PREVIEWS: Record<
  string,
  { titles: string[]; ctaLabel: string }
> = {
  "/": {
    titles: [
      "WHERE SKILLS MEET",
      "FROM LEARNING TO BUILDING",
      "FEATURED WORK & NEWS",
    ],
    ctaLabel: "GO TO HOME",
  },
  "/about": {
    titles: [
      "HODOS LAB IDENTITY",
      "VISION & MISSION",
      "LEADERSHIP & MEMBERS",
    ],
    ctaLabel: "EXPLORE ABOUT",
  },
  "/workshops": {
    titles: [
      "UPCOMING WORKSHOPS",
      "PREVIOUS WORKSHOPS",
      "TRAINING ACTIVITIES",
    ],
    ctaLabel: "VIEW WORKSHOPS",
  },
  "/our-work": {
    titles: [
      "PROJECTS",
      "ACHIEVEMENTS & AWARDS",
      "SUCCESS STORIES",
    ],
    ctaLabel: "EXPLORE OUR WORK",
  },
  "/get-involved": {
    titles: [
      "JOIN HODOS LAB",
      "PARTNERSHIPS",
      "CONTACT US",
    ],
    ctaLabel: "GET INVOLVED",
  },
};

export function Navbar() {
  const pathname = usePathname();
  const { navigateWithTransition } = usePageTransition();
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [onLightSurface, setOnLightSurface] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  // Switch top-bar wordmark & MENU ink to Deep Burgundy at the EXACT moment the
  // rising Warm Ivory (#F5F0E7) sheet reaches the header (y = 48px), and softly
  // hide on scroll down / reveal on scroll up.
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;
    const checkSurface = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastScrollYRef.current;
      if (currentY <= 40) {
        setNavVisible(true);
      } else if (delta > 6) {
        setNavVisible(false);
      } else if (delta < -6) {
        setNavVisible(true);
      }
      lastScrollYRef.current = currentY;

      const vh = window.innerHeight || 900;
      let isLight = false;
      if (pathname !== "/") {
        const startsLight = Boolean(
          document.querySelector('[data-light-nav-surface="true"]'),
        );
        isLight = startsLight || window.scrollY > 240;
      } else {
        const runwayTotal = Math.max(1, vh * 0.9);
        const p = Math.min(1, Math.max(0, window.scrollY / runwayTotal));
        const sheetP = Math.min(1, Math.max(0, p / 0.65));
        const sheetTopPx = (1 - sheetP) * vh;
        isLight = sheetTopPx <= 48;
      }
      if (isLight) {
        const darkEls = document.querySelectorAll<HTMLElement>(
          '[data-dark-nav-surface="true"]',
        );
        for (const el of darkEls) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 48 && rect.bottom >= 16) {
            isLight = false;
            break;
          }
        }
      }
      setOnLightSurface(isLight);
    };
    checkSurface();
    window.addEventListener("scroll", checkSurface, { passive: true });
    window.addEventListener("resize", checkSurface);
    return () => {
      window.removeEventListener("scroll", checkSurface);
      window.removeEventListener("resize", checkSurface);
    };
  }, [pathname]);

  const useDarkInk = onLightSurface && !menuOpen;
  const isHeaderVisible = navVisible || menuOpen;

  useEffect(() => {
    if (!menuOpen) {
      setHoveredHref(null);
      return;
    }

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

  const activePreviewKey =
    hoveredHref ??
    (PRIMARY_NAV_LINKS.find((l) =>
      l.href === "/" ? pathname === "/" : pathname.startsWith(l.href)
    )?.href ??
      "/");
  const preview = ROUTE_PREVIEWS[activePreviewKey] ?? ROUTE_PREVIEWS["/"];

  return (
    <>
      {/* Persistent minimal top bar sitting above both Hero and Menu Overlay */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isHeaderVisible
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-full opacity-0"
        }`}
      >
        <div className="mx-auto flex h-24 max-w-[1440px] items-center justify-between px-6 sm:px-10 lg:px-14">
          <Link
            href="/"
            aria-label="HODOS LAB Home"
            onClick={(e) =>
              navigateWithTransition("/", "Home", e, () => setMenuOpen(false))
            }
            className="inline-flex items-center rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70"
          >
            <HodosWordmark
              variant={useDarkInk ? "burgundy" : "ivory"}
              className="h-6 w-auto select-none sm:h-[26px]"
            />
          </Link>

          {/* Morphing MENU <-> CLOSE toggle (calm 700ms ease) */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="hodos-navigation-overlay"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={`group relative inline-flex cursor-pointer items-center gap-3.5 rounded-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-copper/70 ${
              useDarkInk ? "text-[#4B0118]" : "text-[#FEE7D1]"
            }`}
          >
            <span className="relative h-5 w-14 overflow-hidden text-right font-body text-sm font-semibold uppercase tracking-[0.16em]">
              <span
                className={`absolute inset-0 flex items-center justify-end transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "-translate-y-2.5 opacity-0"
                    : "translate-y-0 opacity-100 group-hover:text-[#D56630]"
                }`}
              >
                MENU
              </span>
              <span
                className={`absolute inset-0 flex items-center justify-end text-[#D56630] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-2.5 opacity-0"
                }`}
              >
                CLOSE
              </span>
            </span>

            <span
              aria-hidden="true"
              className="relative flex h-5 w-8 flex-col items-start justify-center"
            >
              <span
                className={`absolute left-0 h-[2.5px] rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "top-[9px] w-6 rotate-45 bg-[#FEE7D1]"
                    : `top-[2px] w-6 group-hover:w-7 group-hover:bg-[#D56630] ${useDarkInk ? "bg-[#4B0118]" : "bg-[#FEE7D1]"}`
                }`}
              />
              <span
                className={`absolute left-0 top-[9px] h-[2.5px] rounded-full transition-all duration-500 ease-out ${
                  menuOpen
                    ? "w-0 opacity-0 bg-[#FEE7D1]"
                    : `w-8 opacity-100 group-hover:bg-[#D56630] ${useDarkInk ? "bg-[#4B0118]" : "bg-[#FEE7D1]"}`
                }`}
              />
              <span
                className={`absolute left-0 h-[2.5px] rounded-full transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  menuOpen
                    ? "top-[9px] w-6 -rotate-45 bg-[#FEE7D1]"
                    : `top-[16px] w-4.5 group-hover:w-6 group-hover:bg-[#D56630] ${useDarkInk ? "bg-[#4B0118]" : "bg-[#FEE7D1]"}`
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen top-down curtain overlay (unhurried 850ms slide) */}
      <div
        id="hodos-navigation-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-between bg-[#4B0118] pt-24 text-[#FEE7D1] transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "pointer-events-auto visible translate-y-0 opacity-100"
            : "pointer-events-none invisible -translate-y-full opacity-0"
        }`}
      >
        {/* Split 2-column editorial body */}
        <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 overflow-y-auto px-6 sm:px-10 lg:grid-cols-12 lg:px-14">
          {/* Left column: 5 clean uppercase routes (NO numbers) */}
          <nav
            aria-label="Main navigation"
            className="flex flex-col justify-center py-6 lg:col-span-4 lg:border-r lg:border-[#FEE7D1]/12 lg:pr-10"
          >
            <ul className="space-y-4 sm:space-y-5">
              {PRIMARY_NAV_LINKS.map((link, index) => {
                const isCurrent =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);
                const isHighlighted =
                  hoveredHref === link.href || (!hoveredHref && isCurrent);

                return (
                  <li
                    key={link.href}
                    style={{
                      transitionDelay: menuOpen ? `${180 + index * 65}ms` : "0ms",
                    }}
                    className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      menuOpen
                        ? "translate-y-0 opacity-100"
                        : "translate-y-5 opacity-0"
                    }`}
                  >
                    <Link
                      href={link.href}
                      tabIndex={menuOpen ? 0 : -1}
                      onMouseEnter={() => setHoveredHref(link.href)}
                      onFocus={() => setHoveredHref(link.href)}
                      onClick={(e) =>
                        navigateWithTransition(link.href, link.label, e, () =>
                          setMenuOpen(false)
                        )
                      }
                      className={`inline-block font-display text-3xl font-bold uppercase tracking-tight transition-colors duration-300 sm:text-4xl ${
                        isHighlighted
                          ? "text-[#D56630]"
                          : "text-[#FEE7D1]/45 hover:text-[#FEE7D1]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right column: Centered editorial preview blocks with smooth dynamic entrance */}
          <div className="hidden lg:col-span-8 lg:flex lg:flex-col lg:items-center lg:justify-center lg:pl-12">
            {menuOpen && (
              <div
                key={activePreviewKey}
                className="flex w-full max-w-2xl flex-col items-center text-center"
              >
                <div className="w-full divide-y divide-[#FEE7D1]/10">
                  {preview.titles.map((title, idx) => (
                    <div
                      key={`${activePreviewKey}-${idx}`}
                      style={{ animationDelay: `${idx * 90}ms` }}
                      className="animate-hodos-preview py-8"
                    >
                      <h3 className="font-display text-2xl font-bold uppercase tracking-[0.04em] text-[#FEE7D1] xl:text-3xl">
                        {title}
                      </h3>
                    </div>
                  ))}
                </div>

                <Link
                  href={activePreviewKey}
                  tabIndex={menuOpen ? 0 : -1}
                  onClick={(e) => {
                    const targetLabel =
                      PRIMARY_NAV_LINKS.find((l) => l.href === activePreviewKey)
                        ?.label ?? "HODOS LAB";
                    navigateWithTransition(activePreviewKey, targetLabel, e, () =>
                      setMenuOpen(false)
                    );
                  }}
                  style={{ animationDelay: "280ms" }}
                  className="animate-hodos-preview mt-4 inline-block border-b border-[#FEE7D1]/45 pb-1 font-body text-xs font-semibold uppercase tracking-[0.22em] text-[#FEE7D1]/85 transition-colors duration-300 hover:border-[#D56630] hover:text-[#D56630]"
                >
                  {preview.ctaLabel}
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Overlay footer strip */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-4 border-t border-[#FEE7D1]/10 px-6 py-5 text-[11px] uppercase tracking-[0.2em] text-[#FEE7D1]/50 sm:px-10 lg:px-14">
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
