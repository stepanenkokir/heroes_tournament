import type { Metadata } from "next";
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
import { THEME_COOKIE, parseTheme } from "@/theme";
import "./globals.css";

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
      <Script src="https://telegram.org/js/telegram-web-app.js" strategy="beforeInteractive" />
      <Script id="ht-telegram-shell" strategy="beforeInteractive">
        {`try{var app=window.Telegram&&window.Telegram.WebApp;if(app&&app.platform&&app.platform!=="unknown"){document.documentElement.dataset.shell="telegram";}}catch(e){}`}
      </Script>
      <body>
        <TelegramShell />
        <LocaleProvider locale={locale}>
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
                <ThemeSwitcher
                  theme={theme}
                  label={messages.theme.label}
                  lightLabel={messages.theme.light}
                  darkLabel={messages.theme.dark}
                />
                <LocaleSwitcher locale={locale} nextPath={nextPath} />
                <SiteNav items={navItems} ariaLabel={messages.nav.aria} />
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
