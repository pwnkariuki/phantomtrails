import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import type { Destination } from "@/data/destinations";

export async function GET() {
  return NextResponse.json(db.destinations);
}

export async function POST(request: Request) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const body = (await request.json()) as Record<string, unknown>;

  const title = typeof body.title === "string" ? body.title : "";
  const category = typeof body.category === "string" ? body.category : "Wildlife";
  const image = typeof body.image === "string" ? body.image : "";
  const fact = typeof body.fact === "string" ? body.fact : "";
  const description = typeof body.description === "string" ? body.description : "";
  const details = Array.isArray(body.details) ? (body.details as Destination["details"]) : [];

  if (!title) {
    return NextResponse.json({ error: "Title is required" }, { status: 400 });
  }

  const destination: Destination = {
    id: Date.now(),
    slug: `${title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-${Date.now()}`,
    title,
    category,
    image,
    fact,
    size: "small",
    description,
    details,
  };

  db.destinations.push(destination);

  return NextResponse.json(destination, { status: 201 });
}
