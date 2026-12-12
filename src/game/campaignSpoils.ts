// A won realm campaign's spoils of war (owner, Dec 2026: campaigns should be eventful and feed the chase for the
// best gear and levels): stones that keep pace with your income, the Son of Destiny's Fated Relic on the first
// conquest (flavoured by the verdict), a war chest of the realm tier's materials and one piece of its gear, and the
// writ to the next hunting ground. Rolled once from the state before the verdict, so the card shows exactly what is
// granted; a patrol pays stones and now and then an echo of the relic.
import type { GameState, GearInstance, GearRarity, RealmTarget, ResourceKey } from "../types/game";
import { FORGE_RECIPES, affixValue, createGearInstance, rollDropRarity } from "../data/craftingData";
import { GEAR_LINE_RECIPES, SECONDARY } from "../data/martial/gearLines";
import { RELIC_BY_REALM } from "../data/martial/campaignRelics";
import { REGION_GATHERING } from "../data/skills/secondSpots";
import { ZONES } from "../data/martial/zones";
import { calculateEconomyRates } from "../data/gameData";
import { tierForLevel } from "./combatMath";
import { campaignGroundIndex, getMartial } from "./martialEngine";
import { addDiscoveries } from "./engine";

export type Verdict = "help" | "takeover" | "destroy";
/** Support gives it up (balanced), Take over claims it (a strong Power bonus), Destroy shatters it; a patrol's echo. */
export type RelicKind = "given" | "claimed" | "shattered" | "echo";

export interface WarSpoils {
  realmId: string;
  patrol: boolean;
  stones: number;
  relic?: { gear: GearInstance; kind: RelicKind };
  /** The war chest: the realm tier's materials. */
  chest: { key: ResourceKey; qty: number }[];
  /** The war chest's piece of gear, at the realm's tier. */
  gear?: GearInstance;
  /** The hunting ground the campaign leads on to, and whether its writ was just granted. */
  nextZone?: { id: string; writ: boolean };
}

/** A patrol's chance of an echo of the relic (Heaven grade). */
export const RELIC_ECHO_CHANCE = 0.03;
/** Minutes of Stone income a verdict is worth per realm, and at most (scaled by the verdict's weight). */
const INCOME_MINUTES_PER_REALM = 15;
const INCOME_MINUTES_MAX = 90;

/** The gear line (tier − 1) of a realm's campaign boss. */
export const realmLine = (target: RealmTarget) => RELIC_BY_REALM.get(target.id)?.zi ?? tierForLevel(target.recommendedPower) - 1;

/**
 * A verdict's (or a patrol's) Stones: the written amount, or a share of your Stone income when that is more (the
 * written 90-6,800 meant nothing beside ventures of 60,000 and up), like a story scene's (storyStoneReward).
 * Takeover and Destroy weigh a little more, as their written amounts do. Times the war-spoils bonuses.
 */
export function campaignStones(state: GameState, target: RealmTarget, verdict: Verdict | "patrol"): number {
  const rates = calculateEconomyRates(state);
  const spoilMult = (1 + (state.buildings.shadow_hall ?? 0) * 0.15) * rates.skillBonuses.raidSpoilMult;
  const help = target.outcomes.help.stones;
  const base = verdict === "patrol" ? help * 0.5 : target.outcomes[verdict].stones;
  const weight = verdict === "patrol" ? 0.5 : Math.min(1.6, Math.max(1, base / Math.max(1, help)));
  const minutes = Math.min(INCOME_MINUTES_MAX, INCOME_MINUTES_PER_REALM * Math.max(0, state.realmIndex)) * weight;
  const income = Math.round((Math.max(0, rates.stonesPerSec) * minutes * 60) / 50) * 50;
  return Math.round(Math.max(base, Number.isFinite(income) ? income : 0) * spoilMult);
}

/** The Son of Destiny's relic as the verdict leaves it. */
export function relicPiece(realmId: string, kind: RelicKind): GearInstance | null {
  const recipe = FORGE_RECIPES.find((r) => r.id === `relic_${realmId}${kind === "shattered" ? "_shattered" : ""}`);
  if (!recipe) return null;
  if (kind === "echo") {
    // An echo: Heaven grade, no longer a legendary (it can be reforged and smelted like any piece).
    const { legendary: _l, ...g } = createGearInstance(recipe, "Heaven");
    return { ...g, name: `Echo of ${recipe.name}` };
  }
  const g = createGearInstance(recipe, "Legendary");
  if (kind === "given") {
    g.affixes = (["attack", "defense", "hp"] as const).map((stat) => ({ stat, value: affixValue(recipe, stat, 0.9) }));
  } else if (kind === "claimed") {
    g.affixes = [
      { stat: "power", value: affixValue(recipe, "power", 1.5) },
      { stat: "attack", value: affixValue(recipe, "attack", 0.9) },
      { stat: "critChanceBonus", value: affixValue(recipe, "critChanceBonus", 0.9) },
    ];
  }
  return g;
}

const BUMP: Record<GearRarity, GearRarity> = { Common: "Spirit", Spirit: "Earth", Earth: "Heaven", Heaven: "Heaven", Immortal: "Immortal", Legendary: "Legendary" };

/** What winning this campaign brings, rolled once (before the verdict is applied). */
export function rollWarSpoils(state: GameState, target: RealmTarget, verdict: Verdict, rnd: () => number = Math.random): WarSpoils {
  const firstConquest = !state.conqueredRealms.includes(target.id);
  const bonus = state.activeCampaign?.realmId === target.id ? state.activeCampaign.bonusStones ?? 0 : 0;
  if (!firstConquest) {
    const echo = rnd() < RELIC_ECHO_CHANCE ? relicPiece(target.id, "echo") : null;
    return { realmId: target.id, patrol: true, stones: campaignStones(state, target, "patrol") + bonus, chest: [], ...(echo ? { relic: { gear: echo, kind: "echo" as const } } : {}) };
  }
  const zi = Math.max(0, Math.min(ZONES.length - 1, realmLine(target)));
  const kind: RelicKind = verdict === "help" ? "given" : verdict === "takeover" ? "claimed" : "shattered";
  const relic = relicPiece(target.id, kind);
  // The war chest: the realm tier's hunting-ground material and its second material; a razed realm gives up its
  // hidden treasure too (or more of its material).
  const chest: WarSpoils["chest"] = [
    { key: ZONES[zi].material, qty: 8 },
    { key: SECONDARY[zi], qty: 4 },
  ];
  if (verdict === "destroy") {
    const hidden = REGION_GATHERING[zi]?.hidden?.material.key as ResourceKey | undefined;
    if (hidden) chest.push({ key: hidden, qty: 3 });
    else chest[0] = { ...chest[0], qty: chest[0].qty + 6 };
  }
  // One piece of the realm tier's line: an elite's rarity roll, one grade better after a march fully prepared (4/4).
  const line = GEAR_LINE_RECIPES.filter((r) => r.line === zi);
  const recipe = line[Math.floor(rnd() * line.length)];
  const rolled = rollDropRarity("elite", rnd);
  const prepared = state.activeCampaign?.realmId === target.id && (state.activeCampaign.preparedScore ?? 0) >= 4;
  const gear = recipe ? createGearInstance(recipe, prepared ? BUMP[rolled] : rolled) : undefined;
  // The ground the campaign leads on to (martialEngine.grantCampaignWrit grants its writ if the realm still bars it).
  const zone = ZONES[campaignGroundIndex(target.recommendedPower)];
  const writ = Boolean(zone && !(getMartial(state).groundWrits ?? []).includes(zone.id) && state.realmIndex < zone.realmIndex);
  return {
    realmId: target.id,
    patrol: false,
    stones: campaignStones(state, target, verdict) + bonus,
    ...(relic ? { relic: { gear: relic, kind } } : {}),
    chest,
    ...(gear ? { gear } : {}),
    ...(zone ? { nextZone: { id: zone.id, writ } } : {}),
  };
}

/** Puts the relic, the war chest and its gear in your bag (the Stones are paid with the verdict). */
export function applyWarSpoils(state: GameState, spoils: WarSpoils): GameState {
  const resources = { ...state.resources };
  for (const c of spoils.chest) resources[c.key] = (resources[c.key] ?? 0) + c.qty;
  const gear = [spoils.relic?.gear, spoils.gear].filter((g): g is GearInstance => Boolean(g));
  return {
    ...state,
    resources,
    inventoryGear: gear.length ? [...gear, ...state.inventoryGear] : state.inventoryGear,
    discoveredIds: addDiscoveries(state.discoveredIds, [...spoils.chest.map((c) => `res:${c.key}`), ...gear.map((g) => `recipe:${g.recipeId}`)]),
  };
}
