# Task 05 — Get Involved Page Admin Controls (`/get-involved`)

**Public Component Targets:** `apps/public/src/app/get-involved/page.tsx`, `Footer.tsx`

---

## 1. Join Us Applications (`join_applications`)
- **Public API Endpoint:** `POST /api/v1/public/join-applications` (validate payload with Zod before insert).
- **Fields:**
  - `full_name`, `university_email`, `faculty_programme`, `year_of_study`
  - `areas_of_interest[]` (must preserve custom **`"Other: <text>"`** values)
  - `motivation`
  - `review_status`: `new` | `reviewed` | `accepted` | `rejected`
  - `created_at`
- **Admin Actions:** Search · Filter by status · Change `review_status` · Delete · **Export CSV**.

## 2. Contact & Partnership Messages (`contact_messages`)
- **Public API Endpoint:** `POST /api/v1/public/contact-messages` (validate payload with Zod before insert).
- **Fields:** `name`, `email`, `message`, `is_read`, `created_at`.
- **Admin Actions:** Mark read/unread · Reply via `mailto:` · Delete.

## 3. Direct Channels (`site_settings`)
- Editable official **Email**, **Instagram handle & URL**, **LinkedIn URL**, and **YouTube URL**.
- Changes sync automatically across both `/get-involved` (`Direct Channels`) and the global `Footer`.
