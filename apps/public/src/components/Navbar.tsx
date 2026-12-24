/**
 * @file apps/public/src/components/Navbar.tsx
 * @description
 * Global sticky navigation bar for the HODOS LAB Public Website.
 * Consumes routes from `PRIMARY_NAV_LINKS` (`src/config/site.ts`) and renders
 * a responsive mobile drawer on viewports below `lg`.
 */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandLogo } from "./BrandMark";
import { PRIMARY_NAV_LINKS } from "@/config/site";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-burgundy/10 bg-ivory/90 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand wordmark linking to Home */}
        <Link
          href="/"
          className="flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-burgundy rounded-md"
          onClick={() => setMobileOpen(false)}
        >
          <BrandLogo variant="burgundy" className="h-6 w-[142px]" />
        </Link>

        {/* Desktop navigation links */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {PRIMARY_NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  isActive
                    ? "text-burgundy bg-burgundy/8 font-semibold"
                    : "text-charcoal/80 hover:text-burgundy hover:bg-burgundy/5"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Join Us CTA (no login/account buttons per public-only spec) */}
        <div className="hidden lg:flex items-center">
          <Link
            href="/join"
            className="inline-flex items-center justify-center rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-ivory transition-colors hover:bg-burgundy-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-copper"
          >
            Join Us
          </Link>
        </div>

        {/* Mobile menu toggle button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="lg:hidden inline-flex items-center justify-center rounded-lg p-2 text-burgundy hover:bg-burgundy/8"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Responsive mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-burgundy/10 bg-cream px-4 pb-5 pt-3 shadow-lg">
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {PRIMARY_NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`px-3 py-2.5 text-sm font-medium rounded-lg ${
                    isActive
                      ? "bg-burgundy/10 text-burgundy font-semibold"
                      : "text-charcoal/85 hover:bg-burgundy/5"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <Link
              href="/join"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-burgundy px-5 py-2.5 text-sm font-semibold text-ivory hover:bg-burgundy-dark"
            >
              Join Us
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
