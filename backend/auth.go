package main

import (
	"context"
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"encoding/base32"
	"encoding/base64"
	"encoding/binary"
	"encoding/hex"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings"
	"sync"
	"time"

	"golang.org/x/crypto/bcrypt"
)

type sessionPayload struct {
	Username string `json:"u"`
	SessionID string `json:"sid"`
	Expires   int64  `json:"exp"`
}

type sessionRecord struct {
	ID        string
	Username  string
	CreatedAt int64
	Revoked   bool
}

// In-memory session storage fallback for development without DB
var (
	sessions   = map[string]*sessionRecord{}
	sessionsMu sync.Mutex
)

// Login attempt tracking remains in-memory (temporary by design)
type loginAttempt struct {
	Failures     int
	LockedUntil  time.Time
	LastAttempt  time.Time
}

var (
	loginAttempts   = map[string]*loginAttempt{}
	loginAttemptsMu sync.Mutex
)

func adminUsername() string {
	if value := os.Getenv("ADMIN_USERNAME"); value != "" {
		return value
	}
	return "admin"
}

func adminPassword() string {
	if value := os.Getenv("ADMIN_PASSWORD"); value != "" {
		return value
	}
	return "phantom"
}

func sessionSecret() string {
	if value := os.Getenv("ADMIN_SESSION_SECRET"); value != "" {
		return value
	}
	if value := os.Getenv("ADMIN_PASSWORD"); value != "" {
		return value
	}
	return "phantom-trails-development-secret"
}

func secureCookies() bool {
	return os.Getenv("COOKIE_SECURE") == "true" || os.Getenv("NODE_ENV") == "production"
}

func verifyPassword(password string) bool {
	if hash := os.Getenv("ADMIN_PASSWORD_HASH"); hash != "" {
		return bcrypt.CompareHashAndPassword([]byte(hash), []byte(password)) == nil
	}
	return password == adminPassword()
}

func totpSecret() string {
	return strings.TrimSpace(os.Getenv("ADMIN_TOTP_SECRET"))
}

func verifyTOTP(code string) bool {
	secret := totpSecret()
	if secret == "" {
		return true
	}
	key, err := base32.StdEncoding.WithPadding(base32.NoPadding).DecodeString(strings.ToUpper(secret))
	if err != nil {
		return false
	}
	code = strings.TrimSpace(code)
	now := time.Now().Unix() / 30
	for _, offset := range []int64{-1, 0, 1} {
		if hotp(key, now+offset) == code {
			return true
		}
	}
	return false
}

func hotp(key []byte, counter int64) string {
	buf := make([]byte, 8)
	binary.BigEndian.PutUint64(buf, uint64(counter))
	mac := hmac.New(sha256.New, key)
	mac.Write(buf)
	sum := mac.Sum(nil)
	offset := sum[len(sum)-1] & 0x0f
	value := int(sum[offset]&0x7f)<<24 |
		int(sum[offset+1])<<16 |
		int(sum[offset+2])<<8 |
		int(sum[offset+3])
	return fmt.Sprintf("%06d", value%1000000)
}

func base64URLEncode(raw []byte) string {
	return base64.RawURLEncoding.EncodeToString(raw)
}

func base64URLDecode(value string) ([]byte, error) {
	return base64.RawURLEncoding.DecodeString(value)
}

func newSessionID() string {
	buf := make([]byte, 16)
	if _, err := rand.Read(buf); err != nil {
		return hex.EncodeToString([]byte(time.Now().String()))
	}
	return hex.EncodeToString(buf)
}

func createSessionToken(username string) (string, error) {
	sessionID := newSessionID()
	createdAt := time.Now().UnixMilli()
	expires := time.Now().Add(7 * 24 * time.Hour).UnixMilli()

	// Store session in PostgreSQL if using DB, otherwise in-memory fallback
	if store.useDB {
		ctx := context.Background()
		_, err := store.pool.Exec(ctx, `
			INSERT INTO sessions (id, username, created_at, revoked)
			VALUES ($1, $2, $3, false)
		`, sessionID, username, createdAt)
		if err != nil {
			return "", err
		}
	} else {
		// In-memory fallback for development without DB
		sessionsMu.Lock()
		sessions[sessionID] = &sessionRecord{
			ID:        sessionID,
			Username:  username,
			CreatedAt: createdAt,
			Revoked:   false,
		}
		sessionsMu.Unlock()
	}

	payload, err := json.Marshal(sessionPayload{
		Username:  username,
		SessionID: sessionID,
		Expires:   expires,
	})
	if err != nil {
		return "", err
	}
	encodedPayload := base64URLEncode(payload)
	mac := hmac.New(sha256.New, []byte(sessionSecret()))
	mac.Write([]byte(encodedPayload))
	signature := base64URLEncode(mac.Sum(nil))
	return encodedPayload + "." + signature, nil
}

func verifySessionToken(token string) (string, bool) {
	parts := strings.Split(token, ".")
	if len(parts) != 2 {
		return "", false
	}

	mac := hmac.New(sha256.New, []byte(sessionSecret()))
	mac.Write([]byte(parts[0]))
	expected := mac.Sum(nil)
	signature, err := base64URLDecode(parts[1])
	if err != nil || !hmac.Equal(signature, expected) {
		return "", false
	}

	rawPayload, err := base64URLDecode(parts[0])
	if err != nil {
		return "", false
	}
	var payload sessionPayload
	if err := json.Unmarshal(rawPayload, &payload); err != nil {
		return "", false
	}
	if payload.Username != adminUsername() {
		return "", false
	}
	if payload.Expires <= time.Now().UnixMilli() {
		return "", false
	}
	if payload.SessionID == "" {
		return "", false
	}

	// Verify session exists and is not revoked
	if store.useDB {
		ctx := context.Background()
		var revoked bool
		err := store.pool.QueryRow(ctx, `
			SELECT revoked FROM sessions WHERE id = $1 AND username = $2
		`, payload.SessionID, payload.Username).Scan(&revoked)
		if err != nil {
			return "", false
		}
		if revoked {
			return "", false
		}
	} else {
		// In-memory fallback
		sessionsMu.Lock()
		defer sessionsMu.Unlock()
		record, ok := sessions[payload.SessionID]
		if !ok || record.Revoked || record.Username != payload.Username {
			return "", false
		}
	}
	return payload.Username, true
}

func revokeSession(token string) {
	parts := strings.Split(token, ".")
	if len(parts) != 2 {
		return
	}
	rawPayload, err := base64URLDecode(parts[0])
	if err != nil {
		return
	}
	var payload sessionPayload
	if err := json.Unmarshal(rawPayload, &payload); err != nil {
		return
	}

	if store.useDB {
		ctx := context.Background()
		_, _ = store.pool.Exec(ctx, `
			UPDATE sessions SET revoked = true WHERE id = $1 AND username = $2
		`, payload.SessionID, payload.Username)
	} else {
		sessionsMu.Lock()
		defer sessionsMu.Unlock()
		if record, ok := sessions[payload.SessionID]; ok {
			record.Revoked = true
		}
	}
}

func revokeAllSessions() {
	if store.useDB {
		ctx := context.Background()
		_, _ = store.pool.Exec(ctx, `
			UPDATE sessions SET revoked = true WHERE username = $1
		`, adminUsername())
	} else {
		sessionsMu.Lock()
		defer sessionsMu.Unlock()
		for _, record := range sessions {
			record.Revoked = true
		}
	}
}

func sessionCookie(token string) *http.Cookie {
	cookie := &http.Cookie{
		Name:     "admin_session",
		Value:    token,
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteStrictMode,
		MaxAge:   604800,
	}
	if secureCookies() {
		cookie.Secure = true
	}
	return cookie
}

func clearSessionCookie() *http.Cookie {
	cookie := &http.Cookie{
		Name:     "admin_session",
		Value:    "",
		Path:     "/",
		HttpOnly: true,
		SameSite: http.SameSiteStrictMode,
		MaxAge:   -1,
	}
	if secureCookies() {
		cookie.Secure = true
	}
	return cookie
}

func checkLoginRateLimit(key string) (bool, time.Duration) {
	now := time.Now()
	loginAttemptsMu.Lock()
	defer loginAttemptsMu.Unlock()

	entry, exists := loginAttempts[key]
	if !exists {
		loginAttempts[key] = &loginAttempt{Failures: 0, LastAttempt: now}
		entry = loginAttempts[key]
	}
	if !entry.LockedUntil.IsZero() && now.Before(entry.LockedUntil) {
		return false, entry.LockedUntil.Sub(now)
	}
	if !entry.LockedUntil.IsZero() && now.After(entry.LockedUntil) {
		entry.Failures = 0
		entry.LockedUntil = time.Time{}
	}
	if entry.Failures >= 5 {
		entry.LockedUntil = now.Add(15 * time.Minute)
		return false, 15 * time.Minute
	}
	entry.LastAttempt = now
	return true, 0
}

func recordLoginFailure(key string) {
	loginAttemptsMu.Lock()
	defer loginAttemptsMu.Unlock()
	entry, exists := loginAttempts[key]
	if !exists {
		entry = &loginAttempt{}
		loginAttempts[key] = entry
	}
	entry.Failures++
	entry.LastAttempt = time.Now()
	if entry.Failures >= 5 {
		entry.LockedUntil = time.Now().Add(15 * time.Minute)
	}
}

func resetLoginAttempts(key string) {
	loginAttemptsMu.Lock()
	defer loginAttemptsMu.Unlock()
	delete(loginAttempts, key)
}
