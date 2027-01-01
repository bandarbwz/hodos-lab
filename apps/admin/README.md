# HODOS LAB — Admin Platform & Backend Handoff Guide

Welcome! The **Public Frontend (`apps/public`)** is **100% completed, verified, and tagged (`v1.0.0-frontend`)**.

> **Important:** Do **NOT** modify the visual design or layout of `apps/public` unless wiring real API/Supabase data queries into `apps/public/src/lib/contentService.ts`.

---

## Folder Structure (Task Files Per Page)

Read and implement each page in order:

1. [`tasks/01-home-page.md`](./tasks/01-home-page.md) — Partners & Collaborators, Featured Projects (**exact 4**), Latest News
2. [`tasks/02-about-page.md`](./tasks/02-about-page.md) — Team Members (`Founders` · `Exec Team` · `Members`) + editable `JOIN US` link
3. [`tasks/03-workshops-page.md`](./tasks/03-workshops-page.md) — Workshops CRUD, timing tabs, `4:3` image specs
4. [`tasks/04-our-work-page.md`](./tasks/04-our-work-page.md) — Achievements (`is_major` gold highlight), Unlimited Projects + strict text limits + editable `START A PROJECT` link
5. [`tasks/05-get-involved-page.md`](./tasks/05-get-involved-page.md) — Join Us Applications (incl. `Other: <text>`), Contact Messages, Direct Channels
6. [`tasks/06-database-and-deployment.md`](./tasks/06-database-and-deployment.md) — Supabase Schema, RLS, Storage Buckets, Vercel Deployment
7. [`tasks/07-auth-and-edit-log.md`](./tasks/07-auth-and-edit-log.md) — Username-Only Login (`admin`), Permanent Invite Onboarding & Immutable `Edit Log` (`audit_logs`)

Also reference the root architecture docs:
- [`../../docs/FRONTEND_COMPLETE.md`](../../docs/FRONTEND_COMPLETE.md)
- [`../../docs/SYSTEM_ARCHITECTURE.md`](../../docs/SYSTEM_ARCHITECTURE.md)
- [`../../docs/TEAM_MEMBERS_SPEC.md`](../../docs/TEAM_MEMBERS_SPEC.md)

---

## Mandatory Code Quality Standards (Required for Every PR)

1. **Clear Comments & JSDoc:**
   - Add a brief `@file` header comment on every page, API route, schema, and service file describing its purpose.
   - Comment non-obvious validation rules, RLS assumptions, and transformations in plain, readable English.
2. **Clean, Modular TypeScript:**
   - `strict: true` everywhere — no `any`, no silent catch blocks.
   - Keep UI components, Zod validation schemas, and Supabase data queries in separate files.
   - Reuse shared types from `packages/shared`.
3. **Validation & Security:**
   - Validate **every** input on both client and server using **Zod**.
   - Never expose `SUPABASE_SERVICE_ROLE_KEY` to client components.
   - Enforce Supabase **Row Level Security (RLS)** on every table and bucket.
   - Never return `draft` records to public endpoints.
4. **Image Optimization:**
   - Enforce max upload size **`2 MB`** and compress/convert uploaded assets to **`WebP`** (~`200–400 KB`) before saving to Supabase Storage.
5. **PR Discipline:**
   - Keep commits scoped per task file (`feat(admin): ...`, `feat(db): ...`).
   - Run `pnpm -r typecheck` and verify zero console/network errors before merging.
