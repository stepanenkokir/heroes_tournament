import { asc, eq } from "drizzle-orm";
import type { AppDbBundle } from "../db/client";
import { addDaysIso, getMoscowTodayIso, moscowCivilToUtcMs } from "../db/dates";
import { syncPortalTimeline, upsertOAuthUser } from "../db/engine";
import {
  getDisputeProtocolView,
  getHomePortalData
} from "../db/queries";
import {
  disputesTable,
  telegramOutboundTable,
  telegramSubscribersTable,
  type usersTable
} from "../db/schema";
import {
  buildDisputeDetailKeyboard,
  formatBillboard,
  formatDisputeAnnounceTeaser,
  formatDisputeResultTeaser
} from "./formatters";
import type { InlineKeyboardMarkup, TelegramApiClient, TelegramUser } from "./telegram-api";

export const CATCH_UP_GAP_MS = 45 * 60 * 1000;
const PACE_ID = "pace:last";

export interface BroadcastOptions {
  now?: Date;
  botUsername?: string | null;
  siteUrl?: string | null;
}

export interface SubscriberRecord {
  subscriber: typeof telegramSubscribersTable.$inferSelect;
  user: typeof usersTable.$inferSelect;
}

export function ensureTelegramSubscriber(
  bundle: AppDbBundle,
  chatId: number | string,
  tgUser: TelegramUser
): SubscriberRecord {
  const { db } = bundle;
  const chatIdStr = String(chatId);
  const nowIso = getMoscowTodayIso();
  const providerAccountId = String(tgUser.id);
  const handle = tgUser.username ? `@${tgUser.username}` : `tg_${tgUser.id}`;
  const fullName = [tgUser.first_name, tgUser.last_name].filter(Boolean).join(" ").trim();
  const displayName = fullName || handle;

  const user = upsertOAuthUser(bundle, {
    provider: "telegram",
    providerAccountId,
    handle,
    displayName,
    nowIso
  });

  const existing = db
    .select()
    .from(telegramSubscribersTable)
    .where(eq(telegramSubscribersTable.chatId, chatIdStr))
    .get();

  if (existing) {
    db.update(telegramSubscribersTable)
      .set({
        userId: user.id,
        username: tgUser.username ?? null,
        displayName
      })
      .where(eq(telegramSubscribersTable.chatId, chatIdStr))
      .run();
  } else {
    db.insert(telegramSubscribersTable)
      .values({
        chatId: chatIdStr,
        userId: user.id,
        username: tgUser.username ?? null,
        displayName,
        notifyEnabled: true,
        linkedAt: nowIso
      })
      .run();
  }

  const subscriber = db
    .select()
    .from(telegramSubscribersTable)
    .where(eq(telegramSubscribersTable.chatId, chatIdStr))
    .get()!;

  return { subscriber, user };
}

export function toggleSubscriberNotifications(
  bundle: AppDbBundle,
  chatId: number | string
): boolean | null {
  const { db } = bundle;
  const chatIdStr = String(chatId);
  const existing = db
    .select()
    .from(telegramSubscribersTable)
    .where(eq(telegramSubscribersTable.chatId, chatIdStr))
    .get();

  if (!existing) {
    return null;
  }

  const nextValue = !existing.notifyEnabled;
  db.update(telegramSubscribersTable)
    .set({ notifyEnabled: nextValue })
    .where(eq(telegramSubscribersTable.chatId, chatIdStr))
    .run();
  return nextValue;
}

function hasOutboundRecord(bundle: AppDbBundle, id: string): boolean {
  const row = bundle.db
    .select()
    .from(telegramOutboundTable)
    .where(eq(telegramOutboundTable.id, id))
    .get();
  return Boolean(row);
}

function recordOutbound(
  bundle: AppDbBundle,
  id: string,
  kind: "result" | "announce" | "digest",
  disputeId: string,
  sentAt: string
): void {
  bundle.db
    .insert(telegramOutboundTable)
    .values({ id, kind, disputeId, sentAt })
    .onConflictDoNothing()
    .run();
}

function listTargets(bundle: AppDbBundle, channelId: string | null): string[] {
  const targets: string[] = [];
  if (channelId) {
    targets.push(channelId);
  }

  const subscribers = bundle.db
    .select()
    .from(telegramSubscribersTable)
    .all()
    .filter((subscriber) => subscriber.notifyEnabled);

  for (const subscriber of subscribers) {
    if (!targets.includes(subscriber.chatId)) {
      targets.push(subscriber.chatId);
    }
  }
  return targets;
}

async function sendToChat(
  api: TelegramApiClient,
  chatId: string,
  text: string,
  replyMarkup?: InlineKeyboardMarkup
): Promise<void> {
  try {
    await api.sendMessage({
      chatId,
      text,
      ...(replyMarkup && replyMarkup.inline_keyboard.length > 0 ? { replyMarkup } : {})
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[bot] Не удалось отправить сообщение в чат ${chatId}: ${msg}`);
  }
}

async function broadcastMessage(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  channelId: string | null,
  text: string,
  replyMarkup?: InlineKeyboardMarkup
): Promise<void> {
  for (const targetChatId of listTargets(bundle, channelId)) {
    await sendToChat(api, targetChatId, text, replyMarkup);
  }
}

async function broadcastBattlePost(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  channelId: string | null,
  text: string,
  disputeId: string,
  botUsername: string | null,
  siteUrl: string | null
): Promise<void> {
  for (const targetChatId of listTargets(bundle, channelId)) {
    const isChannel = channelId != null && targetChatId === channelId;
    const replyMarkup = buildDisputeDetailKeyboard({
      disputeId,
      mode: isChannel ? "url" : "callback",
      botUsername,
      siteUrl
    });
    await sendToChat(api, targetChatId, text, replyMarkup);
  }
}

export function publicationSlotHour(index: number, count: number): number {
  if (count <= 1) {
    return 12;
  }
  const hours = [10, 13, 16, 19];
  return hours[Math.min(index, hours.length - 1)] ?? 19;
}

function readPaceMs(bundle: AppDbBundle): number | null {
  const row = bundle.db
    .select()
    .from(telegramOutboundTable)
    .where(eq(telegramOutboundTable.id, PACE_ID))
    .get();
  if (!row) {
    return null;
  }
  const parsed = Date.parse(row.sentAt);
  return Number.isNaN(parsed) ? null : parsed;
}

function writePace(bundle: AppDbBundle, now: Date): void {
  const sentAt = now.toISOString();
  const existing = bundle.db
    .select()
    .from(telegramOutboundTable)
    .where(eq(telegramOutboundTable.id, PACE_ID))
    .get();
  if (existing) {
    bundle.db
      .update(telegramOutboundTable)
      .set({ sentAt })
      .where(eq(telegramOutboundTable.id, PACE_ID))
      .run();
    return;
  }
  bundle.db
    .insert(telegramOutboundTable)
    .values({ id: PACE_ID, kind: "pace", disputeId: PACE_ID, sentAt })
    .run();
}

interface SlotBatch {
  instantMs: number;
  resultId: string | null;
  announceId: string | null;
}

function nextDueSlot(
  bundle: AppDbBundle,
  todayIso: string,
  now: Date
): SlotBatch | null {
  const disputes = bundle.db
    .select()
    .from(disputesTable)
    .orderBy(asc(disputesTable.scheduledDate), asc(disputesTable.matchOrder))
    .all();

  const byDate = new Map<string, typeof disputes>();
  for (const dispute of disputes) {
    const day = byDate.get(dispute.scheduledDate) ?? [];
    day.push(dispute);
    byDate.set(dispute.scheduledDate, day);
  }

  const slots = new Map<string, SlotBatch>();
  const ensure = (publicationDate: string, slotIndex: number, slotCount: number): SlotBatch => {
    const key = `${publicationDate}:${slotIndex}`;
    const existing = slots.get(key);
    if (existing) {
      return existing;
    }
    const created: SlotBatch = {
      instantMs: moscowCivilToUtcMs(publicationDate, publicationSlotHour(slotIndex, slotCount)),
      resultId: null,
      announceId: null
    };
    slots.set(key, created);
    return created;
  };

  for (const [scheduledDate, dayDisputes] of byDate) {
    const ordered = [...dayDisputes].sort((a, b) => a.matchOrder - b.matchOrder);
    ordered.forEach((dispute, slotIndex) => {
      if (
        dispute.status === "announced" &&
        dispute.scheduledDate <= todayIso &&
        !hasOutboundRecord(bundle, `announce:${dispute.id}`)
      ) {
        const slot = ensure(scheduledDate, slotIndex, ordered.length);
        slot.announceId = dispute.id;
      }
      if (dispute.status === "completed" && !hasOutboundRecord(bundle, `result:${dispute.id}`)) {
        const publicationDate = addDaysIso(dispute.scheduledDate, 1);
        if (publicationDate <= todayIso) {
          const slot = ensure(publicationDate, slotIndex, ordered.length);
          slot.resultId = dispute.id;
        }
      }
    });
  }

  const nowMs = now.getTime();
  const due = [...slots.values()]
    .filter((slot) => (slot.resultId || slot.announceId) && nowMs >= slot.instantMs)
    .sort((a, b) => a.instantMs - b.instantMs);

  const next = due[0];
  if (!next) {
    return null;
  }

  const lastPace = readPaceMs(bundle);
  if (
    lastPace != null &&
    nowMs - lastPace < CATCH_UP_GAP_MS &&
    next.instantMs <= lastPace
  ) {
    return null;
  }
  return next;
}

/**
 * Синхронизирует таймлайн турнира (completed / announced) и рассылает новые итоги и анонсы.
 * При первом запуске фиксирует уже существующие в БД диспуты без массовой рассылки архива
 * и один раз публикует дайджест текущей афиши.
 */
export async function syncAndBroadcastDisputes(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  channelId: string | null,
  asOfDateIso: string = getMoscowTodayIso(),
  options: BroadcastOptions = {}
): Promise<{ resultsSent: number; announcesSent: number }> {
  const todayIso = asOfDateIso;
  const now = options.now ?? new Date();
  const botUsername = options.botUsername ?? null;
  const siteUrl = options.siteUrl ?? null;
  syncPortalTimeline(bundle, todayIso);

  const existingOutboundCount = bundle.db.select().from(telegramOutboundTable).all().length;
  const allDisputes = bundle.db
    .select()
    .from(disputesTable)
    .orderBy(asc(disputesTable.scheduledDate), asc(disputesTable.matchOrder))
    .all();

  if (existingOutboundCount === 0) {
    const tx = bundle.sqlite.transaction(() => {
      for (const d of allDisputes) {
        if (d.status === "completed") {
          recordOutbound(bundle, `result:${d.id}`, "result", d.id, todayIso);
          recordOutbound(bundle, `announce:${d.id}`, "announce", d.id, todayIso);
        } else if (d.status === "announced") {
          recordOutbound(bundle, `announce:${d.id}`, "announce", d.id, todayIso);
        }
      }
      recordOutbound(bundle, `digest:${todayIso}`, "digest", todayIso, todayIso);
    });
    tx();

    const home = getHomePortalData(bundle);
    const formatted = formatBillboard(home, {
      linkMode: "url",
      botUsername,
      siteUrl
    });
    await broadcastMessage(bundle, api, channelId, formatted.text, formatted.replyMarkup);
    return { resultsSent: 0, announcesSent: 0 };
  }

  const slot = nextDueSlot(bundle, todayIso, now);
  if (!slot) {
    return { resultsSent: 0, announcesSent: 0 };
  }

  let resultsSent = 0;
  let announcesSent = 0;

  if (slot.resultId) {
    const protocol = getDisputeProtocolView(slot.resultId, bundle);
    if (protocol && protocol.card.heroA && protocol.card.heroB) {
      await broadcastBattlePost(
        bundle,
        api,
        channelId,
        formatDisputeResultTeaser(protocol.card),
        slot.resultId,
        botUsername,
        siteUrl
      );
      resultsSent += 1;
    }
    recordOutbound(bundle, `result:${slot.resultId}`, "result", slot.resultId, todayIso);
  }

  if (slot.announceId) {
    const protocol = getDisputeProtocolView(slot.announceId, bundle);
    if (protocol && protocol.card.heroA && protocol.card.heroB) {
      await broadcastBattlePost(
        bundle,
        api,
        channelId,
        formatDisputeAnnounceTeaser(protocol.card),
        slot.announceId,
        botUsername,
        siteUrl
      );
      announcesSent += 1;
    }
    recordOutbound(bundle, `announce:${slot.announceId}`, "announce", slot.announceId, todayIso);
  }

  writePace(bundle, now);
  return { resultsSent, announcesSent };
}
