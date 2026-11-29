import type { SkillStatModifier, VoteWeight } from "./types";

export const VOTE_BASE_BONUS = 2;
export const VOTE_MARGIN_BONUS = 4;
export const VOTE_STAT_CAP = 6;
export const SKILL_STAT_MIN = 30;
export const SKILL_STAT_MAX = 90;

export interface RawDisputeBallot {
  userId: string;
  heroId: string;
  weight: VoteWeight;
}

export interface ComputedStatSnapshot extends SkillStatModifier {
  heroId: string;
  totalWeight: number;
  share: number;
  rawBonus: number;
  appliedBonus: number;
  multiplier: number;
}

export interface DisputeVoteSnapshotResult {
  totalMatchWeight: number;
  adjustments: ComputedStatSnapshot[];
}

export function clampSkillStat(value: number): number {
  return Math.min(SKILL_STAT_MAX, Math.max(SKILL_STAT_MIN, Math.round(value)));
}

/**
 * Считает поддержку зала для героев в схватке:
 * - Ничья или 0 голосов -> бонус 0% (множитель 1) у обоих.
 * - У кого голосов строго больше, тот один получает бонус:
 *   базовые +2% за любой перевес + до +4% за отрыв (leader - other) / totalMatchWeight.
 * - Потолок бонуса: +6% ко всем ударам и щитам лидера.
 */
export function computeVoteSnapshot(
  ballots: readonly RawDisputeBallot[]
): DisputeVoteSnapshotResult {
  const totalMatchWeight = ballots.reduce((sum, b) => sum + b.weight, 0);
  if (totalMatchWeight <= 0) {
    return { totalMatchWeight: 0, adjustments: [] };
  }

  const buckets = new Map<string, number>();
  for (const ballot of ballots) {
    buckets.set(ballot.heroId, (buckets.get(ballot.heroId) ?? 0) + ballot.weight);
  }

  const entries = [...buckets.entries()].sort(
    (a, b) => b[1] - a[1] || a[0].localeCompare(b[0])
  );

  const topWeight = entries[0]?.[1] ?? 0;
  const secondWeight = entries[1]?.[1] ?? 0;
  const hasStrictLeader = topWeight > secondWeight;
  const leaderHeroId = hasStrictLeader ? entries[0]![0] : null;

  const adjustments: ComputedStatSnapshot[] = entries.map(([heroId, weight]) => {
    const share = weight / totalMatchWeight;
    if (leaderHeroId === heroId) {
      const margin = (topWeight - secondWeight) / totalMatchWeight;
      const rawBonus = VOTE_BASE_BONUS + VOTE_MARGIN_BONUS * margin;
      const appliedBonus = Math.min(
        VOTE_STAT_CAP,
        Math.max(VOTE_BASE_BONUS, Math.round(rawBonus))
      );
      return {
        heroId,
        totalWeight: weight,
        share: Number(share.toFixed(4)),
        rawBonus: Number(rawBonus.toFixed(3)),
        appliedBonus,
        multiplier: Number((1 + appliedBonus / 100).toFixed(4))
      };
    }

    return {
      heroId,
      totalWeight: weight,
      share: Number(share.toFixed(4)),
      rawBonus: 0,
      appliedBonus: 0,
      multiplier: 1
    };
  });

  return {
    totalMatchWeight,
    adjustments
  };
}

export function getHeroCrowdMultiplier(
  heroId: string,
  modifiers: readonly SkillStatModifier[]
): number {
  const found = modifiers.find((m) => m.heroId === heroId && m.appliedBonus > 0);
  if (!found) {
    return 1;
  }
  const capped = Math.min(VOTE_STAT_CAP, Math.max(0, found.appliedBonus));
  return Number((1 + capped / 100).toFixed(4));
}
