import type {
  DisputeResolution,
  DisputeSide,
  ExchangePhase,
  ExchangeStepResult,
  HeroSkill
} from "./types";

export interface DefeatLesson {
  heroId: string;
  skillId: string;
  statKind: "primary";
  valueBefore: number;
  valueAfter: number;
}

export interface ChooseDefeatLessonInput {
  exchanges: readonly ExchangeStepResult[];
  resolution: DisputeResolution;
  loserSide: DisputeSide;
  skills: readonly HeroSkill[];
}

function decidingPhase(resolution: DisputeResolution): ExchangePhase {
  if (resolution === "main") {
    return "main";
  }
  if (resolution === "sealed_extra") {
    return "sealed_extra";
  }
  return "decisive";
}

/**
 * Урок проигравшего: +1 к силе удара или крепости щита, который сильнее всего подвёл
 * в фазе, решившей бой. Потолка нет. Сам бой эту цифру уже не видит.
 */
export function chooseDefeatLesson(input: ChooseDefeatLessonInput): DefeatLesson | null {
  const skillById = new Map(input.skills.map((skill) => [skill.id, skill]));
  const phase = decidingPhase(input.resolution);

  const candidates: Array<{ skill: HeroSkill; failure: number }> = [];

  for (const exchange of input.exchanges) {
    if (exchange.phase !== phase) {
      continue;
    }

    if (exchange.attackerSide === input.loserSide) {
      const skill = skillById.get(exchange.dominantSkillId);
      if (!skill) {
        throw new Error(`Lesson is missing dominant ${exchange.dominantSkillId}`);
      }
      const failure = exchange.acclaim > 0 ? 0 : Math.max(0, exchange.rawHold - exchange.effectivePress);
      candidates.push({ skill, failure });
    }

    if (exchange.defenderSide === input.loserSide) {
      const skill = skillById.get(exchange.appealSkillId);
      if (!skill) {
        throw new Error(`Lesson is missing appeal ${exchange.appealSkillId}`);
      }
      candidates.push({ skill, failure: exchange.acclaim });
    }
  }

  if (candidates.length === 0) {
    return null;
  }

  candidates.sort((a, b) => {
    if (a.failure !== b.failure) {
      return b.failure - a.failure;
    }
    if (a.skill.primaryStat !== b.skill.primaryStat) {
      return a.skill.primaryStat - b.skill.primaryStat;
    }
    if (a.skill.kind !== b.skill.kind) {
      return a.skill.kind === "appeal" ? -1 : 1;
    }
    return a.skill.slot - b.skill.slot;
  });

  const chosen = candidates[0]!.skill;
  return {
    heroId: chosen.heroId,
    skillId: chosen.id,
    statKind: "primary",
    valueBefore: chosen.primaryStat,
    valueAfter: chosen.primaryStat + 1
  };
}
