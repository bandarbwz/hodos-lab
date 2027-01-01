# Task 07 — Admin Login (Username-Only), Onboarding & Edit Log

**Important Security Handoff Note:**
- Starter invite username: **`admin`** (stored in server env as `ADMIN_INVITE_USERNAME`).
- Starter invite password: **Stored privately in Vercel / Supabase Secrets as `ADMIN_INVITE_PASSWORD`** (never hardcode or commit plaintext passwords to Git).
- **Action for Backend Developer:** Once you receive the starter invite password privately from Bandar and configure both env vars (`ADMIN_INVITE_USERNAME` & `ADMIN_INVITE_PASSWORD`), **confirm to Bandar that you have set them securely** so no secret ever needs to exist in docs or chat.

---

## 1. Username-Only Login (No Email Shown in UI)
- The Admin login screen displays **ONLY 2 fields:** `Username` + `Password`.
- Behind the scenes on the server, map `username` to an internal synthetic email for **Supabase Auth** (e.g., `${username.toLowerCase()}@admin.hodos.local`) so users never see or type an email address.
- **No public self-registration** outside the permanent invite key below.
- Apply **rate limiting** to the login endpoint to prevent brute-force attempts.

---

## 2. Permanent Invite Key → Mandatory First-Time Onboarding
The starter invite key (`ADMIN_INVITE_USERNAME` / `ADMIN_INVITE_PASSWORD`) stays permanently available for onboarding new committee members (with an `is_invite_enabled` switch in `site_settings` so the **`owner`** can pause/re-enable it anytime).

**Exact Flow:**
1. New member enters the starter **`Username` + `Password`**.
2. Server verifies against `ADMIN_INVITE_USERNAME` / `ADMIN_INVITE_PASSWORD` (and checks `is_invite_enabled = true`) and issues a **temporary onboarding session** — **blocked from accessing any dashboard route** until onboarding is finished.
3. Member is forced onto the **Create Your Account (`Onboarding`)** screen and must provide:
   - **New `username`** (unique, lowercase alphanumeric + `_`/`-`)
   - **New `password` + confirm password** (hashed by Supabase Auth)
   - **Profile photo** (`avatar_url`, auto-compressed to `WebP`, max `2 MB`, bucket: `members`)
   - **Major / Specialization** (`major`)
   - **Club Position / Role** (`club_position`, e.g., `President`, `Technical Lead`)
4. Server creates the personal account in Supabase Auth + row in `profiles` (default role: `editor`), records an `onboarding_complete` entry in `audit_logs`, and **immediately signs the user out**.
5. User must **log in again** using their **own new `username` + new `password`** to enter the dashboard.

---

## 3. Roles & Permissions (`profiles`)
- **`owner`:** Full CRUD, view `Edit Log`, toggle `is_invite_enabled`, manage/deactivate admin accounts.
- **`editor`:** Create/update/publish content across pages; **cannot** edit/delete `audit_logs`, change roles, or deactivate the `owner`.

---

## 4. Edit Log / Activity Log Page (`audit_logs`)
A dedicated **read-only** Admin page visible to **`owner`** showing every change across the entire platform.

- **Table Schema (`audit_logs`):**
  - `id` (uuid, PK)
  - `actor_id` (uuid, FK → `profiles.id`)
  - `actor_name` (text snapshot)
  - `actor_avatar_url` (text snapshot)
  - `actor_major` (text snapshot)
  - `actor_position` (text snapshot)
  - `action` (`create` | `update` | `delete` | `publish` | `onboarding_complete`)
  - `table_name` (e.g. `projects`, `members`, `workshops`, `news`, `partner_logos`)
  - `record_id` (text)
  - `record_label` (human-readable title, e.g. `SkillProof Portfolio Engine`)
  - `changes` (jsonb — compact before/after summary)
  - `created_at` (timestamptz, default `now()`)
- **UI Features:**
  - Display actor's **photo + name + club position + major**, action badge, page/item label, before/after diff summary, and exact date/time.
  - Filters: by **Member**, by **Page/Table**, by **Action**, and by **Date**.
- **Immutability (RLS):**
  - `INSERT` allowed strictly from server-side mutation handlers.
  - `SELECT` allowed **only** for `owner`.
  - `UPDATE` and `DELETE` **disabled for everyone**.
