/**
 * @file apps/public/src/config/site.ts
 * @description
 * Centralized brand metadata, primary navigation routes, footer groups,
 * and official contact/social channels for the HODOS LAB Public Website.
 *
 * Keeping these values in one config module prevents duplicated strings
 * across Navbar, Footer, Contact Us, and metadata definitions.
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
 * Primary navigation items shown in the Public Header.
 * Note: "Join Us" is rendered separately as the primary CTA button.
 */
export const PRIMARY_NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/workshops", label: "Workshops" },
  { href: "/projects", label: "Projects" },
  { href: "/achievements", label: "Achievements" },
  { href: "/members", label: "Members" },
  { href: "/news", label: "News" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Footer link columns mapped strictly to the 9 public sitemap routes.
 */
export const FOOTER_LINKS = {
  explore: [
    { href: "/about", label: "About Us" },
    { href: "/workshops", label: "Workshops" },
    { href: "/projects", label: "Projects" },
    { href: "/achievements", label: "Achievements" },
  ],
  community: [
    { href: "/members", label: "Members" },
    { href: "/news", label: "News" },
    { href: "/join", label: "Join Us" },
    { href: "/contact", label: "Contact Us" },
  ],
} as const;
