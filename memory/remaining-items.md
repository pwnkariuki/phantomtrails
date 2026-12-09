# Remaining Items to Implement

## 1. Partnerships Module Examination

### Current Status
- `src/components/admin/AdminPartnerships.tsx` exists
- Needs audit similar to destinations/gallery
- Likely has UI form but may lack backend integration

### Actions Needed
- Examine `AdminPartnerships.tsx` component
- Determine if it has API integration or is simulated
- Decide on storage strategy (PostgreSQL table or JSON)
- Implement API endpoints if needed

## 2. Production Environment Variables

### Required Variables for Production
Based on `backend/auth.go` and `backend/handlers.go`:

| Variable | Description | Default/Required |
|----------|-------------|------------------|
| `ADMIN_USERNAME` | Admin username | Required (default: "admin") |
| `ADMIN_PASSWORD_HASH` | bcrypt hash of password | Required for production |
| `ADMIN_SESSION_SECRET` | HMAC key for session cookies | Required (long random string) |
| `ADMIN_TOTP_SECRET` | Base32 TOTP secret (optional, enables MFA) | Optional |
| `DATABASE_URL` | PostgreSQL connection string | Required for DB mode |
| `COOKIE_SECURE` | Set to "true" behind HTTPS | Recommended: "true" |
| `ALLOWED_ORIGINS` | Comma-separated frontend origins | Required for CSRF protection |
| `AUDIT_LOG_FILE` | Path for audit log | Default: "audit.log" |

### Sample .env Production Configuration
```
ADMIN_USERNAME=admin
ADMIN_PASSWORD_HASH=$2a$14$<bcrypt-hash>
ADMIN_SESSION_SECRET=a-very-long-random-string-min-32-chars
ADMIN_TOTP_SECRET=JBSWY3DHP3P2QASX
DATABASE_URL=postgres://user:password@host:5432/phantomtrails?sslmode=disable
COOKIE_SECURE=true
ALLOWED_ORIGINS=https://phantomtrails.com
AUDIT_LOG_FILE=/app/data/audit.log
```

## 3. CORS Configuration

### Current State
- Go backend (`main.go`) has no CORS headers
- In production with Cloudflare tunnel, CORS is handled by the proxy
- For direct access or development, CORS headers needed

### Options
a) **Add CORS middleware to Go backend**
   - Use a library like `github.com/rs/cors` or manual header setting
   - Add `Access-Control-Allow-Origin`, `Access-Control-Allow-Methods`, etc.

b) **Document that Cloudflare tunnel handles this**
   - In production with tunnel, the proxy manages CORS
   - Only needed for direct VPS access

c) **Development-only CORS headers**
   - Add middleware that only runs in non-production

### Recommended Approach
Add basic CORS headers in the Go handler for development, with documentation that production uses Cloudflare tunnel.

## 4. Full Frontend Integration for Gallery & Destinations

### Gallery Frontend
- `AdminGallery` component has UI with image upload previews
- Needs API calls to new endpoints:
  - `POST /api/gallery` - add images
  - `DELETE /api/gallery/{id}` - remove images
- Current state: simulated uploads with previews

### Destinations Frontend  
- `AdminDestinations` component has form
- Needs API calls to existing endpoints:
  - `POST /api/destinations` - create destination
  - `PUT /api/destinations/{id}` - update
  - `DELETE /api/destinations/{id}` - delete
- Current state: "simulated" success messages

### Actions Needed
- Update `AdminDestinations` to make real API calls
- Update `AdminGallery` to make real API calls
- Handle loading states and errors from API

---
*Prioritized order: Partnerships examination → Env vars → CORS → Frontend integration*