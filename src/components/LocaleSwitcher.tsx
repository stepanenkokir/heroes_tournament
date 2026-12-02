"use client";

import { useState, type FormEvent } from "react";
import { getMessages } from "@/i18n/dictionaries";
import { LOCALES, type Locale } from "@/i18n/locale";

export function LocaleSwitcher({ locale, nextPath }: { locale: Locale; nextPath: string }) {
  const messages = getMessages(locale);
  const [pending, setPending] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter;
    const nextLocale = submitter instanceof HTMLButtonElement ? submitter.value : "";
    if (!nextLocale || nextLocale === locale || pending) {
      return;
    }

    setPending(true);
    const body = new URLSearchParams();
    body.set("next", nextPath);
    body.set("locale", nextLocale);

    try {
      const response = await fetch("/api/locale", {
        method: "POST",
        headers: {
          Accept: "application/json",
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body
      });
      if (!response.ok) {
        setPending(false);
        return;
      }
      window.location.reload();
    } catch {
      setPending(false);
    }
  }

  return (
    <form className="locale-switcher" action="/api/locale" method="post" onSubmit={onSubmit}>
      <input type="hidden" name="next" value={nextPath} />
      <div className="locale-switcher__group" role="group" aria-label={messages.locale.label}>
        {LOCALES.map((code) => (
          <button
            key={code}
            type="submit"
            name="locale"
            value={code}
            disabled={pending}
            className={`locale-switcher__btn ${code === locale ? "locale-switcher__btn--active" : ""}`}
            aria-pressed={code === locale}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
    </form>
  );
}
