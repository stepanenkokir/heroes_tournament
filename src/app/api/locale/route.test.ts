import { describe, expect, it } from "vitest";
import { POST } from "./route";

function post(headers: Record<string, string>, locale = "en", next = "/tg") {
  const body = new URLSearchParams({ locale, next });
  return POST(
    new Request("http://127.0.0.1:3010/api/locale", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        ...headers
      },
      body
    })
  );
}

describe("POST /api/locale", () => {
  it("отвечает json и не уводит WebView на внутренний адрес", async () => {
    const response = await post({
      Accept: "application/json",
      Origin: "https://heroes.stekir.com"
    });

    expect(response.status).toBe(200);
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("set-cookie")).toContain("ht-locale=en");
    await expect(response.json()).resolves.toEqual({ ok: true, locale: "en" });
  });

  it("форму возвращает на ту же страницу относительным редиректом", async () => {
    const response = await post({});

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/tg");
    expect(response.headers.get("set-cookie")).toContain("ht-locale=en");
  });

  it("отбрасывает внешний next", async () => {
    const response = await post({}, "es", "https://evil.example/phish");

    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe("/");
  });
});
