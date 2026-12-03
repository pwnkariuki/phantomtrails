package main

import (
	"sync"
)

type PostSection struct {
	Heading string `json:"heading"`
	Body    string `json:"body"`
	Image   string `json:"image,omitempty"`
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
	Heading string `json:"heading"`
	Body    string `json:"body"`
	Image   string `json:"image,omitempty"`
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
			return destination, true
		}
	}
	return Destination{}, false
}
