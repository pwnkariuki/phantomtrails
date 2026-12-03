import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { Post } from "@/data/posts";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const post = db.posts.find((p) => p.id === id);

  if (!post) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  return NextResponse.json(post);
}

export async function PUT(request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const index = db.posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const current = db.posts[index];

  const updated: Post = {
    ...current,
    ...body,
    id: current.id,
    slug: typeof body.slug === "string" ? body.slug : current.slug,
  };

  db.posts[index] = updated;

  return NextResponse.json(updated);
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const index = db.posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Post not found" }, { status: 404 });
  }

  const [removed] = db.posts.splice(index, 1);

  return NextResponse.json({ ok: true, post: removed });
}
