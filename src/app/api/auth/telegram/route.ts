import { getAuthConfig } from "@/auth/config";
import { completeLogin, loginFailed } from "@/auth/session";
import { verifyTelegramLogin } from "@/auth/telegram-login";

export async function GET(request: Request) {
  const config = getAuthConfig();
  if (!config.telegram) {
    return loginFailed(request);
  }

  const query = Object.fromEntries(new URL(request.url).searchParams);
  const payload = verifyTelegramLogin(query, config.botToken, Date.now());
  if (!payload) {
    return loginFailed(request);
  }

  const handle = /^[A-Za-z0-9_]{4,32}$/.test(payload.username)
    ? `@${payload.username}`
    : `tg_${payload.id}`;
  const displayName = [payload.firstName, payload.lastName].filter(Boolean).join(" ");

  return completeLogin(
    {
      provider: "telegram",
      providerAccountId: payload.id,
      handle,
      displayName: displayName || handle
    },
    request
  );
}
