"use client";

import { useEffect } from "react";
import { LOCALE_COOKIE, parseLocale } from "@/i18n/locale";

type ColorScheme = "light" | "dark";

interface TelegramBackButton {
  show: () => void;
  hide: () => void;
  onClick: (callback: () => void) => void;
  offClick: (callback: () => void) => void;
}

interface TelegramWebApp {
  ready: () => void;
  expand: () => void;
  platform?: string;
  colorScheme?: ColorScheme;
  setHeaderColor?: (color: string) => void;
  setBackgroundColor?: (color: string) => void;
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

export function TelegramShell() {
  useEffect(() => {
    const app = window.Telegram?.WebApp;
    if (!app || !insideTelegram(app)) {
      return;
    }

    document.documentElement.dataset.shell = "telegram";
    app.ready();
    app.expand();

    const applyTheme = () => {
      document.documentElement.dataset.theme = app.colorScheme === "dark" ? "dark" : "light";
      app.setHeaderColor?.("bg_color");
      app.setBackgroundColor?.("bg_color");
    };
    applyTheme();
    app.onEvent("themeChanged", applyTheme);

    if (!hasLocaleCookie()) {
      const lang = parseLocale(app.initDataUnsafe?.user?.language_code);
      if (lang) {
        const url = new URL(window.location.href);
        url.searchParams.set("lang", lang);
        window.location.replace(url.toString());
        return;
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
      app.offEvent("themeChanged", applyTheme);
      back?.offClick(onBack);
      back?.hide();
    };
  }, []);

  return null;
}
