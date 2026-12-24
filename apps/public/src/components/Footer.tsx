import React from "react";
import Link from "next/link";
import { Instagram, Linkedin, Mail, Youtube } from "lucide-react";
import { BrandLogo, ConcentricArcs } from "./BrandMark";

const EXPLORE_LINKS = [
  { href: "/about", label: "About Us" },
  { href: "/workshops", label: "Workshops" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
];

const COMMUNITY_LINKS = [
  { href: "/members", label: "Members" },
  { href: "/news", label: "News" },
  { href: "/join", label: "Join Us" },
  { href: "/contact", label: "Contact Us" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-burgundy text-ivory">
      <ConcentricArcs
        className="pointer-events-none absolute -bottom-16 -right-12 h-72 w-72"
        stroke="#D88A4B"
        opacity={0.35}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5 space-y-4">
            <BrandLogo variant="ivory" className="h-7 w-[158px]" />
            <p className="max-w-sm text-sm leading-relaxed text-ivory/80">
              From classroom theory to industry-verified proof of skill. Build
              with mentors, connect with industry, and communicate with
              confidence.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="mailto:hodos.lab@gmail.com"
                aria-label="Email HODOS LAB"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://instagram.com/hodos.lab"
                target="_blank"
                rel="noreferrer"
                aria-label="HODOS LAB on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="HODOS LAB on LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                aria-label="HODOS LAB on YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-ivory/20 text-ivory/85 transition-colors hover:border-copper hover:bg-copper hover:text-charcoal"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Explore links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-copper">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EXPLORE_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community links */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-copper">
              Community
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMMUNITY_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ivory/80 transition-colors hover:text-ivory"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-copper">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/80">
              <li>
                <a
                  href="mailto:hodos.lab@gmail.com"
                  className="hover:text-ivory transition-colors"
                >
                  hodos.lab@gmail.com
                </a>
              </li>
              <li>@hodos.lab</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ivory/15 pt-6 text-xs text-ivory/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} HODOS LAB. All rights reserved.</p>
          <p>Student-Driven Technical Innovation Lab</p>
        </div>
      </div>
    </footer>
  );
}
