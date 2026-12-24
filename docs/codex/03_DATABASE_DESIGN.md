# 03 — Database Design

## Platform
Supabase PostgreSQL, one database. Supabase Storage for files. Use migrations.

## Schema status
The planning record and wireframe do not establish every page-specific field. The shared tables below are a baseline, not proof that every field is approved. Before finalizing detailed fields for Workshops, Projects, Achievements, Members and News, inspect the final approved UI. Do not invent page-specific fields.

## Proposed core tables

### `admin_users`
Only if admin identity metadata is stored locally. If Supabase Auth is used, avoid duplicating password storage.
- `id uuid primary key`
- `email text unique`
- `created_at timestamptz`
- `updated_at timestamptz`

Exactly one administrator. Never store plaintext passwords.

### `content_items`
Shared content baseline:
- `id uuid primary key`
- `content_type text` — allowlisted types only
- `title text`
- `slug text` — unique where applicable
- `summary text`
- `body text`
- `status text` — draft / coming_soon / published
- `is_featured boolean`
- `display_order integer`
- `scheduled_at timestamptz null`
- `published_at timestamptz null`
- `created_at timestamptz`
- `updated_at timestamptz`

Not every content type necessarily uses every shared field. Add detail tables/columns only after reviewing approved UI fields. Do not use arbitrary unvalidated JSON as a shortcut.

### `media_assets`
- `id uuid primary key`
- `storage_path text`
- `original_filename text`
- `mime_type text`
- `size_bytes bigint`
- `alt_text text null`
- `created_at timestamptz`

### `content_media`
- `id uuid primary key`
- `content_item_id uuid references content_items`
- `media_asset_id uuid references media_assets`
- `is_cover boolean`
- `display_order integer`
- `created_at timestamptz`

Enforce at most one cover per content item.

### `join_applications`
Proposed field mapping; confirm with final Join Us UI:
- `id uuid primary key`
- `full_name text`
- `university_email text`
- `faculty_programme text`
- `year_of_study text`
- `motivation text`
- `areas_of_interest text or text[]` (confirm UI control)
- `status text` (review workflow to be confirmed)
- `created_at timestamptz`

### `contact_messages`
Based on wireframe:
- `id uuid primary key`
- `name text`
- `email text`
- `message text`
- `created_at timestamptz`
- `is_read boolean` (proposed admin convenience field)

### `partner_logos`
Home Partner Logo Bar only:
- `id uuid primary key`
- `name text`
- `media_asset_id uuid references media_assets`
- `destination_url text null` (confirm UI)
- `display_order integer`
- `is_visible boolean`
- `created_at timestamptz`
- `updated_at timestamptz`

This is not a partner directory or partner-account system.

## Relationships

```mermaid
erDiagram
  CONTENT_ITEMS ||--o{ CONTENT_MEDIA : has
  MEDIA_ASSETS ||--o{ CONTENT_MEDIA : referenced_by
  MEDIA_ASSETS ||--o{ PARTNER_LOGOS : used_by
```

## Constraints and indexes
- Unique slug where present.
- Check allowed status values.
- Index `(content_type, status)`, `scheduled_at`, `published_at`.
- Index content media by `(content_item_id, display_order)`.
- Partial unique index for one cover per content item.
- Index form submissions by `created_at`.
- Validate MIME type and file size.

## Storage policies
Publicly displayed images may be served from a public-read bucket if all objects in it are intended for public display. Upload/delete must be admin-only. Any future private attachments must use private storage.

## Migration order
1. Create confirmed shared tables.
2. Review final page designs and lock detail fields.
3. Add page-specific fields/tables in migrations.
4. Add constraints, indexes and Storage policies.
5. Create the single admin identity through a secure setup flow.
