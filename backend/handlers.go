package main

import (
	"crypto/rand"
	"encoding/base32"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"regexp"
	"strconv"
	"strings"
	"time"
)

type apiError struct {
	Error string `json:"error"`
}

func writeJSON(w http.ResponseWriter, status int, value any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(value)
}

func readJSON(r *http.Request) (map[string]any, error) {
	defer r.Body.Close()
	var value map[string]any
	if err := json.NewDecoder(r.Body).Decode(&value); err != nil {
		return nil, err
	}
	return value, nil
}

func stringField(body map[string]any, key string, fallback string) string {
	value, ok := body[key]
	if !ok {
		return fallback
	}
	text, ok := value.(string)
	if !ok {
		return fallback
	}
	return text
}

func slugify(value string) string {
	value = strings.ToLower(strings.TrimSpace(value))
	re := regexp.MustCompile(`[^a-z0-9]+`)
	value = re.ReplaceAllString(value, "-")
	return strings.Trim(value, "-")
}

func clientKey(r *http.Request) string {
	value := r.Header.Get("X-Forwarded-For")
	if value == "" {
		return r.RemoteAddr
	}
	return strings.TrimSpace(strings.Split(value, ",")[0])
}

func requireCloudflareAccess(r *http.Request) bool {
	if os.Getenv("REQUIRE_CF_ACCESS") != "true" {
		return true
	}
	return r.Header.Get("CF-Access-Authenticated-User-Email") != ""
}

func validOrigin(r *http.Request) bool {
	origin := r.Header.Get("Origin")
	if origin == "" {
		return true
	}
	allowed := os.Getenv("ALLOWED_ORIGINS")
	if allowed == "" {
		allowed = os.Getenv("FRONTEND_ORIGIN")
	}
	if allowed == "" {
		return true
	}
	for _, candidate := range strings.Split(allowed, ",") {
		if strings.TrimSpace(candidate) == origin {
			return true
		}
	}
	return false
}

func requireAdmin(w http.ResponseWriter, r *http.Request) bool {
	if !validOrigin(r) {
		writeJSON(w, http.StatusForbidden, apiError{Error: "Invalid origin"})
		return false
	}
	if !requireCloudflareAccess(r) {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Unauthorized"})
		return false
	}
	cookie, err := r.Cookie("admin_session")
	if err != nil {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Unauthorized"})
		return false
	}
	if _, ok := verifySessionToken(cookie.Value); !ok {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Unauthorized"})
		return false
	}
	return true
}

func auditLog(event string, username string, r *http.Request, details string) {
	entry := map[string]any{
		"time":     time.Now().UTC().Format(time.RFC3339),
		"event":    event,
		"username": username,
		"ip":       clientKey(r),
		"details":  details,
	}
	raw, _ := json.Marshal(entry)
	log.Printf("AUDIT %s", string(raw))
	logFile := os.Getenv("AUDIT_LOG_FILE")
	if logFile == "" {
		logFile = "audit.log"
	}
	file, err := os.OpenFile(logFile, os.O_APPEND|os.O_CREATE|os.O_WRONLY, 0600)
	if err != nil {
		return
	}
	defer file.Close()
	_, _ = file.Write(append(raw, '\n'))
}

func handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func handleLogin(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
		return
	}
	if !validOrigin(r) {
		writeJSON(w, http.StatusForbidden, apiError{Error: "Invalid origin"})
		return
	}
	if !requireCloudflareAccess(r) {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Unauthorized"})
		return
	}

	key := clientKey(r)
	allowed, retryAfter := checkLoginRateLimit(key)
	if !allowed {
		auditLog("login_rate_limited", "", r, fmt.Sprintf("retry_after=%s", retryAfter))
		writeJSON(w, http.StatusTooManyRequests, apiError{Error: "Too many login attempts. Try again later."})
		return
	}

	body, err := readJSON(r)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
		return
	}

	username := stringField(body, "username", "")
	password := stringField(body, "password", "")
	code := stringField(body, "code", "")
	if username != adminUsername() || !verifyPassword(password) {
		recordLoginFailure(key)
		auditLog("login_failed", username, r, "invalid_password")
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Invalid credentials"})
		return
	}
	if totpSecret() != "" && code == "" {
		writeJSON(w, http.StatusUnauthorized, map[string]any{"error": "TOTP code required", "requiresMfa": true})
		return
	}
	if !verifyTOTP(code) {
		recordLoginFailure(key)
		auditLog("login_failed", username, r, "invalid_totp")
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Invalid credentials"})
		return
	}

	resetLoginAttempts(key)
	token, err := createSessionToken(username)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, apiError{Error: "Could not create session"})
		return
	}
	auditLog("login_success", username, r, "")
	http.SetCookie(w, sessionCookie(token))
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func handleLogout(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
		return
	}
	if cookie, err := r.Cookie("admin_session"); err == nil {
		revokeSession(cookie.Value)
	}
	auditLog("logout", adminUsername(), r, "")
	http.SetCookie(w, clearSessionCookie())
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func handleTOTPSetup(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
		return
	}
	if !requireAdmin(w, r) {
		return
	}
	buf := make([]byte, 20)
	if _, err := rand.Read(buf); err != nil {
		writeJSON(w, http.StatusInternalServerError, apiError{Error: "Could not generate secret"})
		return
	}
	secret := base32.StdEncoding.WithPadding(base32.NoPadding).EncodeToString(buf)
	issuer := "Phantom%20Trails"
	account := adminUsername()
	otpauth := fmt.Sprintf("otpauth://totp/%s:%s?secret=%s&issuer=%s&algorithm=SHA1&digits=6&period=30", issuer, account, secret, issuer)
	auditLog("totp_setup_generated", adminUsername(), r, "")
	writeJSON(w, http.StatusOK, map[string]string{
		"secret":  secret,
		"otpauth": otpauth,
	})
}

func handleSession(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodGet {
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
		return
	}
	cookie, err := r.Cookie("admin_session")
	if err != nil {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Unauthorized"})
		return
	}
	username, ok := verifySessionToken(cookie.Value)
	if !ok {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Unauthorized"})
		return
	}
	writeJSON(w, http.StatusOK, map[string]any{"authenticated": true, "username": username})
}

func handlePosts(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		writeJSON(w, http.StatusOK, store.ListPosts())
	case http.MethodPost:
		if !requireAdmin(w, r) {
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		title := stringField(body, "title", "")
		coverImage := stringField(body, "coverImage", "")
		if title == "" || coverImage == "" {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Title and cover image are required"})
			return
		}
		tag := stringField(body, "tag", "")
		author := stringField(body, "author", "Brian")

		// Validate and parse sections
		sections := []PostSection{}
		if sectionsRaw, ok := body["sections"].([]any); ok {
			for _, raw := range sectionsRaw {
				if sectionMap, ok := raw.(map[string]any); ok {
					typeVal := stringField(sectionMap, "type", "text")
					if typeVal != "text" && typeVal != "image" && typeVal != "quote" {
						writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid section type"})
						return
					}
					sections = append(sections, PostSection{
						ID:      stringField(sectionMap, "id", ""),
						Type:    typeVal,
						Content: stringField(sectionMap, "content", ""),
						Image:   stringField(sectionMap, "image", ""),
						Caption: stringField(sectionMap, "caption", ""),
					})
				}
			}
		}

		post := Post{
			ID:       fmt.Sprintf("post-%d", time.Now().UnixMilli()),
			Slug:     fmt.Sprintf("%s-%d", slugify(title), time.Now().UnixMilli()),
			Title:    title,
			Excerpt:  stringField(body, "excerpt", ""),
			Date:     time.Now().Format("January 2, 2006"),
			ReadTime: "5 min read",
			Tag:      tag,
			Image:    coverImage,
			Author:   author,
			Sections: sections,
		}
		if post.Excerpt == "" {
			for _, section := range post.Sections {
				if section.Type == "text" && section.Content != "" {
					post.Excerpt = section.Content
					if len(post.Excerpt) > 180 {
						post.Excerpt = post.Excerpt[:180] + "..."
					}
					break
				}
			}
		}
		created := store.CreatePost(post)
		auditLog("post_created", adminUsername(), r, created.ID)
		writeJSON(w, http.StatusCreated, created)
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handlePostByID(w http.ResponseWriter, r *http.Request) {
	id := r.PathValue("id")
	switch r.Method {
	case http.MethodGet:
		post, ok := store.GetPost(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Post not found"})
			return
		}
		writeJSON(w, http.StatusOK, post)
	case http.MethodPut:
		if !requireAdmin(w, r) {
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		current, ok := store.GetPost(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Post not found"})
			return
		}
		updated := current
		if value, ok := body["title"].(string); ok {
			updated.Title = value
		}
		if value, ok := body["tag"].(string); ok {
			updated.Tag = value
		}
		if value, ok := body["author"].(string); ok {
			updated.Author = value
		}
		if value, ok := body["image"].(string); ok {
			updated.Image = value
		}
		if value, ok := body["coverImage"].(string); ok {
			updated.Image = value
		}
		if value, ok := body["slug"].(string); ok {
			updated.Slug = value
		}
		if sections, ok := body["sections"].([]any); ok {
			updated.Sections = []PostSection{}
			for _, raw := range sections {
				if section, ok := raw.(map[string]any); ok {
					updated.Sections = append(updated.Sections, PostSection{
						ID:      stringField(section, "id", ""),
						Type:    stringField(section, "type", "text"),
						Content: stringField(section, "content", ""),
						Image:   stringField(section, "image", ""),
						Caption: stringField(section, "caption", ""),
					})
				}
			}
		}
		if value, ok := body["excerpt"].(string); ok {
			updated.Excerpt = value
		}
		result, _ := store.UpdatePost(id, updated)
		auditLog("post_updated", adminUsername(), r, id)
		writeJSON(w, http.StatusOK, result)
	case http.MethodDelete:
		if !requireAdmin(w, r) {
			return
		}
		removed, ok := store.DeletePost(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Post not found"})
			return
		}
		auditLog("post_deleted", adminUsername(), r, id)
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "post": removed})
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handleDestinations(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		writeJSON(w, http.StatusOK, store.ListDestinations())
	case http.MethodPost:
		if !requireAdmin(w, r) {
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		title := stringField(body, "title", "")
		if title == "" {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Title is required"})
			return
		}
		// Validate category
		category := stringField(body, "category", "Wildlife")
		if category != "Wildlife" && category != "Hiking" && category != "Beaches" && category != "Road Trips" && category != "Culture" {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid category"})
			return
		}
		destination := Destination{
			ID:          time.Now().UnixMilli(),
			Slug:        fmt.Sprintf("%s-%d", slugify(title), time.Now().UnixMilli()),
			Title:       title,
			Category:    category,
			Image:       stringField(body, "image", ""),
			Fact:        stringField(body, "fact", ""),
			Size:        "small",
			Description: stringField(body, "description", ""),
			Details:     []DestinationDetail{},
		}
		if details, ok := body["details"].([]any); ok {
			for _, raw := range details {
				if detail, ok := raw.(map[string]any); ok {
					destination.Details = append(destination.Details, DestinationDetail{
						Label: stringField(detail, "label", ""),
						Value: stringField(detail, "value", ""),
					})
				}
			}
		}
		created := store.CreateDestination(destination)
		auditLog("destination_created", adminUsername(), r, fmt.Sprintf("%d", created.ID))
		writeJSON(w, http.StatusCreated, created)
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handleDestinationByID(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid destination id"})
		return
	}
	switch r.Method {
	case http.MethodGet:
		destination, ok := store.GetDestination(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Destination not found"})
			return
		}
		writeJSON(w, http.StatusOK, destination)
	case http.MethodPut:
		if !requireAdmin(w, r) {
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		current, ok := store.GetDestination(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Destination not found"})
			return
		}
		updated := current
		if value, ok := body["title"].(string); ok {
			updated.Title = value
		}
		if value, ok := body["slug"].(string); ok {
			updated.Slug = value
		}
		if value, ok := body["category"].(string); ok {
			updated.Category = value
		}
		if value, ok := body["image"].(string); ok {
			updated.Image = value
		}
		if value, ok := body["fact"].(string); ok {
			updated.Fact = value
		}
		if value, ok := body["size"].(string); ok {
			updated.Size = value
		} else {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Size is required"})
			return
		}
		if value, ok := body["description"].(string); ok {
			updated.Description = value
		}
		if details, ok := body["details"].([]any); ok {
			updated.Details = []DestinationDetail{}
			for _, raw := range details {
				if detail, ok := raw.(map[string]any); ok {
					updated.Details = append(updated.Details, DestinationDetail{
						Label: stringField(detail, "label", ""),
						Value: stringField(detail, "value", ""),
					})
				}
			}
		}
		result, _ := store.UpdateDestination(id, updated)
		auditLog("destination_updated", adminUsername(), r, fmt.Sprintf("%d", id))
		writeJSON(w, http.StatusOK, result)
	case http.MethodDelete:
		if !requireAdmin(w, r) {
			return
		}
		removed, ok := store.DeleteDestination(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Destination not found"})
			return
		}
		auditLog("destination_deleted", adminUsername(), r, fmt.Sprintf("%d", id))
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "destination": removed})
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handleGallery(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		writeJSON(w, http.StatusOK, store.ListGallery())
	case http.MethodPost:
		if !requireAdmin(w, r) {
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		url := stringField(body, "url", "")
		title := stringField(body, "title", "")
		if url == "" || title == "" {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "URL and title are required"})
			return
		}
		image := GalleryImage{
			URL:       url,
			Title:     title,
			CreatedAt: time.Now().UnixMilli(),
		}
		created := store.CreateGalleryImage(image)
		auditLog("gallery_created", adminUsername(), r, fmt.Sprintf("%d", created.ID))
		writeJSON(w, http.StatusCreated, created)
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handleGalleryByID(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid gallery id"})
		return
	}
	switch r.Method {
	case http.MethodGet:
		image, ok := store.GetGalleryImage(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Gallery image not found"})
			return
		}
		writeJSON(w, http.StatusOK, image)
	case http.MethodDelete:
		if !requireAdmin(w, r) {
			return
		}
		removed, ok := store.DeleteGalleryImage(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Gallery image not found"})
			return
		}
		auditLog("gallery_deleted", adminUsername(), r, fmt.Sprintf("%d", id))
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "image": removed})
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handlePartners(w http.ResponseWriter, r *http.Request) {
	switch r.Method {
	case http.MethodGet:
		writeJSON(w, http.StatusOK, store.ListPartners())
	case http.MethodPost:
		if !requireAdmin(w, r) {
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		name := stringField(body, "name", "")
		logo := stringField(body, "logo", "")
		website := stringField(body, "website", "")
		if name == "" {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Partner name is required"})
			return
		}
		partner := Partnership{
			ID:        time.Now().UnixMilli(),
			Name:      name,
			Logo:      logo,
			Website:   website,
			CreatedAt: time.Now().UnixMilli(),
		}
		created := store.CreatePartnership(partner)
		auditLog("partner_created", adminUsername(), r, fmt.Sprintf("%d", created.ID))
		writeJSON(w, http.StatusCreated, created)
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

func handlePartnerByID(w http.ResponseWriter, r *http.Request) {
	id, err := strconv.ParseInt(r.PathValue("id"), 10, 64)
	if err != nil {
		writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid partner id"})
		return
	}
	switch r.Method {
	case http.MethodGet:
		partner, ok := store.GetPartnership(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Partner not found"})
			return
		}
		writeJSON(w, http.StatusOK, partner)
	case http.MethodPut:
		if !requireAdmin(w, r) {
			return
		}
		partner, ok := store.GetPartnership(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Partner not found"})
			return
		}
		body, err := readJSON(r)
		if err != nil {
			writeJSON(w, http.StatusBadRequest, apiError{Error: "Invalid request"})
			return
		}
		if value, ok := body["name"].(string); ok {
			partner.Name = value
		}
		if value, ok := body["logo"].(string); ok {
			partner.Logo = value
		}
		if value, ok := body["website"].(string); ok {
			partner.Website = value
		}
		updated, ok := store.UpdatePartnership(id, partner)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Partner not found"})
			return
		}
		auditLog("partner_updated", adminUsername(), r, fmt.Sprintf("%d", id))
		writeJSON(w, http.StatusOK, updated)
	case http.MethodDelete:
		if !requireAdmin(w, r) {
			return
		}
		removed, ok := store.DeletePartnership(id)
		if !ok {
			writeJSON(w, http.StatusNotFound, apiError{Error: "Partner not found"})
			return
		}
		auditLog("partner_deleted", adminUsername(), r, fmt.Sprintf("%d", id))
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "partner": removed})
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}
