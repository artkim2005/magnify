# Progress Tracker

Update this file after every completed feature. Any AI agent reading this should immediately know what is done, what is in progress, and what is next.

---

## Current Status

**Phase:** Phase 2 — Profile Page
**Last completed:** 04 Database Schema
**Next:** 05 Profile Page — Full UI

---

## Progress

### Phase 1 — Foundation

- [x] 01 Homepage
- [x] 02 Auth
- [x] 03 PostHog Initialization
- [x] 04 Database Schema

### Phase 2 — Profile Page

- [ ] 05 Profile Page — Full UI
- [ ] 06 Profile Save Logic
- [ ] 07 AI Profile Extraction from Resume
- [ ] 08 Resume PDF Generation from Profile

### Phase 3 — Find Jobs Page

- [ ] 09 Find Jobs Page — Full UI
- [ ] 10 Adzuna Job Discovery
- [ ] 11 Filter + Sort + Pagination

### Phase 4 — Job Details Page

- [ ] 12 Job Details Page — Full UI
- [ ] 13 Company Research Agent

### Phase 5 — Dashboard

- [ ] 14 Dashboard Page — Full UI
- [ ] 15 Stats Bar — Real Data
- [ ] 16 Recent Activity — Real Data
- [ ] 17 Analytics Charts — PostHog Data

---

## Decisions Made During Build

### 02 Auth
- SDK package is `@insforge/sdk` (not `@insforge/ssr` as listed in code-standards.md). SSR helpers import from `@insforge/sdk/ssr` and `@insforge/sdk/ssr/middleware`.
- Next.js 16 uses `proxy.ts` (not `middleware.ts`) — exported function must be named `proxy`.
- OAuth initiation uses a Server Action (`actions/auth.ts`) with hidden form fields for the provider — no `use client` needed on the login page.
- OAuth callback handled in `app/api/auth/callback/route.ts` (Route Handler), not a page component.
- Route protection in `proxy.ts` checks for `insforge_access_token` cookie after `updateSession` refresh.

### 04 Database Schema
- Schema applied directly to the live Magnify InsForge project via `insforge-cli` migrations (`migrations/20260703212420_create-jobpilot-schema.sql`), not just drafted locally.
- All four tables (`profiles`, `agent_runs`, `jobs`, `agent_logs`) have RLS enabled with owner-only SELECT/INSERT/UPDATE/DELETE policies (`id`/`user_id` = `auth.uid()`). No anon access anywhere.
- Added `profiles.resume_pdf_key` (not in architecture.md's table) to satisfy the root AGENTS.md rule of always persisting both `url` and `key` for storage uploads.
- `jobs.source` keeps the `'search' | 'url'` CHECK constraint from architecture.md even though manual URL import is out of scope as a feature — this matches architecture.md's explicit invariant and keeps the schema forward-compatible.
- **InsForge storage RLS gap:** bucket privacy (`storage create-bucket --private`) is bucket-level only — there is no per-object/per-path RLS. The `resumes` bucket does not stop one authenticated user from reading another's file if they know the object key; per-user isolation must be enforced by always building the storage path from the current session's own user id in app code (Feature 06/08). See InsForge CLI memory: "Storage bucket access is not per-user."
- `system.update_updated_at()` is a pre-existing InsForge system trigger function — used for `profiles.updated_at`, no need to define it.

---

## Notes

_Add notes here as the build progresses — workarounds, patterns, anything that differs from the context files._
