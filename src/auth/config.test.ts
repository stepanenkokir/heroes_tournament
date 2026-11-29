import { afterEach, describe, expect, it, vi } from "vitest";
import { publicAppUrl } from "./config";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("publicAppUrl", () => {
  it("редиректит на HT_PUBLIC_ORIGIN, а не на внутренний адрес прокси", () => {
    vi.stubEnv("HT_PUBLIC_ORIGIN", "https://heroes.stekir.com");
    const request = new Request("http://localhost:3010/api/auth/telegram?id=1");

    expect(publicAppUrl(request, "/cabinet").href).toBe("https://heroes.stekir.com/cabinet");
  });

  it("без публичного origin берёт адрес запроса", () => {
    vi.stubEnv("HT_PUBLIC_ORIGIN", "");
    const request = new Request("http://localhost:3000/api/auth/telegram");

    expect(publicAppUrl(request, "/cabinet").href).toBe("http://localhost:3000/cabinet");
  });
});
