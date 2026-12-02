import { cookies } from "next/headers";
import { getAuthConfig } from "@/auth/config";
import { OAUTH_STATE_COOKIE, OAUTH_VERIFIER_COOKIE, safeEqual } from "@/auth/oauth";
import { completeLogin, loginFailed } from "@/auth/session";

interface GoogleProfile {
  sub?: string;
  email?: string;
  name?: string;
}

export async function GET(request: Request) {
  const config = getAuthConfig();
  if (!config.google) {
    return loginFailed(request);
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code") ?? "";
  const state = url.searchParams.get("state") ?? "";
  const cookieStore = await cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value ?? "";
  const verifier = cookieStore.get(OAUTH_VERIFIER_COOKIE)?.value ?? "";
  if (!code || !state || !expectedState || !verifier || !safeEqual(state, expectedState)) {
    return loginFailed(request);
  }

  const redirectUri = `${config.origin}/api/auth/google/callback`;
  let accessToken = "";
  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: config.googleClientId,
        client_secret: config.googleClientSecret,
        redirect_uri: redirectUri,
        grant_type: "authorization_code",
        code_verifier: verifier
      })
    });
    if (!tokenResponse.ok) {
      return loginFailed(request);
    }
    const token = (await tokenResponse.json()) as { access_token?: string };
    accessToken = token.access_token ?? "";
  } catch {
    return loginFailed(request);
  }
  if (!accessToken) {
    return loginFailed(request);
  }

  let profile: GoogleProfile;
  try {
    const profileResponse = await fetch("https://openidconnect.googleapis.com/v1/userinfo", {
      headers: { Authorization: `Bearer ${accessToken}` }
    });
    if (!profileResponse.ok) {
      return loginFailed(request);
    }
    profile = (await profileResponse.json()) as GoogleProfile;
  } catch {
    return loginFailed(request);
  }

  const accountId = profile.sub?.trim() ?? "";
  if (!accountId) {
    return loginFailed(request);
  }
  const handle = profile.email?.trim() || `google_${accountId}`;

  return completeLogin(
    {
      provider: "google",
      providerAccountId: accountId,
      handle,
      displayName: profile.name?.trim() || handle
    },
    request
  );
}
