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

## Deployment: Cloudflare frontend + VPS backend (secure)

Architecture:
- Browser talks only to the Cloudflare-hosted Next.js app (same origin).
- Next.js rewrites `/api/*` to `BACKEND_URL` (your VPS backend), so admin cookies stay first-party.
- Backend is never called directly by the browser; VPS firewall blocks public access to it.

VPS (backend):
1. Install Docker + (recommended) Cloudflare Tunnel (`cloudflared`).
2. Create a strong `.env` for compose (do not commit):
   - `ADMIN_USERNAME`, `ADMIN_PASSWORD_HASH` (bcrypt), `ADMIN_SESSION_SECRET` (long random), `ADMIN_TOTP_SECRET`
   - `COOKIE_SECURE=true`
   - `DATABASE_URL=postgres://<user>:<strongpass>@db:5432/phantomtrails?sslmode=disable`
   - `ALLOWED_ORIGINS=https://<your-frontend-domain>`
   - `REQUIRE_CF_ACCESS=true` (if using Cloudflare Access)
   - `AUDIT_LOG_FILE=/app/data/audit.log`
3. Run `docker compose up -d --build`.
4. Expose the backend only via Cloudflare Tunnel (recommended) or a reverse proxy with TLS:
   - Tunnel: `cloudflared tunnel create phantom-backend`, route `api.<domain>` -> `http://localhost:8080`, run as service. No public port needed.
   - Or Caddy/Nginx on the VPS with Let's Encrypt, proxying to `127.0.0.1:8080`.
5. Firewall (ufw): allow SSH + (if using tunnel) nothing else; deny 8080/5432 publicly. With tunnel, backend port need not be published at all (remove `ports:` from compose and use host networking or expose to localhost only).
6. Use a strong Postgres password and keep the DB container off the public network (already: no published port).

Cloudflare (frontend):
1. Set environment variables in the Cloudflare project:
   - `BACKEND_URL=https://<backend-tunnel-or-proxy-host>` (HTTPS only)
   - `NODE_ENV=production`
2. Set `ALLOWED_ORIGINS` on the backend to the exact frontend origin (https://...).
3. Build/deploy: `npm clean-install`, `npm run build`, `npx wrangler deploy`.

Secure communication guarantees:
- All browser<->frontend and frontend<->backend traffic is HTTPS (TLS via Cloudflare / tunnel / Let's Encrypt).
- Admin session cookie is HttpOnly, Secure (behind HTTPS), SameSite=Strict, and only set over the proxied same-origin path.
- Backend rejects requests with an Origin not in `ALLOWED_ORIGINS` for state-changing/admin calls.
- VPS firewall + tunnel means the backend API is not directly reachable from the internet; only Cloudflare (or your proxy) can reach it.
- Login has rate limiting + lockout; MFA available via `ADMIN_TOTP_SECRET`.
- Audit log records auth and content actions.

Notes:
- In-memory sessions reset on backend restart; users must log in again.
- If you ever call the backend directly from the browser (not proxied), you must add CORS headers and set the cookie to SameSite=None; Secure. The default proxied setup avoids this.
