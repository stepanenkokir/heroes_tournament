import type { DomainId } from "../domain/types";
import type {
  CommentaryRow,
  DisputeCardView,
  HeroRow,
  RatingEventRow,
  SkillRow,
  TournamentFullView
} from "../db/queries";
import { localizeSourceLabel, stageLabel } from "../i18n/present";
import { ru } from "../i18n/ru";
import type {
  InlineKeyboardButton,
  InlineKeyboardMarkup,
  ReplyKeyboardMarkup
} from "./telegram-api";

export const MENU_BUTTONS = {
  tables: "🏆 Таблицы",
  billboard: "📣 Афиша",
  heroes: "🎭 Герои",
  ratings: "📊 Рейтинг",
  vote: "🗳 Голос",
  notify: "🔔 Оповещения"
} as const;

export const MAIN_REPLY_KEYBOARD: ReplyKeyboardMarkup = {
  keyboard: [
    [{ text: MENU_BUTTONS.tables }, { text: MENU_BUTTONS.billboard }],
    [{ text: MENU_BUTTONS.heroes }, { text: MENU_BUTTONS.ratings }],
    [{ text: MENU_BUTTONS.vote }, { text: MENU_BUTTONS.notify }]
  ],
  resize_keyboard: true,
  is_persistent: true
};

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function domainTitleRu(domain: string): string {
  const entry = ru.domains[domain as DomainId];
  return entry ? entry.title : domain;
}

export function buildTablesInlineKeyboard(activeTab: string): InlineKeyboardMarkup {
  const tabs = [
    { code: "A", label: "Группа A" },
    { code: "B", label: "Группа B" },
    { code: "C", label: "Группа C" },
    { code: "D", label: "Группа D" }
  ];

  return {
    inline_keyboard: [
      tabs.map((t) => ({
        text: activeTab === t.code ? `• ${t.label} •` : t.label,
        callback_data: `g:${t.code}`
      })),
      [
        {
          text: activeTab === "playoff" ? "• Сетка плей-офф •" : "Сетка плей-офф",
          callback_data: "g:playoff"
        }
      ]
    ]
  };
}

export function formatWelcomeMessage(displayName: string, notifyEnabled: boolean): string {
  const statusText = notifyEnabled ? "включены" : "выключены";
  return [
    `<b>Турнир Героев · Удар бьёт, щит держит!</b>`,
    ``,
    `Привет, болельщик <b>${escapeHtml(displayName)}</b>! Твой Telegram подключён к арене героев.`,
    ``,
    `Жми кнопки внизу экрана или команды:`,
    `• <b>${MENU_BUTTONS.tables}</b> (/tables) — группы A–D и игры на вылет`,
    `• <b>${MENU_BUTTONS.billboard}</b> (/today) — кто дерётся сегодня и расписание`,
    `• <b>${MENU_BUTTONS.heroes}</b> (/heroes) — все 50 героев, их удары и щиты`,
    `• <b>${MENU_BUTTONS.ratings}</b> (/ratings) — топ рейтинга и проверка честности`,
    `• <b>${MENU_BUTTONS.vote}</b> (/vote) — поболеть за героя (+2..+6% от зала)`,
    `• <b>${MENU_BUTTONS.notify}</b> (/notify) — весточки о боях (сейчас: <b>${statusText}</b>)`
  ].join("\n");
}

export function formatGroupTable(view: TournamentFullView, groupCode: string): string {
  const group = view.groups.find((g) => g.groupCode === groupCode) ?? view.groups[0];
  if (!group) {
    return "Данные групп не найдены.";
  }

  const lines: string[] = [
    `<b>${escapeHtml(view.tournament.title)}</b>`,
    `<i>${escapeHtml(view.tournament.subtitle)}</i>`,
    ``,
    `<b>Группа ${escapeHtml(group.groupCode)} · Турнирная таблица</b>`,
    `<code>#  Герой                 И В Н П  Очк  Слава    Ст.</code>`
  ];

  for (const row of group.standings) {
    const mark = row.qualified ? "✦" : " ";
    const namePad = row.hero.name.slice(0, 18).padEnd(18, " ");
    const wdl = `${row.played} ${row.wins} ${row.draws} ${row.losses}`;
    const pts = String(row.points).padStart(2, " ");
    const diffSign = row.acclaimDiff > 0 ? `+${row.acclaimDiff}` : String(row.acclaimDiff);
    const acclaimStr = `${row.acclaimFor}:${row.acclaimAgainst}(${diffSign})`.padEnd(8, " ");
    lines.push(
      `<code>${row.rank}${mark} ${escapeHtml(namePad)} ${wdl}  ${pts}   ${acclaimStr} ${row.retentionFor}</code>`
    );
  }

  lines.push(``, `<b>Схватки группы ${escapeHtml(group.groupCode)}:</b>`);
  for (const card of group.disputes) {
    const { dispute, heroA, heroB } = card;
    const nameA = escapeHtml(heroA?.name ?? "Угол A");
    const nameB = escapeHtml(heroB?.name ?? "Угол B");
    if (dispute.status === "completed") {
      lines.push(
        `• Д${dispute.dayOffset + 1} (${dispute.scheduledDate}): <b>${nameA} ${dispute.acclaimA}:${dispute.acclaimB} ${nameB}</b> (стойк. ${dispute.retentionA}·${dispute.retentionB})`
      );
    } else if (dispute.status === "announced") {
      lines.push(
        `• Д${dispute.dayOffset + 1} (${dispute.scheduledDate}): 📣 <b>${nameA} — ${nameB}</b> (приёмы открыты)`
      );
    } else {
      lines.push(`• Д${dispute.dayOffset + 1} (${dispute.scheduledDate}): ⏳ ${nameA} — ${nameB}`);
    }
  }

  lines.push(``, `<i>✦ — зона выхода в плей-офф (1–2 места)</i>`);
  return lines.join("\n");
}

export function formatPlayoffBracket(view: TournamentFullView): string {
  const lines: string[] = [
    `<b>${escapeHtml(view.tournament.title)}</b>`,
    `<b>Сетка плей-офф (Четвертьфиналы, Полуфиналы, Финал)</b>`,
    ``
  ];

  for (const item of view.playoffs) {
    const { dispute, heroA, heroB } = item.card;
    const stageTitle = stageLabel(dispute.stage, dispute.groupCode, ru);
    const nameA = escapeHtml(
      heroA?.name ?? localizeSourceLabel(dispute.sourceLabelA, "ru", ru)
    );
    const nameB = escapeHtml(
      heroB?.name ?? localizeSourceLabel(dispute.sourceLabelB, "ru", ru)
    );

    if (dispute.status === "completed") {
      const winnerName =
        dispute.winnerSide === "A"
          ? nameA
          : dispute.winnerSide === "B"
            ? nameB
            : "Ничья";
      const extraNote = formatResolutionBadge(dispute);
      lines.push(
        `• <b>[${escapeHtml(dispute.playoffSlot ?? stageTitle)}]</b> (${dispute.scheduledDate})\n  <b>${nameA} ${dispute.acclaimA}:${dispute.acclaimB} ${nameB}</b>${extraNote}\n  Победитель: <b>${winnerName}</b>`
      );
    } else if (dispute.status === "announced") {
      lines.push(
        `• <b>[${escapeHtml(dispute.playoffSlot ?? stageTitle)}]</b> (${dispute.scheduledDate})\n  📣 <b>${nameA} vs ${nameB}</b> — навыки открыты сегодня`
      );
    } else {
      lines.push(
        `• <b>[${escapeHtml(dispute.playoffSlot ?? stageTitle)}]</b> (${dispute.scheduledDate})\n  ⏳ ${nameA} vs ${nameB}`
      );
    }
  }

  if (view.champion) {
    lines.push(``, `🏆 <b>Обладатель Кубка:</b> ${escapeHtml(view.champion.name)}`);
  }

  return lines.join("\n");
}

function formatResolutionBadge(dispute: DisputeCardView["dispute"]): string {
  if (dispute.resolution === "sealed_extra") {
    return " · секретный приём в конверте";
  }
  if (dispute.resolution === "decisive") {
    return ` · суперудары (${dispute.decisiveScoreA}:${dispute.decisiveScoreB})`;
  }
  if (dispute.resolution === "glory_lot") {
    return " · монетка";
  }
  return "";
}

export interface BillboardLinkOptions {
  linkMode?: "callback" | "url";
  botUsername?: string | null;
  siteUrl?: string | null;
}

function disputePairLabel(card: DisputeCardView): { stage: string; nameA: string; nameB: string } {
  return {
    stage: stageLabel(card.dispute.stage, card.dispute.groupCode, ru),
    nameA: card.heroA?.name ?? "Сторона A",
    nameB: card.heroB?.name ?? "Сторона B"
  };
}

function clipButtonLabel(value: string): string {
  return value.length > 60 ? `${value.slice(0, 57)}…` : value;
}

export function encodeDisputeStartPayload(disputeId: string): string {
  return `d${Buffer.from(disputeId, "utf8").toString("base64url")}`;
}

export function decodeDisputeStartPayload(payload: string): string | null {
  if (!payload.startsWith("d") || payload.length < 2) {
    return null;
  }
  const id = Buffer.from(payload.slice(1), "base64url").toString("utf8");
  if (!id.startsWith("cup-") || !id.includes(":")) {
    return null;
  }
  return id;
}

export function buildDisputeDetailKeyboard(params: {
  disputeId: string;
  mode: "callback" | "url";
  botUsername?: string | null;
  siteUrl?: string | null;
}): InlineKeyboardMarkup {
  const row: InlineKeyboardButton[] = [];
  if (params.mode === "callback") {
    row.push({ text: "Подробности", callback_data: `x:${params.disputeId}` });
  } else if (params.botUsername) {
    const start = encodeDisputeStartPayload(params.disputeId);
    row.push({
      text: "Подробности",
      url: `https://t.me/${params.botUsername}?start=${start}`
    });
  }

  const site = params.siteUrl?.trim().replace(/\/$/, "");
  if (site) {
    row.push({
      text: "На сайте",
      url: `${site}/disputes/${encodeURIComponent(params.disputeId)}`
    });
  }

  return { inline_keyboard: row.length > 0 ? [row] : [] };
}

export function formatBillboard(
  data: {
    todayIso: string | null;
    activeTournament: { title: string } | null;
    todayDisputes: DisputeCardView[];
    upcomingVotingDisputes: DisputeCardView[];
  },
  options?: BillboardLinkOptions
): { text: string; replyMarkup: InlineKeyboardMarkup } {
  const linkMode = options?.linkMode ?? "callback";
  const lines: string[] = [
    `<b>Афиша · ${escapeHtml(data.activeTournament?.title ?? "Текущий кубок")}</b>`,
    data.todayIso ? `<b>${escapeHtml(data.todayIso)}</b>` : ""
  ].filter(Boolean);

  const rows: InlineKeyboardMarkup["inline_keyboard"] = [];

  if (data.todayDisputes.length > 0) {
    lines.push(``, `<b>Сегодня:</b>`);
    for (const card of data.todayDisputes) {
      const { stage, nameA, nameB } = disputePairLabel(card);
      lines.push(`• ${escapeHtml(stage)}: <b>${escapeHtml(nameA)} — ${escapeHtml(nameB)}</b>`);
      const keyboard = buildDisputeDetailKeyboard({
        disputeId: card.dispute.id,
        mode: linkMode,
        botUsername: options?.botUsername,
        siteUrl: options?.siteUrl
      });
      const button = keyboard.inline_keyboard[0]?.[0];
      if (button) {
        rows.push([{ ...button, text: clipButtonLabel(`${nameA} — ${nameB}`) }]);
      }
    }
  } else {
    lines.push(``, `Сегодня нет открытых анонсов.`);
  }

  if (data.upcomingVotingDisputes.length > 0) {
    lines.push(``, `<b>Голосование:</b>`);
    for (const card of data.upcomingVotingDisputes) {
      const { stage, nameA, nameB } = disputePairLabel(card);
      lines.push(
        `• ${card.dispute.scheduledDate} · ${escapeHtml(stage)}: <b>${escapeHtml(nameA)} — ${escapeHtml(nameB)}</b>`
      );
    }
  } else {
    lines.push(``, `Нет открытых пар для голосования.`);
  }

  if (linkMode === "callback") {
    rows.push([
      { text: "🗳 Болеть за героя", callback_data: "v:list" },
      { text: "🏆 Таблицы", callback_data: "g:A" }
    ]);
  }

  return {
    text: lines.join("\n"),
    replyMarkup: { inline_keyboard: rows }
  };
}

export function formatHeroesPage(
  heroes: HeroRow[],
  page: number,
  pageSize: number = 10
): { text: string; replyMarkup: InlineKeyboardMarkup } {
  const totalPages = Math.max(1, Math.ceil(heroes.length / pageSize));
  const safePage = Math.min(Math.max(0, page), totalPages - 1);
  const slice = heroes.slice(safePage * pageSize, (safePage + 1) * pageSize);

  const lines: string[] = [
    `<b>🎭 Герои Турнира (стр. ${safePage + 1} из ${totalPages})</b>`,
    `Жми на героя ниже, чтобы посмотреть его удары и щиты:`,
    ``
  ];

  slice.forEach((hero, idx) => {
    const rank = safePage * pageSize + idx + 1;
    lines.push(
      `${rank}. <b>${escapeHtml(hero.name)}</b> (${hero.currentRating} очк.) — <i>${escapeHtml(hero.epithet)}</i>`
    );
  });

  const rows: InlineKeyboardMarkup["inline_keyboard"] = [];
  for (let i = 0; i < slice.length; i += 2) {
    const pair = slice.slice(i, i + 2);
    rows.push(
      pair.map((h) => ({
        text: `${h.name} (${h.currentRating})`,
        callback_data: `h:v:${h.id}:${safePage}`
      }))
    );
  }

  const navRow = [];
  if (safePage > 0) {
    navRow.push({ text: "← Назад", callback_data: `h:p:${safePage - 1}` });
  }
  if (safePage < totalPages - 1) {
    navRow.push({ text: "Вперёд →", callback_data: `h:p:${safePage + 1}` });
  }
  if (navRow.length > 0) {
    rows.push(navRow);
  }

  return {
    text: lines.join("\n"),
    replyMarkup: { inline_keyboard: rows }
  };
}

export function formatHeroDetail(
  hero: HeroRow,
  dominants: SkillRow[],
  appeals: SkillRow[],
  rank: number,
  returnPage: number
): { text: string; replyMarkup: InlineKeyboardMarkup } {
  const lines: string[] = [
    `<b>🎭 ${escapeHtml(hero.name)}</b>`,
    `<i>${escapeHtml(hero.origin)} · ${escapeHtml(hero.epithet)}</i>`,
    ``,
    `Рейтинг: <b>${hero.currentRating}</b> (#${rank}) · Кубков: <b>${hero.trophiesCount}</b>`,
    `Схваток: <b>${hero.matchesPlayed}</b> (${hero.wins}В · ${hero.draws}Н · ${hero.losses}П)`,
    ``,
    `<b>⚔️ 5 Ударов (Сила / Хитрость):</b>`
  ];

  for (const s of dominants) {
    lines.push(
      `${s.slot}. <b>${escapeHtml(s.title)}</b> [${domainTitleRu(s.domain)} · ${s.primaryStat}/${s.secondaryStat}]\n   <i>${escapeHtml(s.description)}</i>`
    );
  }

  lines.push(``, `<b>🛡 5 Щитов (Крепость / Ловкость):</b>`);
  for (const s of appeals) {
    lines.push(
      `${s.slot}. <b>${escapeHtml(s.title)}</b> [${domainTitleRu(s.domain)} · ${s.primaryStat}/${s.secondaryStat}]\n   <i>${escapeHtml(s.description)}</i>`
    );
  }

  return {
    text: lines.join("\n"),
    replyMarkup: {
      inline_keyboard: [[{ text: "← К списку героев", callback_data: `h:p:${returnPage}` }]]
    }
  };
}

export function formatRatingsLeaderboard(
  rows: Array<{
    rank: number;
    hero: HeroRow;
    netDelta: number;
    peakRating: number;
  }>,
  verification: { valid: boolean; totalEvents: number; initialRating: number }
): string {
  const top = rows.slice(0, 15);
  const lines: string[] = [
    `<b>📊 Топ рейтинга героев (Топ-15 из ${rows.length})</b>`,
    `Старт: ${verification.initialRating} · Боёв проверено: ${verification.totalEvents} · Честность счёта: ${verification.valid ? "✅ всё сходится" : "⚠️ ошибка"}`,
    ``,
    `<code>#   Герой                 Рейт  Δ     В-Н-П   Куб</code>`
  ];

  for (const r of top) {
    const rk = String(r.rank).padStart(2, " ");
    const name = r.hero.name.slice(0, 18).padEnd(18, " ");
    const elo = String(r.hero.currentRating).padStart(4, " ");
    const deltaStr = (r.netDelta >= 0 ? `+${r.netDelta}` : String(r.netDelta)).padStart(4, " ");
    const wdl = `${r.hero.wins}-${r.hero.draws}-${r.hero.losses}`.padEnd(7, " ");
    lines.push(
      `<code>${rk}. ${escapeHtml(name)} ${elo} ${deltaStr}  ${wdl} ${r.hero.trophiesCount}</code>`
    );
  }

  return lines.join("\n");
}

export function formatDisputeResultNotification(params: {
  card: DisputeCardView;
  eloA: RatingEventRow | null;
  eloB: RatingEventRow | null;
  commentaryRu: CommentaryRow | null;
}): string {
  const { card, eloA, eloB, commentaryRu } = params;
  const { dispute, tournament, heroA, heroB } = card;
  const stage = stageLabel(dispute.stage, dispute.groupCode, ru);
  const nameA = escapeHtml(heroA?.name ?? "Сторона A");
  const nameB = escapeHtml(heroB?.name ?? "Сторона B");

  const winnerLine =
    dispute.winnerSide === "A"
      ? `🏆 Победитель: <b>${nameA}</b>`
      : dispute.winnerSide === "B"
        ? `🏆 Победитель: <b>${nameB}</b>`
        : `🤝 Исход: <b>Славы поровну (боевая ничья)</b>`;

  const lines: string[] = [
    `⚔️ <b>Итог схватки · ${escapeHtml(tournament.title)}</b>`,
    `${escapeHtml(stage)} · ${dispute.scheduledDate}`,
    ``,
    `<b>${nameA}  ${dispute.acclaimA ?? 0} : ${dispute.acclaimB ?? 0}  ${nameB}</b>`,
    `Стойкость: ${dispute.retentionA ?? 0} · ${dispute.retentionB ?? 0}${formatResolutionBadge(dispute)}`,
    winnerLine
  ];

  if (card.lesson) {
    const learner = card.lesson.heroId === heroA?.id ? nameA : nameB;
    const statName = card.lesson.skill.kind === "dominant" ? "Сила" : "Крепость";
    lines.push(
      `Урок: ${learner} — <b>${escapeHtml(card.lesson.skill.title)}</b>, ${statName} ${card.lesson.valueBefore}→<b>${card.lesson.valueAfter}</b>. Со следующего боя.`
    );
  }

  if (eloA && eloB) {
    const signA = eloA.delta >= 0 ? `+${eloA.delta}` : String(eloA.delta);
    const signB = eloB.delta >= 0 ? `+${eloB.delta}` : String(eloB.delta);
    lines.push(
      `Рейтинг: ${nameA} ${eloA.ratingBefore}→<b>${eloA.ratingAfter}</b> (${signA}) · ${nameB} ${eloB.ratingBefore}→<b>${eloB.ratingAfter}</b> (${signB})`
    );
  }

  if (commentaryRu) {
    lines.push(
      ``,
      `📝 <b>${escapeHtml(commentaryRu.headline)}</b>`,
      `<i>${escapeHtml(commentaryRu.summary)}</i>`
    );
  }

  return lines.join("\n");
}

export function formatDisputeAnnounceNotification(card: DisputeCardView): string {
  const { dispute, tournament, heroA, heroB, announcedA, announcedB, voteSnapshots } = card;
  const stage = stageLabel(dispute.stage, dispute.groupCode, ru);
  const nameA = escapeHtml(heroA?.name ?? "Сторона A");
  const nameB = escapeHtml(heroB?.name ?? "Сторона B");

  const lines: string[] = [
    `📣 <b>Схватка дня · ${escapeHtml(tournament.title)}</b>`,
    `${escapeHtml(stage)} · ${dispute.scheduledDate}`,
    ``,
    `<b>${nameA}</b> vs <b>${nameB}</b>`,
    ``,
    `<b>Открытые приёмы — ${nameA}:</b>`
  ];

  for (const pair of announcedA.filter((p) => !p.isSealed)) {
    lines.push(
      `• Пара A${pair.slotIndex + 1}: ⚔️ <b>${escapeHtml(pair.dominant.title)}</b> (${domainTitleRu(pair.dominant.domain)}, ${pair.dominant.primaryStat}/${pair.dominant.secondaryStat}) · 🛡 <b>${escapeHtml(pair.appeal.title)}</b> (${domainTitleRu(pair.appeal.domain)}, ${pair.appeal.primaryStat}/${pair.appeal.secondaryStat})`
    );
  }

  lines.push(``, `<b>Открытые приёмы — ${nameB}:</b>`);
  for (const pair of announcedB.filter((p) => !p.isSealed)) {
    lines.push(
      `• Пара B${pair.slotIndex + 1}: ⚔️ <b>${escapeHtml(pair.dominant.title)}</b> (${domainTitleRu(pair.dominant.domain)}, ${pair.dominant.primaryStat}/${pair.dominant.secondaryStat}) · 🛡 <b>${escapeHtml(pair.appeal.title)}</b> (${domainTitleRu(pair.appeal.domain)}, ${pair.appeal.primaryStat}/${pair.appeal.secondaryStat})`
    );
  }

  if (voteSnapshots.length > 0) {
    const shifts = voteSnapshots
      .filter((s) => s.appliedBonus > 0)
      .map((s) => {
        const heroName =
          s.heroId === heroA?.id
            ? heroA?.name
            : s.heroId === heroB?.id
              ? heroB?.name
              : s.heroId;
        return `${escapeHtml(heroName ?? s.heroId)} · +${s.appliedBonus}% ко всем ударам и щитам`;
      });
    if (shifts.length > 0) {
      lines.push(``, `🗳 Поддержка зала: ${shifts.join(", ")}`);
    }
  }

  lines.push(``, `<i>Расчёт четырёх обменов и итог — при смене суток (Europe/Moscow).</i>`);
  return lines.join("\n");
}

export function formatDisputeResultTeaser(card: DisputeCardView): string {
  const { dispute } = card;
  const { stage, nameA, nameB } = disputePairLabel(card);
  const safeA = escapeHtml(nameA);
  const safeB = escapeHtml(nameB);
  const winnerLine =
    dispute.winnerSide === "A"
      ? `Победитель: <b>${safeA}</b>`
      : dispute.winnerSide === "B"
        ? `Победитель: <b>${safeB}</b>`
        : `Исход: <b>ничья</b>`;

  return [
    `⚔️ <b>Итог · ${escapeHtml(stage)}</b>`,
    `<b>${safeA}</b>  ${dispute.acclaimA ?? 0} : ${dispute.acclaimB ?? 0}  <b>${safeB}</b>`,
    winnerLine
  ].join("\n");
}

export function formatDisputeAnnounceTeaser(card: DisputeCardView): string {
  const { stage, nameA, nameB } = disputePairLabel(card);
  return [
    `📣 <b>Сегодня · ${escapeHtml(stage)}</b>`,
    `<b>${escapeHtml(nameA)}</b> — <b>${escapeHtml(nameB)}</b>`,
    `Приёмы открыты`
  ].join("\n");
}

export function formatOpenedDispute(protocol: {
  card: DisputeCardView;
  eloA: RatingEventRow | null;
  eloB: RatingEventRow | null;
  commentaries: CommentaryRow[];
}): string {
  if (protocol.card.dispute.status === "completed") {
    const commentaryRu = protocol.commentaries.find((row) => row.locale === "ru") ?? null;
    return formatDisputeResultNotification({
      card: protocol.card,
      eloA: protocol.eloA,
      eloB: protocol.eloB,
      commentaryRu
    });
  }
  return formatDisputeAnnounceNotification(protocol.card);
}
