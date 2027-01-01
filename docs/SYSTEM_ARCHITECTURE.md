# HODOS LAB — System Architecture (Admin + Database + Deployment)

This document explains how the **Admin Platform (`apps/admin`)**, **Supabase Database & Storage**, **Next.js API**, and **Vercel Deployment** work together to control every section of the public website (`apps/public`).

---

## 1. High-Level Flow

```text
Admin User (apps/admin)
   │  (Supabase Auth — Email/Password + Role Check)
   ▼
Next.js Route Handlers / Server Actions
   │  (Validate with Zod → Write to Postgres + Upload Images to Storage)
   ▼
Supabase (PostgreSQL + RLS + Storage Buckets)
   │  (Read public rows where status IN ('published', 'coming_soon'))
   ▼
Public Website (apps/public)  ◄── Revalidated automatically via ISR / tags
```

- **Draft safety:** Items with `status = 'draft'` appear **only** inside `apps/admin` and are never exposed on `apps/public`.
- **Single source of truth:** Both apps share TypeScript types & Zod schemas from `packages/shared`.

---

## 2. How the System Controls Every Page

### Page 1: Home (`/`)
- **Partner Logos Bar (`OurPartnersSection` → `partner_logos`):**
  - Actions: Add · Edit · Delete · Reorder (`display_order`) · Show/Hide (`is_visible`).
  - Status toggle: `coming_soon` | `published`.
  - **When `coming_soon` is selected:**
    - Upload company logo with a **clear UI notice**: *"Upload logo on a white or transparent background."*
    - Show a **live preview** using the exact public site card theme (`COMING SOON` overlay over faint logo).
    - No company info/description shown on click for public visitors.
  - **When `published` is selected:**
    - Upload company logo (same white/transparent background notice) + live preview.
    - Fields: Company `name`, `description` with **strict character limit + live counter** (recommended: `180` chars max), and `website_url` (validated URL).
- **Featured Projects (`FeaturedProjectsSection` → `projects.is_featured`):**
  - Admin picks which published projects appear on the Home page slider and controls their `display_order`.
  - **Hard validation rule:** **EXACTLY 4 projects (`=== 4`)** must be selected — no fewer and no more (block saving if `< 4` or `> 4`).
  - Preview shows the selected 4 projects styled as `ReadingMorphCard` slides.
- **Latest News (`LatestNewsSection` → `news`):**
  - Actions: Add · Edit · Delete · Reorder (`display_order`) · Status (`draft` | `coming_soon` | `published`).
  - Fields: Portrait `image_url` (uploaded to `news` bucket), `title` (with recommended character limit so cards stay crisp), `date_label` / `published_at`, `external_url` (wired directly to the **`MORE`** link at bottom-right of each card), and live card preview.
- **Static brand sections** (`Hero`, `Who We Are`, `What We Offer`, `From Learning to Building`) remain version-controlled in code to preserve brand integrity and performance.

### Page 2: About (`/about`)
- **Team Carousel (`TeamCarouselSection` → `members`):**
  - Follows [`docs/TEAM_MEMBERS_SPEC.md`](./TEAM_MEMBERS_SPEC.md).
  - **Admin Form Notes shown first at top:**
    - Use a **formal photo with a clean, formal background**.
    - Enter **First Name & Last Name only** (2 words max, e.g. `Bandar Khaled`).
    - All 3 profile links (`github_url`, `linkedin_url`, `portfolio_url`) are **optional**.
    - Keep `name` (≤ `24` chars) and `role` (≤ `22` chars) concise so text **never overflows outside the centered card layout** (with live card preview).
  - `category`: `Founders` | `Exec Team` | `Members`
  - `photo_url` (portrait `3:4` or `1:1` in `members` Storage bucket), `is_featured`, `display_order`.
- **Prefooter `JOIN US` Button (`AboutPrefooterSection` → `site_settings.about_join_us_url`):**
  - Editable destination URL in Admin — clicking **`JOIN US`** routes visitors to **any URL** configured by the Admin (internal path like `/get-involved` or external link such as a form/WhatsApp/registration page).
- **About / Identity / Vision / Mission tabs** → clean static copy in code (or editable later via `site_settings`).

### Page 3: Workshops (`/workshops`)
- Controlled by `workshops` table:
  - `title`, `slug`, `subtitle`, `summary`, `timing` (`upcoming` | `previous`), `status` (`draft` | `coming_soon` | `published`), `date_label`, `duration_label`, `track_label`, `registration_url`, `gallery_urls[]` (multi-image scenes for `ReadingMorphCard`), `is_featured`, `display_order`.
- **Image Upload Guideline (shown in Admin form):**
  - Recommended aspect ratio: **Landscape `4:3` or `5:4`** (matches the `388 × 320px` card frame cleanly without cropping).
  - Recommended resolution: **`1200 × 900px`** (minimum `960 × 720px`).
  - Formats: **`JPG` or `WebP`** (`< 2 MB` recommended).
- Filter tabs (`All` / `Upcoming` / `Previous`) work directly from the `timing` column.

### Page 4: Our Work (`/our-work`)
- **Achievements (`HODOS ACHIEVEMENTS` → `achievements`):**
  - Fields: `title`, `badge_label`, `date_label`, `summary` (recommended max **`140` chars** + live counter), `external_url` (`VIEW LINK`), `gallery_urls[]` (portrait **`3:4`**, `900 × 1200px` min, `JPG`/`WebP` `< 2 MB`), `status`, **`is_major`** (toggle for major milestones), `is_featured`, `display_order`.
  - **Major Achievement (`is_major = true`):** Card automatically renders with a **HODOS warm gold accent theme** (`#F2CB7C` / `#D88A4B` paired with `#4B0118`).
  - Pagination arrows appear automatically when count `> 4`.
- **Projects (`OUR PROJECTS` + Modal → `projects` + `project_builders`):**
  - **Unlimited projects allowed** on `/our-work` (pagination arrows appear automatically when count `> 3`). *(The **exact 4** rule applies only to the Home page `Featured Projects` slider via `is_featured`.)*
  - Core fields: `title`, `category`, `status`, `summary` (max **`140` chars** + live counter), `intro` (max **`320` chars**), `problem` (max **`260` chars**), `solution` (max **`260` chars**), `github_url`, `live_url`, `gallery_urls[]` (landscape **`4:3`**, `1200 × 900px` min, `JPG`/`WebP` `< 2 MB`), `is_featured`, `display_order`.
  - Team members attached per project (`project_builders`) with `name`, `role`, `avatar_url`, optional `linkedin_url`, and optional `portfolio_url`.
- **Prefooter `START A PROJECT` Button (`site_settings.our_work_cta_url`):**
  - Editable destination URL in Admin (same flexible routing as `JOIN US` on `/about`).

### Page 5: Get Involved (`/get-involved`) — Approved
- **Join Us Form (`join_applications`):**
  - `POST /api/v1/public/join-applications` saves submissions (`full_name`, `university_email`, `faculty_programme`, `year_of_study`, `areas_of_interest[]` including `"Other: <text>"`, `motivation`, `review_status`: `new` | `reviewed` | `accepted` | `rejected`).
  - Admin can search, filter by status, change review status, delete, and export CSV.
- **Send Message / Partnerships Form (`contact_messages`):**
  - `POST /api/v1/public/contact-messages` saves submissions (`name`, `email`, `message`, `is_read`).
  - Admin can mark read/unread, delete, or reply via `mailto:`.
- **Direct Channels (`site_settings`):**
  - Editable Email, `Instagram`, `LinkedIn`, and `YouTube` links synced automatically across `/get-involved` and the global `Footer`.
- **Image Optimization Rule (All Buckets):**
  - Uploads capped at `2 MB` and auto-compressed to `WebP` (~`200–400 KB`) inside `apps/admin` before uploading to Supabase Storage to keep usage lean and pages fast.

---

## 3. Supabase Database & Storage Plan

- **PostgreSQL Tables:**
  - `profiles` (admin users & roles: `owner` | `editor`)
  - `partner_logos`
  - `members`
  - `workshops`
  - `achievements`
  - `projects` (+ `project_builders`)
  - `news`
  - `join_applications`
  - `contact_messages`
- **Row Level Security (RLS):**
  - Public read (`SELECT`) allowed **only** on public tables where `status IN ('published', 'coming_soon')` (or `is_visible = true`).
  - Public insert (`INSERT`) allowed **only** on `join_applications` and `contact_messages`.
  - Full CRUD (`SELECT/INSERT/UPDATE/DELETE`) allowed **only** for authenticated admins in `profiles`.
- **Storage Buckets (public read, admin write):**
  - `partners` · `members` · `workshops` · `achievements` · `projects` · `news`

---

## 4. Deployment Plan (Vercel + Supabase)

- **Monorepo:** Single GitHub repo (`bandarbwz/hodos-lab`) with two separate Vercel projects:
  1. **`hodos-lab-public`** → Root Directory: `apps/public` (main public domain, e.g. `hodoslab.com`)
  2. **`hodos-lab-admin`** → Root Directory: `apps/admin` (admin subdomain, e.g. `admin.hodoslab.com`)
- **Database & Auth:** One Supabase project (with separate `dev` / `prod` env vars).
- **Environment Variables:**
  - Public app: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `REVALIDATE_SECRET`
  - Admin app: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server-only), `PUBLIC_SITE_URL`, `REVALIDATE_SECRET`
- **CI/CD:** Every push to `main` auto-deploys both Vercel apps cleanly. Admin saves call `/api/revalidate` on `apps/public` so updates go live in seconds.
