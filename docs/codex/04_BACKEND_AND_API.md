# 04 — Backend and API

## Technology
Next.js Route Handlers + server-side TypeScript. No NestJS. Initial API hosting is within the Admin Next.js application; no separate API subdomain is approved.

## Conventions
- Base path: `/api/v1`.
- JSON unless a signed upload flow is used.
- Validate all requests server-side (e.g. Zod).
- Use consistent HTTP status codes.
- Never trust client-supplied identity, permissions, status or storage path.
- Public responses contain public-safe fields only.
- Do not leak stack traces or database errors.

Example error:

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "The submitted data is invalid.",
    "details": []
  }
}
```

## Public endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/public/pages/:slug` | Read public page content |
| GET | `/api/v1/public/content/:type` | List eligible items |
| GET | `/api/v1/public/content/:type/:slug` | Read one eligible item |
| GET | `/api/v1/public/partner-logos` | Read visible Home logo bar items |
| POST | `/api/v1/public/join-applications` | Submit Join Us form |
| POST | `/api/v1/public/contact-messages` | Submit Contact Us form |

Exact content payloads depend on the approved UI schema.

## Admin authentication endpoints

| Method | Endpoint | Purpose | Access |
|---|---|---|---|
| POST | `/api/v1/admin/auth/login` | Authenticate admin | Public, rate-limited |
| POST | `/api/v1/admin/auth/logout` | End session | Admin |
| GET | `/api/v1/admin/auth/session` | Current session | Admin |

Use one auth system only.

## Admin content endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/v1/admin/content/:type` | List content including drafts |
| POST | `/api/v1/admin/content/:type` | Create |
| GET | `/api/v1/admin/content/:type/:id` | Read one |
| PATCH | `/api/v1/admin/content/:type/:id` | Update |
| DELETE | `/api/v1/admin/content/:type/:id` | Delete |
| POST | `/api/v1/admin/content/:type/:id/publish` | Publish now |
| POST | `/api/v1/admin/content/:type/:id/schedule` | Schedule |
| POST | `/api/v1/admin/content/:type/:id/unpublish` | Unpublish |

`:type` must be a server-side allowlist, never a raw database table name.

## Media endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/v1/admin/media/upload` | Upload to Supabase Storage |
| GET | `/api/v1/admin/media` | List media |
| PATCH | `/api/v1/admin/media/:id` | Update metadata/association |
| DELETE | `/api/v1/admin/media/:id` | Delete safely |
| PUT | `/api/v1/admin/content/:id/media` | Set order and cover |

The upload can be server-proxied or use short-lived signed upload URLs. Validate files and verify admin authorization. Never expose service-role credentials.

## Form review endpoints

- `GET /api/v1/admin/join-applications`
- `GET /api/v1/admin/join-applications/:id`
- `PATCH /api/v1/admin/join-applications/:id`
- `DELETE /api/v1/admin/join-applications/:id`
- `GET /api/v1/admin/contact-messages`
- `GET /api/v1/admin/contact-messages/:id`
- `PATCH /api/v1/admin/contact-messages/:id`
- `DELETE /api/v1/admin/contact-messages/:id`

Only implement review status/read-state fields if the approved admin UI includes them.

## Partner Logo Bar endpoints
- `GET /api/v1/admin/partner-logos`
- `POST /api/v1/admin/partner-logos`
- `PATCH /api/v1/admin/partner-logos/:id`
- `DELETE /api/v1/admin/partner-logos/:id`

## API behavior
- Validate field types, required values and lengths.
- Normalize slugs and prevent duplicates.
- Public reads exclude drafts and future scheduled content.
- Coming Soon items may be public with their status.
- Paginate admin lists.
- Rate-limit login and public forms.
- Use transactions for multi-record changes.
- Revalidate affected public pages/tags after mutations.
- Scheduled publishing must update status and trigger cache revalidation.

Generate OpenAPI 3.1 after payload schemas are finalized. Avoid maintaining duplicate contracts.
