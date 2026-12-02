import { describe, expect, it } from "vitest";
import { createDbBundle } from "../db/client";
import { addDaysIso, moscowCivilToUtcMs } from "../db/dates";
import { seedFullPortalDatabase } from "../db/engine";
import {
  disputeVotesTable,
  disputesTable,
  telegramOutboundTable,
  telegramSubscribersTable
} from "../db/schema";
import { encodeDisputeStartPayload, MENU_BUTTONS } from "./formatters";
import { handleTelegramUpdate } from "./handlers";
import { CATCH_UP_GAP_MS, syncAndBroadcastDisputes } from "./notifier";
import type {
  InlineKeyboardMarkup,
  ReplyMarkup,
  TelegramApiClient,
  TelegramMessage
} from "./telegram-api";

class FakeTelegramApi {
  public sentMessages: Array<{
    chatId: number | string;
    text: string;
    replyMarkup?: ReplyMarkup;
  }> = [];

  public editedMessages: Array<{
    chatId: number | string;
    messageId: number;
    text: string;
    replyMarkup?: InlineKeyboardMarkup;
  }> = [];

  public answeredCallbacks: Array<{
    callbackQueryId: string;
    text?: string;
    showAlert?: boolean;
  }> = [];

  public widgets: Array<{
    chatId: number | string;
    html: string;
    replyMarkup?: ReplyMarkup;
  }> = [];

  public deletedMessageIds: number[] = [];

  public failWidget = false;

  async sendMessage(params: {
    chatId: number | string;
    text: string;
    replyMarkup?: ReplyMarkup;
  }): Promise<TelegramMessage> {
    this.sentMessages.push(params);
    return {
      message_id: this.sentMessages.length,
      chat: { id: Number(params.chatId) || 1, type: "private" },
      date: Math.floor(Date.now() / 1000),
      text: params.text
    };
  }

  async editMessageText(params: {
    chatId: number | string;
    messageId: number;
    text: string;
    replyMarkup?: InlineKeyboardMarkup;
  }): Promise<boolean> {
    this.editedMessages.push(params);
    return true;
  }

  async deleteMessage(params: { chatId: number | string; messageId: number }): Promise<boolean> {
    this.deletedMessageIds.push(params.messageId);
    return true;
  }

  async sendWidget(params: {
    chatId: number | string;
    html: string;
    replyMarkup?: ReplyMarkup;
  }): Promise<TelegramMessage> {
    if (this.failWidget) {
      throw new Error("widget rejected");
    }
    this.widgets.push(params);
    return {
      message_id: 100 + this.widgets.length,
      chat: { id: Number(params.chatId) || 1, type: "private" },
      date: Math.floor(Date.now() / 1000)
    };
  }

  async answerCallbackQuery(params: {
    callbackQueryId: string;
    text?: string;
    showAlert?: boolean;
  }): Promise<boolean> {
    this.answeredCallbacks.push(params);
    return true;
  }
}

describe("Telegram bot handlers, voting and notifications", () => {
  it("links subscriber on /start, serves tables, hero cards, casts ballot, and broadcasts transitions", async () => {
    const bundle = createDbBundle(":memory:");
    const baseDate = "2026-03-10";
    seedFullPortalDatabase(bundle, baseDate);

    const fakeApi = new FakeTelegramApi();
    const api = fakeApi as unknown as TelegramApiClient;
    const chatId = 777001;
    const tgUser = {
      id: chatId,
      is_bot: false,
      first_name: "Иван",
      username: "ivan_sec"
    };

    // 1. /start registers subscriber and OAuth user
    await handleTelegramUpdate(bundle, api, {
      update_id: 1,
      message: {
        message_id: 10,
        from: tgUser,
        chat: { id: chatId, type: "private" },
        date: 1700000000,
        text: "/start"
      }
    });

    const subs = bundle.db.select().from(telegramSubscribersTable).all();
    expect(subs.length).toBe(1);
    expect(subs[0]?.chatId).toBe(String(chatId));
    expect(subs[0]?.notifyEnabled).toBe(true);
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Турнир Героев · Удар бьёт, щит держит!");

    // 2. Tournament tables menu & callback switch to Group B and Playoff
    await handleTelegramUpdate(bundle, api, {
      update_id: 2,
      message: {
        message_id: 11,
        from: tgUser,
        chat: { id: chatId, type: "private" },
        date: 1700000001,
        text: MENU_BUTTONS.tables
      }
    });
    expect(fakeApi.widgets.at(-1)?.html).toContain("Группа A · Турнирная таблица");
    expect(fakeApi.widgets.at(-1)?.html).toContain("<th>Слава</th>");
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Турнир Героев");

    await handleTelegramUpdate(bundle, api, {
      update_id: 3,
      callback_query: {
        id: "cb-1",
        from: tgUser,
        message: {
          message_id: 2,
          chat: { id: chatId, type: "private" },
          date: 1700000002
        },
        data: "g:playoff"
      }
    });
    expect(fakeApi.deletedMessageIds).toContain(2);
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Сетка плей-офф");

    // 3. Hero description by choice
    await handleTelegramUpdate(bundle, api, {
      update_id: 4,
      callback_query: {
        id: "cb-2",
        from: tgUser,
        message: {
          message_id: 3,
          chat: { id: chatId, type: "private" },
          date: 1700000003
        },
        data: "h:v:odysseus:0"
      }
    });
    expect(fakeApi.editedMessages.at(-1)?.text).toContain("Одиссей");
    expect(fakeApi.editedMessages.at(-1)?.text).toContain("5 Ударов");
    expect(fakeApi.editedMessages.at(-1)?.text).toContain("5 Щитов");

    // 4. One-click hero ballot casting in Telegram
    await handleTelegramUpdate(bundle, api, {
      update_id: 5,
      message: {
        message_id: 12,
        from: tgUser,
        chat: { id: chatId, type: "private" },
        date: 1700000004,
        text: MENU_BUTTONS.vote
      }
    });
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Открытые схватки для голосования");

    await handleTelegramUpdate(bundle, api, {
      update_id: 6,
      callback_query: {
        id: "cb-3",
        from: tgUser,
        message: {
          message_id: 4,
          chat: { id: chatId, type: "private" },
          date: 1700000005
        },
        data: "v:d:0"
      }
    });
    expect(fakeApi.editedMessages.at(-1)?.text).toContain("За кого кричит зал?");

    await handleTelegramUpdate(bundle, api, {
      update_id: 7,
      callback_query: {
        id: "cb-4",
        from: tgUser,
        message: {
          message_id: 4,
          chat: { id: chatId, type: "private" },
          date: 1700000006
        },
        data: "v:h:A"
      }
    });
    expect(fakeApi.editedMessages.at(-1)?.text).toContain("Голос трибун записан");

    const votes = bundle.db.select().from(disputeVotesTable).all();
    expect(votes.some((v) => v.userId === subs[0]?.userId)).toBe(true);

    // 5. Initial sync seeds outbound log and sends one-time digest
    const beforeBroadcastCount = fakeApi.sentMessages.length;
    const firstSync = await syncAndBroadcastDisputes(bundle, api, "@heroes_channel", baseDate);
    expect(firstSync.resultsSent).toBe(0);
    expect(firstSync.announcesSent).toBe(0);
    // Sent to channel + 1 subscriber
    expect(fakeApi.sentMessages.length - beforeBroadcastCount).toBe(2);

    const outboundAfterInit = bundle.db.select().from(telegramOutboundTable).all();
    expect(outboundAfterInit.length).toBeGreaterThan(10);

    const nextDay = addDaysIso(baseDate, 1);
    const atHour = (hour: number, extraMs = 0) =>
      new Date(moscowCivilToUtcMs(nextDay, hour) + extraMs);
    const broadcastOptions = {
      botUsername: "heroes_bot",
      siteUrl: "https://heroes.example"
    };

    // 6. Before the first slot nothing new is posted
    const earlySync = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(9) }
    );
    expect(earlySync.resultsSent).toBe(0);
    expect(earlySync.announcesSent).toBe(0);

    // 7. 10:00 posts one result and one announcement, not the whole day
    const slotSync = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(10) }
    );
    expect(slotSync.resultsSent).toBe(1);
    expect(slotSync.announcesSent).toBe(1);

    const channelPosts = fakeApi.sentMessages.filter((message) => message.chatId === "@heroes_channel");
    const teaserPosts = channelPosts.filter(
      (message) => message.text.includes("Итог ·") || message.text.includes("Сегодня ·")
    );
    expect(teaserPosts).toHaveLength(2);
    for (const post of teaserPosts) {
      expect(post.text).not.toContain("Открытые приёмы");
      expect(post.text).not.toContain("Стойкость");
      expect(post.text).not.toContain("Рейтинг:");
      const buttons = post.replyMarkup && "inline_keyboard" in post.replyMarkup
        ? post.replyMarkup.inline_keyboard.flat()
        : [];
      expect(buttons.some((button) => button.url?.includes("https://t.me/heroes_bot?start="))).toBe(true);
      expect(buttons.some((button) => button.url?.includes("https://heroes.example/disputes/"))).toBe(true);
    }

    const privateTeaser = fakeApi.sentMessages.find(
      (message) => String(message.chatId) === String(chatId) && message.text.includes("Итог ·")
    );
    const detailButton = privateTeaser?.replyMarkup && "inline_keyboard" in privateTeaser.replyMarkup
      ? privateTeaser.replyMarkup.inline_keyboard.flat().find((button) => button.callback_data?.startsWith("x:"))
      : undefined;
    expect(detailButton?.callback_data).toBeTruthy();

    // 8. The same slot is not sent twice
    const repeatSync = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(10, 60_000) }
    );
    expect(repeatSync.resultsSent).toBe(0);
    expect(repeatSync.announcesSent).toBe(0);

    // 9. The next slot opens at 13:00
    const secondSlot = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(13) }
    );
    expect(secondSlot.resultsSent).toBe(1);
    expect(secondSlot.announcesSent).toBe(1);

    // 10. A later overdue slot waits out the catch-up gap
    const catchUp = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(19) }
    );
    expect(catchUp.resultsSent).toBe(1);
    expect(catchUp.announcesSent).toBe(1);

    const stillWaiting = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(19, CATCH_UP_GAP_MS - 1_000) }
    );
    expect(stillWaiting.resultsSent).toBe(0);
    expect(stillWaiting.announcesSent).toBe(0);

    const afterGap = await syncAndBroadcastDisputes(
      bundle,
      api,
      "@heroes_channel",
      nextDay,
      { ...broadcastOptions, now: atHour(19, CATCH_UP_GAP_MS) }
    );
    expect(afterGap.resultsSent).toBe(1);
    expect(afterGap.announcesSent).toBe(1);

    const announced = bundle.db
      .select()
      .from(disputesTable)
      .all()
      .find((dispute) => dispute.status === "announced" && dispute.scheduledDate === nextDay);
    expect(announced).toBeTruthy();

    await handleTelegramUpdate(bundle, api, {
      update_id: 8,
      message: {
        message_id: 13,
        from: tgUser,
        chat: { id: chatId, type: "private" },
        date: 1700000007,
        text: `/start ${encodeDisputeStartPayload(announced!.id)}`
      }
    });
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Открытые приёмы");

    await handleTelegramUpdate(bundle, api, {
      update_id: 9,
      callback_query: {
        id: "cb-detail",
        from: tgUser,
        message: {
          message_id: 20,
          chat: { id: chatId, type: "private" },
          date: 1700000008
        },
        data: detailButton!.callback_data!
      }
    });
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Стойкость");
  });

  it("opens the full table in a private widget and keeps the channel on text", async () => {
    const bundle = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle, "2026-03-10");
    const fakeApi = new FakeTelegramApi();
    const api = fakeApi as unknown as TelegramApiClient;
    const tgUser = { id: 42, is_bot: false, first_name: "Ася" };

    await handleTelegramUpdate(
      bundle,
      api,
      {
        update_id: 1,
        message: {
          message_id: 1,
          from: tgUser,
          chat: { id: 42, type: "private" },
          date: 1,
          text: MENU_BUTTONS.tables
        }
      },
      { siteUrl: "https://heroes.example" }
    );

    const button = fakeApi.widgets.at(-1)?.replyMarkup;
    const flat =
      button && "inline_keyboard" in button ? button.inline_keyboard.flat() : [];
    expect(flat.some((item) => item.web_app?.url === "https://heroes.example/tg")).toBe(true);

    fakeApi.failWidget = true;
    await handleTelegramUpdate(bundle, api, {
      update_id: 2,
      callback_query: {
        id: "cb-group",
        from: tgUser,
        message: { message_id: 101, chat: { id: 42, type: "private" }, date: 2 },
        data: "g:B"
      }
    });
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("Группа B · Турнирная таблица");
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("<pre>");

    fakeApi.failWidget = false;
    const before = fakeApi.widgets.length;
    await handleTelegramUpdate(bundle, api, {
      update_id: 3,
      callback_query: {
        id: "cb-channel",
        from: tgUser,
        message: { message_id: 50, chat: { id: -100, type: "channel" }, date: 3 },
        data: "g:A"
      }
    });
    expect(fakeApi.widgets.length).toBe(before);
    expect(fakeApi.sentMessages.at(-1)?.text).toContain("<pre>");
    bundle.sqlite.close();
  });
});
