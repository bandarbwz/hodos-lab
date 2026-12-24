/**
 * @file apps/public/src/config/site.ts
 * @description
 * Centralized brand metadata, 5-page primary navigation, footer groups,
 * and official contact/social channels for the HODOS LAB Public Website.
 */

export const SITE_CONFIG = {
  name: "HODOS LAB",
  tagline: "From Classroom Theory to Industry-Verified Proof of Skill.",
  secondarySlogan:
    "Build with Mentors. Connect with Industry. Communicate with Confidence.",
  description:
    "HODOS LAB is a student-driven technical innovation lab bridging academic learning and real-world industry experience.",
  contact: {
    email: "hodos.lab@gmail.com",
    instagramHandle: "@hodos.lab",
    instagramUrl: "https://instagram.com/hodos.lab",
    linkedinUrl: "https://linkedin.com",
    youtubeUrl: "https://youtube.com",
  },
} as const;

/**
 * Confirmed 5-page Main Navigation structure:
 * Home, About, Workshops, Our Work, Get Involved.
 * Note: Home is standalone with zero subpages or dropdowns.
 */
export const PRIMARY_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/workshops", label: "Workshops" },
  { href: "/our-work", label: "Our Work" },
  { href: "/get-involved", label: "Get Involved" },
] as const;

/**
 * Footer link columns mapped cleanly to the 5-page architecture.
 */
export const FOOTER_LINKS = {
  explore: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/workshops", label: "Workshops" },
  ],
  community: [
    { href: "/our-work", label: "Our Work" },
    { href: "/get-involved", label: "Get Involved" },
  ],
} as const;
