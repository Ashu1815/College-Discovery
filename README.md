# CollegeFinder — College Discovery Platform (Demo)

A frontend-focused MVP for discovering and exploring colleges. Built with Next.js 14 (App Router), TypeScript, Tailwind CSS, Prisma, and PostgreSQL.

## Features implemented
1. **College Listing + Search** — debounced search, filters (city, type, fees, rating), sorting, pagination, loading/error/empty states.
2. **College Detail Page** — overview, courses, placement stats, student reviews. Server-rendered, with custom 404 and loading states.

## Scope decisions
Given the timeline, "Compare Colleges" and "Auth + Saved Items" were intentionally deferred in favor of executing 2 features with solid architecture: real DB-backed APIs, graceful error/empty states, debounced search, and URL-driven filter state (shareable/bookmarkable, browser back/forward works correctly).

## Tech stack
- Next.js 14 App Router + TypeScript
- Tailwind CSS
- Prisma ORM + PostgreSQL (tested with Neon)
- API routes (Next.js route handlers) — no separate backend

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a free Postgres database at https://neon.tech, copy the pooled connection string.

3. Copy `.env.example` to `.env` and paste your connection string:
   ```bash
   cp .env.example .env
   ```

4. Push the schema to your database:
   ```bash
   npx prisma db push
   ```

5. Seed sample data (36 colleges with reviews):
   ```bash
   npm run seed
   ```

6. Run the dev server:
   ```bash
   npm run dev
   ```

   Visit http://localhost:3000 — it redirects to `/colleges`.

## Deployment (Vercel)
1. Push this repo to GitHub.
2. Import into Vercel.
3. Add `DATABASE_URL` as an environment variable in Vercel project settings (same Neon connection string).
4. Deploy. Vercel will run `npm run build`, which triggers `prisma generate` via the `postinstall` script.
5. After first deploy, run `npx prisma db push` and `npm run seed` locally (pointed at the same Neon DB) if you haven't already — Vercel doesn't auto-seed.

## Architecture notes
- **State management**: filters live in the URL (`useUrlFilters` hook), not in a global store. This keeps search results shareable and makes browser back/forward work for free.
- **Components**: `CollegeCard`, `CollegeCardSkeleton`, `FilterPanel`, `Pagination`, `ErrorState`, `EmptyState` are all generic and reusable — none are hardcoded to a specific page.
- **API resilience**: `/api/colleges` sanitizes all query params (invalid numbers, out-of-range pages, swapped min/max fees) rather than throwing, so malformed input never breaks the UI.
- **Edge cases handled**: empty search results, API failure with retry, invalid college ID (custom 404), route-level error boundary.
