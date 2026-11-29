import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const MAX_AGE_SEC = 60 * 60 * 24;
const FUTURE_SKEW_SEC = 30;

export interface TelegramLoginPayload {
  id: string;
  firstName: string;
  lastName: string;
  username: string;
  authDate: number;
}

export function verifyTelegramLogin(
  query: Record<string, string | undefined>,
  botToken: string,
  nowMs: number
): TelegramLoginPayload | null {
  const hash = query.hash?.trim() ?? "";
  const token = botToken.trim();
  if (!hash || !token) {
    return null;
  }

  const lines = Object.entries(query)
    .filter((entry): entry is [string, string] => {
      const [key, value] = entry;
      return key !== "hash" && typeof value === "string" && value.length > 0;
    })
    .sort(([left], [right]) => (left < right ? -1 : left > right ? 1 : 0))
    .map(([key, value]) => `${key}=${value}`);

  const secret = createHash("sha256").update(token).digest();
  const expected = createHmac("sha256", secret).update(lines.join("\n")).digest("hex");
  if (!fixedTimeEqual(hash, expected)) {
    return null;
  }

  const authDate = Number(query.auth_date);
  if (!Number.isFinite(authDate)) {
    return null;
  }
  const ageSec = Math.floor(nowMs / 1000) - authDate;
  if (ageSec > MAX_AGE_SEC || ageSec < -FUTURE_SKEW_SEC) {
    return null;
  }

  const id = query.id?.trim() ?? "";
  if (!/^\d+$/.test(id)) {
    return null;
  }

  return {
    id,
    firstName: query.first_name ?? "",
    lastName: query.last_name ?? "",
    username: query.username ?? "",
    authDate
  };
}

function fixedTimeEqual(left: string, right: string): boolean {
  const a = Buffer.from(left);
  const b = Buffer.from(right);
  return a.length === b.length && timingSafeEqual(a, b);
}
