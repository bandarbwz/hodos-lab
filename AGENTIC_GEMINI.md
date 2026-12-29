# AGENTIC GEMINI — Live Project Log & Roadmap

> **Purpose:** This file is maintained continuously throughout our collaboration on **HODOS LAB**. Every architectural decision, completed milestone, current task, and upcoming step is recorded here and pushed directly to GitHub so the repository always reflects the exact state of the project.

---

## Project Identity & Links
- **Project:** HODOS LAB (Public Website + Admin Platform)
- **Repository:** https://github.com/bandarbwz/hodos-lab (Public)
- **Local Workspace:** `/Users/bandarkhaled/.gemini/antigravity/scratch/hodos-lab`
- **Brand Palette:** Deep Burgundy `#500D24` · Warm Ivory `#F5F0E7` · Pale Cream `#FBF7EF` · Charcoal `#211D1C` · Copper Orange `#D88A4B`
- **Typography:** `Sora` (Headings) · `Manrope` (Body)
- **Design Reference:** https://bridgehub.my/ (architectural pacing & flow, adapted to HODOS LAB identity)

---

## Agreed Working Method (How We Build Together)

We build in strict, clean phases — **Frontend first → Admin Frontend → Backend & Database → Vercel Deployment**:

1. **Phase 1 — Public Website Frontend (`apps/public`) — Page by Page, Section by Section**
   - We redesign and refine the Public Website **one page at a time**, and inside each page **one section at a time**, getting approval on each section before moving on.
   - **Confirmed 5-Page Sitemap:**
     1. **Home (`/`)** — Standalone Landing Page (7 sections: Hero, Who We Are, What We Offer, From Learning to Building, Our Partners, Featured Projects, Latest News) — *no subpages or dropdowns*
     2. **About (`/about`)** — HODOS LAB Identity, Vision & Mission, Leadership / Team, Our Members
     3. **Workshops (`/workshops`)** — Upcoming Workshops, Previous Workshops, Training Activities, Workshop Details
     4. **Our Work (`/our-work`)** — Projects (`All / Software / AI / Other`), Achievements, Awards & Recognition, Success Stories
     5. **Get Involved (`/get-involved`)** — Join HODOS LAB, Membership Applications, Partnerships & Collaboration, Contact Information, Contact Form
2. **Phase 2 — Admin Platform Frontend (`apps/admin`)**
   - Separate Next.js app for the single administrator (Overview, Content CRUD, Media Manager, Partner Logo Bar, Submissions Review, Settings).
3. **Phase 3 — Backend & Database (Supabase + Next.js Route Handlers)**
   - Committed SQL migrations, RLS policies, Supabase Storage buckets, single-admin Supabase Auth, `/api/v1/*` Route Handlers, and swapping `contentService.ts` from mock data to live API/DB.
4. **Phase 4 — Manual QA & Vercel Deployment**
   - Deploy `hodoslab.com` (`apps/public`) and `admin.hodoslab.com` (`apps/admin`) on Vercel, configure environment variables, custom domains, and scheduled publishing.

---

## Confirmed Product Decisions (Locked)
- **Projects Filters:** Exactly `All`, `Software`, `AI`, `Other`.
- **Projects Content:** Include GitHub link, LinkedIn link, website screenshot/preview, and the builders (team members) inside the project with a button + brief info about each person.
- **Achievements:** Highlighted/Featured achievement with a visible badge/mark next to it.
- **News:** No categories and no filters — display all news directly as-is.
- **Detail Pages:** Will be designed step by step together after core pages are shaped.
- **Public Visibility:** `draft` is hidden; `coming_soon` shows a badge; `published` shows normally.

---

## Progress Tracker

### Completed
- [x] Reviewed all 11 Codex documentation files and all 11 HODOS LAB brand identity assets + static wireframe.
- [x] Inspected `https://bridgehub.my/` for layout rhythm and UX reference.
- [x] Created public GitHub monorepo (`bandarbwz/hodos-lab`) with `apps/public`, `apps/admin`, `packages/shared`, and `docs/codex`.
- [x] Scaffolded Next.js 15 + React 19 + TypeScript (strict) + Tailwind CSS v4 in `apps/public` with HODOS LAB brand tokens and fonts (`Sora` & `Manrope`).
- [x] Built initial navigable skeleton for all 9 Public Website routes and verified locally on `http://localhost:3000`.
- [x] Established clean System Architecture (`ARCHITECTURE.md`), decoupled Data Service Layer (`src/lib/contentService.ts`), centralized Site Config (`src/config/site.ts`), and full JSDoc/code comments across the codebase.
- [x] Created `AGENTIC_GEMINI.md` as our live repository log.

### In Progress (Next Up)
- [ ] **Phase 1.1 — Home Page (`/`) Redesign (Section by Section)**
  - [x] Header / Minimal Top Bar (`HODOS LAB` left + plain `MENU` with 3 unequal bars right + full-screen navigation overlay)
  - [x] Section 1: Opening Hero (`#4B0118`, equilateral triangle grid, `WHERE / SKILLS / MEET / INDUSTRY` with SplitRollWord hover, floating 3D `H` emblem)
  - [x] Section 2: Who We Are (`WhoWeAreSection.tsx` — stacked `WHO / WE / ARE` + 2x2 geometric icon pillar cards + divider + underlined `/about` CTA)
  - [ ] Section 3: Featured Workshops
  - [ ] Section 4: Featured Projects
  - [ ] Section 5: Achievements Highlight
  - [ ] Section 6: Members Preview
  - [ ] Section 7: Latest News Preview
  - [ ] Section 8: Partner Logo Bar
  - [ ] Section 9: Join Us CTA
  - [ ] Footer

### Remaining Roadmap
- [ ] **Phase 1.2–1.9:** Redesign remaining 8 Public Website pages (`About`, `Workshops`, `Projects`, `Achievements`, `Members`, `News`, `Join Us`, `Contact Us`) section by section.
- [ ] **Phase 2:** Scaffold & build `apps/admin` Frontend.
- [ ] **Phase 3:** Supabase PostgreSQL migrations, Storage, Auth, and `/api/v1/*` Route Handlers + live connection.
- [ ] **Phase 4:** Manual QA checklist (`docs/codex/08_MANUAL_TEST_PLAN.md`) & Vercel production deployment.

---

## Change Log
| Date | Milestone | Notes |
|---|---|---|
| 2026-12-24 | Initial Monorepo & GitHub Repo | Created `bandarbwz/hodos-lab` (Public), imported `docs/codex` and brand logos. |
| 2026-12-24 | Initial Public Skeleton | Built 9 navigable routes on Next.js 15 + Tailwind v4, verified on `localhost:3000`. |
| 2026-12-24 | Architecture & Code Comments Upgrade | Added `ARCHITECTURE.md`, `AGENTIC_GEMINI.md`, `src/lib/contentService.ts`, `src/config/site.ts`, and JSDoc/architecture comments across all files. |
| 2026-12-24 | Home Hero & Minimal Top Bar Redesign | Replaced top navbar & Hero with full-screen Deep Burgundy opening (`HeroTriangleGrid`, plain `MENU` + full-screen overlay, `WHERE SKILLS MEET INDUSTRY`, flat transparent original `H` emblem). |
| 2026-12-24 | Home Hero Visual Precision Refinement | Matched exact reference palette (`#4B0118`, `#FEE7D1`, `#D56630`, `#A2432D`, `#D98D6E`, `#660D22`), switched display typography to `League Spartan ExtraBold`, rebuilt non-repeating scattered triangle pattern, and traced original `H` emblem into crisp vector `hodos-h.svg`. |
| 2026-12-24 | Interactive Hero Grid, Pure SVG H & Montserrat Black | Replaced SVG lattice with pure single-density equilateral `<canvas>` grid featuring autonomous ambient breathing + smooth interactive cursor glow strictly inside triangle cells; rebuilt `hodos-h.svg` using exact mathematical circular arcs (`A`); switched headline to `Montserrat Black`. |
| 2026-12-24 | CSS Cascade Fix (Montserrat 800) & Wave Animation | Wrapped base typography rules in `@layer base` in `globals.css` so `font-display` (`Montserrat ExtraBold`) applies cleanly to `h1` (fixing the `Y` in `INDUSTRY`); upgraded `HeroTriangleGrid` to a top-to-bottom flowing wave with automatic brand color cycling and matching cursor glow. |
| 2026-12-24 | Pure Vector SVG Hero Upgrade | Replaced `<canvas>` grid with crisp vector `<svg>` equilateral triangle lattice (`HeroTriangleGrid.tsx`), rich crimson-rose & warm copper palette, subtle radial luminous sheen, vector `hodos-logo.svg` wordmark, and refined concentric-arc `hodos-h.svg`. |
| 2026-12-24 | 3D Vector H Emblem & Headline Alignment | Built inline `<HodosEmblem />` SVG with softened rounded corners, smooth S-curve tips, satin-ivory gradient, and subtle 3D depth layer; aligned emblem vertically center-to-center (`0.01px` delta) with `WHERE / SKILLS / MEET / INDUSTRY`. |
| 2026-12-24 | Crisp Inline Wordmark & Moving Sheen | Replaced `hodos-logo.svg` with smoothed, baseline-snapped inline `<HodosWordmark />` SVG (`geometricPrecision`) featuring a subtle back-and-forth moving luminous sheen inside the letters. |
| 2026-12-24 | Softened 3D H Emblem | Replaced heavy extruded shadow on `<HodosEmblem />` with a delicate 2.5px warm-copper rim (`#A2432D`), whisper-soft shadow, and gentle satin-ivory gradient for cohesive integration. |
| 2026-12-24 | BridgeHub-Style Hero Animation & Floating H | Added `HeroIntroPreloader` (branded emblem + wordmark opening reveal), upgraded `HeroTriangleGrid` to a BridgeHub-style wandering + cursor-following luminous lattice spotlight, and added gentle vertical float (`animate-hodos-float`) to `<HodosEmblem />` without altering HODOS LAB's design. |
| 2026-12-24 | Restore Previous Triangle Grid & Keep Floating H | Restored the pure-vector `HeroTriangleGrid` (wave color-shifting triangles + luminous sheen + interactive cells) and removed the preloader overlay while keeping the gentle vertical float (`animate-hodos-float`) on `<HodosEmblem />`. |
| 2026-12-24 | Morphing MENU ↔ X & Smooth Overlay Transition | Implemented BridgeHub-style in-place morphing 3-bar `MENU` ↔ `X` (`CLOSE`) button with smooth `cubic-bezier(0.16, 1, 0.3, 1)` overlay fade and staggered 9-route entrance in HODOS LAB's `#4B0118` / `#FEE7D1` / `#D56630` palette. |
| 2026-12-24 | Calmer MENU ↔ CLOSE Timing | Slowed and smoothed the `MENU` ↔ `CLOSE` label crossfade, 3-bar morph, and overlay reveal to `500ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) for an unhurried, fluid feel. |
| 2026-12-24 | BridgeHub-Style Split MENU Curtain (No Numbers) | Rebuilt the full-screen `MENU` overlay with a top-down curtain slide, removed all `01–09` numbers, and arranged a 2-column split layout (vertical left nav + centered hairline-separated right editorial preview blocks that update dynamically on hover) in HODOS LAB's `#4B0118` / `#FEE7D1` / `#D56630` palette. |
| 2026-12-24 | 5-Page Sitemap Restructure & Slower MENU Preview Animation | Consolidated site into 5 clean pages (`Home`, `About`, `Workshops`, `Our Work`, `Get Involved`), updated Home to 7 sections (`Hero`, `Who We Are`, `What We Offer`, `From Learning to Building`, `Our Partners`, `Featured Projects`, `Latest News`), removed extra routes, and slowed/smoothed the MENU curtain (`850ms`) + right-column staggered preview entrance (`animate-hodos-preview`). |
| 2026-12-24 | Title-Only MENU Preview | Removed subtitle descriptions from the right-column MENU preview blocks so only clean centered titles and the route CTA appear. |
| 2026-12-24 | Stepped Color-Wipe Branded Intro | Added Jurni-inspired stepped color-wipe intro (`HeroIntroPreloader.tsx`) in HODOS LAB's palette (`#2A000C` -> `#4B0118` -> `#7A1530` -> `#A2432D` -> `#D56630`) merging into a unified gradient and revealing `<HodosEmblem />` + `<HodosWordmark />` before unveiling the Hero. |
| 2026-12-24 | Replay Intro on Every Home Refresh | Removed `sessionStorage` gating from `HeroIntroPreloader.tsx` so the intro plays on every Home (`/`) load/refresh while staying scoped strictly to Home. |
| 2026-12-25 | Browser-Refresh-Only Intro Trigger | Moved `HeroIntroPreloader` into root `layout.tsx` with a module-level `hasBooted` flag so the Intro plays ONLY on full browser load/refresh of `/` and never on client-side SPA clicks (`MENU` -> `HOME`). |
| 2026-12-25 | Triangle-Gradient Intro & H-to-Wordmark Handoff | Upgraded `HeroIntroPreloader.tsx` to use a continuous gradient-shifting equilateral triangle lattice (`#2A000C` -> `#4B0118` -> `#7A1530` -> `#A2432D` -> `#D56630`) from start to finish, and replaced side-by-side lockup with a centered handoff (`H` emblem appears -> fades out -> `HODOS LAB` wordmark appears). |
| 2026-12-25 | Intro Gradient Polish, Unique SVG IDs & H-to-LAB Wipe | Fixed duplicate SVG gradient/filter IDs with `useId()` (eliminating dark ghosting), replaced wrapping triangle gradient with a seamless ping-pong HODOS LAB palette including Warm Ivory (`#FEE7D1`) and Soft Rose (`#D98D6E`), and added a smooth left-to-right `H -> LAB` clip-path reveal with luminous sheen. |
| 2026-12-25 | Glitch-Free Intro Background, Smooth H Entrance & Clean Wordmark | Added `"enter"` phase so `<HodosEmblem />` glides/scales in smoothly on mount, scoped the triangle RAF loop to `active` so phase changes never reset the gradient, and removed `drop-shadow` from the `clip-path` container so `HODOS LAB` renders as pure letters with zero box behind it. |
| 2026-12-25 | HODOS LAB Equilateral Triangle Page Transition | Integrated `@reacthive/tile-transition` adapted as `components/ui/triangle-transition.tsx` + `TransitionProvider.tsx` using HODOS LAB burgundy/copper equilateral triangles expanding from click origin, showing the destination page name (`ABOUT`, `WORKSHOPS`, `OUR WORK`, `GET INVOLVED`, `HOME`) in `#FEE7D1`, and uncovering smoothly onto the new route. |
| 2026-12-25 | 72px Intro-Matched Triangle Transition & Calm Title Reveal | Rebuilt `TriangleTransition` on the exact 72px SVG equilateral lattice with the full HODOS LAB Intro gradient (`#4B0118` -> `#D56630` -> `#D98D6E` -> `#FEE7D1`), calmer `1450ms` Montserrat ExtraBold page-name reveal, and client-only mount guard (zero hydration errors). |
| 2026-12-25 | Snappy Flowing-Gradient Triangle Transition (No Text) | Removed the page-name text overlay from `TriangleTransition`, added continuous Intro-style `requestAnimationFrame` gradient flow across the triangles while covered, and tightened timing (`400ms` wave + `220ms` spread + `320ms` beat) for a crisp, fluid transition. |
| 2026-12-25 | Glitch-Free Triangle Transition & Calmer Flow | Eliminated start/end animation flashes (pre-paint reset, `willChange: "transform"`, hiding host before cancelling animations), shortened hold delay to `140ms` (`300ms` wave + `150ms` spread), and slowed triangle color drift (`0.16/s`) for a calm, eye-friendly flow. |
| 2026-12-25 | 60fps Canvas Triangle Transition (Silky Uncover) | Rewrote `TriangleTransition` onto a single HiDPI `<canvas>` (`<1ms/frame`) eliminating all SVG DOM frame drops and subpixel edge dots, with `520ms` cover, `200ms` hold, and a calmer `640ms` silky outward uncover wave. |
| 2026-12-25 | Hero Split-Roll Text Hover Animation | Added `SplitRollWord.tsx` for staggered per-character vertical slot-roll hover animation (`24ms` stagger, `480ms` ease) on `WHERE / SKILLS / MEET / INDUSTRY` while preserving exact font, size, color, and alignment. |
| 2026-12-25 | Home Section 2 — WHO WE ARE Redesign | Built `WhoWeAreSection.tsx` on Warm Ivory (`#F5F0E7`) with stacked `WHO / WE / ARE` (`#4B0118` & `#D56630`) + SplitRollWord hover, 2x2 geometric icon pillar cards, full-width rule, mission copy, and copper-underlined `/about` CTA wired to `TriangleTransition`. |
| 2026-12-25 | Full-Viewport WHO WE ARE Proportions | Scaled `WhoWeAreSection.tsx` to `min-h-svh` with balanced editorial spacing and larger typography/cards so it fills the full viewport cleanly without `What We Offer` peeking at the bottom. |
| 2026-12-25 | Scroll-Driven Hero -> WHO WE ARE Choreography | Built `HeroToWhoWeAre.tsx` (`190svh` sticky stage) where scrolling down recedes the `H` emblem backward, rises the Warm Ivory `#F5F0E7` sheet with parallax, morphs `WHERE SKILLS MEET INDUSTRY` -> `WHO WE ARE` via `SplitRoll` transition, reveals the 2x2 pillars + `/about` CTA, and switches `Navbar` ink to `#4B0118` over light sections. |
| 2026-12-25 | Pixel-Exact Color Inversion, Animated Icons & Logo-A | Added pixel-level `clipPath` inversion at the rising `#F5F0E7` sheet boundary, single-line pillar titles with sequential loop animations (`animate-hodos-step-1..4`, `animate-hodos-apex`), custom crossbar-less logo `A` (`useLogoA`) in `ARE`, and hover-only copper underline on `Discover our identity & team`. |
| 2026-12-25 | Scroll-Up Glitch Fix, Exact Navbar Sync & Fill-Up Innovation Icon | Converted `WHO WE ARE` cards/bottom strip to scroll-driven opacity/transform with clean non-overlapping thresholds (`emblem` exits by `0.42`, `cards` enter `0.52..0.74`), synced `Navbar` ink flip to exact `sheetTopPx <= 48`, and updated `InnovationIcon` to a stroked chevron with bottom-to-top fill loop (`animate-hodos-apex-fill`). |
| 2026-12-25 | Home Section 3 — Sticky-Cascade Interlocking Folder What We Offer | Built `WhatWeOfferSection.tsx` with 6 sticky-cascade folder cards (`01`–`06`) featuring horizontally staggered angled folder tabs that interlock across the top when stacked, custom HODOS LAB visual previews, strict brand palette (`#FBF7EF` -> `#F4E8DC` -> `#EAD7C7` -> `#660D22` -> `#4B0118` -> `#211D1C`), and auto-inverting `Navbar` ink over `[data-dark-nav-surface="true"]` cards. |
| 2026-12-25 | Refine What We Offer — Realistic Interactive Panels & Editorial Alignment | Tightened spacing after `WHO WE ARE`, matched `WHAT WE OFFER / BUILT FOR PRACTICAL GROWTH` to `WHO WE ARE` `SplitRollWord` + `useLogoA` typography, removed pill tags and fake dashboard boxes, aligned `01–06` indices consistently above titles, matched `Discover our identity & team` hover-underline CTA, and added interactive expandable 3-item lists inside each folder. |
| 2026-12-25 | What We Offer Header Divider, Centered Title, Kerning & `01.` Alignment | Added top divider line under `WHO WE ARE` with `02` (left) and muted `WHAT WE OFFER` (right), centered `BUILT FOR PRACTICAL / GROWTH.` (long line over short line), added optical pair kerning (`CT`, `WT`, etc.) in `SplitRollWord.tsx`, and placed `01.`–`06.` inline beside each folder title at matching display scale. |
| 2026-12-25 | What We Offer Header Cleanup & Spacing | Removed the extra top divider line and `02` index, aligned muted `WHAT WE OFFER` to the left, removed the trailing period from `GROWTH`, separated `CT`/`WT` kerning in `SplitRollWord.tsx`, and tightened vertical spacing into the folder stack. |
| 2026-12-25 | Move Divider Line Above What We Offer | Removed the horizontal `<hr>` inside `HeroToWhoWeAre.tsx` and placed the clean divider line directly above `WHAT WE OFFER` in `WhatWeOfferSection.tsx`. |
| 2026-12-25 | Page-Based Component Architecture Refactor | Reorganized `apps/public/src/components/` into `layout/`, `brand/`, `shared/`, `ui/`, and `sections/{home,about,workshops,our-work,get-involved}/` with `components/README.md` documentation and updated all imports without altering runtime behavior. |
| 2026-12-25 | Mobile/Tablet Responsive Overhaul & Vector Precision | Fixed Hero navbar overlap on mobile by hiding the mobile `H` emblem and adding top clearance, scaled `WHO WE ARE` cards/copy to fit `375×812` with zero clipping, switched `What We Offer` folder tabs to number-only (`01`–`06`) on `< md` with responsive sticky offsets, and added `vectorEffect="non-scaling-stroke"` in `HeroTriangleGrid.tsx`. |
| 2026-12-25 | BridgeHub-Style Mobile Hero Centering & Folder 06 Alignment | Restored compact mobile `H` emblem above `WHERE / SKILLS / MEET / INDUSTRY` centered vertically (hiding inactive `WHO WE ARE` blocks from `< lg` layout flow until scroll), and normalized mobile `What We Offer` card heights/tab offsets so Folder `06` aligns flush with `01`–`05` without touching desktop (`lg+`). |
| 2026-12-25 | Home Section 4 — Draggable Event Timeline (Our Journey) | Installed `motion`, integrated `@starc007/components/timeline` into `components/ui/timeline.tsx` + `timeline-utils/` + `lib/utils.ts` styled in HODOS LAB's `#F5F0E7` / `#FBF7EF` / `#4B0118` / `#D56630` palette, and built `LearningToBuildingSection.tsx` with draggable/flickable/keyboard stages (`Practice`, `Mentors`, `Industry`, `Proof`) verified on desktop and mobile. |
| 2026-12-25 | Refine Our Journey — Geometric Brand Visuals & Spaced `1–4` Watermarks | Replaced AI-style card boxes with custom HODOS LAB geometric SVG artwork (triangle lattice, concentric arcs, layered diamond planes, and `Λ` apex with ascending bars), spaced single-digit `1, 2, 3, 4` background watermarks cleanly without overlap, and rewrote stage descriptions. |
| 2026-12-25 | Scroll-Pinned `1 -> 2 -> 3 -> 4` Our Journey Runway | Added `continuousProgress` & `onSelectIndex` to `timeline.tsx` and converted `LearningToBuildingSection.tsx` into a `310svh` sticky scroll runway so vertical scrolling pins the stage and scrubs smoothly through Stages `1 -> 2 -> 3 -> 4` before releasing into the next section. |
| 2026-12-25 | Full-Viewport Our Journey Scale & Tighter Gap After What We Offer | Reduced bottom padding on `WhatWeOfferSection.tsx` (`pb-6 sm:pb-10`) to tighten the transition into `#our-journey`, and scaled `LearningToBuildingSection.tsx` (`itemWidth={420}`, `height={520}`, `flex-1` stage inside `h-svh`) so it fills the full viewport cleanly. |
| 2026-12-25 | Home Section 5 — Interactive Partners & Collaborators Showcase | Built `OurPartnersSection.tsx` with a spotlight info panel (description, location, highlights, and official website links) above 6 interactive selector cards: 3 active partners (`Creativity House`, `Bridge Hub`, `City University Malaysia`) and 3 blurred `Coming Soon` slots (`AWS`, `Google Developer Groups on Campus`, `University Tech Club`). |
| 2026-12-25 | Compact Marquee Partners with Official Logos & Hover Popover | Converted `OurPartnersSection.tsx` into a compact, continuously scrolling marquee (`animate-hodos-marquee`, pause on hover) using downloaded official logos (`/partners/creativity-house.png`, `/partners/bridgehub.png`, `/partners/city-university.png` on `#4B0118`), 3 blurred `Coming Soon` slots (`AWS`, `GDG`, `Tech Club`), and floating hover popovers above each card. |
| 2026-12-25 | Partners Polish — Red CityU Tile, BridgeHub Wordmark & Popover Logos | Removed `OUR PARTNERS` eyebrow and helper text, centered `PARTNERS & COLLABORATORS`, switched City University tile to red (`#C8102E`), added `BRIDGE HUB` wordmark beside its symbol, centered `Creativity House`, added official logos inside hover/tap popovers, and used large translucent `COMING SOON` over lightly blurred AWS / Google Developers / Tech Club marks. |
| 2026-12-25 | Partners Official Assets — Red CityU Mark, IMAS & AWS/Google/Microsoft | Rendered `City University` in red (`#C8102E`) on a light tile via CSS mask, added `IMAS International School` (`/partners/imas.png`, `https://imas.edu.my/`), matched `Bridge Hub` hexagon + wordmark, removed white boxes behind popover logos, and updated `Coming Soon` cards to official `aws.svg`, `google-dev.svg`, and `microsoft.svg` marks with title-only `Coming Soon` popovers. |
| 2026-12-25 | Partners Frosted Glass, Unclipped Popovers, GDG Emblem & Smooth Marquee | Added 4-color `Google Developer Groups` SVG, moved `IMAS` to `Coming Soon`, switched partner tiles & hover popovers to frosted glass (`backdrop-blur-xl` + `PopoverGeometricAccent` triangles), expanded top clip-path inset (`-420px`) so popovers never clip, and fixed marquee loop seam/glitch with `translate3d` and pure CSS hover pause. |
| 2026-12-25 | Dual-Track Glitch-Free Marquee, Larger GDG Logo & Animated Journey Art | Enlarged `Google Developer Groups` SVG emblem, replaced single-track marquee with a dual-track `0% -> -100%` CSS loop (eliminating the `Creativity House` loop glitch), and animated all 4 geometric visuals in `LearningToBuildingSection.tsx` (pulsing triangles, orbiting concentric arcs, floating diamond planes, and sequential ascending bars + `Λ`). |
| 2026-12-25 | High-Precision 640×400 Our Journey SVGs & Full-Lattice Motion | Upgraded all 4 `LearningToBuildingSection.tsx` geometric visuals to `640×400` `shapeRendering="geometricPrecision"` (eliminating pixelation), animated every triangle across the `Practice` lattice, and animated `Industry` planes opening vertically while shifting colors. |
| 2026-12-25 | Zero-Re-Render 60fps Our Journey Scroll & Crisp Ordered Vectors | Replaced per-frame `setState` in `LearningToBuildingSection.tsx` with direct `MotionValue` (`externalScroll` in `timeline.tsx`), eliminating all scroll glitches, increased `SIDE_SCALE` to `0.82`, and simplified `Practice` to an orderly Hero-matched equilateral lattice + 12 breathing highlight triangles with `vectorEffect="non-scaling-stroke"`. |
| 2026-12-25 | Eliminate Card Rasterization & Sync Scroll via `useScroll` | Removed `transform: scale()` from `TimelineCard` (`SIDE_SCALE = 1` with `y` elevation `SIDE_Y_OFFSET = 22` instead) so inner SVGs render at native 1:1 Retina vector sharpness with zero bitmap caching, and switched `LearningToBuildingSection.tsx` to Motion's synchronous `useScroll` + `useTransform` for jitter-free sticky scrolling. |
| 2026-12-25 | Fix Page Horizontal Scroll (`overflow-x: clip`) & Marquee Loop Lag | Added `overflow-x: clip` to `html`, `body`, and the `OurPartnersSection.tsx` marquee wrapper (preventing any right-edge page scrolling while keeping popovers unclipped), and switched to a single integer-aligned `-50%` `translate3d` track without live `blur()` on moving tiles. |
| 2026-12-25 | Remove Extra Gap Above Partners Marquee | Removed `pt-72 -mt-72` on `OurPartnersSection.tsx` (`mt-7` had overridden `-mt-72`), restoring tight `28px` spacing below `PARTNERS & COLLABORATORS` while `overflow-x-clip` still keeps hover popovers unclipped. |
| 2026-12-25 | Home Section 6 — Full-Viewport Featured Projects Showcase | Built `FeaturedProjectsSection.tsx` on a full-viewport dark `#1A040B` stage (`data-dark-nav-surface="true"`) with sweeping concentric background rings, `01 / 04` live counter, reference-styled HODOS LAB landscape project cards (`SkillProof`, `BriefSense`, `LabPulse`, `Our Work`), GitHub/LinkedIn/Site links, expandable `Project Team`, and pixel-exact `useScroll` horizontal centering verified on desktop and mobile. |
| 2026-12-25 | Refine Featured Projects — Warm Ivory Stage, 3D Circular Arc & Compact Runway | Switched `#featured-projects` to Warm Ivory (`#F5F0E7`) with scroll-coupled concentric rings, added 3D circular-arc `rotateY`/`arcY` card perspective matching the reference animation, shortened runway to `240svh` (zero empty tail after card 4), made all 4 cards uniform with `GitHub`, `LinkedIn`, `Site`, and plain `N Builders` count, and wired card clicks directly to `/our-work`. |
| 2026-12-26 | Exact 3D Cards Rotate Slider Motion in Featured Projects | Rebuilt `ShowcaseCard` positioning in `FeaturedProjectsSection.tsx` onto a centered `transformPerspective: 1400` 3D diagonal wheel (`x = o * 560`, `y = -o * 88`, `rotateY = ±24°`, `rotateZ = ±4°`, `scale = 0.84..1.0`) matching the Cards Rotate Slider reference video. |
| 2026-12-26 | Featured Projects Header Cleanup & Closer Partners Divider | Removed `Work` eyebrow, trailing period on `Featured Projects`, and `01 / 04` counter (keeping `View All ↗`), and tightened `OurPartnersSection.tsx` bottom padding so the `#featured-projects` divider sits cleanly near the marquee. |
| 2026-12-26 | Contain Concentric Rings & Unify `#F5F0E7` Ivory Background | Scoped `ConcentricStageBackdrop` inside `top-24 bottom-0 overflow-hidden` with vertical fade mask so rings never cross into `Partners` or `Latest News`, and unified `bg-ivory` (`#F5F0E7`) across `#featured-projects` and `Latest News`. |
| 2026-12-26 | Home Section 7 — Animated Stacked Latest News | Integrated `animated-cards-stack.tsx` (`class-variance-authority` + `motion/react`) with front-to-back `translateZ` ordering (`start start -> end end`), built `LatestNewsSection.tsx` with centered `Latest News` header (no filters, no `Get Involved` button), date at top, title inside image box, and summary below, completing all 7 Home sections. |
| 2026-12-26 | Compact Portrait Latest News Cards & Tighter Runway | Shortened `LatestNewsSection.tsx` runway (`175svh–190svh`), updated eyebrow to `Latest Updates` with tighter spacing, and reshaped cards to taller portrait proportions (`530px`) with a larger `flex-1` portrait visual box and concise 2-line summary below. |
| 2026-12-26 | Eliminate Gap Between Latest News Heading & Cards | Moved `Latest News` header inside the `sticky top-0 h-svh` container in `LatestNewsSection.tsx` so the heading stays pinned cleanly right above the portrait card stack with zero empty vertical gap. |
| 2026-12-26 | Latest News Polish — Tight Gap, Subtle Shadow & Spring Physics | Removed `Latest Updates` eyebrow, tightened `Latest News` heading-to-card gap (`gap-6` centered), softened stacked card shadow (`alpha 0.04–0.07`), and wrapped `scrollYProgress` in `useSpring` (`stiffness: 150, damping: 24`) for elastic, fluid card motion. |
| 2026-12-26 | Balance Latest News Top & Card-Stack Spacing | Switched sticky container to `justify-start pt-18 sm:pt-22` (removing excess top gap after Featured Projects) and increased heading-to-card gap to `gap-9 sm:gap-11` for clean visual breathing room. |
| 2026-12-26 | Engraved Scroll-Reactive `HODOS LAB` Wordmark Below Latest News | Added `EngravedHodosMark` below the stacked news cards using layered top-recess shadow + bottom catchlight for a carved letterpress effect, shifting smoothly through HODOS LAB colors (`#C7B6AC -> #D98D6E -> #D56630 -> #4B0118`) as each card peels up. |
| 2026-12-26 | Large Clear Translucent `HODOS LAB` Watermark (No Sheen) | Added `disableSheen` prop to `HodosWordmark.tsx`, removed the white sheen and shadow layers below Latest News, scaled the `HODOS LAB` wordmark to `w-[78vw] max-w-[740px]` centered evenly below the cards, and shifted its translucent color (`opacity-25`) cleanly across cards `1–4` (`#8C6B66 -> #D98D6E -> #D56630 -> #4B0118`). |
| 2026-12-26 | Global Footer — Hero-Matched Non-Interactive Triangle Grid | Added `interactive` prop and unique `useId()` SVG IDs to `HeroTriangleGrid.tsx`, and updated global `Footer.tsx` across all pages to use Deep Burgundy `#4B0118` + `<HeroTriangleGrid interactive={false} />` without altering the Hero. |
| 2026-12-26 | Our Journey Card Shadow & Crisp `1–4` Numerals | Softened `TimelineCard` drop shadow in `timeline.tsx`, shifted `CARD_CENTER` (`0.55`) and `YEAR_INSET` (`0.08`) so `1, 2, 3, 4` sit cleanly above the cards, and raised numeral contrast (`text-[#4B0118]/25`). |
| 2026-12-26 | Remove Background Numerals Above Our Journey Cards | Disabled `years={false}` on `<Timeline />` in `LearningToBuildingSection.tsx` and restored `CARD_CENTER = 0.5` in `timeline.tsx` so cards sit cleanly centered without large background numbers above them. |
| 2026-12-29 | Horizontal-Only Our Journey & Featured Projects + Scroll-Hide Navbar | Removed tall vertical sticky runways from `LearningToBuildingSection.tsx` and `FeaturedProjectsSection.tsx` so users scroll/drag/swipe horizontally inside each section without hijacking vertical scroll, and updated `Navbar.tsx` to softly hide on scroll down and reappear on scroll up (`500ms cubic-bezier(0.22, 1, 0.36, 1)`). |
| 2026-12-29 | Finish-Before-Scroll Runway & Shadowless Project Cards | Restored `340svh` / `240svh` vertical completion runways in `LearningToBuildingSection.tsx` and `FeaturedProjectsSection.tsx` (while keeping horizontal wheel/swipe & dot navigation) so both sections finish all 4 cards before scrolling down, and removed the card drop shadow from `FeaturedProjectsSection.tsx`. |
| 2026-12-29 | Glitch-Free 1:1 Horizontal Wheel & Drag on Runways | Replaced passive React `onWheel` + `smooth` lock with native `{ passive: false }` horizontal `wheel` listeners and 1:1 pointer drag mapped directly to runway `scrollY` in `LearningToBuildingSection.tsx` and `FeaturedProjectsSection.tsx`, and guarded `externalScroll` pointer drag in `timeline.tsx`. |
| 2026-12-29 | Fix `scroll-behavior: smooth` Wheel Conflict & Overscroll Bounce | Switched horizontal `wheel` and pointer-drag `window.scrollTo` calls from `behavior: "auto"` to `behavior: "instant"` (preventing CSS `scroll-behavior: smooth` from queuing competing animations on every wheel frame) and added `overscroll-behavior-x: none` in `globals.css`. |
