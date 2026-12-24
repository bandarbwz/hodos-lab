export type PublishStatus = "draft" | "coming_soon" | "published";

export type ProjectCategory = "Software" | "AI" | "Other";

export type WorkshopTiming = "upcoming" | "past";

export type MemberDepartment =
  | "Core Team"
  | "Technical"
  | "Creative"
  | "Operations";

export interface ProjectBuilder {
  id: string;
  name: string;
  role: string;
  bio: string;
  avatarUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  summary: string;
  category: ProjectCategory;
  status: PublishStatus;
  isFeatured: boolean;
  coverImage?: string;
  websiteScreenshot?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  liveUrl?: string;
  builders: ProjectBuilder[];
}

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

export interface AchievementStat {
  id: string;
  value: string;
  label: string;
}

export interface MemberItem {
  id: string;
  name: string;
  role: string;
  department: MemberDepartment;
  bio: string;
  avatarUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  isFeatured?: boolean;
}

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

export interface PartnerLogo {
  id: string;
  name: string;
  logoUrl?: string;
  destinationUrl?: string;
  displayOrder: number;
  isVisible: boolean;
}
