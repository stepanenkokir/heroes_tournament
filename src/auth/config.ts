export interface AuthConfig {
  origin: string;
  secureCookies: boolean;
  botToken: string;
  botUsername: string;
  telegram: boolean;
  googleClientId: string;
  googleClientSecret: string;
  google: boolean;
  vkClientId: string;
  vkClientSecret: string;
  vk: boolean;
}

export interface PublicAuthOptions {
  telegramBotUsername: string | null;
  telegramAuthUrl: string | null;
  googleEnabled: boolean;
  vkEnabled: boolean;
}

function clean(value: string | undefined): string {
  return (value ?? "").trim();
}

export function getAuthConfig(): AuthConfig {
  const origin = clean(process.env.HT_PUBLIC_ORIGIN).replace(/\/$/, "");
  const botToken = clean(process.env.TELEGRAM_BOT_KEY);
  const botUsername = clean(process.env.TELEGRAM_BOT_USERNAME).replace(/^@/, "");
  const googleClientId = clean(process.env.GOOGLE_CLIENT_ID);
  const googleClientSecret = clean(process.env.GOOGLE_CLIENT_SECRET);
  const vkClientId = clean(process.env.VK_CLIENT_ID);
  const vkClientSecret = clean(process.env.VK_CLIENT_SECRET);

  return {
    origin,
    secureCookies: origin.startsWith("https://"),
    botToken,
    botUsername,
    telegram: Boolean(origin && botToken && botUsername),
    googleClientId,
    googleClientSecret,
    google: Boolean(origin && googleClientId && googleClientSecret),
    vkClientId,
    vkClientSecret,
    vk: Boolean(origin && vkClientId)
  };
}

export function publicAppUrl(request: Request, path: string): URL {
  const configured = getAuthConfig().origin;
  const base = configured || new URL(request.url).origin;
  return new URL(path, base);
}

export function getPublicAuthOptions(): PublicAuthOptions {
  const config = getAuthConfig();
  return {
    telegramBotUsername: config.telegram ? config.botUsername : null,
    telegramAuthUrl: config.telegram ? `${config.origin}/api/auth/telegram` : null,
    googleEnabled: config.google,
    vkEnabled: config.vk
  };
}
