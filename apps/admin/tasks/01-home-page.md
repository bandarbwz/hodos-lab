# Task 01 — Home Page Admin Controls (`/`)

**Public Component Targets:** `OurPartnersSection.tsx`, `FeaturedProjectsSection.tsx`, `LatestNewsSection.tsx`  
**Static Sections (Do Not Build Admin Forms For):** `Hero`, `Who We Are`, `What We Offer`, `From Learning to Building`.

---

## 1. Partners & Collaborators (`partner_logos`)
- **CRUD Actions:** Add · Edit · Delete · Reorder (`display_order`) · Show/Hide (`is_visible`).
- **Status Toggle:** `coming_soon` | `published`.
- **When `coming_soon` is selected:**
  - Show a **clear upload notice**: *"Upload the company logo on a WHITE or TRANSPARENT background."*
  - Render a **live preview** matching the public site card (faint logo behind `COMING SOON`).
  - Hide description/website fields; **no** company info is shown to visitors on click.
- **When `published` is selected:**
  - Upload logo (same white/transparent background notice) + live preview.
  - `name` (required).
  - `description` (required, **strict max `180` chars** + live character counter).
  - `website_url` (validated `http/https` URL).

## 2. Featured Projects (`projects.is_featured`)
- **Hard Validation Rule:** **EXACTLY `4` projects (`=== 4`)** must be selected — **no fewer and no more**.
  - Block saving in both UI and server API if `count !== 4`.
- Admin can reorder the 4 selected projects (`display_order`).
- Preview each selected project in the `ReadingMorphCard` layout.

## 3. Latest News (`news`)
- **CRUD Actions:** Add · Edit · Delete · Reorder (`display_order`).
- **Fields:**
  - `image_url` — Portrait **`3:4`** (`900×1200px` min, `JPG`/`WebP`, max `2 MB`, uploaded to `news` bucket).
  - `title` (required, recommended max `72` chars so cards never overflow).
  - `date_label` (e.g. `20 Dec 2026`).
  - `status`: `draft` | `coming_soon` | `published`.
  - `external_url` (validated URL — wired directly to the **`◆ MORE →`** button at the bottom-right of each card).
- Render a **live portrait card preview** before saving.
