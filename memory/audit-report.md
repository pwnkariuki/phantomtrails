# Codebase Audit Report: Phantom Trails

## Executive Summary

Phantom Trails is a full-stack Next.js 15 application (App Router) with a Go backend, combining a public-facing travel journal with an admin console for content management. The application uses TypeScript, Tailwind CSS v4, shadcn/ui components, Framer Motion for animations, and Sonner for toasts.

## Architecture

### Frontend (Next.js 15 + React 19 + TypeScript)

**Structure:**
- `src/app/` - Next.js app router routes
  - `src/app/(public)` - Public marketing/content routes (home, journal, trails, privacy, support, terms, sitemap)
  - `src/app/admin` - Internal admin console (dashboard, posts, destinations, gallery, settings, partnerships, gallery)
  - `src/app/layout.tsx` - Root layout with metadata, LoadingContext provider, and Sonner Toaster
- `src/components/` - Reusable UI components (shadcn/ui primitives + custom components)
  - `src/components/admin/` - Admin-specific components (AdminPosts, AdminDestinations, AdminGallery, AdminDashboard, JournalEditor, ImageUpload)
  - `src/components/ui/` - shadcn/ui primitives (button, input, dialog, table, select, etc.)
- `src/context/LoadingContext.tsx` - Loading state management
- `src/data/` - Static data (posts.ts, destinations.ts) with seed data
- `src/lib/` - Utilities (utils.ts, auth.ts)

**Key Frontend Features:**
- Journal homepage with filtered post grid, lazy loading, framer-motion animations
- Admin console with authenticated access via session cookies
- Post creation/editing with rich text, images, and quotes via JournalEditor
- Destination management with category selection and detail fields
- Visual gallery management
- Admin authentication middleware enforced through Next.js middleware

### Backend (Go API)

**Structure:** `backend/` directory with standalone Go HTTP server
- `main.go` - Entry point, initializes data loading and routes
- `handlers.go` - HTTP request handlers for all API endpoints
- `store.go` - Data storage (PostgreSQL via pgx ORM OR JSON file fallback)
- `auth.go` - Session management, TOTP MFA, login rate limiting, password verification

**Key Backend Features:**
- **Dual storage**: PostgreSQL when `DATABASE_URL` is set, JSON file fallback otherwise
- **Admin authentication**: HMAC-signed session cookies with bcrypt password hashing
- **TOTP MFA**: Time-based one-time password support for admin login
- **Rate limiting**: 5 failed login attempts → 15-minute lockout
- **Origin validation**: CSRF protection via `ALLOWED_ORIGINS` / `FRONTEND_ORIGIN`
- **Cloudflare Access integration**: Optional `REQUIRE_CF_ACCESS` header check
- **Audit logging**: All auth and content actions logged to file

### Data Flow

1. **Public pages** fetch data from `/api/posts` and `/api/destinations` endpoints
2. **Admin operations** go through Next.js middleware → session verification → handler
3. **Data persistence**: JSON file (`data.json`) when no DATABASE_URL, PostgreSQL when available
4. **Seed data**: Initial posts and destinations embedded in `backend/seed.json`

## Implementation Details

### Frontend Components

| Component | Purpose | Key Features |
|-----------|---------|-------------|
| `Journal.tsx` | Public journal homepage | Grid layout, lazy-loading images, framer-motion staggered animations, tag badges, read time/date metadata |
| `AdminPosts.tsx` | Admin post management | CRUD operations via API, table with dropdown actions, search/filter, image upload integration |
| `JournalEditor.tsx` | Rich text editor | Text/quote/image blocks, drag reordering, delete per block, autosave indicator |
| `AdminDestinations.tsx` | Destination database management | Category/select fields, size badges, fact display, delete functionality |
| `AdminGallery.tsx` | Visual gallery management | Image upload previews, batch selection, delete per image |
| `AdminDashboard.tsx` | Admin overview | Stats cards, recent activity feed, pro tip overlay |
| `ImageUpload.tsx` | File upload component | Data URL previews, single/multiple mode, remove individual images |

### Backend Endpoints

| Endpoint | Method | Auth Required | Description |
|----------|--------|---------------|-------------|
| `/api/health` | GET | No | Health check |
| `/api/auth/login` | POST | No | Admin login with TOTP MFA |
| `/api/auth/logout` | POST | Yes | Session termination |
| `/api/auth/session` | GET | Yes | Session verification |
| `/api/auth/totp/setup` | GET | Yes | TOTP secret generation |
| `/api/posts` | GET/POST | Yes (POST) | List/create posts |
| `/api/posts/{id}` | GET/PUT/DELETE | Yes | Post by ID operations |
| `/api/destinations` | GET/POST | Yes (POST) | List/create destinations |
| `/api/destinations/{id}` | GET/PUT/DELETE | Yes | Destination by ID operations |

### Storage Strategy

- **Primary**: PostgreSQL via `pgxpool` when `DATABASE_URL` env var is set
- **Fallback**: JSON file (`data.json`) when no database configured
- **Seed data**: Embedded in `backend/seed.json`, loaded on first run
- **Persistence**: `persistLocked()` writes to JSON file or relies on DB transactions

### Security Implementation

1. **Session Management**:
   - HMAC-signed base64url-encoded JWT-like tokens
   - 7-hour expiry with revocation support
   - HttpOnly, Secure (HTTPS), SameSite=Strict cookies

2. **Authentication Flow**:
   - Login validates username/password (bcrypt when `ADMIN_PASSWORD_HASH` set, plaintext fallback)
   - TOTP MFA optionally required via `ADMIN_TOTP_SECRET`
   - Rate limiting: 5 attempts → 15-minute lockout per IP
   - Session verification in middleware and handler layer

3. **Origin Validation**:
   - `validOrigin()` checks `Origin` header against `ALLOWED_ORIGINS`/`FRONTEND_ORIGIN`
   - Applied to all admin and protected API routes
   - Prevents CSRF from arbitrary origins

4. **Cloudflare Access** (optional):
   - `REQUIRE_CF_ACCESS=true` enforces `CF-Access-Authenticated-User-Email` header
   - Used in production with Cloudflare tunnel

5. **Cookie Security**:
   - `secureCookies()` enables `Secure` flag in production
   - Default `SameSite=Strict` prevents CSRF

## Gaps and Observations

### Strengths
- ✅ Clean separation of concerns between frontend and backend
- ✅ Dual storage strategy (PostgreSQL + JSON fallback) for flexibility
- ✅ Comprehensive security: rate limiting, origin validation, HMAC sessions, TOTP MFA
- ✅ Consistent dark theme with teal/amber accent colors throughout
- ✅ Accessible UI with proper contrast and focus states
- ✅ shadcn/ui component library properly integrated with Tailwind CSS v4
- ✅ Framer Motion animations enhance UX without being distracting
- ✅ Full audit logging for security and monitoring
- ✅ Responsive design working across breakpoints

### Areas for Improvement

1. **Destination API persistence**: `AdminDestinations` form submits but shows "simulated" success - no actual backend integration for creating destinations via the API

2. **Gallery API persistence**: `AdminGallery` upload is simulated - images previews work locally but no API endpoint to persist them

3. **Partnerships module**: `AdminPartnerships.tsx` exists but was not deeply examined; may need similar audit

4. **No input validation on the Go backend**: `readJSON` decodes into `map[string]any` with minimal type validation - could cause panics on malformed requests

5. **No CORS headers**: Backend Go server doesn't set CORS headers; handled by Next.js rewrites in production

6. **Crypto deprecation**: TOTP/HOTP uses `sha1` (golang.org/x/crypto/bcrypt is used for passwords, but HOTP implements SHA1 intentionally per RFC 4226)

7. **Session store is in-memory**: Sessions reset on backend restart; no persistence layer for session records

8. **Image upload missing**: `ImageUpload` component works for preview but has no backend endpoint to actually store uploaded images

### Technical Debt

1. **Go backend uses JSON file as primary storage when no DATABASE_URL**: This was likely intentional for local development but should be documented clearly

2. **Hardcoded defaults in auth**: `ADMIN_USERNAME` defaults to "admin", `ADMIN_PASSWORD` defaults to "phantom" - not secure for production without env vars

3. **No OpenAPI/specification**: API endpoints documented only in code comments, not in machine-readable format

4. **Middleware could be more efficient**: Current middleware checks session for ALL protected routes even when Origin validation would already reject

## Conclusion

Phantom Trails is a well-implemented full-stack application with a clean architecture, good security practices, and consistent design. The frontend-backend communication is properly structured, and the dual storage approach makes it easy to deploy either locally (JSON) or in production (PostgreSQL). 

The main gaps are in the admin content management flow - destinations and gallery have UI but lack full API integration, and the partnerships module needs similar attention. The security implementation is thorough and well-conceived, though the in-memory session store and default credentials warrant attention for production hardening.

**Overall assessment**: B+ - Strong foundation with minor integration gaps in the admin content management features.