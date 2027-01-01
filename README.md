# HODOS LΛB — Website & Admin Platform

> **Where Skills Meet Industry.**  
> Student-driven technical innovation lab based in Cyberjaya, bridging classroom theory and real-world engineering through hands-on builds, mentorship, industry briefs, and verified proof of skill.

![Frontend Status](https://img.shields.io/badge/Frontend-Complete%20(v1.0.0--frontend)-4B0118?style=flat-square)
![Backend & Admin](https://img.shields.io/badge/Backend%20%26%20Admin-Ready%20for%20Handoff-D56630?style=flat-square)
![Stack](https://img.shields.io/badge/Stack-Next.js%2015%20%C2%B7%20TypeScript%20%C2%B7%20Supabase%20%C2%B7%20Vercel-211D1C?style=flat-square)

---

## 🤖 Instructions for AI Coding Assistants (Read First!)

If you are an AI agent assisting someone who just opened this repository:

1. **STOP and ask this question FIRST before editing any file:**
   > *"Are you working on the **Backend, Admin Platform (`apps/admin`), and Deployment**?"*
2. **If they answer YES:**
   - Read [`apps/admin/README.md`](./apps/admin/README.md) and **all 7 task specs** in [`apps/admin/tasks/`](./apps/admin/tasks/):
     1. [`01-home-page.md`](./apps/admin/tasks/01-home-page.md) — Partners (`Coming Soon` / `Published`), **EXACTLY 4** Featured Projects, Latest News + `MORE` link
     2. [`02-about-page.md`](./apps/admin/tasks/02-about-page.md) — Team Members (`Founders` · `Exec Team` · `Members`, formal photo notes, first+last name only) + editable `JOIN US` link
     3. [`03-workshops-page.md`](./apps/admin/tasks/03-workshops-page.md) — Workshops CRUD, `4:3` (`1200×900px`) image rules
     4. [`04-our-work-page.md`](./apps/admin/tasks/04-our-work-page.md) — Achievements (`is_major` gold theme), **unlimited** projects, strict limits (`140 / 320 / 260 / 260`) + editable `START A PROJECT` link
     5. [`05-get-involved-page.md`](./apps/admin/tasks/05-get-involved-page.md) — Join Us applications (`Other: <text>` + CSV export), Contact Messages, Direct Channels
     6. [`06-database-and-deployment.md`](./apps/admin/tasks/06-database-and-deployment.md) — Supabase PostgreSQL, RLS, Storage Buckets (`WebP`, `< 2 MB`), 2 Vercel projects
     7. [`07-auth-and-edit-log.md`](./apps/admin/tasks/07-auth-and-edit-log.md) — Username-only login (`admin`), mandatory first-time onboarding, immutable `Edit Log` (`audit_logs`)
   - **Briefly summarize their tasks** and confirm the implementation order before coding.
   - **Mandatory Rules:**
     - **DO NOT touch or redesign `apps/public` UI.** Only swap data calls in `apps/public/src/lib/contentService.ts` when wiring live Supabase data.
     - **Clean, commented code:** Every file starts with a concise `@file` comment; use `strict: true` TypeScript (no `any`).
     - **Security first:** Validate every input with **Zod**, enforce **Supabase RLS**, never expose `SUPABASE_SERVICE_ROLE_KEY` to clients, and **never commit plaintext passwords/secrets** to Git.
     - Remind the developer to **confirm privately with Bandar** once `ADMIN_INVITE_PASSWORD` is configured in Vercel / Supabase Secrets.

---

## Visual Preview — Public Frontend (`v1.0.0-frontend`)

| From Learning to Building | Featured Projects (3D Slider) |
| :---: | :---: |
| ![From Learning to Building](./docs/screenshots/journey-cards.png) | ![Featured Projects](./docs/screenshots/featured-projects.png) |

| Latest News (Portrait Stack) | Get Involved (Unified Panel) |
| :---: | :---: |
| ![Latest News](./docs/screenshots/latest-news.png) | ![Get Involved](./docs/screenshots/get-involved.png) |

<p align="center">
  <img src="./docs/screenshots/about-prefooter.png" alt="HODOS LAB About Prefooter" width="85%" />
</p>

---

## Repository Structure

```text
hodos-lab/
├── apps/
│   ├── public/          # ✅ Complete & verified public website (5 pages)
│   └── admin/           # 📋 Task specs ready (01–07) for Backend & Admin build
├── packages/
│   └── shared/          # Shared TypeScript types & contracts
└── docs/
    ├── FRONTEND_COMPLETE.md     # Official Phase 1 sign-off
    ├── SYSTEM_ARCHITECTURE.md   # Full Admin + DB + Deployment blueprint
    ├── TEAM_MEMBERS_SPEC.md     # Team card layout & image contract
    └── screenshots/             # Verified UI snapshots
```

---

## Brand & Tech Stack

- **Colors:** Deep Burgundy `#4B0118` · Copper Orange `#D56630` · Burnt Sienna `#9B3A1E` · Warm Ivory `#F5F0E7` / `#FEE7D1` · Pale Cream `#FBF7EF` · Charcoal `#211D1C` · Gold `#F2CB7C`
- **Fonts:** `Sora` (headings/display) · `Manrope` (body)
- **Public App:** Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide Icons
- **Backend / Admin (Phase 2–3):** Supabase (PostgreSQL + Auth + RLS + Storage) · Next.js Route Handlers · Zod · Vercel (2 apps from 1 monorepo)

---

## Quick Start (Local Development)

```bash
pnpm install
pnpm dev:public      # Runs public website on http://localhost:3000
pnpm -r typecheck    # Typechecks all workspace packages
```

> Public Frontend milestone is tagged at **`v1.0.0-frontend`**.
