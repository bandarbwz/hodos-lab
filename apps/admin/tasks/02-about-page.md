# Task 02 — About Page Admin Controls (`/about`)

**Public Component Targets:** `TeamCarouselSection.tsx`, `AboutPrefooterSection.tsx`  
**Full Card Spec:** [`../../../docs/TEAM_MEMBERS_SPEC.md`](../../../docs/TEAM_MEMBERS_SPEC.md)  
**Static Sections:** `About / Identity / Vision / Mission` showcase tabs.

---

## 1. Team Members (`members`)
- **CRUD Actions:** Add · Edit · Delete · Reorder (`display_order`).
- **Mandatory Admin Form Notes (Display prominently at top before upload):**
  1. *"Use a **formal, professional photo** with a **clean, formal background**."*
  2. *"Enter **First Name and Last Name only** (2 words max, e.g. `Bandar Khaled`)."*
  3. *"`GitHub`, `LinkedIn`, and `Portfolio` links are **optional**."*
  4. *"Keep `name` and `role` short so text stays centered and never overflows the card."*
- **Fields & Validation:**
  - `name` — required, **max `2` words**, **max `24` chars** + live counter.
  - `role` — required, **max `22` chars** + live counter.
  - `category` — `Founders` | `Exec Team` | `Members`.
  - `avatar_url` — Portrait **`3:4`** (or square `1:1`), min `800×1000px`, `JPG`/`WebP`, max `2 MB` (bucket: `members`).
  - `github_url`, `linkedin_url`, `portfolio_url` — **all optional** (validate URL if non-empty).
- Include a **live member card preview** using `object-cover object-top` to verify text centering and framing before save.

## 2. Editable `JOIN US` Button Link (`site_settings.about_join_us_url`)
- Single URL input controlling where the **`JOIN US`** prefooter button redirects (accepts internal paths like `/get-involved` or any external `https://...` URL).
