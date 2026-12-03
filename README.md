# Phantom Trails

Curated expeditions through Kenya's secret corridors. Where luxury meets the raw, untamed heartbeat of the wild.

## Stack

- Next.js 15 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui (Radix primitives, cva, tailwind-merge)
- Framer Motion for animation
- Sonner for toasts
- lucide-react for icons
- Native browser lazy loading via `src/components/lazy-load.tsx`

## Commands

- `npm run dev` � start the Next.js development server (expects the Go backend on `http://localhost:8080`)
- `npm run build` � production build
- `npm run start` � start the production server
- `npm run lint` � run ESLint
- `cd backend && go run .` � start the Go backend
- `docker compose up --build` � build and run PostgreSQL + the Go backend in Docker

## Structure

- `src/app/(public)` � public marketing/content routes
- `src/app/admin` � internal admin console
- `backend` � Go API backend (posts, destinations, admin auth)
- `src/components` � public + admin components, shadcn/ui primitives
- `src/context` � app contexts
- `src/data` � static content data
- `src/lib` � shared utilities and data store

## Admin

Admin auth is handled by the Go backend and enforced by `src/middleware.ts` using the signed `admin_session` cookie.
Configure `ADMIN_USERNAME`, `ADMIN_PASSWORD`, and `ADMIN_SESSION_SECRET` for the backend.
