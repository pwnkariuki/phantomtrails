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

- `npm run dev` � start the development server
- `npm run build` � production build
- `npm run start` � start the production server
- `npm run lint` � run ESLint

## Structure

- `src/app/(public)` � public marketing/content routes
- `src/app/admin` � internal admin console
- `src/app/api` � API route handlers
- `src/components` � public + admin components, shadcn/ui primitives
- `src/context` � app contexts
- `src/data` � static content data
- `src/lib` � shared utilities and data store

## Admin

Admin auth lives behind `src/middleware.ts` using the `admin_session` cookie.
The admin login accepts the credentials configured in `src/app/admin/login/page.tsx`.
