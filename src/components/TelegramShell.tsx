"use client";

import { useEffect } from "react";
import { LOCALE_COOKIE, parseLocale } from "@/i18n/locale";
import { THEME_COLORS, readStoredTheme, type Theme } from "@/theme";

type ColorScheme = "light" | "dark";

interface TelegramBackButton {
  show: () => void;
  hide: () => void;
  onClick: (callback: () => void) => void;
  offClick: (callback: () => void) => void;
}

interface TelegramInset {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  platform?: string;
  colorScheme?: ColorScheme;
  isFullscreen?: boolean;
  safeAreaInset?: TelegramInset;
  contentSafeAreaInset?: TelegramInset;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
  setBottomBarColor?: (color: string) => void;
  disableVerticalSwipes?: () => void;
  requestFullscreen?: () => void;
  onEvent: (event: string, callback: () => void) => void;
  offEvent: (event: string, callback: () => void) => void;
  isVersionAtLeast?: (version: string) => boolean;
  BackButton?: TelegramBackButton;
  initDataUnsafe?: { user?: { language_code?: string } };
}

declare global {
  interface Window {
    Telegram?: { WebApp?: TelegramWebApp };
  }
}

const STACK_KEY = "ht-tg-stack";

function readStack(): string[] {
  try {
    const raw = sessionStorage.getItem(STACK_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === "string") : [];
  } catch {
    return [];
  }
}

function insideTelegram(app: TelegramWebApp): boolean {
  return Boolean(app.platform && app.platform !== "unknown");
}

function hasLocaleCookie(): boolean {
  return document.cookie.split(";").some((part) => part.trim().startsWith(`${LOCALE_COOKIE}=`));
}

function paintChrome(app: TelegramWebApp, theme: Theme) {
  const colors = THEME_COLORS[theme];
  app.setHeaderColor?.(colors.header);
  app.setBackgroundColor?.(colors.bg);
  app.setBottomBarColor?.(colors.bottom);
}

function applyInsets(app: TelegramWebApp) {
  const root = document.documentElement;
  const write = (prefix: string, inset: TelegramInset | undefined) => {
    if (!inset) {
      return;
    }
    for (const side of ["top", "right", "bottom", "left"] as const) {
      root.style.setProperty(`--tg-${prefix}-${side}`, `${inset[side] ?? 0}px`);
    }
  };
  write("safe-area-inset", app.safeAreaInset);
  write("content-safe-area-inset", app.contentSafeAreaInset);
}

function openFull(app: TelegramWebApp) {
  app.expand();
  app.disableVerticalSwipes?.();
  if (!app.isFullscreen && app.isVersionAtLeast?.("8.0")) {
    try {
      app.requestFullscreen?.();
    } catch {
      // Older clients reject fullscreen outside a user gesture; expand() already ran.
    }
  }
}

export function TelegramShell() {
  useEffect(() => {
    const app = window.Telegram?.WebApp;
    if (!app || !insideTelegram(app)) {
      return;
    }

    document.documentElement.dataset.shell = "telegram";
    app.ready();
    openFull(app);

    const applyTheme = () => {
      const saved = readStoredTheme();
      const theme: Theme = saved ?? (app.colorScheme === "dark" ? "dark" : "light");
      document.documentElement.dataset.theme = theme;
      paintChrome(app, theme);
      applyInsets(app);
    };
    const applyInsetsBound = () => applyInsets(app);
    applyTheme();
    app.onEvent("themeChanged", applyTheme);
    app.onEvent("safeAreaChanged", applyInsetsBound);
    app.onEvent("contentSafeAreaChanged", applyInsetsBound);
    app.onEvent("fullscreenChanged", applyInsetsBound);

    const release = () => {
      app.offEvent("themeChanged", applyTheme);
      app.offEvent("safeAreaChanged", applyInsetsBound);
      app.offEvent("contentSafeAreaChanged", applyInsetsBound);
      app.offEvent("fullscreenChanged", applyInsetsBound);
    };

    if (!hasLocaleCookie()) {
      const lang = parseLocale(app.initDataUnsafe?.user?.language_code);
      if (lang) {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.location.replace(url.toString());
        return release;
      }
    }

    let stack = readStack();
    const path = window.location.pathname;
    if (stack[stack.length - 1] !== path) {
      stack = [...stack, path].slice(-20);
      sessionStorage.setItem(STACK_KEY, JSON.stringify(stack));
    }

    const back = app.BackButton;
    const onBack = () => {
      const next = readStack();
      next.pop();
      sessionStorage.setItem(STACK_KEY, JSON.stringify(next));
      window.history.back();
    };
    if (app.isVersionAtLeast?.("6.1") && back && stack.length > 1) {
      back.onClick(onBack);
      back.show();
    }

    return () => {
      release();
      back?.offClick(onBack);
      back?.hide();
    };
  }, []);

  return null;
}
