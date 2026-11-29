import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_MAX_AGE_SEC, USER_COOKIE, signUserSession, verifyUserSession } from "@/auth-cookie";
import { getGlobalDbBundle } from "@/db/client";
import { upsertOAuthUser } from "@/db/engine";
import { getAuthConfig } from "./config";
import { clearOAuthCookies } from "./oauth";

export interface VerifiedIdentity {
  provider: "telegram" | "google" | "vk";
  providerAccountId: string;
  handle: string;
  displayName: string;
}

export async function completeLogin(
  identity: VerifiedIdentity,
  request: Request
): Promise<NextResponse> {
  const cookieStore = await cookies();
  const currentUserId = verifyUserSession(cookieStore.get(USER_COOKIE)?.value) ?? undefined;
  const user = upsertOAuthUser(getGlobalDbBundle(), {
    provider: identity.provider,
    providerAccountId: identity.providerAccountId,
    handle: clipLabel(identity.handle, `${identity.provider}_reader`),
    displayName: clipLabel(identity.displayName, identity.handle),
    userId: currentUserId
  });

  const response = NextResponse.redirect(cabinetUrl(request));
  response.cookies.set(USER_COOKIE, signUserSession(user.id), sessionCookieOptions());
  clearOAuthCookies(response);
  return response;
}

export function loginFailed(request: Request): NextResponse {
  const response = NextResponse.redirect(cabinetUrl(request, "error"));
  clearOAuthCookies(response);
  return response;
}

export function clearSessionCookie(response: NextResponse): void {
  response.cookies.set(USER_COOKIE, "", { ...sessionCookieOptions(), maxAge: 0 });
}

function sessionCookieOptions() {
  return {
    path: "/",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: getAuthConfig().secureCookies,
    maxAge: SESSION_MAX_AGE_SEC
  };
}

function cabinetUrl(request: Request, auth?: "error"): URL {
  const url = new URL("/cabinet", new URL(request.url).origin);
  if (auth) {
    url.searchParams.set("auth", auth);
  }
  return url;
}

function clipLabel(value: string, fallback: string): string {
  const cleaned = squash(value);
  if (cleaned) {
    return cleaned;
  }
  return squash(fallback) || "reader";
}

function squash(value: string): string {
  return value.replace(/[\r\n\t]/g, " ").trim().slice(0, 80);
}
