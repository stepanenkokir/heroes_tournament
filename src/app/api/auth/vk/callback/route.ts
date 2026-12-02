import { cookies } from "next/headers";
import { getAuthConfig } from "@/auth/config";
import { OAUTH_STATE_COOKIE, OAUTH_VERIFIER_COOKIE, safeEqual } from "@/auth/oauth";
import { completeLogin, loginFailed } from "@/auth/session";

interface VkUser {
  user_id?: string | number;
  first_name?: string;
  last_name?: string;
  email?: string;
}

export async function GET(request: Request) {
  const config = getAuthConfig();
  if (!config.vk) {
    return loginFailed(request);
  }

  const url = new URL(request.url);
  const code = url.searchParams.get("code") ?? "";
  const state = url.searchParams.get("state") ?? "";
  const deviceId = url.searchParams.get("device_id") ?? "";
  const cookieStore = await cookies();
  const expectedState = cookieStore.get(OAUTH_STATE_COOKIE)?.value ?? "";
  const verifier = cookieStore.get(OAUTH_VERIFIER_COOKIE)?.value ?? "";
  if (
    !code ||
    !deviceId ||
    !state ||
    !expectedState ||
    !verifier ||
    !safeEqual(state, expectedState)
  ) {
    return loginFailed(request);
  }

  const redirectUri = `${config.origin}/api/auth/vk/callback`;
  const tokenBody = new URLSearchParams({
    grant_type: "authorization_code",
    code,
    code_verifier: verifier,
    client_id: config.vkClientId,
    device_id: deviceId,
    redirect_uri: redirectUri,
    state
  });
  if (config.vkClientSecret) {
    tokenBody.set("client_secret", config.vkClientSecret);
  }

  let accessToken = "";
  try {
    const tokenResponse = await fetch("https://id.vk.com/oauth2/auth", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: tokenBody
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

  let user: VkUser | undefined;
  try {
    const profileResponse = await fetch("https://id.vk.com/oauth2/user_info", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        client_id: config.vkClientId,
        access_token: accessToken
      })
    });
    if (!profileResponse.ok) {
      return loginFailed(request);
    }
    const profile = (await profileResponse.json()) as { user?: VkUser };
    user = profile.user;
  } catch {
    return loginFailed(request);
  }

  const accountId = String(user?.user_id ?? "").trim();
  if (!/^\d+$/.test(accountId)) {
    return loginFailed(request);
  }
  const handle = user?.email?.trim() || `vk_${accountId}`;
  const displayName = [user?.first_name, user?.last_name].filter(Boolean).join(" ");

  return completeLogin(
    {
      provider: "vk",
      providerAccountId: accountId,
      handle,
      displayName: displayName || handle
    },
    request
  );
}
