// What winning a realm sovereign costs (owner, Dec 2026: “cost is light overall, I never have too little stones”).
// Her three oath stages (MAIDEN_QUESTLINES), the pact and the wedding at her court ask for stones that keep pace with
// your income (so they stay a real offering however rich the sect grows), and the oath asks for what her realm needs:
// its own materials (stage I), a dish of your kitchen (II), and pills and talismans of your making (III).
import { withoutClosedAsks } from "./storyUnlocks";
import type { CropKey, GameState, MaidenQuestStep, PillKey, ResourceKey, ScrollKey } from "../types/game";
import type { DomainCourtDef } from "../types/companionStory";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { calculateEconomyRates, PILLS } from "../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../data/craftingData";
import { CROPS } from "../data/gameData";
import { getDish } from "../data/skills/recipes";
import { getDomainCourtByCompanion } from "../data/domains";

/** Hours of stone income each offering is worth at least (oath stages I-III, pact, wedding). */
export const COURT_COST_HOURS = { oath: [3, 4, 6], pact: 8, wedding: 16 } as const;
/** The written stone costs are multiplied by this much (a floor for a sect with little income yet). */
export const COURT_COST_FLOOR = { oath: 5, pact: 2.5, wedding: 2.5 } as const;

/** What each sovereign's oath stages ask beyond stones (stage I's realm materials come from her pact list). */
const OATH_OFFERINGS: Record<string, { dish: [string, number]; pills?: Partial<Record<PillKey, number>>; scrolls?: Partial<Record<ScrollKey, number>> }> = {
  yunxi: { dish: ["dew_porridge", 3], scrolls: { spiritArrayScroll: 2 } },
  chilian: { dish: ["flameberry_ribs", 2], pills: { furyPill: 1 }, scrolls: { bloodSeal: 3 } },
  fengzhi: { dish: ["sturgeon_lotus_rolls", 3], pills: { ginsengPill: 2 }, scrolls: { insightScroll: 2 } },
  xuanji: { dish: ["mist_eel_rice", 3], pills: { purifyPill: 3 }, scrolls: { insightScroll: 2 } },
  lengshuang: { dish: ["frostplum_stew", 3], pills: { frostMarrowPill: 2 }, scrolls: { mountainWard: 2 } },
  fengling: { dish: ["ashpepper_jerky", 3], pills: { flameCorePill: 1 }, scrolls: { ashenBanner: 2 } },
  yemo: { dish: ["lantern_congee", 2], pills: { bastionPill: 2 }, scrolls: { nightVeilTalisman: 2 } },
  huaqing: { dish: ["koi_banquet", 2], pills: { foundationPill: 2 }, scrolls: { thunderWard: 2 } },
  xinglan: { dish: ["cloud_jelly_salad", 2], pills: { dreamPill: 2 }, scrolls: { thunderDrumTalisman: 2 } },
  chiyue: { dish: ["star_ray_broth", 2], pills: { bloodvineElixir: 2 }, scrolls: { soulReaverSeal: 2 } },
};

const stonesPerHour = (state: GameState) => calculateEconomyRates(state).stonesPerSec * 3600;
/** A round figure: to 10 under 1,000, to 100 under 100,000, then to 1,000. */
const roundNice = (n: number) => {
  const step = n < 1000 ? 10 : n < 100_000 ? 100 : 1000;
  return Math.ceil(n / step) * step;
};
/** Stones for an offering: the written cost × floor, or so many hours of income, whichever is more. */
export function courtStones(state: GameState, written: number, floorMult: number, hours: number): number {
  return roundNice(Math.max(written * floorMult, stonesPerHour(state) * hours));
}

/** Her oath stage as it stands now: the written step, its stones scaled and her realm's offerings added. */
export function oathStep(state: GameState, companionId: string, stage: number): MaidenQuestStep | undefined {
  const def = MAIDEN_QUESTLINES.find((q) => q.companionId === companionId);
  const step = def?.steps[stage];
  if (!step) return undefined;
  const offer = OATH_OFFERINGS[companionId];
  const out: MaidenQuestStep = {
    ...step,
    reqStones: courtStones(state, step.reqStones ?? 100 * (stage + 1), COURT_COST_FLOOR.oath, COURT_COST_HOURS.oath[stage] ?? 6),
  };
  if (stage === 0) {
    // Her realm's own materials: half of what her pact will ask.
    const pact = getDomainCourtByCompanion(companionId)?.pact.req.resources ?? {};
    const res = Object.fromEntries(Object.entries(pact).map(([k, n]) => [k, Math.max(3, Math.ceil((n ?? 0) / 2))]));
    if (Object.keys(res).length) out.reqResources = res as Partial<Record<ResourceKey, number>>;
  } else if (stage === 1 && offer) {
    out.reqDishes = { [offer.dish[0]]: offer.dish[1] };
  } else if (stage === 2 && offer) {
    if (offer.pills) out.reqPills = offer.pills;
    if (offer.scrolls) out.reqScrolls = offer.scrolls;
  }
  return withoutClosedAsks(state, out);
}

export interface NeedLine {
  label: string;
  met: boolean;
  /** The item it asks for, if any (its chip opens the item's sheet). */
  item?: { kind: "resource" | "crop" | "pill" | "scroll" | "dish"; key: string };
}

/** Each requirement of an oath stage, met or not (her Affection first). */
export function oathNeeds(state: GameState, step: MaidenQuestStep, affection: number, playerPower: number): NeedLine[] {
  const lines: NeedLine[] = [{ label: `Aff ${step.reqAffection}`, met: affection >= step.reqAffection }];
  if (step.reqStones) lines.push({ label: `${step.reqStones.toLocaleString("en-GB")} Stones`, met: state.stones >= step.reqStones });
  if (step.reqPower) lines.push({ label: `${step.reqPower} Power`, met: playerPower >= step.reqPower });
  if (step.reqIncense) lines.push({ label: `${step.reqIncense} Velvet Lotus Incense`, met: (state.pills.lotusIncense ?? 0) >= step.reqIncense, item: { kind: "pill", key: "lotusIncense" } });
  for (const [k, n] of Object.entries(step.reqHerbs ?? {}) as [CropKey, number][])
    lines.push({ label: `${n} ${CROPS[k]?.name ?? k}`, met: (state.herbs[k] ?? 0) >= n, item: { kind: "crop", key: k } });
  for (const [k, n] of Object.entries(step.reqResources ?? {}) as [ResourceKey, number][])
    lines.push({ label: `${n} ${RESOURCES[k]?.name ?? k}`, met: (state.resources[k] ?? 0) >= n, item: { kind: "resource", key: k } });
  for (const [k, n] of Object.entries(step.reqDishes ?? {}))
    lines.push({ label: `${n} ${getDish(k)?.name ?? k}`, met: (state.lifeSkills?.dishes?.[k] ?? 0) >= n, item: { kind: "dish", key: k } });
  for (const [k, n] of Object.entries(step.reqPills ?? {}) as [PillKey, number][])
    lines.push({ label: `${n} ${PILLS.find((p) => p.key === k)?.name ?? k}`, met: (state.pills[k] ?? 0) >= n, item: { kind: "pill", key: k } });
  for (const [k, n] of Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][])
    lines.push({ label: `${n} ${SCROLL_RECIPES.find((s) => s.key === k)?.name ?? k}`, met: (state.scrolls?.[k] ?? 0) >= n, item: { kind: "scroll", key: k } });
  return lines;
}

/** Spend what an oath stage asks (call only once its needs are met). */
export function payOath(state: GameState, step: MaidenQuestStep): GameState {
  const herbs = { ...state.herbs };
  for (const [k, n] of Object.entries(step.reqHerbs ?? {}) as [CropKey, number][]) herbs[k] -= n;
  const resources = { ...state.resources };
  for (const [k, n] of Object.entries(step.reqResources ?? {}) as [ResourceKey, number][]) resources[k] = (resources[k] ?? 0) - n;
  const pills = { ...state.pills };
  if (step.reqIncense) pills.lotusIncense = (pills.lotusIncense ?? 0) - step.reqIncense;
  for (const [k, n] of Object.entries(step.reqPills ?? {}) as [PillKey, number][]) pills[k] = (pills[k] ?? 0) - n;
  const scrolls = { ...state.scrolls };
  for (const [k, n] of Object.entries(step.reqScrolls ?? {}) as [ScrollKey, number][]) scrolls[k] = (scrolls[k] ?? 0) - n;
  const dishes = { ...(state.lifeSkills?.dishes ?? {}) };
  for (const [k, n] of Object.entries(step.reqDishes ?? {})) dishes[k] = (dishes[k] ?? 0) - n;
  return {
    ...state,
    stones: state.stones - (step.reqStones ?? 0),
    herbs,
    resources,
    pills,
    scrolls,
    lifeSkills: step.reqDishes ? { ...state.lifeSkills, dishes } : state.lifeSkills,
  };
}

/** The pact or the wedding as it stands now: its stones scaled with your income. */
export function courtReq<K extends "pact" | "wedding">(state: GameState, court: DomainCourtDef, which: K): DomainCourtDef[K]["req"] {
  const req = court[which].req;
  return { ...req, stones: courtStones(state, req.stones, COURT_COST_FLOOR[which], COURT_COST_HOURS[which]) };
}
