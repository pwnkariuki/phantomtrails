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

Backend environment variables:
- `ADMIN_USERNAME` (default `admin`)
- `ADMIN_PASSWORD` (default `phantom`; used only when `ADMIN_PASSWORD_HASH` is unset)
- `ADMIN_PASSWORD_HASH` (bcrypt hash; preferred for production)
- `ADMIN_SESSION_SECRET` (HMAC key for the session cookie; required in production)
- `ADMIN_TOTP_SECRET` (base32 TOTP secret; enables MFA when set)
- `COOKIE_SECURE=true` (set behind HTTPS)
- `DATABASE_URL` (PostgreSQL connection string; falls back to JSON file storage when unset)
- `ALLOWED_ORIGINS` / `FRONTEND_ORIGIN` (comma-separated allowed origins for CSRF protection)
- `REQUIRE_CF_ACCESS=true` to require Cloudflare Access header
- `AUDIT_LOG_FILE` (path for audit log; default `audit.log`)

Cloudflare (production):
- Set the above as Cloudflare/Workers environment variables or secrets.
- Enable Cloudflare Access on `/admin/*` and forward `CF-Access-Authenticated-User-Email`.
- Run builds with `npm clean-install`, `npm run build`, `npx wrangler deploy`; do not commit `.open-next/`.
