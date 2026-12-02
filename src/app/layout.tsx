import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Script from "next/script";
import { cookies } from "next/headers";
import { LocaleSwitcher } from "@/components/LocaleSwitcher";
import { TelegramShell } from "@/components/TelegramShell";
import { SiteNav } from "@/components/SiteNav";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import { getMessages } from "@/i18n/dictionaries";
import { LocaleProvider } from "@/i18n/locale-context";
import { getLocale, getRequestPath } from "@/i18n/server";
import { THEME_COLORS, THEME_COOKIE, parseTheme } from "@/theme";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: THEME_COLORS.light.bg },
    { media: "(prefers-color-scheme: dark)", color: THEME_COLORS.dark.bg }
  ]
};

const telegramBoot = `
try {
  var app = window.Telegram && window.Telegram.WebApp;
  if (app && app.platform && app.platform !== "unknown") {
    var root = document.documentElement;
    root.dataset.shell = "telegram";
    var theme = "light";
    var match = document.cookie.match(/(?:^|; )${THEME_COOKIE}=([^;]*)/);
    if (match && (match[1] === "dark" || match[1] === "light")) theme = match[1];
    else if (app.colorScheme === "dark") theme = "dark";
    root.dataset.theme = theme;
    var bg = theme === "dark" ? "${THEME_COLORS.dark.bg}" : "${THEME_COLORS.light.bg}";
    var bar = theme === "dark" ? "${THEME_COLORS.dark.header}" : "${THEME_COLORS.light.header}";
    var call = function (fn) { try { fn(); } catch (e) {} };
    call(function () { app.ready(); });
    call(function () { app.expand(); });
    call(function () { if (app.setHeaderColor) app.setHeaderColor(bar); });
    call(function () { if (app.setBackgroundColor) app.setBackgroundColor(bg); });
    call(function () { if (app.setBottomBarColor) app.setBottomBarColor(bg); });
    call(function () { if (app.disableVerticalSwipes) app.disableVerticalSwipes(); });
    call(function () {
      if (!app.isFullscreen && app.isVersionAtLeast && app.isVersionAtLeast("8.0") && app.requestFullscreen) {
        app.requestFullscreen();
      }
    });
  }
} catch (e) {}
`;

export async function generateMetadata(): Promise<Metadata> {
  const messages = getMessages(await getLocale());
  return {
    title: messages.meta.title,
    description: messages.meta.description
  };
}

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getLocale();
  const nextPath = await getRequestPath();
  const messages = getMessages(locale);
  const theme = parseTheme((await cookies()).get(THEME_COOKIE)?.value);
  const appearance = (
    <>
      <ThemeSwitcher
        theme={theme}
        label={messages.theme.label}
        lightLabel={messages.theme.light}
        darkLabel={messages.theme.dark}
      />
      <LocaleSwitcher locale={locale} nextPath={nextPath} />
    </>
  );

  const navItems = [
    { href: "/", label: messages.nav.today },
    { href: "/tournament", label: messages.nav.current, accent: true },
    { href: "/tournaments", label: messages.nav.archive },
    { href: "/ratings", label: messages.nav.ratings, also: ["/heroes"] },
    { href: "/cabinet", label: messages.nav.cabinet },
    { href: "/rules", label: messages.nav.rules }
  ];

  return (
    <html lang={locale} data-theme={theme}>
      <head>
        <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
        <Script id="ht-telegram-shell" strategy="beforeInteractive">
          {telegramBoot}
        </Script>
      </head>
      <body>
        <TelegramShell />
        <LocaleProvider locale={locale}>
          <div className="tg-prefs">{appearance}</div>
          <header className="site-header">
            <div className="site-header__inner">
              <Link href="/" className="brand-link">
                <span className="brand-seal">{messages.brand.seal}</span>
                <span>
                  <span className="brand-title">{messages.brand.title}</span>
                  <span className="brand-subtitle">{messages.brand.subtitle}</span>
                </span>
              </Link>

              <div className="site-header__tools">
<<<<<<< HEAD
                {appearance}
                <nav className="site-nav" aria-label={messages.nav.aria}>
                  {navItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={item.current ? "page" : undefined}
                      className={`site-nav__link${item.accent ? " site-nav__link--accent" : ""}${
                        item.current ? " site-nav__link--current" : ""
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
=======
                <ThemeSwitcher
                  theme={theme}
                  label={messages.theme.label}
                  lightLabel={messages.theme.light}
                  darkLabel={messages.theme.dark}
                />
                <LocaleSwitcher locale={locale} nextPath={nextPath} />
                <SiteNav items={navItems} ariaLabel={messages.nav.aria} />
>>>>>>> main
              </div>
            </div>
          </header>

          <main className="site-main">{children}</main>

          <footer className="site-footer">
            <div className="site-footer__inner">
              <div>
                <strong>{messages.brand.title}</strong> · {messages.footer.line}
              </div>
              <div>{messages.footer.timezone}</div>
            </div>
          </footer>
        </LocaleProvider>
      </body>
    </html>
  );
}
