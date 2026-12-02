export const THEME_COOKIE = "ht-theme";

export const THEME_COLORS = {
  light: { bg: "#e8dec9", header: "#1a1714", bottom: "#e8dec9" },
  dark: { bg: "#12100e", header: "#0c0b0a", bottom: "#12100e" }
} as const;

export const THEMES = ["light", "dark"] as const;

export type Theme = (typeof THEMES)[number];

export function parseTheme(value: string | null | undefined): Theme {
  return value === "dark" ? "dark" : "light";
}

export function readStoredTheme(): Theme | null {
  if (typeof document === "undefined") {
    return null;
  }
  const row = document.cookie
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${THEME_COOKIE}=`));
  if (!row) {
    return null;
  }
  const value = row.slice(THEME_COOKIE.length + 1);
  return value === "dark" || value === "light" ? value : null;
}
