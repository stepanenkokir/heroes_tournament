import { asc, eq } from "drizzle-orm";
import type { SkillStatKind } from "../domain/types";
import type { AppDbBundle } from "../db/client";
import { castDisputeBallot } from "../db/engine";
import {
  type DisputeCardView,
  getDisputeProtocolView,
  getHeroProfileView,
  getHomePortalData,
  getRatingsLeaderboardView,
  getTournamentFullView
} from "../db/queries";
import { disputeVotesTable, heroesTable } from "../db/schema";
import { stageLabel } from "../i18n/present";
import { ru } from "../i18n/ru";
import {
  buildTablesInlineKeyboard,
  domainTitleRu,
  escapeHtml,
  decodeDisputeStartPayload,
  appendPortalButton,
  formatBillboard,
  formatGroupTable,
  formatHeroDetail,
  formatHeroesPage,
  formatOpenedDispute,
  formatPlayoffBracket,
  formatRatingsLeaderboard,
  formatWelcomeMessage,
  MAIN_REPLY_KEYBOARD,
  MENU_BUTTONS,
  wrapHtml
} from "./formatters";
import { deliverRichMessage } from "./deliver";
import {
  ensureTelegramSubscriber,
  toggleSubscriberNotifications
} from "./notifier";
import type {
  InlineKeyboardMarkup,
  TelegramApiClient,
  TelegramCallbackQuery,
  TelegramMessage,
  TelegramUpdate,
  TelegramUser
} from "./telegram-api";

interface VoteDraftSession {
  disputeId: string;
}

const voteSessions = new Map<string, VoteDraftSession>();

function getSortedHeroes(bundle: AppDbBundle) {
  return bundle.db
    .select()
    .from(heroesTable)
    .all()
    .sort((a, b) => b.currentRating - a.currentRating || a.id.localeCompare(b.id));
}

function getOpenVotingCards(bundle: AppDbBundle): DisputeCardView[] {
  const fullView = getTournamentFullView("active", bundle);
  if (!fullView) {
    return [];
  }
  const allCards: DisputeCardView[] = [];
  for (const day of fullView.days) {
    for (const c of day.disputes) {
      if (c.dispute.status === "scheduled" && c.heroA && c.heroB) {
        allCards.push(c);
      }
    }
  }
  return allCards.sort(
    (a, b) =>
      a.dispute.scheduledDate.localeCompare(b.dispute.scheduledDate) ||
      a.dispute.matchOrder - b.dispute.matchOrder
  );
}

function buildVoteDisputeListView(
  bundle: AppDbBundle,
  userId?: string
): { text: string; replyMarkup: InlineKeyboardMarkup } {
  const home = getHomePortalData(bundle);
  const openCards = getOpenVotingCards(bundle).slice(0, 8);
  const userVotes = userId
    ? bundle.db
        .select()
        .from(disputeVotesTable)
        .where(eq(disputeVotesTable.userId, userId))
        .all()
    : [];
  const voteByDispute = new Map(userVotes.map((v) => [v.disputeId, v]));

  const lines: string[] = [
    `<b>🗳 Поддержка зала · ${escapeHtml(home.activeTournament?.title ?? "Текущий кубок")}</b>`,
    `Жми на пару и выбирай, за кого болеешь! У кого голосов больше — у того все удары и щиты крепче на +2…+6%.`
  ];

  if (home.todayDisputes.length > 0) {
    lines.push(
      ``,
      `<i>Сегодняшние схватки (${home.todayIso}) уже идут — голоса на них заморожены.</i>`
    );
  }

  if (openCards.length === 0) {
    lines.push(``, `Сейчас нет открытых пар со статусом «Ждём день боя».`);
    return {
      text: lines.join("\n"),
      replyMarkup: {
        inline_keyboard: [[{ text: "📣 К афише дня", callback_data: "v:billboard" }]]
      }
    };
  }

  lines.push(``, `<b>Открытые схватки для голосования:</b>`);
  const buttons: InlineKeyboardMarkup["inline_keyboard"] = [];

  openCards.forEach((card, idx) => {
    const stage = stageLabel(card.dispute.stage, card.dispute.groupCode, ru);
    const nameA = card.heroA!.name;
    const nameB = card.heroB!.name;
    const existingVote = voteByDispute.get(card.dispute.id);
    const votedBadge = existingVote ? " ✅ ваш голос учтён" : "";

    lines.push(
      wrapHtml(`${idx + 1}. ${card.dispute.scheduledDate} · ${stage}`),
      `<b>${wrapHtml(`${nameA} — ${nameB}`)}</b>`,
      wrapHtml(`голосов: ${card.liveBallotsCount}${votedBadge}`)
    );

    buttons.push([
      {
        text: `${existingVote ? "✅ " : ""}${idx + 1}. ${nameA} vs ${nameB} (${card.dispute.scheduledDate})`,
        callback_data: `v:d:${idx}`
      }
    ]);
  });

  return {
    text: lines.join("\n"),
    replyMarkup: { inline_keyboard: buttons }
  };
}

function buildVoteHeroStepView(card: DisputeCardView): {
  text: string;
  replyMarkup: InlineKeyboardMarkup;
} {
  const stage = stageLabel(card.dispute.stage, card.dispute.groupCode, ru);
  const heroA = card.heroA!;
  const heroB = card.heroB!;

  const lines: string[] = [
    `<b>🗳 За кого кричит зал?</b>`,
    `${escapeHtml(stage)} · ${card.dispute.scheduledDate}`,
    ``,
    `<b>${wrapHtml(heroA.name)}</b>`,
    wrapHtml(`рейтинг ${heroA.currentRating}`),
    `<i>${wrapHtml(heroA.epithet)}</i>`,
    `<b>${wrapHtml(heroB.name)}</b>`,
    wrapHtml(`рейтинг ${heroB.currentRating}`),
    `<i>${wrapHtml(heroB.epithet)}</i>`,
    ``,
    `Жми на героя, за которого болеешь! Если зал выберет его — все его удары и щиты станут крепче на 2–6%.`
  ];

  return {
    text: lines.join("\n"),
    replyMarkup: {
      inline_keyboard: [
        [{ text: `📣 Болею за: ${heroA.name}`, callback_data: "v:h:A" }],
        [{ text: `📣 Болею за: ${heroB.name}`, callback_data: "v:h:B" }],
        [{ text: "← К списку пар", callback_data: "v:list" }]
      ]
    }
  };
}

export interface BotHandlerOptions {
  siteUrl?: string | null;
}

export async function handleTelegramUpdate(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  update: TelegramUpdate,
  options: BotHandlerOptions = {}
): Promise<void> {
  if (update.message) {
    await handleIncomingMessage(bundle, api, update.message, options);
  } else if (update.callback_query) {
    await handleCallbackQuery(bundle, api, update.callback_query, options);
  }
}

function openButton(
  markup: InlineKeyboardMarkup,
  label: string,
  path: string,
  siteUrl: string | null | undefined,
  chatType: TelegramMessage["chat"]["type"]
): InlineKeyboardMarkup {
  return appendPortalButton(markup, label, path, siteUrl, chatType === "private");
}

async function sendDisputeDetail(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  chatId: number | string,
  disputeId: string,
  siteUrl: string | null,
  chatType: TelegramMessage["chat"]["type"]
): Promise<void> {
  const protocol = getDisputeProtocolView(disputeId, bundle);
  if (!protocol || !protocol.card.heroA || !protocol.card.heroB) {
    await api.sendMessage({
      chatId,
      text: "Схватка не найдена.",
      replyMarkup: MAIN_REPLY_KEYBOARD
    });
    return;
  }

  await api.sendMessage({
    chatId,
    text: formatOpenedDispute(protocol),
    replyMarkup: openButton(
      { inline_keyboard: [[{ text: "📣 К афише", callback_data: "v:billboard" }]] },
      "Открыть",
      `/disputes/${encodeURIComponent(disputeId)}`,
      siteUrl,
      chatType
    )
  });
}

async function handleIncomingMessage(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  message: TelegramMessage,
  options: BotHandlerOptions
): Promise<void> {
  if (message.chat.type !== "private" || !message.text) {
    return;
  }

  const chatId = message.chat.id;
  const tgUser: TelegramUser = message.from ?? {
    id: chatId,
    is_bot: false,
    first_name: "Секундант"
  };

  const { subscriber, user } = ensureTelegramSubscriber(bundle, chatId, tgUser);
  const text = message.text.trim();

  if (text === "/help" || text === "/start" || text.startsWith("/start")) {
    await api.sendMessage({
      chatId,
      text: formatWelcomeMessage(subscriber.displayName, subscriber.notifyEnabled),
      replyMarkup: MAIN_REPLY_KEYBOARD
    });
    const payload = text.match(/^\/start(?:@\w+)?(?:\s+(\S+))?/)?.[1] ?? "";
    const disputeId = payload ? decodeDisputeStartPayload(payload) : null;
    if (disputeId) {
      await sendDisputeDetail(bundle, api, chatId, disputeId, options.siteUrl ?? null, "private");
    }
    return;
  }

  if (text === "/tables" || text === MENU_BUTTONS.tables) {
    const view = getTournamentFullView("active", bundle);
    if (!view) {
      await api.sendMessage({
        chatId,
        text: "Активный турнир не найден.",
        replyMarkup: MAIN_REPLY_KEYBOARD
      });
      return;
    }
    const table = formatGroupTable(view, "A");
    await deliverRichMessage(api, {
      chatId,
      chatType: "private",
      text: table.text,
      widgetHtml: table.widgetHtml,
      replyMarkup: openButton(
        buildTablesInlineKeyboard("A"),
        "Полная таблица",
        "/tg",
        options.siteUrl,
        "private"
      )
    });
    return;
  }

  if (text === "/today" || text === MENU_BUTTONS.billboard) {
    const home = getHomePortalData(bundle);
    const formatted = formatBillboard(home);
    await api.sendMessage({
      chatId,
      text: formatted.text,
      replyMarkup: formatted.replyMarkup
    });
    return;
  }

  if (text === "/heroes" || text === MENU_BUTTONS.heroes || text.startsWith("/hero")) {
    const query = text.startsWith("/hero") ? text.replace(/^\/heroes?\s*/i, "").trim() : "";
    const heroes = getSortedHeroes(bundle);

    if (query.length > 0) {
      const lower = query.toLowerCase();
      const match = heroes.find(
        (h) =>
          h.id.toLowerCase() === lower ||
          h.slug.toLowerCase() === lower ||
          h.name.toLowerCase().includes(lower)
      );
      if (match) {
        const profile = getHeroProfileView(match.id, bundle);
        if (profile) {
          const detail = formatHeroDetail(
            profile.hero,
            profile.dominants,
            profile.appeals,
            profile.rank,
            0
          );
          await api.sendMessage({
            chatId,
            text: detail.text,
            replyMarkup: openButton(
              detail.replyMarkup,
              "Открыть",
              `/heroes/${match.slug}`,
              options.siteUrl,
              "private"
            )
          });
          return;
        }
      }
    }

    const pageView = formatHeroesPage(heroes, 0);
    await api.sendMessage({
      chatId,
      text: pageView.text,
      replyMarkup: pageView.replyMarkup
    });
    return;
  }

  if (text === "/ratings" || text === MENU_BUTTONS.ratings) {
    const leaderboard = getRatingsLeaderboardView(bundle);
    const ratings = formatRatingsLeaderboard(leaderboard.rows, leaderboard.verification);
    const ratingsKeyboard = options.siteUrl
      ? openButton(
          { inline_keyboard: [] },
          "Полная таблица",
          "/ratings",
          options.siteUrl,
          "private"
        )
      : MAIN_REPLY_KEYBOARD;
    await deliverRichMessage(api, {
      chatId,
      chatType: "private",
      text: ratings.text,
      widgetHtml: ratings.widgetHtml,
      replyMarkup: ratingsKeyboard
    });
    return;
  }

  if (text === "/vote" || text === MENU_BUTTONS.vote) {
    const view = buildVoteDisputeListView(bundle, user.id);
    await api.sendMessage({
      chatId,
      text: view.text,
      replyMarkup: view.replyMarkup
    });
    return;
  }

  if (text === "/notify" || text === MENU_BUTTONS.notify) {
    const nextState = toggleSubscriberNotifications(bundle, chatId);
    const statusLabel = nextState ? "включены 🔔" : "выключены 🔕";
    await api.sendMessage({
      chatId,
      text: `Личные оповещения о результатах и анонсах битв: <b>${statusLabel}</b>.`,
      replyMarkup: MAIN_REPLY_KEYBOARD
    });
    return;
  }

  await api.sendMessage({
    chatId,
    text: formatWelcomeMessage(subscriber.displayName, subscriber.notifyEnabled),
    replyMarkup: MAIN_REPLY_KEYBOARD
  });
}

async function handleCallbackQuery(
  bundle: AppDbBundle,
  api: TelegramApiClient,
  query: TelegramCallbackQuery,
  options: BotHandlerOptions
): Promise<void> {
  const data = query.data ?? "";
  const message = query.message;
  if (!message) {
    await api.answerCallbackQuery({ callbackQueryId: query.id });
    return;
  }

  const chatId = message.chat.id;
  const messageId = message.message_id;
  const { user } = ensureTelegramSubscriber(bundle, chatId, query.from);

  try {
    if (data.startsWith("g:")) {
      const code = data.slice(2);
      const view = getTournamentFullView("active", bundle);
      if (!view) {
        await api.answerCallbackQuery({
          callbackQueryId: query.id,
          text: "Активный турнир не найден"
        });
        return;
      }
      const keyboard = openButton(
        buildTablesInlineKeyboard(code),
        "Полная таблица",
        "/tg",
        options.siteUrl,
        message.chat.type
      );
      if (code === "playoff") {
        await deliverRichMessage(api, {
          chatId,
          chatType: message.chat.type,
          text: formatPlayoffBracket(view),
          replyMarkup: keyboard,
          replaceMessageId: messageId
        });
      } else {
        const table = formatGroupTable(view, code);
        await deliverRichMessage(api, {
          chatId,
          chatType: message.chat.type,
          text: table.text,
          widgetHtml: table.widgetHtml,
          replyMarkup: keyboard,
          replaceMessageId: messageId
        });
      }
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data.startsWith("h:p:")) {
      const page = Number.parseInt(data.slice(4), 10) || 0;
      const heroes = getSortedHeroes(bundle);
      const pageView = formatHeroesPage(heroes, page);
      await api.editMessageText({
        chatId,
        messageId,
        text: pageView.text,
        replyMarkup: pageView.replyMarkup
      });
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data.startsWith("h:v:")) {
      const parts = data.split(":");
      const heroId = parts[2] ?? "";
      const returnPage = Number.parseInt(parts[3] ?? "0", 10) || 0;
      const profile = getHeroProfileView(heroId, bundle);
      if (!profile) {
        await api.answerCallbackQuery({
          callbackQueryId: query.id,
          text: "Герой не найден",
          showAlert: true
        });
        return;
      }
      const detail = formatHeroDetail(
        profile.hero,
        profile.dominants,
        profile.appeals,
        profile.rank,
        returnPage
      );
      await api.editMessageText({
        chatId,
        messageId,
        text: detail.text,
        replyMarkup: openButton(
          detail.replyMarkup,
          "Открыть",
          `/heroes/${profile.hero.slug}`,
          options.siteUrl,
          message.chat.type
        )
      });
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data.startsWith("x:")) {
      const disputeId = data.slice(2);
      await sendDisputeDetail(
        bundle,
        api,
        chatId,
        disputeId,
        options.siteUrl ?? null,
        message.chat.type
      );
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data === "v:billboard") {
      const home = getHomePortalData(bundle);
      const formatted = formatBillboard(home);
      await api.editMessageText({
        chatId,
        messageId,
        text: formatted.text,
        replyMarkup: formatted.replyMarkup
      });
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data === "v:list") {
      const view = buildVoteDisputeListView(bundle, user.id);
      await api.editMessageText({
        chatId,
        messageId,
        text: view.text,
        replyMarkup: view.replyMarkup
      });
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data.startsWith("v:d:")) {
      const idx = Number.parseInt(data.slice(4), 10);
      const openCards = getOpenVotingCards(bundle);
      const card = openCards[idx];
      if (!card || !card.heroA || !card.heroB) {
        await api.answerCallbackQuery({
          callbackQueryId: query.id,
          text: "Пара недоступна для голосования",
          showAlert: true
        });
        return;
      }
      voteSessions.set(String(chatId), { disputeId: card.dispute.id });
      const stepView = buildVoteHeroStepView(card);
      await api.editMessageText({
        chatId,
        messageId,
        text: stepView.text,
        replyMarkup: stepView.replyMarkup
      });
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data === "v:back:hero") {
      const session = voteSessions.get(String(chatId));
      const protocol = session
        ? getDisputeProtocolView(session.disputeId, bundle)
        : null;
      if (!protocol || !protocol.card.heroA || !protocol.card.heroB) {
        const listView = buildVoteDisputeListView(bundle, user.id);
        await api.editMessageText({
          chatId,
          messageId,
          text: listView.text,
          replyMarkup: listView.replyMarkup
        });
        await api.answerCallbackQuery({ callbackQueryId: query.id });
        return;
      }
      const stepView = buildVoteHeroStepView(protocol.card);
      await api.editMessageText({
        chatId,
        messageId,
        text: stepView.text,
        replyMarkup: stepView.replyMarkup
      });
      await api.answerCallbackQuery({ callbackQueryId: query.id });
      return;
    }

    if (data === "v:h:A" || data === "v:h:B") {
      const side: "A" | "B" = data === "v:h:A" ? "A" : "B";
      const session = voteSessions.get(String(chatId));
      const protocol = session
        ? getDisputeProtocolView(session.disputeId, bundle)
        : null;
      if (!protocol || !session || !protocol.card.heroA || !protocol.card.heroB) {
        await api.answerCallbackQuery({
          callbackQueryId: query.id,
          text: "Сначала выберите схватку",
          showAlert: true
        });
        return;
      }

      const targetHero =
        side === "A" ? protocol.card.heroA : protocol.card.heroB;

      try {
        castDisputeBallot(bundle, {
          disputeId: session.disputeId,
          userId: user.id,
          heroId: targetHero.id,
          weight: 1
        });
      } catch (err) {
        const errMsg = err instanceof Error ? err.message : "Ошибка записи голоса";
        await api.answerCallbackQuery({
          callbackQueryId: query.id,
          text: errMsg,
          showAlert: true
        });
        return;
      }

      const updated = getDisputeProtocolView(session.disputeId, bundle)!;
      const shiftLines = updated.card.voteSnapshots.map((snap) => {
        const heroName =
          snap.heroId === updated.card.heroA?.id
            ? updated.card.heroA?.name
            : updated.card.heroB?.name;
        const bonusNote =
          snap.appliedBonus > 0
            ? `<b>+${snap.appliedBonus}% ко всем ударам и щитам</b>`
            : `без бонуса (0%)`;
        return `• ${escapeHtml(heroName ?? snap.heroId)}: ${bonusNote} (голосов: ${snap.totalWeight})`;
      });

      const confirmText = [
        `✅ <b>Голос трибун записан!</b>`,
        ``,
        `Схватка: <b>${escapeHtml(updated.card.heroA?.name ?? "")} vs ${escapeHtml(updated.card.heroB?.name ?? "")}</b> (${updated.card.dispute.scheduledDate})`,
        `Вы болеете за: <b>${escapeHtml(targetHero.name)}</b>`,
        `Всего голосов в схватке: <b>${updated.card.liveBallotsCount}</b>`,
        ...(shiftLines.length > 0
          ? [``, `<b>Поддержка зала сейчас:</b>`, ...shiftLines]
          : [])
      ].join("\n");

      await api.editMessageText({
        chatId,
        messageId,
        text: confirmText,
        replyMarkup: {
          inline_keyboard: [
            [{ text: "🔄 Передумать в этой схватке", callback_data: "v:back:hero" }],
            [{ text: "🗳 К другим открытым схваткам", callback_data: "v:list" }]
          ]
        }
      });
      await api.answerCallbackQuery({
        callbackQueryId: query.id,
        text: "Голос учтён!"
      });
      return;
    }

    await api.answerCallbackQuery({ callbackQueryId: query.id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    if (!msg.includes("message is not modified")) {
      console.warn(`[bot] Ошибка обработки callback (${data}): ${msg}`);
    }
    await api
      .answerCallbackQuery({ callbackQueryId: query.id })
      .catch(() => undefined);
  }
}
