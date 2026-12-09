import type { MetadataRoute } from "next";
import { POSTS } from "@/data/posts";
import { DESTINATIONS } from "@/data/destinations";
import type { Post } from "@/data/posts";
import type { Destination } from "@/data/destinations";

const baseUrl = "https://phantomtrails.devbriankariuki.workers.dev";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date(), changeFrequency: "yearly", priority: 1 },
    { url: `${baseUrl}/brian-story`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/support`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.4 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), changeFrequency: "yearly", priority: 0.3 },
    { url: `${baseUrl}/sitemap`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.5 },
  ];

  let destinations: Destination[] = DESTINATIONS;
  let posts: Post[] = POSTS;

  try {
    const backendUrl = process.env.BACKEND_URL || "http://localhost:8080";
    const [destinationsResponse, postsResponse] = await Promise.all([
      fetch(`${backendUrl}/api/destinations`, { cache: "no-store" }),
      fetch(`${backendUrl}/api/posts`, { cache: "no-store" }),
    ]);
    if (destinationsResponse.ok) {
      const data = await destinationsResponse.json();
      if (Array.isArray(data) && data.length > 0) destinations = data;
    }
    if (postsResponse.ok) {
      const data = await postsResponse.json();
      if (Array.isArray(data) && data.length > 0) posts = data;
    }
  } catch {
    // Fall back to bundled content when the backend is unavailable.
  }

  const trailEntries: MetadataRoute.Sitemap = destinations.map((destination) => ({
    url: `${baseUrl}/trails/${destination.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const journalEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/journal/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: 0.6,
  }));

  return [...staticEntries, ...trailEntries, ...journalEntries];
}
