# 06 — Media Management and Publishing

## Storage
Use Supabase Storage. Cloudflare R2 is cancelled.

Admin must be able to upload multiple images, choose a cover, replace an image and delete an image. Reordering is supported where the UI provides ordering.

## Upload workflow
1. Admin selects files.
2. Authenticated upload request reaches backend.
3. Backend verifies admin session.
4. Backend validates type, size and metadata.
5. Backend generates safe object path.
6. Upload file to Supabase Storage.
7. Save metadata in `media_assets`.
8. Link via `content_media`.
9. Admin selects one cover image.

## Replace
- Upload replacement first.
- Update association.
- Verify new object.
- Delete old object only after successful database update.
- Avoid leaving required cover references broken.

## Delete
- Check references.
- Prevent deletion while still required or remove references transactionally.
- Delete storage object and metadata consistently.
- Handle partial failures visibly.

## Publishing states

| Status | Public visibility |
|---|---|
| `draft` | Hidden |
| `coming_soon` | Visible with Coming Soon label |
| `published` | Visible normally |

## Immediate publish
Validate content → set `published` → set `published_at` → clear `scheduled_at` → revalidate affected public cache.

## Scheduled publish
Admin chooses future time → backend validates and saves it → item stays unpublished until due → scheduled server-side trigger publishes it → cache is revalidated.

Verify current Vercel scheduling support/limits before launch. Do not claim scheduled publishing is working until the trigger is configured and tested.

## Preview
Draft preview is admin-protected. Draft data must not leak through public endpoints.

## Partner Logo Bar
Admin can add, replace, reorder, show/hide and delete logos for the Home page bar only. Do not create a standalone partner directory.
