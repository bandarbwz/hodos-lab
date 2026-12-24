# HODOS LAB

**From classroom theory to industry-verified proof of skill.**

## Repository Structure

```text
hodos-lab/
  apps/
    public/      # Public Website (hodoslab.com) — Next.js + React + TypeScript
    admin/       # Admin Platform (admin.hodoslab.com) — Next.js + Route Handlers
  packages/
    shared/      # Shared TypeScript types, schemas, and constants
  docs/
    codex/       # Technical documentation & implementation rules
```

## Build Roadmap
1. **Frontend (Public Website)** — 9 public pages styled with HODOS LAB brand identity (`#500D24`, `#F5F0E7`, `#211D1C`, `#D88A4B`).
2. **Frontend (Admin Platform)** — Single-admin content, media, publishing & submission management.
3. **Backend & Database** — Next.js Route Handlers + Supabase PostgreSQL + Supabase Storage.
4. **Deployment** — Vercel (`hodoslab.com` & `admin.hodoslab.com`).

## Getting Started (Public Website)

```bash
pnpm install
pnpm dev:public
```
