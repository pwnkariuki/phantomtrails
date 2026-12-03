import { NextResponse } from "next/server";
import { db, slugify } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { Post } from "@/data/posts";

export async function GET() {
  return NextResponse.json(db.posts);
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const body = (await request.json()) as Record<string, unknown>;

  const title = typeof body.title === "string" ? body.title : "";
  const tag = typeof body.tag === "string" ? body.tag : "";
  const author = typeof body.author === "string" ? body.author : "Brian";
  const coverImage = typeof body.coverImage === "string" ? body.coverImage : "";
  const sections = Array.isArray(body.sections) ? (body.sections as Post["sections"]) : [];

  if (!title || !coverImage) {
    return NextResponse.json(
      { error: "Title and cover image are required" },
      { status: 400 },
    );
  }

  const post: Post = {
    id: `post-${Date.now()}`,
    slug: `${slugify(title)}-${Date.now()}`,
    title,
    excerpt: "",
    date: new Date().toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    }),
    readTime: "5 min read",
    tag,
    image: coverImage,
    author,
    sections,
  };

  db.posts.push(post);

  return NextResponse.json(post, { status: 201 });
}
