import { NextResponse } from "next/server";
import { getAuthConfig } from "@/auth/config";
import { attachOAuthCookies, createOAuthState, createPkcePair } from "@/auth/oauth";
import { loginFailed } from "@/auth/session";

export async function GET(request: Request) {
  const config = getAuthConfig();
  if (!config.google) {
    return loginFailed(request);
  }

  const state = createOAuthState();
  const { verifier, challenge } = createPkcePair();
  const url = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  url.searchParams.set("client_id", config.googleClientId);
  url.searchParams.set("redirect_uri", `${config.origin}/api/auth/google/callback`);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("scope", "openid email profile");
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "S256");

  const response = NextResponse.redirect(url);
  attachOAuthCookies(response, { state, verifier });
  return response;
}
