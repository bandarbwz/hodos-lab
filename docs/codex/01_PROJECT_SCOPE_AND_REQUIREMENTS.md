# 01 — Project Scope and Requirements

## Objective
Build a public HODOS LAB website and a separate admin platform. One administrator manages all public content.

## Applications
### Public Website
- Separate Next.js app; public access.
- No visitor, student or member login.
- No member dashboard or portal.
- Displays public content and accepts Join Us / Contact Us submissions.

### Admin Platform
- Separate Next.js app and admin domain.
- Login required; exactly one administrator account.
- Manages website content, media, publishing, Partner Logo Bar and form submissions.
- No member/student account management.

## Public sitemap
1. Home
2. About
3. Workshops
4. Projects
5. Achievements
6. Members
7. News
8. Join Us
9. Contact Us

### Home sections
Hero; About Preview; Featured Workshops; Featured Projects; Achievements Highlights; Members Preview; Latest News; Partner Logo Bar; Join Us CTA; Footer.

## Admin navigation
Overview; Home Page; About; Workshops; Projects; Achievements; Members; News; Partner Logo Bar; Join Us; Contact Us; Settings.

## Functional requirements
- Admin can create, edit, preview, publish, unpublish and delete content.
- Publishing states: `draft`, `coming_soon`, `published`.
- Support immediate and scheduled publishing.
- Admin can upload multiple images, select a cover image, replace and delete images.
- Join Us page has an application form.
- Contact Us page has a contact form.
- Partner Logo Bar allows adding, replacing, reordering, showing/hiding and deleting logos. It is only a Home page section, not a standalone partner directory.

## Form fields
Contact Us wireframe shows: Your Name, Your Email, Your Message.

Join Us fields suggested during planning (not yet confirmed as final):
- Full Name
- University Email
- Faculty / Programme
- Year of Study
- Why do you want to join HODOS LAB?
- Areas of Interest

## Wireframe-derived UI concepts
- Workshops: Upcoming / Past tabs.
- Projects: All, Software, Hardware, AI/IoT, Others filters.
- Achievements: statistics and highlighted-achievement carousel.
- Members: All, Core Team, Technical, Creative, Operations filters.
- News: featured story and smaller news list.
These are visual concepts, not a complete data schema.

## Explicit exclusions
No member/student accounts, member portal, workshop registration, mentors page/accounts, standalone Partners page/accounts, member user management, second/test database, staging project requirement, load test/500 virtual users, NestJS, or Cloudflare R2.

## Non-functional
English only; responsive; server-side validation; secure admin-only operations; no secrets in client bundles; accessible forms; paginated admin lists where needed.
