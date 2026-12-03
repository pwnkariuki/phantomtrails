import { NextResponse } from "next/server";

export const ADMIN_SESSION_COOKIE = "admin_session";

const DEFAULT_USERNAME = "admin";
const DEFAULT_PASSWORD = "phantom";

function getCredentials() {
  return {
    username: process.env.ADMIN_USERNAME || DEFAULT_USERNAME,
    password: process.env.ADMIN_PASSWORD || DEFAULT_PASSWORD,
  };
}

function getSessionSecret() {
  return process.env.ADMIN_SESSION_SECRET || process.env.ADMIN_PASSWORD || "phantom-trails-development-secret";
}

function getEncoder() {
  return new TextEncoder();
}

function base64UrlEncode(bytes: ArrayBuffer | Uint8Array) {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let binary = "";
  for (let i = 0; i < arr.length; i += 1) {
    binary += String.fromCharCode(arr[i]);
  }
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function base64UrlDecode(value: string) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function importHmacKey(secret: string, usages: KeyUsage[]) {
  return crypto.subtle.importKey(
    "raw",
    getEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    usages,
  );
}

export type AdminSession = {
  username: string;
  expiresAt: number;
};

export async function createAdminSessionToken(username: string) {
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000;
  const payload = JSON.stringify({ u: username, exp: expiresAt });
  const payloadEncoded = base64UrlEncode(getEncoder().encode(payload));
  const key = await importHmacKey(getSessionSecret(), ["sign"]);
  const signature = await crypto.subtle.sign("HMAC", key, getEncoder().encode(payloadEncoded));
  return `${payloadEncoded}.${base64UrlEncode(signature)}`;
}

export async function verifyAdminSessionToken(token: string | undefined | null): Promise<AdminSession | null> {
  if (!token) return null;

  const [payloadEncoded, signatureEncoded] = token.split(".");
  if (!payloadEncoded || !signatureEncoded) return null;

  let payload: { u?: unknown; exp?: unknown };
  try {
    payload = JSON.parse(new TextDecoder().decode(base64UrlDecode(payloadEncoded)));
  } catch {
    return null;
  }

  if (typeof payload.u !== "string" || typeof payload.exp !== "number") return null;
  if (payload.exp <= Date.now()) return null;

  try {
    const key = await importHmacKey(getSessionSecret(), ["verify"]);
    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      base64UrlDecode(signatureEncoded),
      getEncoder().encode(payloadEncoded),
    );
    if (!valid) return null;
  } catch {
    return null;
  }

  const credentials = getCredentials();
  if (payload.u !== credentials.username) return null;

  return { username: payload.u, expiresAt: payload.exp };
}

export function getAdminCredentials() {
  return getCredentials();
}

export async function requireAdmin(request: Request) {
  const cookieHeader = request.headers.get("cookie") || "";
  const token = cookieHeader
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${ADMIN_SESSION_COOKIE}=`))
    ?.slice(ADMIN_SESSION_COOKIE.length + 1);

  const session = await verifyAdminSessionToken(token);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}

export function buildSessionCookie(token: string) {
  const isProduction = process.env.NODE_ENV === "production";
  const secure = isProduction ? "; Secure" : "";
  return `${ADMIN_SESSION_COOKIE}=${token}; Path=/; HttpOnly; SameSite=Strict; Max-Age=604800${secure}`;
}

export function buildClearSessionCookie() {
  const isProduction = process.env.NODE_ENV === "production";
  const secure = isProduction ? "; Secure" : "";
  return `${ADMIN_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0${secure}`;
}
