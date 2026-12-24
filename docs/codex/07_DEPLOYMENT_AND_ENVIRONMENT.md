# 07 — Deployment and Environment

## Hosting and services
- Vercel hosts both Next.js applications.
- Supabase provides PostgreSQL and Storage.
- No Cloudflare R2.

## Domains
- `hodoslab.com` — Public Website.
- `admin.hodoslab.com` — Admin Platform.
No separate API subdomain is approved. Initial proposal: API Route Handlers live in the Admin Next.js app.

## GitHub
A monorepo is a practical proposal; repository structure can be selected during setup. Connect each Vercel project to the correct app/root directory and configure build settings.

## Environment variables

Example categories (exact names depend on selected Supabase client and ORM):

### Public app
```env
NEXT_PUBLIC_SITE_URL=https://hodoslab.com
NEXT_PUBLIC_API_BASE_URL=https://admin.hodoslab.com
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

### Admin app
```env
NEXT_PUBLIC_ADMIN_URL=https://admin.hodoslab.com
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
DATABASE_URL=
DIRECT_URL=
```

Only include database URLs if the selected data access/ORM needs them. Service-role credentials must remain server-only.

## ORM decision
Prisma was considered earlier, but verify its current Supabase/Vercel compatibility and connection mode before adopting it. Choose one data-access approach; do not maintain competing layers.

## Supabase setup
- Create one Supabase project.
- Apply schema migrations.
- Configure one admin identity and disable public sign-up.
- Create Storage bucket(s) and policies.
- Enable/review RLS on exposed tables.
- Keep service-role access server-only.

## Vercel setup
- Configure each Next.js app.
- Set root/build settings.
- Add environment variables.
- Add and verify custom domains.
- Verify HTTPS and deployment logs.

## Caching and scheduled jobs
Configure cache revalidation after content changes. Configure and test scheduled publishing using a mechanism supported by the current Vercel plan. Ask before adding a separate paid/external service.

## Launch checklist
- [ ] Public and admin domains resolve correctly.
- [ ] HTTPS active.
- [ ] Supabase DB and Storage connected.
- [ ] Admin login works; public sign-up disabled.
- [ ] Public APIs expose only eligible content.
- [ ] Upload and image rendering work.
- [ ] Scheduled publishing trigger configured and tested.
- [ ] Secrets are server-side only.
