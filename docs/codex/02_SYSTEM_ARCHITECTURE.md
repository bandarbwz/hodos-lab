# 02 — System Architecture

## Overview
Two separate Next.js applications share one backend/data layer:
- Public Website: Next.js app for visitors.
- Admin Platform: Next.js app for the single administrator. Its server-side layer initially hosts protected Route Handlers and backend operations.
- Supabase PostgreSQL: one project database.
- Supabase Storage: images and files.
- Vercel: hosting for both apps.

Do not introduce NestJS, Cloudflare R2 or another database.

## Logical architecture

```mermaid
flowchart TB
  Visitor[Public Visitor] --> Public[Public Next.js App]
  AdminUser[Single Administrator] --> Admin[Admin Next.js App]
  Public -->|Read public content and submit forms| API[Next.js Route Handlers]
  Admin -->|Authenticated management requests| API
  API --> DB[(Supabase PostgreSQL)]
  API --> Storage[(Supabase Storage)]
  Public -->|Render public media| Storage
  Vercel[Vercel] -. hosts .-> Public
  Vercel -. hosts .-> Admin
```

## Responsibilities
### Public app
- Render the nine public pages.
- Read only content eligible for public display.
- Submit Join Us and Contact Us forms.
- Never expose service-role keys or admin secrets.

### Admin app / backend
- Authenticate the single administrator.
- Provide admin UI and protected API routes.
- Validate all requests server-side.
- Perform database and Storage operations.
- Revalidate public cache after content changes.

## Request flows
### Public read
Visitor → Public app → public API → database → public-safe response → render.

### Admin mutation
Admin login → secure session → admin request → server-side authorization and validation → database/storage update → cache revalidation.

### Forms
Visitor submits form → server validates and rate-limits → submission saved → admin reviews it.

## Repository proposal
A monorepo is a practical proposal, not a confirmed repository decision:

```text
hodos-lab/
  apps/
    public/
    admin/
  packages/
    shared/
  docs/
  package.json
```

Keep shared types/validation in one package. Avoid duplicating API contracts.

## Data access and caching
- Database access stays server-side.
- Never expose database credentials to browser bundles.
- Use committed migrations and database constraints.
- Public endpoints exclude drafts and scheduled items not yet due.
- Revalidate affected public paths/tags after mutations.
- Scheduled publishing needs a configured scheduled trigger; verify current Vercel plan limits before launch.
