// The Walk's rewards, grown to where you are (owner, Dec 2026: the ridge's flat 20-55 stones meant nothing once a
// sect held tens of thousands). The encounters are written with small, early-game numbers; when you choose, each is
// scaled to your realm and income, never below what is written. Bonds (Affection, Trust, Awe) stay as written.
import type { CropKey, GameState, IdleSkillId, ResourceKey, SpiritWalkChoice } from "../types/game";
import { calculateEconomyRates } from "../data/gameData";
import { levelForXp, xpForLevel } from "../data/skills/xp";
import { formatNum } from "../utils/formatNum";

export const WALK_REWARD_TUNING = {
  /** A choice's written Qi of 25 is worth this many seconds of your passive Qi. */
  qiSecondsPer25: 30,
  /** Written stones of 30 are worth this many seconds of your stone income. */
  stoneSecondsPer30: 120,
  /** Written skill XP of 30 is worth this share of the skill's next level. */
  levelSharePer30: 0.03,
  /** Herbs and materials: ×(1 + this × realm). */
  countPerRealm: 0.25,
  /** Strides between encounters: at least `minGap`, then a chance each stride (about 9 on average). */
  minGap: 6,
  chance: 0.3,
  /** Your first few strides ever bring one sooner, so a new walker sees what the ridge holds. */
  firstAt: 3,
};

/** Whether this stride brings an encounter. */
export function walkEncounterDue(state: Pick<GameState, "spiritWalkSteps" | "walkLastEncounterAt">, nextSteps: number, roll = Math.random()): boolean {
  const T = WALK_REWARD_TUNING;
  if (state.walkLastEncounterAt === undefined && nextSteps <= T.firstAt) return nextSteps === T.firstAt;
  // Older saves never noted one: count from where they stand now.
  const last = state.walkLastEncounterAt ?? Math.max(0, nextSteps - T.minGap);
  return nextSteps - last >= T.minGap && roll < T.chance;
}

/** Written Qi and stones grown to `state`, for the Walk, a Fate Encounter and a rumour alike (a loss stays as written). */
export function scaleReward<C extends { qi?: number; stones?: number }>(state: GameState, ch: C): C {
  const T = WALK_REWARD_TUNING;
  if (!ch.qi && !ch.stones) return ch;
  const rates = calculateEconomyRates(state);
  const out = { ...ch };
  if (ch.qi) out.qi = Math.max(ch.qi, Math.round((rates.qiPerSec * T.qiSecondsPer25 * ch.qi) / 25));
  if (ch.stones) out.stones = Math.max(ch.stones, Math.round((rates.stonesPerSec * T.stoneSecondsPer30 * ch.stones) / 30));
  return out;
}

/** The choice with its rewards scaled to `state` (Qi, stones, skill XP, herbs, materials). */
export function scaleWalkChoice(state: GameState, ch: SpiritWalkChoice): SpiritWalkChoice {
  const T = WALK_REWARD_TUNING;
  const realm = Math.max(0, state.realmIndex ?? 0);
  const count = (n: number) => Math.max(n, Math.round(n * (1 + T.countPerRealm * realm)));
  const out: SpiritWalkChoice = scaleReward(state, { ...ch });
  if (ch.skillXp) {
    const L = levelForXp(state.skillXp?.[ch.skillXp.skill] ?? 0);
    const toNext = Math.max(1, xpForLevel(L + 1) - xpForLevel(L));
    out.skillXp = { skill: ch.skillXp.skill, amount: Math.max(ch.skillXp.amount, Math.round((toNext * T.levelSharePer30 * ch.skillXp.amount) / 30)) };
  }
  if (ch.herbs) out.herbs = Object.fromEntries(Object.entries(ch.herbs).map(([k, n]) => [k, count(n ?? 0)])) as Partial<Record<CropKey, number>>;
  if (ch.resources) out.resources = Object.fromEntries(Object.entries(ch.resources).map(([k, n]) => [k, count(n ?? 0)])) as Partial<Record<ResourceKey, number>>;
  return out;
}

/** The written message without its old reward note (“(+5 Affection, +20 Stones)”), which no longer matches. */
export function walkMessage(msg: string): string {
  const s = msg.replace(/\s*\([^()]*[+−-]\s?\d[^()]*\)\s*(?=\.?\s*$)/, "").trim();
  return /[.!?”’]$/.test(s) ? s : `${s}.`;
}

/** “+1.77K Qi · +108 Stones · +137 Might XP”, for the log line (compact, as the header’s “+151M Qi”). */
export function walkRewardLine(ch: Partial<SpiritWalkChoice>, names: { skill?: (id: IdleSkillId) => string; item?: (key: string) => string; bond?: string } = {}): string {
  const fmt = (n: number) => formatNum(Math.round(n));
  const parts: string[] = [];
  if (ch.qi) parts.push(`+${fmt(ch.qi)} Qi`);
  if (ch.stones) parts.push(`+${fmt(ch.stones)} Stones`);
  if (ch.skillXp) parts.push(`+${fmt(ch.skillXp.amount)} ${names.skill?.(ch.skillXp.skill) ?? ch.skillXp.skill} XP`);
  for (const [k, n] of [...Object.entries(ch.herbs ?? {}), ...Object.entries(ch.resources ?? {})]) if (n) parts.push(`+${fmt(n)} ${names.item?.(k) ?? k}`);
  if (ch.affection) parts.push(`+${ch.affection} ${names.bond ?? "Affection"}`);
  if (ch.trust) parts.push(`+${ch.trust} Trust`);
  return parts.join(" · ");
}
