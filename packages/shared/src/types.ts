/**
 * @file packages/shared/src/types.ts
 * @description
 * Single source of truth for HODOS LAB domain models shared between:
 *   - `apps/public` (Public Website — hodoslab.com)
 *   - `apps/admin`  (Admin Platform & Route Handlers — admin.hodoslab.com)
 *
 * Architectural Rule (docs/codex/09_CODEX_IMPLEMENTATION_RULES.md):
 * Do not duplicate API contracts or entity types across apps. All schema
 * updates flow from here and stay aligned with Supabase PostgreSQL migrations.
 */

/**
 * Publishing lifecycle managed by the single administrator.
 * - `draft`:       Hidden from all public endpoints and pages.
 * - `coming_soon`: Visible publicly with a "Coming Soon" badge.
 * - `published`:   Visible publicly as active content.
 */
export type PublishStatus = "draft" | "coming_soon" | "published";

/**
 * Confirmed project filter categories for the Public Projects page.
 */
export type ProjectCategory = "Software" | "AI" | "Other";

/**
 * Temporal bucket for Workshops page tabs (All / Upcoming / Past).
 */
export type WorkshopTiming = "upcoming" | "past";

/**
 * Team department filter categories for the Members page.
 */
export type MemberDepartment =
  | "Core Team"
  | "Technical"
  | "Creative"
  | "Operations";

/**
 * Individual student builder credited inside a Project item.
 * Displayed inside project cards/modals with a short bio and profile links.
 */
export interface ProjectBuilder {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
}

/**
 * Student-built project showcased on Home (Featured) and `/projects`.
 */
export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: PublishStatus;
  isFeatured: boolean;
  coverImage?: string;
  /** Screenshot or visual preview of the project's live website/interface. */
  websiteScreenshot?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  liveUrl?: string;
  /** Students who built this project (shown with expandable team info). */
  builders: ProjectBuilder[];
}

/**
 * Technical workshop item displayed on Home (Featured) and `/workshops`.
 * Note: Workshop registration is explicitly excluded from scope.
 */
export interface WorkshopItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  dateLabel: string;
  location: string;
  timing: WorkshopTiming;
  status: PublishStatus;
  isFeatured: boolean;
  coverImage?: string;
}

/**
 * Milestone or award showcased on Home (Highlight) and `/achievements`.
 * Featured achievements render with a prominent award badge/mark.
 */
export interface AchievementItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  dateLabel: string;
  badgeLabel?: string;
  status: PublishStatus;
  isFeatured: boolean;
  coverImage?: string;
}

/**
 * High-level numeric highlight (e.g., "15+ Hands-On Workshops").
 */
export interface AchievementStat {
  id: string;
  value: string;
  label: string;
}

/**
 * HODOS LAB team member profile displayed on Home (Preview) and `/members`.
 * Note: Members do NOT have login accounts or dashboards.
 */
export interface MemberItem {
  id: string;
  name: string;
  role: string;
  department: MemberDepartment;
  bio: string;
  avatarUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  portfolioUrl?: string;
  isFeatured?: boolean;
}

/**
 * News & announcement entry displayed on Home (Latest) and `/news`.
 * Confirmed product rule: News has NO category filters — all items display directly.
 */
export interface NewsItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  publishedAt: string;
  status: PublishStatus;
  isFeatured: boolean;
  coverImage?: string;
}

/**
 * Partner logo item rendered exclusively in the Home page Partner Logo Bar.
 * Note: No standalone Partners directory page exists.
 */
export interface PartnerLogo {
  id: string;
  name: string;
  logoUrl?: string;
  destinationUrl?: string;
  displayOrder: number;
  isVisible: boolean;
}

/**
 * Payload submitted from the Public Join Us form (`/join`).
 * Maps to `POST /api/v1/public/join-applications` in Phase 3.
 */
export interface JoinApplicationPayload {
  fullName: string;
  universityEmail: string;
  facultyProgramme: string;
  yearOfStudy: string;
  areasOfInterest: string[];
  motivation: string;
}

/**
 * Payload submitted from the Public Contact Us form (`/contact`).
 * Maps to `POST /api/v1/public/contact-messages` in Phase 3.
 */
export interface ContactMessagePayload {
  name: string;
  email: string;
  message: string;
}
