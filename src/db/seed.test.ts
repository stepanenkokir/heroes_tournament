import Database from "better-sqlite3";
import { asc, eq } from "drizzle-orm";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HERO_BY_ID, simulateDispute, type DisputeAnnouncement, type HeroDefinition, type HeroSkill } from "../domain/index.js";
import { createDbBundle } from "./client.js";
import { addDaysIso } from "./dates.js";
import {
  castDisputeBallot,
  drawHallVoteCount,
  HALL_CROWD_USER_ID,
  HALL_VOTE_MAX,
  HALL_VOTE_MIN,
  seedFullPortalDatabase,
  submitUserProposal,
  syncPortalTimeline,
  upsertOAuthUser
} from "./engine.js";
import { getHomePortalData, getTournamentFullView } from "./queries.js";
import {
  disputeAnnouncementsTable,
  disputeExchangesTable,
  disputesTable,
  disputeVotesTable,
  disputeVoteSnapshotsTable,
  heroesTable,
  ratingEventsTable,
  skillLessonsTable,
  skillsTable,
  tournamentsTable,
  usersTable
} from "./schema.js";

describe("Миграция skill_lessons", () => {
  it("пересоздаёт таблицу без skill_id, чтобы портал мог её прочитать", () => {
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), "heroes-skill-lessons-"));
    const dbPath = path.join(dir, "portal.db");
    const legacy = new Database(dbPath);
    legacy.exec(`
      CREATE TABLE skill_lessons (
        id TEXT PRIMARY KEY,
        dispute_id TEXT NOT NULL,
        hero_id TEXT NOT NULL,
        stat_kind TEXT NOT NULL,
        value_before INTEGER NOT NULL,
        value_after INTEGER NOT NULL
      );
      CREATE INDEX idx_skill_lessons_skill ON skill_lessons(hero_id);
      INSERT INTO skill_lessons (id, dispute_id, hero_id, stat_kind, value_before, value_after)
      VALUES ('old-lesson', 'old-dispute', 'old-hero', 'primary', 40, 42);
    `);
    legacy.close();

    const bundle = createDbBundle(dbPath);
    const columns = bundle.sqlite.pragma("table_info(skill_lessons)") as Array<{ name: string }>;
    expect(columns.map((column) => column.name)).toContain("skill_id");
    expect(bundle.db.select().from(skillLessonsTable).all()).toEqual([]);
    bundle.sqlite.close();
    fs.rmSync(dir, { recursive: true, force: true });
  });
});

describe("Сидирование 10 архивных кубков, текущего XI кубка, голосования и ежедневный переход", () => {
  it("воспроизводит идентичные протоколы и рейтинги при повторном прогоне сида", () => {
    const fixedToday = "2026-11-26";

    const bundle1 = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle1, fixedToday, { hallSupport: false });

    const bundle2 = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle2, fixedToday, { hallSupport: false });

    const heroes1 = bundle1.db
      .select()
      .from(heroesTable)
      .orderBy(asc(heroesTable.id))
      .all();
    const heroes2 = bundle2.db
      .select()
      .from(heroesTable)
      .orderBy(asc(heroesTable.id))
      .all();
    expect(heroes1).toHaveLength(50);
    expect(heroes1).toEqual(heroes2);

    const skills1 = bundle1.db.select().from(skillsTable).orderBy(asc(skillsTable.id)).all();
    const skills2 = bundle2.db.select().from(skillsTable).orderBy(asc(skillsTable.id)).all();
    expect(skills1).toEqual(skills2);

    const lessons1 = bundle1.db
      .select()
      .from(skillLessonsTable)
      .orderBy(asc(skillLessonsTable.id))
      .all();
    const lessons2 = bundle2.db
      .select()
      .from(skillLessonsTable)
      .orderBy(asc(skillLessonsTable.id))
      .all();
    expect(lessons1).toEqual(lessons2);
    expect(lessons1.length).toBeGreaterThan(0);

    const exchanges1 = bundle1.db
      .select()
      .from(disputeExchangesTable)
      .orderBy(asc(disputeExchangesTable.id))
      .all();
    const exchanges2 = bundle2.db
      .select()
      .from(disputeExchangesTable)
      .orderBy(asc(disputeExchangesTable.id))
      .all();
    expect(exchanges1).toEqual(exchanges2);

    const tournaments = bundle1.db
      .select()
      .from(tournamentsTable)
      .orderBy(asc(tournamentsTable.editionNumber))
      .all();

    expect(tournaments).toHaveLength(11);
    expect(tournaments.slice(0, 10).every((t) => t.status === "completed")).toBe(true);
    expect(tournaments.slice(0, 10).every((t) => t.championHeroId !== null)).toBe(true);
    expect(tournaments[10]?.id).toBe("cup-11");
    expect(tournaments[10]?.status).toBe("active");

    // Чередование открытых и тематических кубков по плану
    expect(tournaments.map((t) => t.themeId ?? "open")).toEqual([
      "open",
      "myth_bylina",
      "road_sea",
      "open",
      "tricksters",
      "direct_argument",
      "open",
      "myth_bylina",
      "road_sea",
      "tricksters",
      "open"
    ]);

    // В текущем XI кубке (стартовал 2 дня назад):
    // 2 дня (8 диспутов) завершены, сегодняшний день (4 диспута) в статусе announced без счёта
    const currentDisputes = bundle1.db
      .select()
      .from(disputesTable)
      .all()
      .filter((d) => d.tournamentId === "cup-11");

    const completed = currentDisputes.filter((d) => d.status === "completed");
    const announced = currentDisputes.filter((d) => d.status === "announced");
    const scheduled = currentDisputes.filter((d) => d.status === "scheduled");

    expect(completed).toHaveLength(8);
    expect(announced).toHaveLength(4);
    expect(scheduled).toHaveLength(19);
    expect(announced.every((d) => d.acclaimA === null && d.acclaimB === null)).toBe(true);

    // При наступлении следующего дня сегодняшние 4 анонса закрываются, а следующие 4 открываются
    const nextDayIso = addDaysIso(fixedToday, 1);
    const stepSummary = syncPortalTimeline(bundle1, nextDayIso, { hallSupport: false });
    expect(stepSummary).toEqual({ completedNow: 4, announcedNow: 4 });

    const afterNextDay = bundle1.db
      .select()
      .from(disputesTable)
      .all()
      .filter((d) => d.tournamentId === "cup-11");

    expect(afterNextDay.filter((d) => d.status === "completed")).toHaveLength(12);
    expect(afterNextDay.filter((d) => d.status === "announced")).toHaveLength(4);

    // Пруфы рейтинга: по 2 записи на каждый завершённый диспут
    const totalCompletedDisputes = bundle1.db
      .select()
      .from(disputesTable)
      .all()
      .filter((d) => d.status === "completed").length;
    const totalRatingEvents = bundle1.db.select().from(ratingEventsTable).all().length;
    expect(totalRatingEvents).toBe(totalCompletedDisputes * 2);

    // Повторный запуск на ту же дату не меняет рейтинги и не дублирует события Эло
    const heroesBeforeRepeat = bundle1.db
      .select()
      .from(heroesTable)
      .orderBy(asc(heroesTable.id))
      .all();
    const repeatSummary = syncPortalTimeline(bundle1, nextDayIso, { hallSupport: false });
    expect(repeatSummary).toEqual({ completedNow: 0, announcedNow: 0 });
    expect(bundle1.db.select().from(ratingEventsTable).all()).toHaveLength(totalRatingEvents);
    expect(
      bundle1.db.select().from(heroesTable).orderBy(asc(heroesTable.id)).all()
    ).toEqual(heroesBeforeRepeat);
  });

  it("читает текущий день из announced-диспутов и не сидирует пустую базу на чтении", () => {
    const emptyBundle = createDbBundle(":memory:");
    const emptyHome = getHomePortalData(emptyBundle);
    expect(emptyHome.todayIso).toBeNull();
    expect(emptyHome.todayDisputes).toHaveLength(0);
    expect(emptyBundle.db.select().from(heroesTable).all()).toHaveLength(0);

    const fixedSeedDay = "2020-05-10";
    const seededBundle = createDbBundle(":memory:");
    seedFullPortalDatabase(seededBundle, fixedSeedDay);

    const home = getHomePortalData(seededBundle);
    expect(home.todayIso).toBe(fixedSeedDay);
    expect(home.todayDisputes).toHaveLength(4);
    expect(home.todayDisputes.every((c) => c.dispute.scheduledDate === fixedSeedDay)).toBe(true);

    const activeView = getTournamentFullView("active", seededBundle);
    expect(activeView?.days.filter((d) => d.isToday).map((d) => d.scheduledDate)).toEqual([
      fixedSeedDay
    ]);

    const archiveView = getTournamentFullView("cup-1", seededBundle);
    expect(archiveView?.days.every((d) => !d.isToday)).toBe(true);
  });

  it("фиксирует снимок голосов до объявления и начисляет репутацию без умножения на платный вес", () => {
    const fixedToday = "2026-11-26";
    const bundle = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle, fixedToday);

    const tomorrowIso = addDaysIso(fixedToday, 1);
    const tomorrowDisputes = bundle.db
      .select()
      .from(disputesTable)
      .all()
      .filter((d) => d.tournamentId === "cup-11" && d.scheduledDate === tomorrowIso);

    expect(tomorrowDisputes).toHaveLength(4);

    const userA = upsertOAuthUser(bundle, {
      provider: "telegram",
      providerAccountId: "tg-101",
      handle: "@reader_a",
      displayName: "Читатель А"
    });
    const userB = upsertOAuthUser(bundle, {
      provider: "google",
      providerAccountId: "gg-202",
      handle: "reader_b@example.com",
      displayName: "Читатель Б"
    });

    for (const d of tomorrowDisputes) {
      const heroAId = d.heroAId!;
      const heroBId = d.heroBId!;
      castDisputeBallot(bundle, {
        disputeId: d.id,
        userId: userA.id,
        heroId: heroAId,
        weight: 2
      });
      castDisputeBallot(bundle, {
        disputeId: d.id,
        userId: userB.id,
        heroId: heroBId,
        weight: 1
      });
    }

    // При наступлении завтрашнего дня окно закрывается и пишется снимок
    syncPortalTimeline(bundle, tomorrowIso);
    const firstSnapshot = bundle.db
      .select()
      .from(disputeVoteSnapshotsTable)
      .where(eq(disputeVoteSnapshotsTable.disputeId, tomorrowDisputes[0]!.id))
      .all();
    expect(firstSnapshot).toHaveLength(2);

    // После объявления голосовать уже нельзя
    expect(() =>
      castDisputeBallot(bundle, {
        disputeId: tomorrowDisputes[0]!.id,
        userId: userA.id,
        heroId: tomorrowDisputes[0]!.heroAId!
      })
    ).toThrow(/closed/);

    // На следующий день диспуты закрываются и начисляется репутация
    const dayAfterIso = addDaysIso(fixedToday, 2);
    syncPortalTimeline(bundle, dayAfterIso);

    const updatedA = bundle.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, userA.id))
      .get()!;
    const updatedB = bundle.db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, userB.id))
      .get()!;

    // Платный вес 2 не умножает репутацию: за каждую победу стороны начисляется ровно 1 очко
    expect(updatedA.reputationPoints).toBe(updatedA.winsCount);
    expect(updatedB.reputationPoints).toBe(updatedB.winsCount);
  });

  it("учит только проигравшего и переносит новую цифру на следующий бой", () => {
    const bundle = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle, "2026-11-26", { hallSupport: false });
    const { db } = bundle;

    const lessons = db.select().from(skillLessonsTable).all();
    const disputes = db.select().from(disputesTable).all();
    const skills = db.select().from(skillsTable).all();
    const announcements = db.select().from(disputeAnnouncementsTable).all();
    const exchanges = db.select().from(disputeExchangesTable).all();
    const tournaments = db.select().from(tournamentsTable).all();

    const lessonsByDispute = new Map<string, typeof lessons>();
    for (const lesson of lessons) {
      const list = lessonsByDispute.get(lesson.disputeId) ?? [];
      list.push(lesson);
      lessonsByDispute.set(lesson.disputeId, list);
    }

    for (const dispute of disputes) {
      const rows = lessonsByDispute.get(dispute.id) ?? [];
      if (dispute.status !== "completed" || dispute.winnerHeroId === null) {
        expect(rows).toHaveLength(0);
        continue;
      }
      expect(rows).toHaveLength(1);
      const lesson = rows[0]!;
      const loserId = dispute.winnerHeroId === dispute.heroAId ? dispute.heroBId : dispute.heroAId;
      expect(lesson.heroId).toBe(loserId);
      expect(lesson.statKind).toBe("primary");
      expect(lesson.valueAfter).toBe(lesson.valueBefore + 1);
    }

    const gained = new Map<string, number>();
    for (const lesson of lessons) {
      gained.set(lesson.skillId, (gained.get(lesson.skillId) ?? 0) + 1);
    }
    for (const skill of skills) {
      const hero = HERO_BY_ID.get(skill.heroId);
      const base = [...(hero?.dominants ?? []), ...(hero?.appeals ?? [])].find((item) => item.id === skill.id);
      expect(base).toBeTruthy();
      expect(skill.primaryStat).toBe(base!.primaryStat + (gained.get(skill.id) ?? 0));
      expect(skill.secondaryStat).toBe(base!.secondaryStat);
    }

    const edition = new Map(tournaments.map((tournament) => [tournament.id, tournament.editionNumber]));
    const completed = disputes
      .filter((dispute) => dispute.status === "completed" && dispute.heroAId && dispute.heroBId)
      .sort(
        (a, b) =>
          (edition.get(a.tournamentId) ?? 0) - (edition.get(b.tournamentId) ?? 0) ||
          a.dayOffset - b.dayOffset ||
          a.matchOrder - b.matchOrder
      );

    const announcementsByDispute = new Map<string, typeof announcements>();
    for (const row of announcements) {
      const list = announcementsByDispute.get(row.disputeId) ?? [];
      list.push(row);
      announcementsByDispute.set(row.disputeId, list);
    }
    const exchangesByDispute = new Map<string, typeof exchanges>();
    for (const row of exchanges) {
      const list = exchangesByDispute.get(row.disputeId) ?? [];
      list.push(row);
      exchangesByDispute.set(row.disputeId, list);
    }

    const primary = new Map<string, number>();
    const rosterPrimary = new Map<string, number>();
    for (const hero of HERO_BY_ID.values()) {
      for (const skill of [...hero.dominants, ...hero.appeals]) {
        primary.set(skill.id, skill.primaryStat);
        rosterPrimary.set(skill.id, skill.primaryStat);
      }
    }

    const overlay = (heroId: string, stats: ReadonlyMap<string, number>): HeroDefinition => {
      const base = HERO_BY_ID.get(heroId)!;
      const mapSkill = (skill: HeroSkill): HeroSkill => ({
        ...skill,
        primaryStat: stats.get(skill.id) ?? skill.primaryStat
      });
      return {
        ...base,
        dominants: base.dominants.map(mapSkill),
        appeals: base.appeals.map(mapSkill)
      };
    };

    const announcementOf = (disputeId: string, seed: string): DisputeAnnouncement => {
      const rows = (announcementsByDispute.get(disputeId) ?? [])
        .slice()
        .sort((a, b) => a.slotIndex - b.slotIndex);
      const side = (code: "A" | "B") => {
        const ordered = rows.filter((row) => row.side === code);
        return {
          dominantIds: ordered.map((row) => row.dominantSkillId) as DisputeAnnouncement["sideA"]["dominantIds"],
          appealIds: ordered.map((row) => row.appealSkillId) as DisputeAnnouncement["sideA"]["appealIds"]
        };
      };
      return { seed, sideA: side("A"), sideB: side("B") };
    };

    let provedNextFight = false;
    for (const dispute of completed) {
      const announcement = announcementOf(dispute.id, dispute.seed);
      const sim = simulateDispute({
        heroA: overlay(dispute.heroAId!, primary),
        heroB: overlay(dispute.heroBId!, primary),
        stage: dispute.stage as "group" | "qf" | "sf" | "final",
        seed: dispute.seed,
        announcement
      });
      expect(sim.acclaimA).toBe(dispute.acclaimA);
      expect(sim.acclaimB).toBe(dispute.acclaimB);
      expect(sim.winnerSide).toBe(dispute.winnerSide);

      const stored = (exchangesByDispute.get(dispute.id) ?? []).slice().sort((a, b) => a.step - b.step);
      expect(sim.exchanges.map((exchange) => exchange.rawPress)).toEqual(stored.map((row) => row.rawPress));
      expect(sim.exchanges.map((exchange) => exchange.rawHold)).toEqual(stored.map((row) => row.rawHold));

      const boosted = new Set<string>();
      for (const skillId of [...sim.announcement.sideA.dominantIds, ...sim.announcement.sideA.appealIds, ...sim.announcement.sideB.dominantIds, ...sim.announcement.sideB.appealIds]) {
        if ((primary.get(skillId) ?? 0) > (rosterPrimary.get(skillId) ?? 0)) {
          boosted.add(skillId);
        }
      }
      if (sim.exchanges.some((exchange) => boosted.has(exchange.dominantSkillId) || boosted.has(exchange.appealSkillId))) {
        const rolled = new Map(primary);
        for (const skillId of boosted) {
          rolled.set(skillId, rosterPrimary.get(skillId)!);
        }
        const baseSim = simulateDispute({
          heroA: overlay(dispute.heroAId!, rolled),
          heroB: overlay(dispute.heroBId!, rolled),
          stage: dispute.stage as "group" | "qf" | "sf" | "final",
          seed: dispute.seed,
          announcement
        });
        const differs = sim.exchanges.some(
          (exchange, index) =>
            exchange.rawPress !== baseSim.exchanges[index]!.rawPress ||
            exchange.rawHold !== baseSim.exchanges[index]!.rawHold
        );
        if (differs) {
          provedNextFight = true;
        }
      }

      const lesson = lessonsByDispute.get(dispute.id)?.[0];
      if (lesson) {
        expect(primary.get(lesson.skillId)).toBe(lesson.valueBefore);
        primary.set(lesson.skillId, lesson.valueAfter);
      }
    }

    expect(provedNextFight).toBe(true);
  });

  it("раздаёт залу независимые голоса 1..123 и не повторяет их при новом сиде", () => {
    const samples = Array.from({ length: 64 }, () => drawHallVoteCount());
    expect(samples.every((vote) => vote >= HALL_VOTE_MIN && vote <= HALL_VOTE_MAX)).toBe(true);
    expect(new Set(samples).size).toBeGreaterThan(1);
    const again = Array.from({ length: 64 }, () => drawHallVoteCount());
    expect(samples.join(",")).not.toBe(again.join(","));

    const fixedToday = "2026-11-26";
    const bundle1 = createDbBundle(":memory:");
    const bundle2 = createDbBundle(":memory:");
    seedFullPortalDatabase(bundle1, fixedToday);
    seedFullPortalDatabase(bundle2, fixedToday);

    const signatureOf = (bundle: ReturnType<typeof createDbBundle>): string => {
      const completedIds = new Set(
        bundle.db
          .select()
          .from(disputesTable)
          .all()
          .filter((dispute) => dispute.status === "completed")
          .map((dispute) => dispute.id)
      );
      const hallVotes = bundle.db
        .select()
        .from(disputeVotesTable)
        .all()
        .filter((vote) => vote.userId === HALL_CROWD_USER_ID && completedIds.has(vote.disputeId));

      const byDispute = new Map<string, number[]>();
      for (const vote of hallVotes) {
        expect(vote.weight).toBeGreaterThanOrEqual(HALL_VOTE_MIN);
        expect(vote.weight).toBeLessThanOrEqual(HALL_VOTE_MAX);
        const weights = byDispute.get(vote.disputeId) ?? [];
        weights.push(vote.weight);
        byDispute.set(vote.disputeId, weights);
      }

      expect(byDispute.size).toBe(completedIds.size);
      for (const weights of byDispute.values()) {
        expect(weights).toHaveLength(2);
      }

      return [...byDispute.entries()]
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([disputeId, weights]) => `${disputeId}:${weights.sort((a, b) => a - b).join(",")}`)
        .join("|");
    };

    expect(signatureOf(bundle1)).not.toBe(signatureOf(bundle2));
  });
});
