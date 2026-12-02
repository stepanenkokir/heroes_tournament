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
import {
  type PreColumn,
  type WidgetColumn,
  escapeHtml,
  renderPreTable,
  renderWidgetTable,
  wrap,
  wrapHtml
} from "./text-layout";

export { escapeHtml, wrapHtml };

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

export interface LaidOutTable {
  text: string;
  widgetHtml: string;
}

const GROUP_PRE: PreColumn[] = [
  { width: 2, align: "right" },
  { width: 10 },
  { width: 2, align: "right" },
  { width: 5 },
  { width: 2, align: "right" },
  { width: 4, align: "right" }
];

const GROUP_WIDGET: WidgetColumn[] = [
  { header: "#", share: 6 },
  { header: "Имя", share: 24 },
  { header: "И", share: 6 },
  { header: "В", share: 6 },
  { header: "Н", share: 6 },
  { header: "П", share: 6 },
  { header: "Очки", share: 8 },
  { header: "Слава", share: 16 },
  { header: "Δ", share: 12 },
  { header: "Ст.", share: 10 }
];

const RATING_PRE: PreColumn[] = [
  { width: 2, align: "right" },
  { width: 10 },
  { width: 4, align: "right" },
  { width: 4, align: "right" },
  { width: 5 }
];

const RATING_WIDGET: WidgetColumn[] = [
  { header: "#", share: 8 },
  { header: "Имя", share: 32 },
  { header: "Рейт", share: 14 },
  { header: "Δ", share: 12 },
  { header: "ВНП", share: 22 },
  { header: "Куб", share: 12 }
];

function signed(value: number): string {
  return value > 0 ? `+${value}` : String(value);
}

function rankCell(rank: number, marked: boolean): string {
  const base = String(rank);
  if (marked && base.length < 2) {
    return `${base}*`;
  }
  return base;
}

function boldWrapped(text: string): string {
  return wrap(text)
    .map((line) => `<b>${escapeHtml(line)}</b>`)
    .join("\n");
}

function quoteBlock(text: string): string {
  return `<blockquote expandable>${wrapHtml(text)}</blockquote>`;
}

function widgetParagraph(text: string): string {
  return `<p>${escapeHtml(text)}</p>`;
}

function disputeCardText(card: DisputeCardView, playoff: boolean): string {
  const { dispute, heroA, heroB } = card;
  const nameA = heroA?.name ?? (playoff ? localizeSourceLabel(dispute.sourceLabelA, "ru", ru) : "Угол A");
  const nameB = heroB?.name ?? (playoff ? localizeSourceLabel(dispute.sourceLabelB, "ru", ru) : "Угол B");
  const stage = playoff
    ? (dispute.playoffSlot ?? stageLabel(dispute.stage, dispute.groupCode, ru))
    : `Д${dispute.dayOffset + 1}`;
  const head = wrapHtml(`${stage} · ${dispute.scheduledDate}`);
  if (dispute.status === "completed") {
    const winner =
      dispute.winnerSide === "A" ? nameA : dispute.winnerSide === "B" ? nameB : "Ничья";
    return [
      head,
      boldWrapped(`${nameA} ${dispute.acclaimA}:${dispute.acclaimB} ${nameB}`),
      wrapHtml(`стойк. ${dispute.retentionA}·${dispute.retentionB}${formatResolutionBadge(dispute)}`),
      ...(playoff ? [wrapHtml(`победитель: ${winner}`)] : [])
    ].join("\n");
  }
  if (dispute.status === "announced") {
    return [head, boldWrapped(`${nameA} — ${nameB}`), wrapHtml("приёмы открыты")].join("\n");
  }
  return [head, wrapHtml(`${nameA} — ${nameB}`)].join("\n");
}

export function formatGroupTable(view: TournamentFullView, groupCode: string): LaidOutTable {
  const group = view.groups.find((g) => g.groupCode === groupCode) ?? view.groups[0];
  if (!group) {
    const text = "Данные групп не найдены.";
    return { text, widgetHtml: widgetParagraph(text) };
  }

  const preRows = group.standings.map((row) => [
    rankCell(row.rank, row.qualified),
    row.hero.name,
    String(row.played),
    `${row.wins}-${row.draws}-${row.losses}`,
    String(row.points),
    signed(row.acclaimDiff)
  ]);
  const widgetRows = group.standings.map((row) => [
    rankCell(row.rank, row.qualified),
    row.hero.name,
    String(row.played),
    String(row.wins),
    String(row.draws),
    String(row.losses),
    String(row.points),
    `${row.acclaimFor}:${row.acclaimAgainst}`,
    signed(row.acclaimDiff),
    String(row.retentionFor)
  ]);
  const heading = `Группа ${group.groupCode} · Турнирная таблица`;
  const note = "* — выход в плей-офф";
  const cards = group.disputes.map((card) => disputeCardText(card, false));
  const text = [
    `<b>${escapeHtml(view.tournament.title)}</b>`,
    `<i>${escapeHtml(view.tournament.subtitle)}</i>`,
    ``,
    `<b>${escapeHtml(heading)}</b>`,
    renderPreTable(["#", "Имя", "И", "ВНП", "О", "Δ"], GROUP_PRE, preRows),
    ``,
    `<i>${escapeHtml(note)}</i>`,
    ``,
    `<b>Схватки группы ${escapeHtml(group.groupCode)}:</b>`,
    ...cards
  ].join("\n");
  const widgetHtml = [
    `<h3>${escapeHtml(view.tournament.title)}</h3>`,
    widgetParagraph(view.tournament.subtitle),
    `<h4>${escapeHtml(heading)}</h4>`,
    renderWidgetTable(GROUP_WIDGET, widgetRows),
    widgetParagraph(note),
    `<h4>Схватки группы ${escapeHtml(group.groupCode)}</h4>`,
    ...group.disputes.map((card) => `<p>${disputeCardText(card, false).replace(/\n/g, "<br>")}</p>`)
  ].join("");
  return { text, widgetHtml };
}

export function formatPlayoffBracket(view: TournamentFullView): string {
  const lines: string[] = [
    `<b>${escapeHtml(view.tournament.title)}</b>`,
    `<b>Сетка плей-офф</b>`,
    ``
  ];

  for (const item of view.playoffs) {
    lines.push(disputeCardText(item.card, true), ``);
  }

  if (view.champion) {
    lines.push(`🏆 <b>Обладатель Кубка:</b> ${escapeHtml(view.champion.name)}`);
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
    const url = `${site}/disputes/${encodeURIComponent(params.disputeId)}`;
    row.push(
      params.mode === "callback"
        ? { text: "Открыть", web_app: { url } }
        : { text: "На сайте", url }
    );
  }

  return { inline_keyboard: row.length > 0 ? [row] : [] };
}

export function appendPortalButton(
  markup: InlineKeyboardMarkup,
  label: string,
  path: string,
  siteUrl: string | null | undefined,
  asWebApp: boolean
): InlineKeyboardMarkup {
  const site = siteUrl?.trim().replace(/\/$/, "");
  if (!site) {
    return markup;
  }
  const url = `${site}${path.startsWith("/") ? path : `/${path}`}`;
  const button: InlineKeyboardButton = asWebApp
    ? { text: label, web_app: { url } }
    : { text: label, url };
  return { inline_keyboard: [...markup.inline_keyboard, [button]] };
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
      lines.push(wrapHtml(stage), boldWrapped(`${nameA} — ${nameB}`));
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
        wrapHtml(`${card.dispute.scheduledDate} · ${stage}`),
        boldWrapped(`${nameA} — ${nameB}`)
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
      `${rank}. <b>${escapeHtml(hero.name)}</b> (${hero.currentRating})`,
      `<i>${wrapHtml(hero.epithet)}</i>`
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
    wrapHtml(`Рейтинг ${hero.currentRating} · место ${rank} · кубков ${hero.trophiesCount}`),
    wrapHtml(`Схваток ${hero.matchesPlayed} · ${hero.wins}В ${hero.draws}Н ${hero.losses}П`),
    ``,
    `<b>5 Ударов</b>`
  ];

  for (const s of dominants) {
    lines.push(
      `${s.slot}. <b>${escapeHtml(s.title)}</b>`,
      wrapHtml(`${domainTitleRu(s.domain)} · ${s.primaryStat}/${s.secondaryStat}`),
      quoteBlock(s.description)
    );
  }

  lines.push(``, `<b>5 Щитов</b>`);
  for (const s of appeals) {
    lines.push(
      `${s.slot}. <b>${escapeHtml(s.title)}</b>`,
      wrapHtml(`${domainTitleRu(s.domain)} · ${s.primaryStat}/${s.secondaryStat}`),
      quoteBlock(s.description)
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
): LaidOutTable {
  const top = rows.slice(0, 15);
  const heading = `Топ рейтинга героев (${top.length} из ${rows.length})`;
  const check = `Старт: ${verification.initialRating} · боёв: ${verification.totalEvents} · ${verification.valid ? "счёт сходится" : "ошибка счёта"}`;
  const preRows = top.map((row) => [
    String(row.rank),
    row.hero.name,
    String(row.hero.currentRating),
    signed(row.netDelta),
    `${row.hero.wins}-${row.hero.draws}-${row.hero.losses}`
  ]);
  const widgetRows = top.map((row) => [
    String(row.rank),
    row.hero.name,
    String(row.hero.currentRating),
    signed(row.netDelta),
    `${row.hero.wins}-${row.hero.draws}-${row.hero.losses}`,
    String(row.hero.trophiesCount)
  ]);
  const text = [
    `<b>${escapeHtml(heading)}</b>`,
    wrapHtml(check),
    ``,
    renderPreTable(["#", "Имя", "Elo", "Δ", "ВНП"], RATING_PRE, preRows)
  ].join("\n");
  const widgetHtml = [
    `<h3>${escapeHtml(heading)}</h3>`,
    widgetParagraph(check),
    renderWidgetTable(RATING_WIDGET, widgetRows)
  ].join("");
  return { text, widgetHtml };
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
    `<b>Итог схватки</b>`,
    wrapHtml(tournament.title),
    wrapHtml(`${stage} · ${dispute.scheduledDate}`),
    ``,
    boldWrapped(`${heroA?.name ?? "Сторона A"} ${dispute.acclaimA ?? 0}:${dispute.acclaimB ?? 0} ${heroB?.name ?? "Сторона B"}`),
    wrapHtml(`Стойкость: ${dispute.retentionA ?? 0}·${dispute.retentionB ?? 0}${formatResolutionBadge(dispute)}`),
    winnerLine
  ];

  if (card.lesson) {
    const learner = card.lesson.heroId === heroA?.id ? (heroA?.name ?? "Сторона A") : (heroB?.name ?? "Сторона B");
    const statName = card.lesson.skill.kind === "dominant" ? "Сила" : "Крепость";
    lines.push(
      wrapHtml(`Урок: ${learner} — ${card.lesson.skill.title}`),
      wrapHtml(`${statName} ${card.lesson.valueBefore} → ${card.lesson.valueAfter}. Со следующего боя.`)
    );
  }

  if (eloA && eloB) {
    lines.push(
      wrapHtml(
        `Рейтинг: ${heroA?.name ?? "Сторона A"} ${eloA.ratingBefore} → ${eloA.ratingAfter} (${signed(eloA.delta)})`
      ),
      wrapHtml(
        `${heroB?.name ?? "Сторона B"} ${eloB.ratingBefore} → ${eloB.ratingAfter} (${signed(eloB.delta)})`
      )
    );
  }

  if (commentaryRu) {
    lines.push(``, `<b>${escapeHtml(commentaryRu.headline)}</b>`, quoteBlock(commentaryRu.summary));
  }

  return lines.join("\n");
}

export function formatDisputeAnnounceNotification(card: DisputeCardView): string {
  const { dispute, tournament, heroA, heroB, announcedA, announcedB, voteSnapshots } = card;
  const stage = stageLabel(dispute.stage, dispute.groupCode, ru);
  const nameA = escapeHtml(heroA?.name ?? "Сторона A");
  const nameB = escapeHtml(heroB?.name ?? "Сторона B");

  const lines: string[] = [
    `<b>Схватка дня</b>`,
    wrapHtml(tournament.title),
    wrapHtml(`${stage} · ${dispute.scheduledDate}`),
    ``,
    boldWrapped(`${heroA?.name ?? "Сторона A"} — ${heroB?.name ?? "Сторона B"}`),
    ``,
    `<b>Открытые приёмы — ${nameA}</b>`
  ];

  for (const pair of announcedA.filter((p) => !p.isSealed)) {
    lines.push(
      wrapHtml(`Пара A${pair.slotIndex + 1}`),
      `<b>${escapeHtml(pair.dominant.title)}</b>`,
      wrapHtml(`${domainTitleRu(pair.dominant.domain)} · ${pair.dominant.primaryStat}/${pair.dominant.secondaryStat}`),
      quoteBlock(pair.dominant.description),
      `<b>${escapeHtml(pair.appeal.title)}</b>`,
      wrapHtml(`${domainTitleRu(pair.appeal.domain)} · ${pair.appeal.primaryStat}/${pair.appeal.secondaryStat}`),
      quoteBlock(pair.appeal.description)
    );
  }

  lines.push(``, `<b>Открытые приёмы — ${nameB}</b>`);
  for (const pair of announcedB.filter((p) => !p.isSealed)) {
    lines.push(
      wrapHtml(`Пара B${pair.slotIndex + 1}`),
      `<b>${escapeHtml(pair.dominant.title)}</b>`,
      wrapHtml(`${domainTitleRu(pair.dominant.domain)} · ${pair.dominant.primaryStat}/${pair.dominant.secondaryStat}`),
      quoteBlock(pair.dominant.description),
      `<b>${escapeHtml(pair.appeal.title)}</b>`,
      wrapHtml(`${domainTitleRu(pair.appeal.domain)} · ${pair.appeal.primaryStat}/${pair.appeal.secondaryStat}`),
      quoteBlock(pair.appeal.description)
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
        return `${heroName ?? s.heroId} · +${s.appliedBonus}% ко всем ударам и щитам`;
      });
    if (shifts.length > 0) {
      lines.push(``, `<b>Поддержка зала</b>`, ...shifts.map((shift) => wrapHtml(shift)));
    }
  }

  lines.push(``, `<i>Расчёт четырёх обменов и итог — при смене суток (Europe/Moscow).</i>`);
  return lines.join("\n");
}

export function formatDisputeResultTeaser(card: DisputeCardView): string {
  const { dispute } = card;
  const { stage, nameA, nameB } = disputePairLabel(card);
  const winnerLine =
    dispute.winnerSide === "A"
      ? `Победитель: <b>${escapeHtml(nameA)}</b>`
      : dispute.winnerSide === "B"
        ? `Победитель: <b>${escapeHtml(nameB)}</b>`
        : `Исход: <b>ничья</b>`;

  return [
    `⚔️ <b>Итог · ${escapeHtml(stage)}</b>`,
    `<b>${escapeHtml(nameA)}</b>  ${dispute.acclaimA ?? 0} : ${dispute.acclaimB ?? 0}  <b>${escapeHtml(nameB)}</b>`,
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
