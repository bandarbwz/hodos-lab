# HODOS LAB — System Architecture & System Design

This document is the root architectural blueprint for the **HODOS LAB** monorepo. It translates the formal specifications in [`docs/codex/`](./docs/codex/) into concrete repository boundaries, data flows, and engineering rules.

---

## 1. High-Level System Overview

HODOS LAB consists of **two separate Next.js applications** sharing a single PostgreSQL database and object storage layer:

```mermaid
flowchart TB
  Visitor["Public Visitor (No Login)"] --> PublicApp["apps/public (hodoslab.com)"]
  Admin["Single Administrator"] --> AdminApp["apps/admin (admin.hodoslab.com)"]

  PublicApp -->|"Read eligible public content & submit forms"| ServiceLayer["Public Data Service Layer (src/lib/contentService.ts)"]
  ServiceLayer -->|"Phase 3: HTTP /api/v1/public/*"| RouteHandlers["Next.js Route Handlers (apps/admin)"]
  AdminApp -->|"Authenticated CRUD & Media"| RouteHandlers

  RouteHandlers --> DB[("Supabase PostgreSQL")]
  RouteHandlers --> Storage[("Supabase Storage")]
  PublicApp -->|"Public image assets"| Storage

  Shared["packages/shared (@hodos/shared)"] -. "Shared TypeScript Contracts" .-> PublicApp
  Shared -. "Shared TypeScript Contracts" .-> AdminApp
```

### Confirmed Technology Stack
- **Frontend & Server Framework:** Next.js (App Router) + React + TypeScript (`strict: true`) + Tailwind CSS v4.
- **Backend / API Layer:** Next.js Route Handlers inside `apps/admin` (`/api/v1/*`). No NestJS or external backend framework.
- **Database:** Single Supabase PostgreSQL instance with committed SQL migrations and Row-Level Security (RLS).
- **Media Storage:** Supabase Storage (Cloudflare R2 is explicitly excluded).
- **Hosting:** Vercel (two separate Vercel projects connected to `apps/public` and `apps/admin`).
- **Language:** English-only UI.

---

## 2. Monorepo Directory Responsibilities

```text
hodos-lab/
├── apps/
│   ├── public/                  # Public Website (hodoslab.com)
│   │   ├── public/brand/        # Official HODOS LAB logo & emblem assets
│   │   └── src/
│   │       ├── app/             # Next.js App Router pages (9 public routes)
│   │       ├── components/      # Reusable UI components & brand motifs
│   │       ├── config/          # Centralized site metadata, nav & contact config
│   │       ├── data/            # Temporary mock fixtures (Phase 1 frontend only)
│   │       └── lib/             # Data access & service abstraction layer
│   └── admin/                   # Admin Platform (admin.hodoslab.com) — Phase 2/3
├── packages/
│   └── shared/                  # Single source of truth for domain types & contracts
│       └── src/types.ts         # Shared entities (Project, Workshop, News, etc.)
├── docs/
│   └── codex/                   # Original 11 technical specification documents
├── ARCHITECTURE.md              # This file — system architecture & design blueprint
├── AGENTIC_GEMINI.md            # Live development log, progress tracker & roadmap
├── .env.example                 # Environment variable contract (never commit secrets)
├── package.json                 # Root workspace scripts
└── pnpm-workspace.yaml          # pnpm monorepo workspace definition
```

---

## 3. Clean Separation of Concerns (Frontend → Backend Readiness)

To keep the frontend cleanly decoupled from the backend during Phase 1 (UI/UX design):

1. **UI Pages (`apps/public/src/app/**/page.tsx`)**
   - Render layout, sections, and interactive UI controls only.
   - **Never** import raw mock arrays directly or contain database/SQL logic.
   - Always fetch data through **`src/lib/contentService.ts`**.
2. **Data Service Layer (`apps/public/src/lib/contentService.ts`)**
   - Exposes typed functions (`getPublicWorkshops`, `getPublicProjects`, `getPublicAchievements`, `getPublicMembers`, `getPublicNews`, `getVisiblePartnerLogos`, `submitJoinApplication`, `submitContactMessage`).
   - Enforces public visibility rules (`status !== "draft"`).
   - **Phase 1 (Current):** Reads from local fixtures in `src/data/mockContent.ts`.
   - **Phase 3 (Backend Integration):** Swaps implementation to call `/api/v1/public/*` or server-side Supabase queries without changing any UI page components.
3. **Shared Contracts (`packages/shared/src/types.ts`)**
   - Every content entity, publishing state (`draft` | `coming_soon` | `published`), and filter enum (`Software` | `AI` | `Other`) is defined once and shared by both apps.
4. **Site Configuration (`apps/public/src/config/site.ts`)**
   - Centralizes brand metadata, navigation links, social URLs, and contact channels so nothing is hardcoded across multiple files.

---

## 4. Publishing & Visibility Contract

| Status | Public Website (`apps/public`) | Admin Platform (`apps/admin`) |
|---|---|---|
| `draft` | **Hidden** (never returned by public service/API) | Visible, editable, admin-only preview |
| `coming_soon` | **Visible** with a `"Coming Soon"` badge | Visible & editable |
| `published` | **Visible** normally | Visible & editable |

---

## 5. Explicit Scope Boundaries (Never Add)

Per [`docs/codex/09_CODEX_IMPLEMENTATION_RULES.md`](./docs/codex/09_CODEX_IMPLEMENTATION_RULES.md):
- No student/member login, accounts, or member dashboard/portal.
- No workshop registration flow.
- No mentors page or mentor accounts.
- No standalone Partners directory page (Partner Logo Bar is Home page only).
- No second/test database, staging database, or load-testing suite.
- No NestJS or Cloudflare R2.
- No category filters on the News page (all news displayed directly).
