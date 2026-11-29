import { describe, expect, it } from "vitest";
import {
  calculateEloUpdate,
  chooseDefeatLesson,
  computeGroupStandings,
  computeVoteSnapshot,
  drawGroupsByPots,
  EMBLEM_DESCRIPTORS,
  evaluateExchange,
  getDomainAffinity,
  getEligibleHeroesForTheme,
  HERO_BY_ID,
  HERO_ROSTER,
  INITIAL_ELO_RATING,
  resolvePlayoffPairings,
  selectTournamentField,
  simulateDispute,
  TOURNAMENT_THEME_IDS,
  verifyRatingLedger,
  type ExchangeStepResult,
  type GroupAssignment,
  type HeroDefinition,
  type HeroSkill
} from "./index.js";

function makeHero(
  id: string,
  domain: HeroSkill["domain"],
  primary: number,
  secondary: number
): HeroDefinition {
  const dominants: HeroSkill[] = Array.from({ length: 5 }, (_, i) => ({
    id: `${id}-dom-${i + 1}`,
    heroId: id,
    kind: "dominant",
    slot: i + 1,
    title: `Доминанта ${i + 1}`,
    description: `Довод ${i + 1}`,
    domain,
    primaryStat: primary,
    secondaryStat: secondary
  }));

  const appeals: HeroSkill[] = Array.from({ length: 5 }, (_, i) => ({
    id: `${id}-app-${i + 1}`,
    heroId: id,
    kind: "appeal",
    slot: i + 1,
    title: `Апелляция ${i + 1}`,
    description: `Ответ ${i + 1}`,
    domain,
    primaryStat: primary,
    secondaryStat: secondary
  }));

  return {
    id,
    slug: id,
    name: id,
    origin: "Тест",
    epithet: "Испытатель",
    emblemKey: "owl",
    accentHex: "#b8442a",
    corpora: ["letters"],
    motifs: ["reason"],
    dominants,
    appeals
  };
}

describe("Формула диспута и домены", () => {
  it("соблюдает кольцо доменов: каждый одолевает следующий и уступает предыдущему", () => {
    expect(getDomainAffinity("reason", "word")).toBe(1.2);
    expect(getDomainAffinity("word", "reason")).toBe(0.8);
    expect(getDomainAffinity("honor", "reason")).toBe(1.2);
    expect(getDomainAffinity("reason", "honor")).toBe(0.8);
    expect(getDomainAffinity("reason", "will")).toBe(1);
  });

  it("соблюдает границы формулы: признание >= 0, удержание не превышает давление и защиту", () => {
    const heroWeak = makeHero("weak", "word", 30, 30);
    const heroStrong = makeHero("strong", "reason", 90, 90);

    // Слабая доминанта против сильной апелляции: признание не уходит в минус
    const heldOff = evaluateExchange({
      step: 1,
      phase: "main",
      attackerSide: "A",
      dominant: heroWeak.dominants[0]!,
      appeal: heroStrong.appeals[0]!,
      seed: "boundary-1"
    });
    expect(heldOff.acclaim).toBe(0);
    expect(heldOff.retention).toBeLessThanOrEqual(Math.round(heldOff.effectivePress));
    expect(heldOff.retention).toBeLessThanOrEqual(Math.round(heldOff.rawHold));

    // Сильная доминанта против слабой апелляции
    const breakthrough = evaluateExchange({
      step: 2,
      phase: "main",
      attackerSide: "B",
      dominant: heroStrong.dominants[0]!,
      appeal: heroWeak.appeals[0]!,
      seed: "boundary-2"
    });
    expect(breakthrough.acclaim).toBeGreaterThan(0);
    expect(breakthrough.retention).toBeLessThanOrEqual(Math.round(breakthrough.effectivePress));
    expect(breakthrough.retention).toBeLessThanOrEqual(Math.round(breakthrough.rawHold));
  });

  it("гарантирует полный детерминизм сида", () => {
    const heroA = makeHero("odysseus", "reason", 78, 84);
    const heroB = makeHero("sherlock", "word", 76, 82);

    const run1 = simulateDispute({
      heroA,
      heroB,
      stage: "qf",
      seed: "cup-1-qf-1"
    });
    const run2 = simulateDispute({
      heroA,
      heroB,
      stage: "qf",
      seed: "cup-1-qf-1"
    });

    expect(run1).toEqual(run2);
  });

  it("допускает ничью в группе, когда апелляции полностью сдерживают доминанты", () => {
    const wallA = makeHero("wall-a", "will", 30, 30);
    wallA.appeals.forEach((a) => {
      a.primaryStat = 90;
      a.secondaryStat = 90;
    });
    const wallB = makeHero("wall-b", "will", 30, 30);
    wallB.appeals.forEach((a) => {
      a.primaryStat = 90;
      a.secondaryStat = 90;
    });

    const groupMatch = simulateDispute({
      heroA: wallA,
      heroB: wallB,
      stage: "group",
      seed: "group-draw-seed"
    });

    expect(groupMatch.acclaimA).toBe(0);
    expect(groupMatch.acclaimB).toBe(0);
    expect(groupMatch.winnerSide).toBeNull();
    expect(groupMatch.exchanges).toHaveLength(4);
  });

  it("в плей-офф всегда называет победителя даже при полном равенстве обменов", () => {
    const wallA = makeHero("wall-a", "will", 30, 30);
    wallA.appeals.forEach((a) => {
      a.primaryStat = 90;
      a.secondaryStat = 90;
    });
    const wallB = makeHero("wall-b", "will", 30, 30);
    wallB.appeals.forEach((a) => {
      a.primaryStat = 90;
      a.secondaryStat = 90;
    });

    const playoffMatch = simulateDispute({
      heroA: wallA,
      heroB: wallB,
      stage: "sf",
      seed: "playoff-never-ties"
    });

    expect(playoffMatch.sealedUsed).toBe(true);
    expect(playoffMatch.decisiveUsed).toBe(true);
    expect(playoffMatch.gloryLotUsed).toBe(true);
    expect(playoffMatch.winnerSide).not.toBeNull();
    expect(playoffMatch.resolution).toBe("glory_lot");
  });
});

function lessonExchange(
  patch: Partial<ExchangeStepResult> & Pick<ExchangeStepResult, "dominantSkillId" | "appealSkillId">
): ExchangeStepResult {
  return {
    step: 1,
    phase: "main",
    attackerSide: "A",
    defenderSide: "B",
    dominantDomain: "reason",
    appealDomain: "word",
    affinity: 1,
    jitter: 1,
    rawPress: 40,
    effectivePress: 40,
    rawHold: 40,
    acclaim: 0,
    retention: 40,
    decisiveAccepted: null,
    ...patch
  };
}

function lessonSkill(
  id: string,
  kind: HeroSkill["kind"],
  primary: number,
  slot = 1
): HeroSkill {
  return {
    id,
    heroId: "loser",
    kind,
    slot,
    title: id,
    description: id,
    domain: "reason",
    primaryStat: primary,
    secondaryStat: 50
  };
}

describe("Урок поражения", () => {
  const strike = lessonSkill("strike", "dominant", 70);
  const shield = lessonSkill("shield", "appeal", 80, 2);

  it("качает удар, который не пробил, а не щит с меньшим провалом", () => {
    const lesson = chooseDefeatLesson({
      resolution: "main",
      loserSide: "A",
      skills: [strike, shield],
      exchanges: [
        lessonExchange({
          attackerSide: "A",
          defenderSide: "B",
          dominantSkillId: strike.id,
          appealSkillId: "opp-shield",
          effectivePress: 30,
          rawHold: 42,
          acclaim: 0
        }),
        lessonExchange({
          attackerSide: "B",
          defenderSide: "A",
          dominantSkillId: "opp-strike",
          appealSkillId: shield.id,
          acclaim: 3
        })
      ]
    });

    expect(lesson).toEqual({
      heroId: "loser",
      skillId: strike.id,
      statKind: "primary",
      valueBefore: 70,
      valueAfter: 71
    });
  });

  it("качает щит, который отдал больше славы, и не считает провалом удар, который уже пробил", () => {
    const lesson = chooseDefeatLesson({
      resolution: "main",
      loserSide: "A",
      skills: [strike, shield],
      exchanges: [
        lessonExchange({
          attackerSide: "A",
          defenderSide: "B",
          dominantSkillId: strike.id,
          appealSkillId: "opp-shield",
          effectivePress: 55,
          rawHold: 40,
          acclaim: 15
        }),
        lessonExchange({
          attackerSide: "B",
          defenderSide: "A",
          dominantSkillId: "opp-strike",
          appealSkillId: shield.id,
          acclaim: 8
        })
      ]
    });

    expect(lesson?.skillId).toBe(shield.id);
    expect(lesson?.valueAfter).toBe(81);
  });

  it("при равном провале берёт меньшую цифру, а при равных цифрах щит раньше удара", () => {
    const weakStrike = lessonSkill("weak-strike", "dominant", 40, 1);
    const strongShield = lessonSkill("strong-shield", "appeal", 60, 1);
    const byStat = chooseDefeatLesson({
      resolution: "main",
      loserSide: "B",
      skills: [weakStrike, strongShield],
      exchanges: [
        lessonExchange({
          attackerSide: "B",
          defenderSide: "A",
          dominantSkillId: weakStrike.id,
          appealSkillId: "opp-shield",
          effectivePress: 20,
          rawHold: 28,
          acclaim: 0
        }),
        lessonExchange({
          step: 2,
          attackerSide: "A",
          defenderSide: "B",
          dominantSkillId: "opp-strike",
          appealSkillId: strongShield.id,
          acclaim: 8
        })
      ]
    });
    expect(byStat?.skillId).toBe(weakStrike.id);

    const tiedStrike = lessonSkill("tied-strike", "dominant", 50, 3);
    const tiedShield = lessonSkill("tied-shield", "appeal", 50, 4);
    const byKind = chooseDefeatLesson({
      resolution: "main",
      loserSide: "A",
      skills: [tiedStrike, tiedShield],
      exchanges: [
        lessonExchange({
          attackerSide: "A",
          defenderSide: "B",
          dominantSkillId: tiedStrike.id,
          appealSkillId: "opp-shield",
          effectivePress: 10,
          rawHold: 16,
          acclaim: 0
        }),
        lessonExchange({
          attackerSide: "B",
          defenderSide: "A",
          dominantSkillId: "opp-strike",
          appealSkillId: tiedShield.id,
          acclaim: 6
        })
      ]
    });
    expect(byKind?.skillId).toBe(tiedShield.id);
  });

  it("смотрит только решившую фазу и не упирается в 90", () => {
    const capped = lessonSkill("capped", "dominant", 90);
    const sealedShield = lessonSkill("sealed-shield", "appeal", 44, 2);
    const lesson = chooseDefeatLesson({
      resolution: "sealed_extra",
      loserSide: "A",
      skills: [capped, sealedShield],
      exchanges: [
        lessonExchange({
          phase: "main",
          attackerSide: "A",
          defenderSide: "B",
          dominantSkillId: capped.id,
          appealSkillId: "opp-shield",
          effectivePress: 1,
          rawHold: 80,
          acclaim: 0
        }),
        lessonExchange({
          phase: "sealed_extra",
          attackerSide: "B",
          defenderSide: "A",
          dominantSkillId: "opp-strike",
          appealSkillId: sealedShield.id,
          acclaim: 4
        })
      ]
    });

    expect(lesson).toMatchObject({ skillId: sealedShield.id, valueBefore: 44, valueAfter: 45 });

    const pastNinety = chooseDefeatLesson({
      resolution: "glory_lot",
      loserSide: "A",
      skills: [capped],
      exchanges: [
        lessonExchange({
          phase: "main",
          dominantSkillId: capped.id,
          appealSkillId: "ignored",
          acclaim: 30
        }),
        lessonExchange({
          phase: "decisive",
          attackerSide: "A",
          defenderSide: "B",
          dominantSkillId: capped.id,
          appealSkillId: "opp-shield",
          effectivePress: 10,
          rawHold: 12,
          acclaim: 0,
          decisiveAccepted: false
        })
      ]
    });
    expect(pastNinety).toMatchObject({ skillId: capped.id, valueBefore: 90, valueAfter: 91 });
  });
});

describe("Таблицы групп, тай-брейки и сетка плей-офф", () => {
  const members: GroupAssignment[] = [
    { groupCode: "A", heroId: "h1", potNumber: 1, entryRating: 1560, seedRank: 40 },
    { groupCode: "A", heroId: "h2", potNumber: 2, entryRating: 1520, seedRank: 30 },
    { groupCode: "A", heroId: "h3", potNumber: 3, entryRating: 1500, seedRank: 20 },
    { groupCode: "A", heroId: "h4", potNumber: 4, entryRating: 1480, seedRank: 10 }
  ];

  it("разрешает равенство очков по личной встрече, затем по разнице признания и удержанию", () => {
    // h1 и h2 набрали по 6 очков, но h2 победил h1 в личной встрече
    const standings = computeGroupStandings(members, [
      {
        heroAId: "h1",
        heroBId: "h2",
        acclaimA: 10,
        acclaimB: 18,
        retentionA: 50,
        retentionB: 55,
        winnerSide: "B"
      },
      {
        heroAId: "h1",
        heroBId: "h3",
        acclaimA: 30,
        acclaimB: 5,
        retentionA: 60,
        retentionB: 40,
        winnerSide: "A"
      },
      {
        heroAId: "h1",
        heroBId: "h4",
        acclaimA: 25,
        acclaimB: 8,
        retentionA: 60,
        retentionB: 40,
        winnerSide: "A"
      },
      {
        heroAId: "h2",
        heroBId: "h3",
        acclaimA: 20,
        acclaimB: 10,
        retentionA: 50,
        retentionB: 45,
        winnerSide: "A"
      },
      {
        heroAId: "h2",
        heroBId: "h4",
        acclaimA: 12,
        acclaimB: 22,
        retentionA: 45,
        retentionB: 52,
        winnerSide: "B"
      },
      {
        heroAId: "h3",
        heroBId: "h4",
        acclaimA: 14,
        acclaimB: 14,
        retentionA: 70,
        retentionB: 50,
        winnerSide: null
      }
    ]);

    expect(standings[0]?.heroId).toBe("h2");
    expect(standings[1]?.heroId).toBe("h1");
    expect(standings[0]?.qualified).toBe(true);
    expect(standings[1]?.qualified).toBe(true);
    expect(standings[0]?.tieBreakNote).toBe("h2hPoints");
  });

  it("выводит 1-е и 2-е места групп в четвертьфиналы 1A-2B, 1B-2A, 1C-2D, 1D-2C", () => {
    const makeGroupRows = (first: string, second: string) => ({
      complete: true,
      rows: [
        {
          rank: 1,
          heroId: first,
          played: 3,
          wins: 3,
          draws: 0,
          losses: 0,
          points: 9,
          acclaimFor: 60,
          acclaimAgainst: 30,
          acclaimDiff: 30,
          retentionFor: 120,
          entryRating: 1500,
          seedRank: 1,
          qualified: true,
          tieBreakNote: null
        },
        {
          rank: 2,
          heroId: second,
          played: 3,
          wins: 2,
          draws: 0,
          losses: 1,
          points: 6,
          acclaimFor: 45,
          acclaimAgainst: 35,
          acclaimDiff: 10,
          retentionFor: 110,
          entryRating: 1500,
          seedRank: 2,
          qualified: true,
          tieBreakNote: null
        }
      ]
    });

    const groups = new Map([
      ["A", makeGroupRows("A1", "A2")],
      ["B", makeGroupRows("B1", "B2")],
      ["C", makeGroupRows("C1", "C2")],
      ["D", makeGroupRows("D1", "D2")]
    ]);

    const resolved = resolvePlayoffPairings(groups, new Map());

    expect(resolved.get("QF1")).toMatchObject({ heroAId: "A1", heroBId: "B2" });
    expect(resolved.get("QF2")).toMatchObject({ heroAId: "B1", heroBId: "A2" });
    expect(resolved.get("QF3")).toMatchObject({ heroAId: "C1", heroBId: "D2" });
    expect(resolved.get("QF4")).toMatchObject({ heroAId: "D1", heroBId: "C2" });
    expect(resolved.get("SF1")).toMatchObject({ heroAId: null, heroBId: null });
  });

  it("раскладывает 16 героев по 4 корзинам в 4 группы", () => {
    const entrants = Array.from({ length: 16 }, (_, idx) => ({
      heroId: `hero-${idx + 1}`,
      entryRating: 1600 - idx * 10
    }));
    const drawn = drawGroupsByPots(entrants, "world-cup-seed", 4);
    expect(drawn).toHaveLength(16);

    for (const code of ["A", "B", "C", "D"]) {
      const inGroup = drawn.filter((d) => d.groupCode === code);
      expect(inGroup).toHaveLength(4);
      expect(inGroup.map((g) => g.potNumber).sort()).toEqual([1, 2, 3, 4]);
    }
  });
});

describe("Эло и журнал рейтинга", () => {
  it("обеспечивает симметрию Эло при ничьей", () => {
    const equalDraw = calculateEloUpdate({
      ratingA: 1500,
      ratingB: 1500,
      winnerSide: null,
      stage: "group"
    });
    expect(equalDraw.sideA.delta).toBe(0);
    expect(equalDraw.sideB.delta).toBe(0);

    const unequalDraw = calculateEloUpdate({
      ratingA: 1600,
      ratingB: 1400,
      winnerSide: null,
      stage: "group"
    });
    expect(unequalDraw.sideA.delta).toBe(-unequalDraw.sideB.delta);
    expect(unequalDraw.sideA.delta).toBeLessThan(0);
    expect(unequalDraw.sideB.delta).toBeGreaterThan(0);
  });

  it("сверяет пересчёт журнала рейтинга с нуля до хранимого значения", () => {
    const m1 = calculateEloUpdate({
      ratingA: INITIAL_ELO_RATING,
      ratingB: INITIAL_ELO_RATING,
      winnerSide: "A",
      stage: "group"
    });

    const m2 = calculateEloUpdate({
      ratingA: m1.sideA.ratingAfter,
      ratingB: INITIAL_ELO_RATING,
      winnerSide: "B",
      stage: "final"
    });

    const events = [
      {
        heroId: "hA",
        disputeId: "d1",
        ratingBefore: m1.sideA.ratingBefore,
        delta: m1.sideA.delta,
        ratingAfter: m1.sideA.ratingAfter
      },
      {
        heroId: "hB",
        disputeId: "d1",
        ratingBefore: m1.sideB.ratingBefore,
        delta: m1.sideB.delta,
        ratingAfter: m1.sideB.ratingAfter
      },
      {
        heroId: "hA",
        disputeId: "d2",
        ratingBefore: m2.sideA.ratingBefore,
        delta: m2.sideA.delta,
        ratingAfter: m2.sideA.ratingAfter
      },
      {
        heroId: "hC",
        disputeId: "d2",
        ratingBefore: m2.sideB.ratingBefore,
        delta: m2.sideB.delta,
        ratingAfter: m2.sideB.ratingAfter
      }
    ];

    const stored = new Map<string, number>([
      ["hA", m2.sideA.ratingAfter],
      ["hB", m1.sideB.ratingAfter],
      ["hC", m2.sideB.ratingAfter]
    ]);

    const check = verifyRatingLedger(["hA", "hB", "hC"], events, stored);
    expect(check.valid).toBe(true);
    expect(check.mismatches).toHaveLength(0);
  });

  it("содержит ровно 50 героев с 5 доминантами, 5 апелляциями, статами 30..90, SVG-вензелями и метками", () => {
    expect(HERO_ROSTER).toHaveLength(50);
    for (const hero of HERO_ROSTER) {
      expect(hero.dominants).toHaveLength(5);
      expect(hero.appeals).toHaveLength(5);
      expect(EMBLEM_DESCRIPTORS[hero.emblemKey]).toBeDefined();
      expect(hero.corpora.length).toBeGreaterThan(0);
      expect(hero.motifs.length).toBeGreaterThan(0);

      for (const skill of [...hero.dominants, ...hero.appeals]) {
        expect(skill.primaryStat).toBeGreaterThanOrEqual(30);
        expect(skill.primaryStat).toBeLessThanOrEqual(90);
        expect(skill.secondaryStat).toBeGreaterThanOrEqual(30);
        expect(skill.secondaryStat).toBeLessThanOrEqual(90);
      }
    }
  });

  it("каждая тема набирает не меньше 16 героев и детерминированно отбирает ровно 16 участников", () => {
    const entrants = HERO_ROSTER.map((h) => ({ heroId: h.id, entryRating: 1500 }));

    for (const themeId of TOURNAMENT_THEME_IDS) {
      const eligible = getEligibleHeroesForTheme(HERO_ROSTER, "theme", themeId);
      expect(eligible.length, `theme ${themeId}`).toBeGreaterThanOrEqual(16);

      const field1 = selectTournamentField(entrants, HERO_BY_ID, {
        fieldKind: "theme",
        themeId,
        seed: `test-theme-${themeId}`
      });
      const field2 = selectTournamentField(entrants, HERO_BY_ID, {
        fieldKind: "theme",
        themeId,
        seed: `test-theme-${themeId}`
      });

      expect(field1).toHaveLength(16);
      expect(new Set(field1.map((e) => e.heroId)).size).toBe(16);
      expect(field1).toEqual(field2);
    }

    const openField = selectTournamentField(entrants, HERO_BY_ID, {
      fieldKind: "open",
      seed: "test-open-seed"
    });
    expect(openField).toHaveLength(16);
  });

  it("пересчитывает поддержку зала: 0% при ничьей, от +2% до потолка +6% лидеру, множа все его удары и щиты", () => {
    // 1. Ноль голосов или ничья -> бонус 0% у обоих
    expect(computeVoteSnapshot([]).adjustments).toEqual([]);
    const tieVotes = [
      { userId: "u-1", heroId: "kolobok", weight: 1 as const },
      { userId: "u-2", heroId: "puss-in-boots", weight: 1 as const }
    ];
    const snapTie = computeVoteSnapshot(tieVotes);
    expect(snapTie.totalMatchWeight).toBe(2);
    expect(snapTie.adjustments.every((a) => a.appliedBonus === 0 && a.multiplier === 1)).toBe(true);

    // 2. Минимальный перевес (51 против 49) -> ровно +2% у лидера, 0% у второго
    const closeVotes = [
      ...Array.from({ length: 51 }, (_, idx) => ({
        userId: `u-a-${idx}`,
        heroId: "kolobok",
        weight: 1 as const
      })),
      ...Array.from({ length: 49 }, (_, idx) => ({
        userId: `u-b-${idx}`,
        heroId: "puss-in-boots",
        weight: 1 as const
      }))
    ];
    const snapClose = computeVoteSnapshot(closeVotes);
    expect(snapClose.adjustments.find((a) => a.heroId === "kolobok")?.appliedBonus).toBe(2);
    expect(snapClose.adjustments.find((a) => a.heroId === "puss-in-boots")?.appliedBonus).toBe(0);

    // 3. Единогласно (100% за одного героя) -> потолок +6%
    const unanimousVotes = Array.from({ length: 20 }, (_, idx) => ({
      userId: `u-${idx}`,
      heroId: "kolobok",
      weight: 1 as const
    }));
    const snapUnanimous = computeVoteSnapshot(unanimousVotes);
    expect(snapUnanimous.adjustments[0]?.appliedBonus).toBe(6);
    expect(snapUnanimous.adjustments[0]?.multiplier).toBe(1.06);

    const baseHeroA = HERO_BY_ID.get("kolobok")!;
    const baseHeroB = HERO_BY_ID.get("puss-in-boots")!;
    const baseStatBefore = baseHeroA.dominants[0]!.primaryStat;

    const simWithoutBoost = simulateDispute({
      heroA: baseHeroA,
      heroB: baseHeroB,
      stage: "group",
      seed: "vote-mod-test"
    });
    const simWithBoost = simulateDispute({
      heroA: baseHeroA,
      heroB: baseHeroB,
      stage: "group",
      seed: "vote-mod-test",
      modifiers: snapUnanimous.adjustments
    });

    expect(baseHeroA.dominants[0]!.primaryStat).toBe(baseStatBefore);
    expect(simWithBoost.exchanges[0]!.rawPress).toBeGreaterThan(
      simWithoutBoost.exchanges[0]!.rawPress
    );
    expect(simWithBoost.exchanges[1]!.rawHold).toBeGreaterThan(
      simWithoutBoost.exchanges[1]!.rawHold
    );
  });
});
