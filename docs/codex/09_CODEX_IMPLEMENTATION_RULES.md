# 09 — Codex Implementation Rules

This is the implementation contract for Codex.

## Read first
Read every document in this folder before coding. Treat confirmed decisions as binding.

## Fixed architecture
- Next.js + React + TypeScript for Public Website and Admin Platform.
- Backend through Next.js Route Handlers and server-side code.
- Supabase PostgreSQL, one database.
- Supabase Storage.
- Vercel.
- One admin account.
- English only.
- No NestJS, Cloudflare R2 or separate backend framework.

## Never add
- Student/member accounts, login or dashboard.
- Workshop registration.
- Mentors page/accounts.
- Standalone Partners page/accounts.
- Member/user management.
- Second/test database.
- Load-testing suite or 500 virtual users.

## Do not invent fields
The wireframe is a layout reference, not a complete data dictionary. Inspect final approved UI designs before implementing detailed fields/forms for Workshops, Projects, Achievements, Members, News, About and Home editable sections.

If exact fields are unavailable:
1. Implement only confirmed shared fields and workflows.
2. Record missing details in `IMPLEMENTATION_QUESTIONS.md`.
3. Do not silently invent fields or claim they were approved.

Join Us fields are proposed and require checking against final UI.

## Build phases
1. Repository and Next.js setup.
2. Shared types, linting and environment validation.
3. Supabase migrations and Storage setup.
4. Admin authentication and protected routes.
5. Content CRUD and publishing logic.
6. Media upload/replace/delete.
7. Admin screens.
8. Public APIs and website integration.
9. Join Us and Contact Us submissions.
10. Basic manual checks and Vercel deployment.

## Engineering rules
- TypeScript strict mode.
- Server-side validation for all writes.
- Centralized data-access layer and API error handling.
- No secrets in client code.
- No service-role key in `NEXT_PUBLIC_*`.
- Use migrations and constraints.
- Handle partial media/database failures.
- Revalidate caches after mutations and scheduled publishing.
- Accessible, responsive UI.
- Avoid over-engineering.

## Ask before
- Adding a third deployed app or new paid/external service.
- Adding another database or staging environment.
- Changing the two-domain structure.
- Adding excluded account features.
- Changing storage provider.
- Finalizing unapproved page-specific fields.

## Phase completion report
Report implementation, changed files, migrations, required environment variables, checks performed and remaining gaps. Do not claim unverified features are complete.
