# Task 04 — Our Work Page Admin Controls (`/our-work`)

**Public Component Target:** `apps/public/src/app/our-work/page.tsx`

---

## 1. Achievements (`achievements`)
- **CRUD Actions:** Add · Edit · Delete · Reorder (`display_order`).
- **Fields & Validation:**
  - `title` (required).
  - `badge_label` (e.g. `Award`, `Partnership`, `Showcase`).
  - `date_label` (e.g. `Dec 2026`).
  - `summary` — required, **strict max `140` chars** + live counter.
  - `external_url` — validated URL (for **`VIEW LINK`** button).
  - `gallery_urls[]` — Portrait **`3:4`** (`900×1200px` min, `JPG`/`WebP`, max `2 MB`, bucket: `achievements`).
  - `status`: `draft` | `coming_soon` | `published`.
  - **`is_major` (boolean toggle):** When `true`, renders the achievement card with the **HODOS warm gold accent theme** (`#F2CB7C` / `#D88A4B` paired with `#4B0118`).
- Public pagination arrows automatically appear when total visible achievements `> 4`.

## 2. Projects (`projects` + `project_builders`)
- **Unlimited Projects Rule:** Admin can add an **unlimited** number of projects on `/our-work` (public pagination arrows handle every page of 3 automatically). The **exact `4`** rule applies **only** to the Home page `Featured Projects` slider (`is_featured`).
- **Fields & Strict Character Limits (+ live counters):**
  - `title`, `category`, `status` (`draft` | `coming_soon` | `published`), `is_featured`, `display_order`.
  - `summary`: **max `140` chars**.
  - `intro` (`Introduction`): **max `320` chars**.
  - `problem` (`Problem`): **max `260` chars**.
  - `solution` (`Solution`): **max `260` chars**.
  - `github_url` (project repo, optional).
  - `live_url` (project site, optional).
  - `gallery_urls[]` — Landscape **`4:3`** (`1200×900px` min, `JPG`/`WebP`, max `2 MB`, bucket: `projects`; index `0` is card cover, rest appear in modal carousel).
- **Project Team (`project_builders`):**
  - Attach builders per project: `name`, `role`, `avatar_url`, optional `linkedin_url`, optional `portfolio_url` (no bio/description shown).

## 3. Editable `START A PROJECT` Button Link (`site_settings.our_work_cta_url`)
- Single URL input controlling where the **`START A PROJECT`** prefooter button redirects (internal route or external URL).
