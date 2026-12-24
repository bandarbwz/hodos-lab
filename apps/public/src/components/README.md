# Public Website Component Architecture (`apps/public/src/components`)

Components are organized by ownership and scope so any developer can immediately find where each page, section, and shared primitive lives.

```text
components/
├── layout/                 # Global app shell (Navbar, Footer, TransitionProvider)
├── brand/                  # HODOS LAB visual identity (BrandMark, HodosWordmark, HeroIntroPreloader, HeroTriangleGrid)
├── shared/                 # Reusable UI across multiple pages (PageHero, ProjectCard, StatusBadge, SplitRollWord)
├── ui/                     # Low-level primitives (triangle-transition.tsx)
└── sections/               # Page-specific sections, grouped 1-to-1 with routes in src/app/
    ├── home/               # Home (/) sections (HeroToWhoWeAre, WhatWeOfferSection, ...)
    ├── about/              # About (/about) sections
    ├── workshops/          # Workshops (/workshops) sections
    ├── our-work/           # Our Work (/our-work) sections
    └── get-involved/       # Get Involved (/get-involved) sections
```
