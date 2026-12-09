# Implementation Plan: PostgreSQL Backend + TOTP SHA256

## Priority Order
1. TOTP Algorithm upgrade (auth.go) - SHA1 → SHA256
2. Session storage in PostgreSQL (auth.go) - replace in-memory maps
3. Gallery API endpoints (handlers.go + store.go) - new images table/JSON
4. Destination API confirmation (handlers.go) - ensure DB path works

## 1. TOTP Algorithm Upgrade (SHA1 → SHA256)

### File: `backend/auth.go`
- Change `hotp()` function to use `sha256` instead of `sha1`
- Update `verifyTOTP()` to use new SHA256 HOTP
- Maintain backward compatibility with existing TOTP secrets

**Changes needed:**
- `hotp(key []byte, counter int64) string` - change `hmac.New(sha1.New, key)` to `hmac.New(sha256.New, key)`
- `verifyTOTP(code string) bool` - no change needed if we update hotp solely

## 2. Session Storage in PostgreSQL

### File: `backend/auth.go`
- Replace in-memory `sessions` map with PostgreSQL queries
- Use existing `store.pool` from `store.go`
- Session table needs to be created (or use existing approach)

**Approach:** 
- Sessions table: `CREATE TABLE sessions (id TEXT PRIMARY KEY, username TEXT, created_at INTEGER, revoked BOOLEAN DEFAULT FALSE)`
- `createSessionToken()` - insert into sessions table
- `verifySessionToken()` - query from sessions table
- `revokeSession()` - UPDATE revoked = TRUE
- `revokeAllSessions()` - UPDATE all to revoked = TRUE

**Dependencies:**
- Need to import `github.com/jackc/pgx/v5` and `github.com/jackc/pgx/v5/pgxpool` (already in store.go)
- Need to ensure `store.pool` is initialized before auth operations

## 3. Gallery API Endpoints

### File: `backend/handlers.go`
- Add `GET /api/gallery` - list gallery images
- Add `POST /api/gallery` - add new gallery image
- Add `DELETE /api/gallery/{id}` - delete gallery image

### File: `backend/store.go`
- Add `GalleryImage` struct
- Add gallery images to store struct
- Implement CRUD methods for gallery images
- Can store as JSON or separate table

**Options:**
a) Separate PostgreSQL table: `CREATE TABLE gallery_images (id SERIAL PRIMARY KEY, url TEXT, title TEXT, created_at INTEGER)`
b) Store as JSON in existing destinations or new config table
c) Simple approach: store gallery images as JSONB in a lightweight table

### File: `backend/handlers.go` (existing patterns)
- Follow existing `handleDestinations` pattern
- Validate origins, require admin where appropriate
- Audit logging

## 4. Destination API (Confirmation)
- Verify `handleDestinations` / `handleDestinationByID` work with PostgreSQL
- The existing code in store.go already supports DB path
- Just need to ensure `DATABASE_URL` is set properly in production

---
*Implementation proceeding in priority order. Starting with TOTP SHA256 upgrade.*