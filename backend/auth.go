package main

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"strings"
	"time"
)

type sessionPayload struct {
	Username string `json:"u"`
	Expires  int64  `json:"exp"`
}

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

func base64URLEncode(raw []byte) string {
	return base64.RawURLEncoding.EncodeToString(raw)
}

func base64URLDecode(value string) ([]byte, error) {
	return base64.RawURLEncoding.DecodeString(value)
}

func createSessionToken(username string) (string, error) {
	payload, err := json.Marshal(sessionPayload{
		Username: username,
		Expires:  time.Now().Add(7 * 24 * time.Hour).UnixMilli(),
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
	return payload.Username, true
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
