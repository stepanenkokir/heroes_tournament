import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { getAuthConfig } from "./config";

export const OAUTH_STATE_COOKIE = "ht-oauth-state";
export const OAUTH_VERIFIER_COOKIE = "ht-oauth-verifier";

const OAUTH_MAX_AGE_SEC = 10 * 60;

export function createPkcePair(): { verifier: string; challenge: string } {
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  return { verifier, challenge };
}

export function createOAuthState(): string {
  return randomBytes(24).toString("base64url");
}

export function oauthCookieOptions() {
  return {
    path: "/",
    httpOnly: true,
    sameSite: "lax" as const,
    secure: getAuthConfig().secureCookies,
    maxAge: OAUTH_MAX_AGE_SEC
  };
}

export function attachOAuthCookies(
  response: NextResponse,
  input: { state: string; verifier: string }
): void {
  const options = oauthCookieOptions();
  response.cookies.set(OAUTH_STATE_COOKIE, input.state, options);
  response.cookies.set(OAUTH_VERIFIER_COOKIE, input.verifier, options);
}

export function clearOAuthCookies(response: NextResponse): void {
  const options = { ...oauthCookieOptions(), maxAge: 0 };
  response.cookies.set(OAUTH_STATE_COOKIE, "", options);
  response.cookies.set(OAUTH_VERIFIER_COOKIE, "", options);
}

export function safeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
