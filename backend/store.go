package main

import (
	_ "embed"
	"encoding/json"
	"log"
	"os"
	"path/filepath"
	"sync"
)

//go:embed seed.json
var seedData []byte

type PostSection struct {
	ID      string `json:"id,omitempty"`
	Type    string `json:"type"`
	Content string `json:"content"`
	Image   string `json:"image,omitempty"`
	Caption string `json:"caption,omitempty"`
}

type Post struct {
	ID        string        `json:"id"`
	Slug      string        `json:"slug"`
	Title     string        `json:"title"`
	Excerpt   string        `json:"excerpt"`
	Date      string        `json:"date"`
	ReadTime  string        `json:"readTime"`
	Tag       string        `json:"tag"`
	Image     string        `json:"image"`
	Author    string        `json:"author"`
	Sections  []PostSection `json:"sections"`
}

type DestinationDetail struct {
	Label string `json:"label"`
	Value string `json:"value"`
}

type Destination struct {
	ID          int64              `json:"id"`
	Slug        string             `json:"slug"`
	Title       string             `json:"title"`
	Category    string             `json:"category"`
	Image       string             `json:"image"`
	Fact        string             `json:"fact"`
	Size        string             `json:"size"`
	Description string             `json:"description"`
	Details     []DestinationDetail `json:"details"`
}

type Store struct {
	mu           sync.RWMutex
	posts        []Post
	destinations []Destination
}

var store = &Store{
	posts:        []Post{},
	destinations: []Destination{},
}

func dataFile() string {
	if value := os.Getenv("DATA_FILE"); value != "" {
		return value
	}
	return "data.json"
}

func (s *Store) persistLocked() {
	data := struct {
		Posts        []Post        `json:"posts"`
		Destinations []Destination `json:"destinations"`
	}{
		Posts:        s.posts,
		Destinations: s.destinations,
	}
	raw, err := json.MarshalIndent(data, "", "  ")
	if err != nil {
		return
	}
	if err := os.MkdirAll(filepath.Dir(dataFile()), 0755); err != nil {
		log.Printf("persist mkdir error: %v", err)
	}
	if err := os.WriteFile(dataFile(), raw, 0600); err != nil {
		log.Printf("persist write error: %v", err)
	}
}

func (s *Store) ListPosts() []Post {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]Post, len(s.posts))
	copy(result, s.posts)
	return result
}

func (s *Store) CreatePost(post Post) Post {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.posts = append(s.posts, post)
	s.persistLocked()
	return post
}

func (s *Store) GetPost(id string) (Post, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	for _, post := range s.posts {
		if post.ID == id {
			return post, true
		}
	}
	return Post{}, false
}

func (s *Store) UpdatePost(id string, updated Post) (Post, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for index, post := range s.posts {
		if post.ID == id {
			s.posts[index] = updated
			s.persistLocked()
			return updated, true
		}
	}
	return Post{}, false
}

func (s *Store) DeletePost(id string) (Post, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for index, post := range s.posts {
		if post.ID == id {
			s.posts = append(s.posts[:index], s.posts[index+1:]...)
			s.persistLocked()
			return post, true
		}
	}
	return Post{}, false
}

func (s *Store) ListDestinations() []Destination {
	s.mu.RLock()
	defer s.mu.RUnlock()
	result := make([]Destination, len(s.destinations))
	copy(result, s.destinations)
	return result
}

func (s *Store) CreateDestination(destination Destination) Destination {
	s.mu.Lock()
	defer s.mu.Unlock()
	s.destinations = append(s.destinations, destination)
	s.persistLocked()
	return destination
}

func (s *Store) GetDestination(id int64) (Destination, bool) {
	s.mu.RLock()
	defer s.mu.RUnlock()
	for _, destination := range s.destinations {
		if destination.ID == id {
			return destination, true
		}
	}
	return Destination{}, false
}

func (s *Store) UpdateDestination(id int64, updated Destination) (Destination, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for index, destination := range s.destinations {
		if destination.ID == id {
			s.destinations[index] = updated
			s.persistLocked()
			return updated, true
		}
	}
	return Destination{}, false
}

func (s *Store) DeleteDestination(id int64) (Destination, bool) {
	s.mu.Lock()
	defer s.mu.Unlock()
	for index, destination := range s.destinations {
		if destination.ID == id {
			s.destinations = append(s.destinations[:index], s.destinations[index+1:]...)
			s.persistLocked()
			return destination, true
		}
	}
	return Destination{}, false
}

func loadData() {
	file := dataFile()
	if raw, err := os.ReadFile(file); err == nil {
		var data struct {
			Posts        []Post        `json:"posts"`
			Destinations []Destination `json:"destinations"`
		}
		if err := json.Unmarshal(raw, &data); err == nil {
			store.mu.Lock()
			if len(data.Posts) > 0 {
				store.posts = data.Posts
			}
			if len(data.Destinations) > 0 {
				store.destinations = data.Destinations
			}
			store.persistLocked()
			store.mu.Unlock()
			return
		}
	}

	var seed struct {
		Posts        []Post        `json:"posts"`
		Destinations []Destination `json:"destinations"`
	}
	if err := json.Unmarshal(seedData, &seed); err == nil {
		store.mu.Lock()
		if len(seed.Posts) > 0 {
			store.posts = seed.Posts
		}
		if len(seed.Destinations) > 0 {
			store.destinations = seed.Destinations
		}
		store.persistLocked()
		store.mu.Unlock()
	}
}
