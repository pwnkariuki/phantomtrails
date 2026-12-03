import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import type { Destination } from "@/data/destinations";
import { requireAdmin } from "@/lib/auth";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: RouteContext) {
  const { id } = await params;
  const numericId = Number(id);
  const destination = db.destinations.find((d) => d.id === numericId);

  if (!destination) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }

  return NextResponse.json(destination);
}

export async function PUT(request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numericId = Number(id);
  const index = db.destinations.findIndex((d) => d.id === numericId);

  if (index === -1) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }

  const body = (await request.json()) as Record<string, unknown>;
  const current = db.destinations[index];

  const updated: Destination = {
    ...current,
    ...body,
    id: current.id,
    slug: typeof body.slug === "string" ? body.slug : current.slug,
  };

  db.destinations[index] = updated;

  return NextResponse.json(updated);
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const unauthorized = await requireAdmin(request);
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const numericId = Number(id);
  const index = db.destinations.findIndex((d) => d.id === numericId);

  if (index === -1) {
    return NextResponse.json({ error: "Destination not found" }, { status: 404 });
  }

  const [removed] = db.destinations.splice(index, 1);

  return NextResponse.json({ ok: true, destination: removed });
}
