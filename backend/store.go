package main

import (
	_ "embed"
	"context"
	"encoding/json"
	"log"
	"os"
	"path/filepath"
	"sync"

	"github.com/jackc/pgx/v5"
	"github.com/jackc/pgx/v5/pgxpool"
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
	ID       string        `json:"id"`
	Slug     string        `json:"slug"`
	Title    string        `json:"title"`
	Excerpt  string        `json:"excerpt"`
	Date     string        `json:"date"`
	ReadTime string        `json:"readTime"`
	Tag      string        `json:"tag"`
	Image    string        `json:"image"`
	Author   string        `json:"author"`
	Sections []PostSection `json:"sections"`
}

type DestinationDetail struct {
	Label string `json:"label"`
	Value string `json:"value"`
}

type Destination struct {
	ID          int64               `json:"id"`
	Slug        string              `json:"slug"`
	Title       string              `json:"title"`
	Category    string              `json:"category"`
	Image       string              `json:"image"`
	Fact        string              `json:"fact"`
	Size        string              `json:"size"`
	Description string              `json:"description"`
	Details     []DestinationDetail `json:"details"`
}

type Store struct {
	mu     sync.Mutex
	pool   *pgxpool.Pool
	useDB  bool

	// JSON fallback state.
	posts        []Post
	destinations []Destination
}

var store = &Store{
	posts:        []Post{},
	destinations: []Destination{},
}

func databaseURL() string {
	return os.Getenv("DATABASE_URL")
}

func dataFile() string {
	if value := os.Getenv("DATA_FILE"); value != "" {
		return value
	}
	return "data.json"
}

func (s *Store) persistLocked() {
	if s.useDB {
		return
	}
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

func createSchema(ctx context.Context, pool *pgxpool.Pool) error {
	_, err := pool.Exec(ctx, `
		CREATE TABLE IF NOT EXISTS posts (
			id TEXT PRIMARY KEY,
			slug TEXT NOT NULL,
			title TEXT NOT NULL,
			excerpt TEXT NOT NULL DEFAULT '',
			date TEXT NOT NULL DEFAULT '',
			read_time TEXT NOT NULL DEFAULT '',
			tag TEXT NOT NULL DEFAULT '',
			image TEXT NOT NULL DEFAULT '',
			author TEXT NOT NULL DEFAULT '',
			sections JSONB NOT NULL DEFAULT '[]'::jsonb
		)
	`)
	if err != nil {
		return err
	}
	_, err = pool.Exec(ctx, `
		CREATE TABLE IF NOT EXISTS destinations (
			id BIGINT PRIMARY KEY,
			slug TEXT NOT NULL,
			title TEXT NOT NULL,
			category TEXT NOT NULL DEFAULT '',
			image TEXT NOT NULL DEFAULT '',
			fact TEXT NOT NULL DEFAULT '',
			size TEXT NOT NULL DEFAULT '',
			description TEXT NOT NULL DEFAULT '',
			details JSONB NOT NULL DEFAULT '[]'::jsonb
		)
	`)
	return err
}

func seedIfEmpty(ctx context.Context, pool *pgxpool.Pool) {
	var postCount int
	if err := pool.QueryRow(ctx, "SELECT COUNT(*) FROM posts").Scan(&postCount); err != nil {
		log.Printf("seed count error: %v", err)
		return
	}
	if postCount == 0 {
		var seed struct {
			Posts        []Post        `json:"posts"`
			Destinations []Destination `json:"destinations"`
		}
		if err := json.Unmarshal(seedData, &seed); err == nil {
			for _, post := range seed.Posts {
				_ = insertPost(ctx, pool, post)
			}
			for _, destination := range seed.Destinations {
				_ = insertDestination(ctx, pool, destination)
			}
		}
	}
}

func insertPost(ctx context.Context, pool *pgxpool.Pool, post Post) error {
	if post.Sections == nil {
		post.Sections = []PostSection{}
	}
	sections, _ := json.Marshal(post.Sections)
	_, err := pool.Exec(ctx, `
		INSERT INTO posts (id, slug, title, excerpt, date, read_time, tag, image, author, sections)
		VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
		ON CONFLICT (id) DO NOTHING
	`, post.ID, post.Slug, post.Title, post.Excerpt, post.Date, post.ReadTime, post.Tag, post.Image, post.Author, sections)
	return err
}

func insertDestination(ctx context.Context, pool *pgxpool.Pool, destination Destination) error {
	if destination.Details == nil {
		destination.Details = []DestinationDetail{}
	}
	details, _ := json.Marshal(destination.Details)
	_, err := pool.Exec(ctx, `
		INSERT INTO destinations (id, slug, title, category, image, fact, size, description, details)
		VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
		ON CONFLICT (id) DO NOTHING
	`, destination.ID, destination.Slug, destination.Title, destination.Category, destination.Image, destination.Fact, destination.Size, destination.Description, details)
	return err
}

func scanPost(row pgx.Row) (Post, error) {
	var post Post
	var sections []byte
	err := row.Scan(&post.ID, &post.Slug, &post.Title, &post.Excerpt, &post.Date, &post.ReadTime, &post.Tag, &post.Image, &post.Author, &sections)
	if err != nil {
		return Post{}, err
	}
	if len(sections) > 0 {
		_ = json.Unmarshal(sections, &post.Sections)
	}
	if post.Sections == nil {
		post.Sections = []PostSection{}
	}
	return post, nil
}

func scanDestination(row pgx.Row) (Destination, error) {
	var destination Destination
	var details []byte
	err := row.Scan(&destination.ID, &destination.Slug, &destination.Title, &destination.Category, &destination.Image, &destination.Fact, &destination.Size, &destination.Description, &details)
	if err != nil {
		return Destination{}, err
	}
	if len(details) > 0 {
		_ = json.Unmarshal(details, &destination.Details)
	}
	if destination.Details == nil {
		destination.Details = []DestinationDetail{}
	}
	return destination, nil
}

func loadData() {
	if url := databaseURL(); url != "" {
		ctx := context.Background()
		pool, err := pgxpool.New(ctx, url)
		if err != nil {
			log.Fatalf("database connection failed: %v", err)
		}
		store.pool = pool
		store.useDB = true
		if err := createSchema(ctx, pool); err != nil {
			log.Fatalf("schema creation failed: %v", err)
		}
		seedIfEmpty(ctx, pool)
		return
	}

	loadJSONData()
}

func loadJSONData() {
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

func (s *Store) ListPosts() []Post {
	if !s.useDB {
		s.mu.Lock()
		defer s.mu.Unlock()
		result := make([]Post, len(s.posts))
		copy(result, s.posts)
		return result
	}
	ctx := context.Background()
	rows, err := s.pool.Query(ctx, "SELECT id, slug, title, excerpt, date, read_time, tag, image, author, sections FROM posts ORDER BY id")
	if err != nil {
		log.Printf("list posts error: %v", err)
		return []Post{}
	}
	defer rows.Close()
	var result []Post
	for rows.Next() {
		post, err := scanPost(rows)
		if err == nil {
			result = append(result, post)
		}
	}
	if result == nil {
		result = []Post{}
	}
	return result
}

func (s *Store) CreatePost(post Post) Post {
	if !s.useDB {
		s.mu.Lock()
		defer s.mu.Unlock()
		s.posts = append(s.posts, post)
		s.persistLocked()
		return post
	}
	if post.Sections == nil {
		post.Sections = []PostSection{}
	}
	_ = insertPost(context.Background(), s.pool, post)
	return post
}

func (s *Store) GetPost(id string) (Post, bool) {
	if !s.useDB {
		s.mu.Lock()
		defer s.mu.Unlock()
		for _, post := range s.posts {
			if post.ID == id {
				return post, true
			}
		}
		return Post{}, false
	}
	row := s.pool.QueryRow(context.Background(), "SELECT id, slug, title, excerpt, date, read_time, tag, image, author, sections FROM posts WHERE id=$1", id)
	post, err := scanPost(row)
	if err != nil {
		return Post{}, false
	}
	return post, true
}

func (s *Store) UpdatePost(id string, updated Post) (Post, bool) {
	if !s.useDB {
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
	if updated.Sections == nil {
		updated.Sections = []PostSection{}
	}
	sections, _ := json.Marshal(updated.Sections)
	tag, err := s.pool.Exec(context.Background(), `
		UPDATE posts SET slug=$2, title=$3, excerpt=$4, date=$5, read_time=$6, tag=$7, image=$8, author=$9, sections=$10
		WHERE id=$1
	`, id, updated.Slug, updated.Title, updated.Excerpt, updated.Date, updated.ReadTime, updated.Tag, updated.Image, updated.Author, sections)
	if err != nil || tag.RowsAffected() == 0 {
		return Post{}, false
	}
	return updated, true
}

func (s *Store) DeletePost(id string) (Post, bool) {
	if !s.useDB {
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
	post, ok := s.GetPost(id)
	if !ok {
		return Post{}, false
	}
	_, err := s.pool.Exec(context.Background(), "DELETE FROM posts WHERE id=$1", id)
	if err != nil {
		return Post{}, false
	}
	return post, true
}

func (s *Store) ListDestinations() []Destination {
	if !s.useDB {
		s.mu.Lock()
		defer s.mu.Unlock()
		result := make([]Destination, len(s.destinations))
		copy(result, s.destinations)
		return result
	}
	ctx := context.Background()
	rows, err := s.pool.Query(ctx, "SELECT id, slug, title, category, image, fact, size, description, details FROM destinations ORDER BY id")
	if err != nil {
		log.Printf("list destinations error: %v", err)
		return []Destination{}
	}
	defer rows.Close()
	var result []Destination
	for rows.Next() {
		destination, err := scanDestination(rows)
		if err == nil {
			result = append(result, destination)
		}
	}
	if result == nil {
		result = []Destination{}
	}
	return result
}

func (s *Store) CreateDestination(destination Destination) Destination {
	if !s.useDB {
		s.mu.Lock()
		defer s.mu.Unlock()
		s.destinations = append(s.destinations, destination)
		s.persistLocked()
		return destination
	}
	if destination.Details == nil {
		destination.Details = []DestinationDetail{}
	}
	_ = insertDestination(context.Background(), s.pool, destination)
	return destination
}

func (s *Store) GetDestination(id int64) (Destination, bool) {
	if !s.useDB {
		s.mu.Lock()
		defer s.mu.Unlock()
		for _, destination := range s.destinations {
			if destination.ID == id {
				return destination, true
			}
		}
		return Destination{}, false
	}
	row := s.pool.QueryRow(context.Background(), "SELECT id, slug, title, category, image, fact, size, description, details FROM destinations WHERE id=$1", id)
	destination, err := scanDestination(row)
	if err != nil {
		return Destination{}, false
	}
	return destination, true
}

func (s *Store) UpdateDestination(id int64, updated Destination) (Destination, bool) {
	if !s.useDB {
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
	if updated.Details == nil {
		updated.Details = []DestinationDetail{}
	}
	details, _ := json.Marshal(updated.Details)
	tag, err := s.pool.Exec(context.Background(), `
		UPDATE destinations SET slug=$2, title=$3, category=$4, image=$5, fact=$6, size=$7, description=$8, details=$9
		WHERE id=$1
	`, id, updated.Slug, updated.Title, updated.Category, updated.Image, updated.Fact, updated.Size, updated.Description, details)
	if err != nil || tag.RowsAffected() == 0 {
		return Destination{}, false
	}
	return updated, true
}

func (s *Store) DeleteDestination(id int64) (Destination, bool) {
	if !s.useDB {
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
	destination, ok := s.GetDestination(id)
	if !ok {
		return Destination{}, false
	}
	_, err := s.pool.Exec(context.Background(), "DELETE FROM destinations WHERE id=$1", id)
	if err != nil {
		return Destination{}, false
	}
	return destination, true
}
