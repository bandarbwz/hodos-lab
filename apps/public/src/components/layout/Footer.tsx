/**
 * @file apps/public/src/components/Footer.tsx
 * @description
 * Global footer for all 9 HODOS LAB Public Website routes.
 * Pulls brand copy, links, and contact handles from `src/config/site.ts`.
 */
"use client";

import React from "react";
import Link from "next/link";
import { Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { BrandLogo, ConcentricArcs } from "@/components/brand/BrandMark";
import { usePageTransition } from "./TransitionProvider";
import { FOOTER_LINKS, SITE_CONFIG } from "@/config/site";

export function Footer() {
  const { navigateWithTransition } = usePageTransition();
  return (
    <footer className="relative overflow-hidden bg-burgundy text-ivory">
      {/* Decorative copper concentric arcs from HODOS LAB visual identity */}
      <ConcentricArcs
        className="pointer-events-none absolute -bottom-16 -right-12 h-72 w-72"
        stroke="#D88A4B"
        opacity={0.35}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary & official social channels */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="ivory" className="h-7 w-[158px]" />
            <p className="max-w-sm text-sm leading-relaxed text-ivory/80">
              {SITE_CONFIG.tagline} {SITE_CONFIG.secondarySlogan}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                aria-label="Email HODOS LAB"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="HODOS LAB on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="HODOS LAB on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.youtubeUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="HODOS LAB on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-copper">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.explore.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => navigateWithTransition(item.href, item.label, e)}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-copper">
              Community
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.community.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={(e) => navigateWithTransition(item.href, item.label, e)}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-copper">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="hover:text-ivory transition-colors"
                >
                  {SITE_CONFIG.contact.email}
                </a>
              </li>
              <li>{SITE_CONFIG.contact.instagramHandle}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.
          </p>
          <p>Student-Driven Technical Innovation Lab</p>
        </div>
      </div>
    </footer>
  );
}
