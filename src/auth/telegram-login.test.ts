import { createHash, createHmac } from "node:crypto";
import { describe, expect, it } from "vitest";
import { verifyTelegramLogin } from "./telegram-login";

const BOT_TOKEN = "123456:test-bot-token";
const NOW_MS = 1_700_000_000_000;

function sign(fields: Record<string, string>, token = BOT_TOKEN): Record<string, string> {
  const dataCheck = Object.keys(fields)
    .sort()
    .map((key) => `${key}=${fields[key]}`)
    .join("\n");
  const secret = createHash("sha256").update(token).digest();
  const hash = createHmac("sha256", secret).update(dataCheck).digest("hex");
  return { ...fields, hash };
}

describe("verifyTelegramLogin", () => {
  it("принимает подпись виджета Telegram", () => {
    const query = sign({
      id: "42",
      first_name: "Ada",
      username: "ada",
      auth_date: String(Math.floor(NOW_MS / 1000))
    });

    expect(verifyTelegramLogin(query, BOT_TOKEN, NOW_MS)).toEqual({
      id: "42",
      firstName: "Ada",
      lastName: "",
      username: "ada",
      authDate: Math.floor(NOW_MS / 1000)
    });
  });

  it("отклоняет подмену поля", () => {
    const query = sign({
      id: "42",
      first_name: "Ada",
      auth_date: String(Math.floor(NOW_MS / 1000))
    });
    query.first_name = "Eve";

    expect(verifyTelegramLogin(query, BOT_TOKEN, NOW_MS)).toBeNull();
  });

  it("отклоняет auth_date старше суток", () => {
    const query = sign({
      id: "42",
      first_name: "Ada",
      auth_date: String(Math.floor(NOW_MS / 1000) - 86_400 - 5)
    });

    expect(verifyTelegramLogin(query, BOT_TOKEN, NOW_MS)).toBeNull();
  });
});
