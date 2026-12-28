// "While you were away" summary: compares the save before and after offline progress.

import { GameState, CropKey, PillKey, ResourceKey, ScrollKey } from "../types/game";
import { CROPS, PILLS, milestoneFlag } from "./gameData";
import { RESOURCES, SCROLL_RECIPES } from "./craftingData";
import { getLocationDisplayName } from "./worldData";
import { getDish } from "./skills/recipes";
import { SKILL_DEFS, SKILL_ORDER } from "./skills/skillDefs";
import { SPIRIT_PETS } from "./skills/milestones";
import { levelForXp } from "./skills/xp";
import { layerLabel, layerOf } from "./cultivation/layers";
import { parseAcupoint } from "./cultivation/meridians";
import { REALM_NAMES_SHORT } from "./cultivation/names";
import { CULTIVATION_TUNING } from "./cultivation/tuning";
import { AWAY_ADDRESS, AWAY_FALLBACK, AWAY_VOICES, type AwayKind } from "./awayVoices";
import { mateMap, getWork } from "../game/workTogether";
import { currentSeason } from "../game/seasons";
import { formatNum } from "../utils/formatNum";

export interface AwaySummary {
  elapsedText: string;
  /** Set when the time away ran past the offline cap (only this many hours counted). */
  capHours?: number;
  qiGained: number;
  stonesGained: number;
  /** Finished timed jobs, e.g. "Spirit Qi Pill (Alchemy)". */
  finished: string[];
  /** Items gained, e.g. "+12 Spirit Copper Ore". */
  gains: string[];
  combatSummary?: string;
  arrivedAt?: string;
  injuryHealed: boolean;
  /** Skill level-ups, e.g. "Mining Lv.12 → 15". */
  skillLevels: string[];
  /** Skill XP earned per skill (for skills without a level-up), e.g. "+1,240 Mining XP". */
  skillXp: string[];
  /** Note when blessings ran out of Devotion. */
  blessingsFaded: boolean;
  /** Phase 8: layers, seclusion result, acupoints, toxicity. */
  cultivation?: string[];
  /** Things waiting for the player. */
  readyHerbs: number;
  readyMissions: number;
  /** One line from whoever walked or worked beside you (else the one closest to you) about the biggest thing that
   *  happened; without a companion, the narrator's. Story text: personalize it where it is shown. */
  voice?: { companionId?: string; name?: string; text: string };
}

/** The biggest thing that happened while you were away, for the line someone says about it. */
interface AwayEvent {
  kind: AwayKind;
  vars: Record<string, string>;
}

/**
 * Who speaks: the one you walked with, if you walked; else the one working beside you at the craft that rose (or at
 * the hunt, when the hunt is the news); else whoever is closest to you at Cloudpeak. A realm sovereign speaks only
 * when she walked the road with you (else she is on her own throne); never anyone estranged.
 */
function awayVoice(after: GameState, ev: AwayEvent, skill?: string, walked = false): AwaySummary["voice"] {
  const here = (after.companions ?? []).filter(
    (c) => c.recruited && !c.strained && (!c.staysInDomain || (walked && c.id === after.walkWith))
  );
  const mates = mateMap(getWork(after));
  const byId = (id?: string) => (id ? here.find((c) => c.id === id) : undefined);
  const closest = [...here].filter((c) => !c.staysInDomain).sort((a, b) => b.affection + b.trust - (a.affection + a.trust))[0];
  const walker = ev.kind === "walk" ? byId(after.walkWith) : undefined;
  const worker =
    byId(skill ? (mates as Record<string, string | undefined>)[skill] : undefined) ??
    (ev.kind === "hunt" || ev.kind === "fell" ? byId(mates.hunting) : undefined);
  const who = walker ?? worker ?? byId(after.walkWith) ?? closest;
  // {bro}: “Brother” once he has sworn it (his fourth bond scene), else what he called you before.
  const address = (id: string) => {
    const a = AWAY_ADDRESS[id];
    return a ? a[after.storyFlags?.includes(milestoneFlag(id, 4)) ? 1 : 0] : "Sect Master";
  };
  const fill = (line: string, id = "") =>
    line.replace(/\{(realm|skill|n|season|bro)\}/g, (m, k: string) =>
      k === "season" ? currentSeason() : k === "bro" ? address(id) : ev.vars[k] ?? m
    );
  // A walk told by someone who was not on the road with you is the narrator’s.
  const line = who && !(ev.kind === "walk" && who.id !== after.walkWith) ? AWAY_VOICES[who.id]?.[ev.kind] : undefined;
  if (who && line) return { companionId: who.id, name: who.name, text: fill(line, who.id) };
  const pool = AWAY_FALLBACK[ev.kind];
  return { text: fill(pool[(after.day ?? 0) % pool.length]) };
}

function diffLines<K extends string>(
  before: Record<K, number> | undefined,
  after: Record<K, number> | undefined,
  name: (k: K) => string
): string[] {
  if (!after) return [];
  return (Object.keys(after) as K[])
    .map((k) => [k, (after[k] ?? 0) - (before?.[k] ?? 0)] as const)
    .filter(([, d]) => d > 0)
    .map(([k, d]) => `+${formatNum(Math.floor(d))} ${name(k)}`);
}

export function buildAwaySummary(
  before: GameState,
  after: GameState,
  elapsedText: string,
  now: number,
  combatSummary?: string
): AwaySummary {
  const afterJobIds = new Set((after.jobs ?? []).map((j) => j.id));
  const finished = (before.jobs ?? [])
    .filter((j) => !afterJobIds.has(j.id))
    .map((j) => j.label);
  const gains = [
    ...diffLines<CropKey>(before.herbs, after.herbs, (k) => CROPS[k]?.name ?? k),
    ...diffLines<PillKey>(before.pills, after.pills, (k) => PILLS.find((p) => p.key === k)?.name ?? k),
    ...diffLines<ScrollKey>(
      before.scrolls,
      after.scrolls,
      (k) => SCROLL_RECIPES.find((r) => r.key === k)?.name ?? k
    ),
    ...diffLines<ResourceKey>(before.resources, after.resources, (k) => RESOURCES[k]?.name ?? k),
  ];
  gains.push(
    ...diffLines<string>(before.lifeSkills?.dishes, after.lifeSkills?.dishes, (k) => getDish(k)?.name ?? k)
  );
  const skillLevels: string[] = [];
  const skillXp: string[] = [];
  SKILL_ORDER.forEach((sk) => {
    const a = before.skillXp?.[sk] ?? 0;
    const b = after.skillXp?.[sk] ?? 0;
    if (b <= a) return;
    const la = levelForXp(a);
    const lb = levelForXp(b);
    if (lb > la) skillLevels.push(`${SKILL_DEFS[sk].name} Lv.${la} → ${lb}`);
    else skillXp.push(`+${formatNum(Math.floor(b - a))} ${SKILL_DEFS[sk].name} XP`);
  });
  const newPets = (after.lifeSkills?.pets ?? []).filter((p) => !(before.lifeSkills?.pets ?? []).includes(p));
  newPets.forEach((p) => gains.unshift(`New spirit pet: ${SPIRIT_PETS.find((x) => x.id === p)?.name ?? p}!`));
  // Phase 9: the hunt.
  const bt = before.martial?.totals;
  const at = after.martial?.totals;
  if (bt && at && at.kills > bt.kills) {
    const eaten = at.foodEaten - bt.foodEaten;
    gains.unshift(`Hunted: ${(at.kills - bt.kills).toLocaleString()} creatures slain${eaten > 0 ? `, ${eaten} dishes eaten` : ""}`);
  }
  const fell = Boolean(bt && at && at.deaths > bt.deaths);
  if (fell) gains.unshift("Driven back from the hunt, provisions spent · more dishes, or gentler ground");
  // The Spirit Walk, walked while away (game/walkEngine.ts).
  const walked = (after.spiritWalkSteps ?? 0) - (before.spiritWalkSteps ?? 0);
  if (walked > 0) {
    const waiting = (after.walkQueue?.length ?? 0) + (after.activeWalkEvent ? 1 : 0);
    const tales = after.walkTales?.length ?? 0;
    const reached = Object.entries(after.walkFinds?.journeys ?? {}).filter(([z, n]) => n > (before.walkFinds?.journeys?.[z] ?? 0)).length;
    gains.unshift(
      `Walked ${walked.toLocaleString()} li${reached ? " and reached the road’s end" : ""}${waiting ? `, ${waiting} waiting on the road` : ""}${tales ? `, ${tales} ${tales === 1 ? "tale" : "tales"} to read` : ""}`
    );
  }
  const newGear = (after.inventoryGear?.length ?? 0) - (before.inventoryGear?.length ?? 0);
  if (newGear > 0) gains.push(`+${newGear} new gear`);
  // Phase 8: cultivation lines.
  const cultivation: string[] = [];
  const bc = before.cultivation;
  const ac = after.cultivation;
  if (bc && ac) {
    const lb = layerOf(before.realmIndex, before.qi);
    const la = layerOf(after.realmIndex, after.qi);
    if (after.realmIndex === before.realmIndex && la > lb) cultivation.push(`Cultivation rose to ${layerLabel(la)} (+${la - lb} layer${la - lb > 1 ? "s" : ""})`);
    const sr = ac.lastSeclusion;
    if (sr && sr.endedAt > before.lastTickAt && sr !== bc.lastSeclusion) {
      cultivation.push(
        sr.deviated
          ? `Seclusion broke after ${sr.spentHours}h: Qi deviation, lost ${formatNum(sr.qiLost)} Qi and injured`
          : `Emerged from ${sr.hours}h seclusion: +${formatNum(sr.qiGained)} bonus Qi${sr.guardName ? ` (${sr.guardName} kept watch)` : ""}`
      );
    } else if (ac.seclusion) {
      cultivation.push(`Still in seclusion: +${formatNum(Math.floor(ac.seclusion.bonusQi))} bonus Qi so far`);
    }
    ac.acupoints
      .filter((id) => !bc.acupoints.includes(id))
      .forEach((id) => {
        const p = parseAcupoint(id);
        if (p) cultivation.push(`Opened the ${p.channel.acupoints[p.index]} acupoint (${p.channel.name})`);
      });
    if (bc.toxicity >= 1 && ac.toxicity < bc.toxicity - 1) cultivation.push(`Pill toxicity eased ${Math.round(bc.toxicity)} → ${Math.round(ac.toxicity)}`);
    if (ac.reserve > bc.reserve + 1) cultivation.push(`Dantian reserve +${formatNum(Math.floor(ac.reserve - bc.reserve))} Qi`);
  }
  // The biggest news, for the line someone says about it.
  const layerBefore = layerOf(before.realmIndex, before.qi);
  const layerAfter = layerOf(after.realmIndex, after.qi);
  const stage = CULTIVATION_TUNING.stageNames[layerAfter];
  const realmName = REALM_NAMES_SHORT[after.realmIndex] ?? "";
  const levelled = SKILL_ORDER.find((sk) => levelForXp(after.skillXp?.[sk] ?? 0) > levelForXp(before.skillXp?.[sk] ?? 0));
  const kills = bt && at ? at.kills - bt.kills : 0;
  const ev: AwayEvent | null = fell
    ? { kind: "fell", vars: {} }
    : after.realmIndex > before.realmIndex
      ? { kind: "rise", vars: { realm: realmName } }
      : after.realmIndex === before.realmIndex && layerAfter > layerBefore
        ? { kind: "rise", vars: { realm: stage ? `${stage}-stage ${realmName}` : realmName } }
        : levelled
          ? { kind: "level", vars: { skill: SKILL_DEFS[levelled].name, n: String(levelForXp(after.skillXp?.[levelled] ?? 0)) } }
          : kills > 0
            ? { kind: "hunt", vars: { n: kills.toLocaleString("en-GB") } }
            : walked > 0
              ? { kind: "walk", vars: { n: walked.toLocaleString("en-GB") } }
              : { kind: "quiet", vars: {} };
  const voice = ev ? awayVoice(after, ev, levelled, walked > 0) : undefined;
  return {
    voice,
    elapsedText,
    cultivation,
    qiGained: Math.max(0, Math.floor(after.qi - before.qi)),
    stonesGained: Math.max(0, Math.floor(after.stones - before.stones)),
    finished,
    gains,
    combatSummary,
    arrivedAt:
      before.activeTravel && !after.activeTravel
        ? getLocationDisplayName(after.currentLocationId)
        : undefined,
    injuryHealed: (before.injuryUntil ?? 0) > before.lastTickAt && (before.injuryUntil ?? 0) <= now,
    skillLevels,
    skillXp,
    blessingsFaded:
      (before.lifeSkills?.activeBlessings?.length ?? 0) > 0 && (before.lifeSkills?.devotion ?? 0) > 0 && !((after.lifeSkills?.devotion ?? 0) > 0),
    readyHerbs: after.plots.filter((p) => p.crop && p.endTime <= now).length,
    readyMissions: (after.activeMissions ?? []).filter((m) => m.endTime <= now).length,
  };
}

export function hasAnythingToReport(s: AwaySummary): boolean {
  return (
    s.qiGained > 0 ||
    (s.cultivation?.length ?? 0) > 0 ||
    s.stonesGained > 0 ||
    s.finished.length > 0 ||
    s.gains.length > 0 ||
    s.skillLevels.length > 0 ||
    s.skillXp.length > 0 ||
    Boolean(s.combatSummary) ||
    Boolean(s.arrivedAt) ||
    s.readyHerbs > 0 ||
    s.readyMissions > 0
  );
}
