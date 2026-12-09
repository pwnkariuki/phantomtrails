# Items Requiring User Input

## 1. Destination API Full Integration
- **Current**: `AdminDestinations` form simulates success, no real API calls
- **Needed**: Implement `POST /api/destinations` in Go backend
- **Decision**: Storage strategy (PostgreSQL vs JSON fallback)
- **Impact**: Frontend form needs real API integration

## 2. Gallery API Integration
- **Current**: `AdminGallery` has image upload previews but no backend persistence
- **Needed**: Image upload API endpoint (`POST /api/gallery`)
- **Decision**: Storage approach (local filesystem, Cloudinary, S3, or PostgreSQL JSON)
- **Impact**: Current mock data replaced with real API calls

## 3. Partnerships Module Status
- **Current**: `AdminPartnerships.tsx` exists but needs audit
- **Needed**: Examine component, decide on API integration
- **Decision**: What fields to store, how to manage partnerships

## 4. Session Store Persistence
- **Current**: In-memory sessions reset on backend restart
- **Needed**: Choose persistence strategy
- **Options**:
  a) PostgreSQL (requires DATABASE_URL)
  b) JSON file (DATA_FILE env var)
  c) Document as dev-only limitation
  d) External store (Redis)

## 5. Production Environment Variables
- **Current**: Defaults: `admin`/`phantom` credentials
- **Needed for production**: Set these env vars
  - `ADMIN_USERNAME` - custom username
  - `ADMIN_PASSWORD_HASH` - bcrypt hash (recommended)
  - `ADMIN_SESSION_SECRET` - long random key
  - `ADMIN_TOTP_SECRET` - optional MFA
  - `DATABASE_URL` - PostgreSQL connection or empty for JSON
  - `COOKIE_SECURE=true` - behind HTTPS
  - `ALLOWED_ORIGINS` - frontend domain

## 6. CORS Configuration
- **Current**: Go backend has no CORS headers
- **Needed**: Decision on CORS approach
- **Context**: Cloudflare tunnel handles this in production; needed for direct access

## 7. TOTP Algorithm (SHA1 vs SHA256)
- **Current**: HOTP uses SHA1 (RFC 4226 standard)
- **Decision**: Keep SHA1 for backward compatibility or upgrade to SHA256?

---
*Please review and approve these items so I can proceed with the implementation.*