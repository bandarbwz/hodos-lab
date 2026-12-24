# HODOS LAB — Technical Documentation
Version 1.1 | 24 December 2026

## Reading order
1. 01_PROJECT_SCOPE_AND_REQUIREMENTS.md
2. 02_SYSTEM_ARCHITECTURE.md
3. 03_DATABASE_DESIGN.md
4. 04_BACKEND_AND_API.md
5. 05_AUTHENTICATION_AND_SECURITY.md
6. 06_MEDIA_AND_PUBLISHING.md
7. 07_DEPLOYMENT_AND_ENVIRONMENT.md
8. 08_MANUAL_TEST_PLAN.md
9. 09_CODEX_IMPLEMENTATION_RULES.md
10. IMPLEMENTATION_QUESTIONS.md

## Confirmed stack
- Next.js, React and TypeScript for Public Website and Admin Platform.
- Backend through Next.js Route Handlers and server-side code; no NestJS.
- Supabase PostgreSQL (one database).
- Supabase Storage (Cloudflare R2 cancelled).
- Vercel hosting.
- English only.
- One administrator account.
- Public and admin applications are separate.

## Planned domains
- `hodoslab.com` — Public Website.
- `admin.hodoslab.com` — Admin Platform.

An API subdomain has not been approved. Initial proposal: serve Route Handlers from the Admin Next.js app.

## Important
This package separates confirmed decisions from proposals and unresolved design details. The wireframe does not define every database field. Codex must not invent page-specific fields; check the final approved UI designs first. Join Us fields are proposed, not yet confirmed as final.
