# 05 — Authentication and Security

## Identity
- Exactly one administrator.
- No public sign-up.
- No student/member accounts or dashboards.
- Public visitors may submit the two public forms without logging in.

## Admin authentication
Preferred approach: Supabase Auth for the single admin, integrated with Next.js server-side session handling. Use one authentication system only. If another approach is selected, document why; never store plaintext passwords.

Requirements:
- Provision the admin through a controlled setup process.
- Disable public sign-up.
- Secure HttpOnly, SameSite cookies where applicable.
- Rate-limit login attempts.
- Revoke sessions on logout/password change.
- Keep recovery controlled by the project owner.

## Authorization
Every admin Route Handler must verify the admin session server-side. Hiding UI controls is not authorization.

Public users may read eligible public content and submit Join Us / Contact Us forms.

Only the admin may manage content, publishing, media, logo bar items, submissions and settings.

## Secrets
- Supabase service-role key is server-only.
- Never use `NEXT_PUBLIC_` for secrets.
- Do not commit `.env` files.
- Commit `.env.example` with placeholders only.

## Input and file security
- Server-side schema validation.
- Sanitize user-submitted text; do not render unsafe HTML.
- Validate email and impose field length limits.
- Apply CSRF protection appropriate to the session design.
- Restrict CORS to required origins.
- Rate-limit forms and login; add spam protection.
- Validate file size, MIME type and extension server-side.
- Generate storage paths server-side.
- Prevent path traversal and unauthorized object deletion.

## Personal data
Join Us and Contact Us submissions contain personal information. Restrict access to the admin and establish a retention/deletion policy before launch.

## Checklist
- [ ] Public sign-up disabled.
- [ ] One admin identity only.
- [ ] Every admin API verifies session.
- [ ] Service-role key never reaches browser.
- [ ] RLS and Storage policies reviewed.
- [ ] Public users cannot read private submissions.
- [ ] Public users cannot mutate managed content.
- [ ] Forms rate-limited and validated.
- [ ] Uploads admin-restricted and validated.
- [ ] No secrets in Git or production responses.
