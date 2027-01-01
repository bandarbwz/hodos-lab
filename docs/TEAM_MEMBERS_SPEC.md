# HODOS LAB — Team Member Card System Spec

This specification defines the data contract, image guidelines, and visual rules for the **Team Carousel** (`#our-members`) on `/about` so the upcoming **Admin Platform (`apps/admin`)** and **Supabase backend** can manage team members, photos, and links cleanly without breaking the card design.

## 1. Data Contract (`packages/shared/src/types.ts`)

Every team member conforms to `MemberItem`:

```ts
export type MemberDepartment = "Core Team" | "Technical" | "Creative" | "Operations";

export interface MemberItem {
  id: string;
  name: string;                  // Required — Display name (e.g., "Bandar Khaled")
  role: string;                  // Required — Short role/title shown ABOVE the name (e.g., "President")
  department: MemberDepartment;  // Required — Controls which tab shows the member
  bio: string;                   // Stored for future profile views (not rendered on card)
  avatarUrl?: string;            // Full-bleed card portrait URL (Supabase Storage or /images/members/...)
  githubUrl?: string;            // Optional — GitHub profile URL
  linkedinUrl?: string;          // Optional — LinkedIn profile URL
  portfolioUrl?: string;         // Optional — Personal portfolio / website URL
  isFeatured?: boolean;          // Optional — Highlight flag
}
```

## 2. Tab Mapping Rules (`TeamCarouselSection.tsx`)

The filter bar below the cards displays 3 tabs in this exact order:

| Tab Label | Included `department` Values |
| :--- | :--- |
| **`Founders`** | `Core Team` |
| **`Exec Team`** | `Technical`, `Creative`, `Operations` |
| **`Members`** | All departments (full roster) |

## 3. Photo & Asset Rules (Required for Admin Uploads)

- **Admin Form Notes (Shown at the top before adding a member):**
  - **Formal Portrait & Background:** Use a **formal, professional photo** with a **clean, formal background**.
  - **Name Format:** Enter **First Name & Last Name only** (2 words max, e.g., `Bandar Khaled`).
  - **Optional Links:** `GitHub`, `LinkedIn`, and `Portfolio` are **optional** — leave blank if unavailable.
  - **Text Bounds & Center Alignment:** Keep `name` and `role` concise so text **never overflows outside the card or breaks center alignment** (live preview + strict character counter recommended: `name` ≤ `24` chars, `role` ≤ `22` chars).
- **Aspect Ratio:** Portrait **`3:4`** (ideal to match card `316 × 438px`) or square **`1:1`**.
- **Minimum Resolution:** `800 × 1000px` (or `1000 × 1000px` for square).
- **Formats:** `JPG` or `WebP` (`< 2 MB` recommended).
- **Framing:** Rendered with `object-cover object-top` so faces and heads are never cropped.
- **Storage Path (temporary seed):** `apps/public/public/images/members/<slug>.jpg` (to be replaced by Supabase Storage public URLs in Phase 3).
- **Example:** `apps/public/public/images/members/bandar-khaled.jpg`.

## 4. Visual Card Design Rules (Applies to Every Card)

1. **Always Full-Bleed Portrait:**
   - When `avatarUrl` is set, the photo fills **100% of the rounded card** (`absolute inset-0 size-full object-cover object-top`), visible at rest with no obstruction.
   - Base card background switches to `#4B0118` whenever `avatarUrl` is present to prevent anti-aliased white/ivory fringes on rounded corners.
2. **Crisp Rounded Corners (Anti-Fringe Fix):**
   - Every card enforces `overflow-hidden rounded-[1.35rem] ring-1 ring-inset ring-[#FEE7D1]/16 [clip-path:inset(0_round_1.35rem)] [transform:translateZ(0)]`.
3. **Minimalist Content Only:**
   - Show **only**:
     1. `role` (uppercase small eyebrow label, above name)
     2. `name` (bold display heading)
     3. 3 circular icon buttons: **GitHub**, **LinkedIn**, **Portfolio**
   - Do **not** render department pills, bios, or index numbers (`01`) on the card face.
4. **HODOS Brand Palette (Matches Home Hero):**
   - Section background: `#4B0118` + `<HeroTriangleGrid interactive={false} />`
   - Photo scrim: `bg-gradient-to-t from-[#4B0118]/90 via-[#4B0118]/22 to-transparent`
   - Photo card text & icons: `#FEE7D1` (Warm Ivory)
   - No-photo fallback cards alternate: `#F5F0E7`, `#D56630`, `#A2432D`
5. **Interaction & Motion:**
   - **Rest:** Photo is sharp and clear; no triangle overlay over photos.
   - **Hover / Click:** Card gently lifts (`y: -10px`, `scale: 1.015`, soft shadow), neighboring cards gently part sideways (`±12px`), and the **equilateral HODOS triangle mosaic** sweeps smoothly **over** the photo (`preserveAspectRatio="xMidYMid slice"`, `shapeRendering="geometricPrecision"`, `vectorEffect="non-scaling-stroke"`).
   - **Tab Switch:** Calm directional horizontal glide (`duration: 0.62s`, `ease: [0.22, 1, 0.36, 1]`).

## 5. Key Files

- Types: `packages/shared/src/types.ts`
- Seed data: `apps/public/src/data/mockContent.ts`
- Component: `apps/public/src/components/sections/about/TeamCarouselSection.tsx`
- Member images: `apps/public/public/images/members/`
