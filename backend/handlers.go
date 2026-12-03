package main

import (
	"encoding/json"
	"fmt"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"sync"
	"time"
)

type apiError struct {
	Error string `json:"error"`
}

var (
	loginAttempts   = map[string]struct {
		count  int
		reset  time.Time
	}{}
	loginAttemptsMu sync.Mutex
)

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

func requireAdmin(w http.ResponseWriter, r *http.Request) bool {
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

func checkLoginRateLimit(key string) bool {
	now := time.Now()
	loginAttemptsMu.Lock()
	defer loginAttemptsMu.Unlock()

	entry, exists := loginAttempts[key]
	if !exists || now.After(entry.reset) {
		loginAttempts[key] = struct {
			count int
			reset time.Time
		}{count: 1, reset: now.Add(15 * time.Minute)}
		return true
	}
	if entry.count >= 5 {
		return false
	}
	entry.count++
	loginAttempts[key] = entry
	return true
}

func handleHealth(w http.ResponseWriter, r *http.Request) {
	writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
}

func handleLogin(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
		return
	}

	clientKey := r.Header.Get("X-Forwarded-For")
	if clientKey == "" {
		clientKey = r.RemoteAddr
	} else {
		clientKey = strings.Split(clientKey, ",")[0]
	}
	if !checkLoginRateLimit(strings.TrimSpace(clientKey)) {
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
	if username != adminUsername() || password != adminPassword() {
		writeJSON(w, http.StatusUnauthorized, apiError{Error: "Invalid credentials"})
		return
	}

	token, err := createSessionToken(username)
	if err != nil {
		writeJSON(w, http.StatusInternalServerError, apiError{Error: "Could not create session"})
		return
	}

	http.SetCookie(w, sessionCookie(token))
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
}

func handleLogout(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
		return
	}
	http.SetCookie(w, clearSessionCookie())
	writeJSON(w, http.StatusOK, map[string]bool{"ok": true})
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
			Sections: []PostSection{},
		}
		if sections, ok := body["sections"].([]any); ok {
			for _, raw := range sections {
				if section, ok := raw.(map[string]any); ok {
					post.Sections = append(post.Sections, PostSection{
						ID:      stringField(section, "id", ""),
						Type:    stringField(section, "type", "text"),
						Content: stringField(section, "content", ""),
						Image:   stringField(section, "image", ""),
						Caption: stringField(section, "caption", ""),
					})
				}
			}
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
		destination := Destination{
			ID:          time.Now().UnixMilli(),
			Slug:        fmt.Sprintf("%s-%d", slugify(title), time.Now().UnixMilli()),
			Title:       title,
			Category:    stringField(body, "category", "Wildlife"),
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
		writeJSON(w, http.StatusOK, map[string]any{"ok": true, "destination": removed})
	default:
		writeJSON(w, http.StatusMethodNotAllowed, apiError{Error: "Method not allowed"})
	}
}

