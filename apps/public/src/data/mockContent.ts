import type {
  AchievementItem,
  AchievementStat,
  MemberItem,
  NewsItem,
  PartnerLogo,
  ProjectItem,
  WorkshopItem,
} from "@hodos/shared";

/**
 * Initial structured mock data for Public Website frontend design & review.
 * Will be replaced by Supabase / Admin API data in the backend phase.
 */

export const MOCK_WORKSHOPS: WorkshopItem[] = [
  {
    id: "ws-1",
    slug: "build-with-industry-tools",
    title: "Build with Industry Tools: Full-Stack Sprint",
    summary:
      "A hands-on technical workshop taking students from architecture sketches to a deployed production web app using modern engineering workflows.",
    dateLabel: "23 Jan 2027",
    location: "Bridge Hub",
    timing: "upcoming",
    status: "published",
    isFeatured: true,
  },
  {
    id: "ws-2",
    slug: "applied-ai-agents-lab",
    title: "Applied AI Systems & Prompt Engineering",
    summary:
      "Design, evaluate, and ship reliable AI-powered prototypes grounded in real industry briefs.",
    dateLabel: "14 Feb 2027",
    location: "Innovation Studio",
    timing: "upcoming",
    status: "coming_soon",
    isFeatured: true,
  },
  {
    id: "ws-3",
    slug: "git-ci-cd-engineering-foundations",
    title: "Git Workflows, Code Review & Deployment",
    summary:
      "Practical session covering branching strategies, pull requests, automated checks, and clean team collaboration.",
    dateLabel: "12 Nov 2026",
    location: "Bridge Hub",
    timing: "past",
    status: "published",
    isFeatured: true,
  },
  {
    id: "ws-4",
    slug: "ui-systems-and-prototyping",
    title: "Design Systems for Student Builders",
    summary:
      "Translate brand identity guidelines into reusable component systems ready for engineering handoff.",
    dateLabel: "28 Oct 2026",
    location: "Lab Room B",
    timing: "past",
    status: "published",
    isFeatured: false,
  },
];

export const MOCK_PROJECTS: ProjectItem[] = [
  {
    id: "pr-1",
    slug: "campus-skill-ledger",
    title: "SkillProof Portfolio Engine",
    summary:
      "A student-built verification platform turning completed lab sprints and mentor reviews into shareable industry portfolios.",
    category: "Software",
    status: "published",
    isFeatured: true,
    githubUrl: "https://github.com/bandarbwz/hodos-lab",
    linkedinUrl: "https://linkedin.com",
    liveUrl: "https://hodoslab.com",
    builders: [
      {
        id: "b-1",
        name: "Bandar Khaled",
        role: "Lead Architect",
        bio: "Leads system design, product direction, and industry collaboration at HODOS LAB.",
        avatarUrl: "/images/members/bandar-khaled.jpg",
        githubUrl: "https://github.com/bandarbwz",
        linkedinUrl: "https://www.linkedin.com/in/bandarbawazir/",
      },
      {
        id: "b-2",
        name: "Amina Yusuf",
        role: "Frontend Engineer",
        bio: "Focuses on accessible React interfaces and responsive design systems.",
        githubUrl: "https://github.com",
        linkedinUrl: "https://linkedin.com",
      },
    ],
  },
  {
    id: "pr-2",
    slug: "mentor-brief-copilot",
    title: "BriefSense AI Reviewer",
    summary:
      "An AI-assisted project scoping and rubric review assistant helping student teams validate technical milestones against industry briefs.",
    category: "AI",
    status: "published",
    isFeatured: true,
    githubUrl: "https://github.com/bandarbwz/hodos-lab",
    linkedinUrl: "https://linkedin.com",
    liveUrl: "https://hodoslab.com",
    builders: [
      {
        id: "b-3",
        name: "Daniel Lim",
        role: "AI Engineer",
        bio: "Builds evaluation pipelines and applied LLM workflows for student teams.",
        githubUrl: "https://github.com",
        linkedinUrl: "https://linkedin.com",
      },
      {
        id: "b-4",
        name: "Sara Al-Harbi",
        role: "Product Designer",
        bio: "Crafts user flows, wireframes, and interactive prototypes.",
        linkedinUrl: "https://linkedin.com",
      },
    ],
  },
  {
    id: "pr-3",
    slug: "smart-lab-telemetry",
    title: "LabPulse Space Monitor",
    summary:
      "A lightweight sensor and dashboard toolkit tracking workspace occupancy and workshop check-ins across campus innovation hubs.",
    category: "Other",
    status: "coming_soon",
    isFeatured: true,
    githubUrl: "https://github.com/bandarbwz/hodos-lab",
    linkedinUrl: "https://linkedin.com",
    liveUrl: "https://hodoslab.com",
    builders: [
      {
        id: "b-5",
        name: "Farid Rahman",
        role: "Systems Builder",
        bio: "Works across embedded prototyping, data logging, and web dashboards.",
        githubUrl: "https://github.com",
        linkedinUrl: "https://linkedin.com",
      },
    ],
  },
];

export const MOCK_ACHIEVEMENT_STATS: AchievementStat[] = [
  { id: "st-1", value: "15+", label: "Hands-On Workshops" },
  { id: "st-2", value: "12+", label: "Shipped Prototypes" },
  { id: "st-3", value: "40+", label: "Active Student Builders" },
  { id: "st-4", value: "8+", label: "Industry Mentors & Partners" },
];

export const MOCK_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    slug: "national-innovation-challenge-winners",
    title: "1st Place — National Student Innovation Sprint",
    summary:
      "HODOS LAB student team delivered a working industry-backed prototype in 48 hours, earning top honors for technical execution and real-world readiness.",
    dateLabel: "December 2026",
    badgeLabel: "Featured Milestone",
    status: "published",
    isFeatured: true,
  },
  {
    id: "ach-2",
    slug: "bridge-hub-partnership-launch",
    title: "Official Industry Brief Collaboration with Bridge Hub",
    summary:
      "Launched our recurring real-world project brief track connecting university builders directly with vetted industry mentors.",
    dateLabel: "November 2026",
    badgeLabel: "Partnership",
    status: "published",
    isFeatured: false,
  },
  {
    id: "ach-3",
    slug: "first-demo-day-showcase",
    title: "Inaugural HODOS LAB Demo Day",
    summary:
      "Six student teams presented live working demonstrations to faculty, mentors, and visiting engineering leads.",
    dateLabel: "October 2026",
    badgeLabel: "Showcase",
    status: "published",
    isFeatured: false,
  },
  {
    id: "ach-4",
    slug: "regional-ai-hackathon-finalists",
    title: "Top 3 Finalist — Regional Applied AI Track",
    summary:
      "Recognized for practical architecture, clean user experience, and measurable impact on student learning.",
    dateLabel: "September 2026",
    badgeLabel: "Award",
    status: "published",
    isFeatured: false,
  },
];

export const MOCK_MEMBERS: MemberItem[] = [
  {
    id: "m-1",
    name: "Bandar Khaled",
    role: "President",
    department: "Core Team",
    bio: "Founder and President of HODOS LAB, driving student-industry bridges and hands-on technical culture.",
    avatarUrl: "/images/members/bandar-khaled.jpg",
    githubUrl: "https://github.com/bandarbwz",
    linkedinUrl: "https://www.linkedin.com/in/bandarbawazir/",
    isFeatured: true,
  },
  {
    id: "m-2",
    name: "Amina Yusuf",
    role: "Technical Lead",
    department: "Technical",
    bio: "Mentors software tracks and oversees web engineering quality across lab projects.",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    isFeatured: true,
  },
  {
    id: "m-3",
    name: "Daniel Lim",
    role: "AI Track Coordinator",
    department: "Technical",
    bio: "Guides applied AI workshops and helps teams move models from notebooks to products.",
    githubUrl: "https://github.com",
    linkedinUrl: "https://linkedin.com",
    isFeatured: true,
  },
  {
    id: "m-4",
    name: "Sara Al-Harbi",
    role: "Creative & Brand Lead",
    department: "Creative",
    bio: "Stewards the HODOS LAB visual identity, social templates, and UI/UX craft.",
    linkedinUrl: "https://linkedin.com",
    isFeatured: true,
  },
  {
    id: "m-5",
    name: "Farid Rahman",
    role: "Operations & Partnerships",
    department: "Operations",
    bio: "Coordinates venues, mentor sessions, and logistics for workshops and demo days.",
    linkedinUrl: "https://linkedin.com",
    isFeatured: false,
  },
  {
    id: "m-6",
    name: "Nadia Chen",
    role: "Community & Events",
    department: "Operations",
    bio: "Supports onboarding for new builders and organizes technical sprint nights.",
    linkedinUrl: "https://linkedin.com",
    isFeatured: false,
  },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: "n-1",
    slug: "hodos-lab-2027-cohort-open",
    title: "HODOS LAB Opens Applications for the 2027 Builder Cohort",
    summary:
      "Students across faculties can now apply to join technical tracks, work on real industry briefs through Bridge Hub, and build verified portfolios.",
    publishedAt: "20 Dec 2026",
    status: "published",
    isFeatured: true,
  },
  {
    id: "n-2",
    slug: "recap-full-stack-workshop",
    title: "Recap: Full-Stack Engineering Sprint at Bridge Hub",
    summary:
      "Over 30 student builders teamed up with industry mentors to ship live web prototypes in a single afternoon.",
    publishedAt: "05 Dec 2026",
    status: "published",
    isFeatured: false,
  },
  {
    id: "n-3",
    slug: "new-mentor-network-announcement",
    title: "Welcoming New Industry Mentors to HODOS LAB",
    summary:
      "Experienced software and AI practitioners join our mentorship circle to guide upcoming student projects.",
    publishedAt: "18 Nov 2026",
    status: "published",
    isFeatured: false,
  },
  {
    id: "n-4",
    slug: "demo-day-2027-teaser",
    title: "Save the Date: Spring Demo Day & Portfolio Showcase",
    summary:
      "Our next public showcase is in preparation — stay tuned for project announcements and mentor panels.",
    publishedAt: "Spring 2027",
    status: "coming_soon",
    isFeatured: false,
  },
];

export const MOCK_PARTNER_LOGOS: PartnerLogo[] = [
  { id: "p-1", name: "Bridge Hub", displayOrder: 1, isVisible: true },
  { id: "p-2", name: "Campus Innovation Center", displayOrder: 2, isVisible: true },
  { id: "p-3", name: "TechBuilders MY", displayOrder: 3, isVisible: true },
  { id: "p-4", name: "NextGen Mentors", displayOrder: 4, isVisible: true },
  { id: "p-5", name: "OpenStack Student Guild", displayOrder: 5, isVisible: true },
  { id: "p-6", name: "Founders Circle", displayOrder: 6, isVisible: true },
];
