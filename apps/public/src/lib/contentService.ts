/**
 * @file apps/public/src/lib/contentService.ts
 * @description
 * Public Website Data Access & Service Layer.
 *
 * Architectural Purpose:
 * - Decouples all UI pages (`src/app/**`) from the underlying data source.
 * - Enforces public visibility rules in one place: `draft` items are NEVER
 *   returned to public UI components.
 * - Phase 1 (Current): Reads structured fixtures from `src/data/mockContent.ts`.
 * - Phase 3 (Backend): Swap each function to call `NEXT_PUBLIC_API_BASE_URL`
 *   (`/api/v1/public/*`) or server-side Supabase queries without touching UI pages.
 */

import type {
  AchievementItem,
  AchievementStat,
  ContactMessagePayload,
  JoinApplicationPayload,
  MemberItem,
  NewsItem,
  PartnerLogo,
  ProjectItem,
  PublishStatus,
  WorkshopItem,
} from "@hodos/shared";
import {
  MOCK_ACHIEVEMENTS,
  MOCK_ACHIEVEMENT_STATS,
  MOCK_MEMBERS,
  MOCK_NEWS,
  MOCK_PARTNER_LOGOS,
  MOCK_PROJECTS,
  MOCK_WORKSHOPS,
} from "@/data/mockContent";

/**
 * Helper enforcing the public visibility contract:
 * Only `published` and `coming_soon` items may appear on the public website.
 */
function isPubliclyVisible(status: PublishStatus): boolean {
  return status === "published" || status === "coming_soon";
}

/**
 * Returns all publicly eligible workshops (`published` or `coming_soon`).
 * Phase 3 target: `GET /api/v1/public/content/workshops`
 */
export function getPublicWorkshops(): WorkshopItem[] {
  return MOCK_WORKSHOPS.filter((item) => isPubliclyVisible(item.status));
}

/**
 * Returns featured workshops for the Home page preview section.
 */
export function getFeaturedWorkshops(limit = 3): WorkshopItem[] {
  return getPublicWorkshops()
    .filter((item) => item.isFeatured)
    .slice(0, limit);
}

/**
 * Returns all publicly eligible projects (`published` or `coming_soon`).
 * Phase 3 target: `GET /api/v1/public/content/projects`
 */
export function getPublicProjects(): ProjectItem[] {
  return MOCK_PROJECTS.filter((item) => isPubliclyVisible(item.status));
}

/**
 * Returns featured projects for the Home page preview section.
 */
export function getFeaturedProjects(limit = 3): ProjectItem[] {
  return getPublicProjects()
    .filter((item) => item.isFeatured)
    .slice(0, limit);
}

/**
 * Returns high-level numeric highlights for Achievements sections.
 */
export function getAchievementStats(): AchievementStat[] {
  return MOCK_ACHIEVEMENT_STATS;
}

/**
 * Returns all publicly eligible achievements.
 * Phase 3 target: `GET /api/v1/public/content/achievements`
 */
export function getPublicAchievements(): AchievementItem[] {
  return MOCK_ACHIEVEMENTS.filter((item) => isPubliclyVisible(item.status));
}

/**
 * Returns the primary featured achievement (displayed with an award badge).
 */
export function getFeaturedAchievement(): AchievementItem | undefined {
  const items = getPublicAchievements();
  return items.find((item) => item.isFeatured) ?? items[0];
}

/**
 * Returns all public team member profiles.
 * Phase 3 target: `GET /api/v1/public/content/members`
 */
export function getPublicMembers(): MemberItem[] {
  return MOCK_MEMBERS;
}

/**
 * Returns featured members for the Home page preview strip.
 */
export function getFeaturedMembers(limit = 4): MemberItem[] {
  return MOCK_MEMBERS.filter((item) => item.isFeatured).slice(0, limit);
}

/**
 * Returns all publicly eligible news items (no category filtering per spec).
 * Phase 3 target: `GET /api/v1/public/content/news`
 */
export function getPublicNews(): NewsItem[] {
  return MOCK_NEWS.filter((item) => isPubliclyVisible(item.status));
}

/**
 * Returns visible Partner Logo Bar items sorted by `displayOrder`.
 * Note: Used exclusively on the Home page.
 * Phase 3 target: `GET /api/v1/public/partner-logos`
 */
export function getVisiblePartnerLogos(): PartnerLogo[] {
  return MOCK_PARTNER_LOGOS.filter((logo) => logo.isVisible).sort(
    (a, b) => a.displayOrder - b.displayOrder
  );
}

/**
 * Submits a Join Us application.
 * Phase 1: Simulates a successful frontend submission.
 * Phase 3: Will `POST /api/v1/public/join-applications` with server-side validation.
 */
export async function submitJoinApplication(
  _payload: JoinApplicationPayload
): Promise<{ ok: true }> {
  return { ok: true };
}

/**
 * Submits a Contact Us message.
 * Phase 1: Simulates a successful frontend submission.
 * Phase 3: Will `POST /api/v1/public/contact-messages` with server-side validation.
 */
export async function submitContactMessage(
  _payload: ContactMessagePayload
): Promise<{ ok: true }> {
  return { ok: true };
}
