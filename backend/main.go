package main

import (
	"log"
	"net/http"
	"os"
)

func main() {
	loadData()
	mux := http.NewServeMux()
	mux.HandleFunc("GET /api/health", handleHealth)
	mux.HandleFunc("POST /api/auth/login", handleLogin)
	mux.HandleFunc("POST /api/auth/logout", handleLogout)
	mux.HandleFunc("GET /api/auth/session", handleSession)
	mux.HandleFunc("GET /api/auth/totp/setup", handleTOTPSetup)
	mux.HandleFunc("/api/posts", handlePosts)
	mux.HandleFunc("/api/posts/{id}", handlePostByID)
	mux.HandleFunc("/api/destinations", handleDestinations)
	mux.HandleFunc("/api/destinations/{id}", handleDestinationByID)
	mux.HandleFunc("/api/gallery", handleGallery)
	mux.HandleFunc("/api/gallery/{id}", handleGalleryByID)
	mux.HandleFunc("/api/partners", handlePartners)
	mux.HandleFunc("/api/partners/{id}", handlePartnerByID)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("phantomtrails backend listening on :%s", port)
	if err := http.ListenAndServe(":"+port, mux); err != nil {
		log.Fatal(err)
	}
}
