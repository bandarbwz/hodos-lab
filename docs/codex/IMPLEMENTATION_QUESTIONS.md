# Implementation Questions / Unresolved Details

Only items not confirmed by the available planning record are listed here.

1. **Page-specific fields:** inspect approved UI designs for Workshops, Projects, Achievements, Members, News, About and editable Home sections.
2. **Join Us fields:** six suggested fields are documented, but confirm them against final UI before locking the migration.
3. **Admin auth:** preferred Supabase Auth for one administrator; confirm during implementation and use only one auth system.
4. **ORM/data access:** Prisma was considered; verify current Supabase/Vercel compatibility before adoption.
5. **Scheduled publishing:** verify Vercel-supported trigger and plan limits; configure and test it.
6. **API origin:** initial proposal is Route Handlers in the Admin Next.js app; no separate API domain is approved.
7. **Repository structure:** monorepo is proposed, not a previously locked decision.
