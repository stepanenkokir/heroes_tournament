import { NextResponse } from "next/server";
import { LOCALE_COOKIE, parseLocale } from "@/i18n/locale";

function safeNextPath(value: FormDataEntryValue | null): string {
  if (typeof value !== "string") {
    return "/";
  }
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) {
    return "/";
  }
  return value;
}

function withLocaleCookie(response: NextResponse, locale: ReturnType<typeof parseLocale>) {
  if (locale) {
    response.cookies.set(LOCALE_COOKIE, locale, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax"
    });
  }
  return response;
}

export async function POST(request: Request) {
  const form = await request.formData();
  const rawLocale = form.get("locale");
  const locale = parseLocale(typeof rawLocale === "string" ? rawLocale : null);
  const path = safeNextPath(form.get("next"));
  const wantsJson = request.headers.get("accept")?.includes("application/json") ?? false;

  // Stay on the origin the WebView already opened. An absolute redirect built from
  // the internal listener (or HT_PUBLIC_ORIGIN=localhost) is unreachable from Telegram
  // and surfaces as ERR_CONNECTION_REFUSED after the cookie has already been stored.
  const response = wantsJson
    ? NextResponse.json({ ok: true, locale })
    : new NextResponse(null, {
        status: 303,
        headers: { Location: path }
      });

  return withLocaleCookie(response, locale);
}
