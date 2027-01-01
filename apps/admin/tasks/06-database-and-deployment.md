# Task 06 — Supabase Database, Storage & Vercel Deployment

---

## 1. PostgreSQL Tables
- `profiles` (authenticated admins with `username`, `role`: `owner` | `editor`, `avatar_url`, `major`, `club_position`)
- `audit_logs` (immutable Edit Log — `actor_id`, `action`, `table_name`, `record_id`, `record_label`, `changes`, `created_at`; `SELECT` only for `owner`)
- `site_settings` (`about_join_us_url`, `our_work_cta_url`, `is_invite_enabled`, `contact_email`, `instagram_handle`, `instagram_url`, `linkedin_url`, `youtube_url`)
- `partner_logos`
- `members`
- `workshops`
- `achievements` (include `is_major boolean default false`)
- `projects` (include `summary`, `intro`, `problem`, `solution`, `is_featured boolean default false`)
- `project_builders`
- `news`
- `join_applications`
- `contact_messages`

## 2. Row Level Security (RLS) Rules
- **Public `SELECT`:** Allowed only on content tables where `status IN ('published', 'coming_soon')` (or `is_visible = true` for `partner_logos`).
- **Public `INSERT`:** Allowed only on `join_applications` and `contact_messages`.
- **Admin Full CRUD:** Allowed only for authenticated users present in `profiles`.
- Keep all `service_role` calls strictly server-side.

## 3. Storage Buckets (Public Read · Admin Write)
- `partners` · `members` · `workshops` · `achievements` · `projects` · `news`
- Enforce max **`2 MB`** upload size and convert to optimized **`WebP`** (~`200–400 KB`).

## 4. Vercel Deployment (2 Projects from 1 Monorepo)
1. **`hodos-lab-public`** → Root Directory: `apps/public`
   - Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `REVALIDATE_SECRET`
2. **`hodos-lab-admin`** → Root Directory: `apps/admin` (e.g. `admin.hodoslab.com`)
   - Env: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `PUBLIC_SITE_URL`, `REVALIDATE_SECRET`
- Trigger `/api/revalidate` on `apps/public` after every Admin mutation so updates go live immediately without redeploying.
