import { NextResponse } from "next/server";
import { getAuthConfig } from "@/auth/config";
import { attachOAuthCookies, createOAuthState, createPkcePair } from "@/auth/oauth";
import { loginFailed } from "@/auth/session";

export async function GET(request: Request) {
  const config = getAuthConfig();
  if (!config.vk) {
    return loginFailed(request);
  }

  const state = createOAuthState();
  const { verifier, challenge } = createPkcePair();
  const url = new URL("https://id.vk.com/authorize");
  url.searchParams.set("response_type", "code");
  url.searchParams.set("client_id", config.vkClientId);
  url.searchParams.set("redirect_uri", `${config.origin}/api/auth/vk/callback`);
  url.searchParams.set("state", state);
  url.searchParams.set("code_challenge", challenge);
  url.searchParams.set("code_challenge_method", "S256");
  url.searchParams.set("scope", "vkid.personal_info email");

  const response = NextResponse.redirect(url);
  attachOAuthCookies(response, { state, verifier });
  return response;
}
