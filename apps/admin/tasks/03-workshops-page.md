# Task 03 — Workshops Page Admin Controls (`/workshops`)

**Public Component Target:** `apps/public/src/app/workshops/page.tsx`

---

## 1. Workshops (`workshops`)
- **CRUD Actions:** Add · Edit · Delete · Reorder (`display_order`).
- **Fields & Validation:**
  - `title` (required, recommended max `64` chars).
  - `summary` (required, concise description shown when card morphs open).
  - `timing`: `upcoming` | `previous` (drives `All / Upcoming / Previous` filter tabs automatically).
  - `status`: `draft` | `coming_soon` | `published` (`draft` never returned to public site).
  - `date_label` (e.g. `18 Jan 2027`).
  - `duration_label` (e.g. `3 hrs`).
  - `track_label` (e.g. `Applied AI`).
  - `registration_url` (optional, validated URL for the card action button).
  - `gallery_urls[]` (multi-image array; index `0` is the cover photo, remaining populate the card carousel).

## 2. Image Dimension Rules (Required Notice in Admin Form)
- **Aspect Ratio:** **Landscape `4:3` or `5:4`** (matches the `388×320px` card frame cleanly without cropping).
- **Resolution:** Recommended **`1200×900px`** (minimum `960×720px`).
- **Format & Size:** `JPG` or `WebP`, max `2 MB` (auto-compressed to `WebP`, bucket: `workshops`).
