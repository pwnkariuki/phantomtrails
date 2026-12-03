import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { verifyAdminSessionToken, ADMIN_SESSION_COOKIE } from "@/lib/auth";

const PUBLIC_AUTH_PATHS = new Set([
  "/admin/login",
  "/api/auth/login",
  "/api/auth/logout",
  "/api/auth/session",
]);

function isProtectedApi(pathname: string) {
  return (
    pathname === "/api/posts" ||
    pathname.startsWith("/api/posts/") ||
    pathname === "/api/destinations" ||
    pathname.startsWith("/api/destinations/")
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isAdminPage = pathname === "/admin" || pathname.startsWith("/admin/");
  const protectedApi = isProtectedApi(pathname);

  if (!isAdminPage && !protectedApi) {
    return NextResponse.next();
  }

  if (PUBLIC_AUTH_PATHS.has(pathname)) {
    return NextResponse.next();
  }

  const token = request.cookies.get(ADMIN_SESSION_COOKIE)?.value;
  const session = await verifyAdminSessionToken(token);

  if (session) {
    return NextResponse.next();
  }

  if (protectedApi) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const loginUrl = new URL("/admin/login", request.url);
  return NextResponse.redirect(loginUrl);
}

export const config = {
  matcher: ["/admin/:path*", "/api/posts/:path*", "/api/destinations/:path*"],
};
