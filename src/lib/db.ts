import { POSTS } from "@/data/posts";
import { DESTINATIONS } from "@/data/destinations";

export const db = {
  posts: [...POSTS],
  destinations: [...DESTINATIONS],
};

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
