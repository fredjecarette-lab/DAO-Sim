// Where Spirit Stones go (the top bar's stone count opens this as a sheet: components/shell/StonesSheet.tsx). One
// row per real sink in the game, with what you could pay for right now and where to go to do it.
import type { GameState, JumpTarget } from "../types/game";
import { BUILDINGS } from "../data/gameData";
import { canPay, getBuildingUpgradeCost } from "../data/sectBuildings";
import { freeCrews } from "./buildQueue";
import { getInsightRefineCost } from "../data/skillsAndQuests";
import { absorbInfo, acupointCostFor } from "./cultivationEngine";
import { nextFreeAcupoints } from "../data/cultivation/meridians";
import { purifyCost } from "../data/cultivation/roots";
import { CROP_DEFS, cropUnlocked } from "../data/skills/farming";
import { TOOLS } from "../data/skills/tools";
import { EXPEDITIONS } from "../data/expeditions";
import { expeditionAvailable, expeditionCost } from "./expeditions";
import { groundWritCost } from "./martialEngine";
import { ZONES } from "../data/martial/zones";
import { CITIES } from "../data/worldData";
import { VENTURES } from "../data/patronage/ventures";
import { canSponsor, nextPatronageCost, patronageTier, troubleBlocks } from "./patronage";
import type { CropKey } from "../types/game";
import { levelForXp } from "../data/skills/xp";
import { featureOpen, hallOpen, placeOpen } from "./storyUnlocks";

export interface StoneSink {
  id: string;
  glyph: string;
  title: string;
  /** Compact fact line: the cheapest next step, how many there are. */
  line: string;
  /** How many you could pay for now (null when it isn't counted). */
  ready: number | null;
  /** The cheapest next step's price (null when nothing is left). */
  cheapest: number | null;
  /** Where to go: a jump route, or the ventures ledger. */
  go: { tab: JumpTarget; sub?: string } | "ventures";
}

const k = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 10_000 ? `${Math.round(n / 1000)}K` : Math.round(n).toLocaleString());
const min = (xs: number[]) => (xs.length ? Math.min(...xs) : null);

export function stoneSinks(state: GameState, now = Date.now()): StoneSink[] {
  const s = state.stones;
  const rows: StoneSink[] = [];

  // Court patronage: the deepest sink (three tiers per companion).
  const here = state.companions.filter((c) => (c.recruited || c.staysInDomain) && VENTURES.some((v) => v.companionId === c.id));
  const open = here.filter((c) => canSponsor(c) && nextPatronageCost(state, c.id) !== null && !troubleBlocks(state, c.id));
  const ventureCosts = open.map((c) => nextPatronageCost(state, c.id)!);
  // Same counts as the ledger's header (funded tiers of all), so the two never disagree.
  const tiersFunded = VENTURES.reduce((n, v) => n + patronageTier(state, v.companionId), 0);
  rows.push({
    id: "ventures",
    glyph: "業",
    title: "Ventures",
    line: `${open.length} open · ${tiersFunded}/${VENTURES.length * 3} tiers${ventureCosts.length ? ` · from ${k(min(ventureCosts)!)}◆` : ""}`,
    ready: ventureCosts.filter((c) => c <= s).length,
    cheapest: min(ventureCosts),
    go: "ventures",
  });

  // Sect halls (only those the tale has opened, as on the Sect page).
  const builds = BUILDINGS.filter((b) => hallOpen(state, b.id) && (state.buildings[b.id] ?? 0) < b.maxLevel).map((b) => getBuildingUpgradeCost(b.id, state.buildings[b.id] ?? 0, state));
  rows.push({
    id: "buildings",
    glyph: "殿",
    title: "Halls",
    line: builds.length ? `${builds.length} to upgrade · from ${k(min(builds.map((c) => c.stones ?? 0))!)}◆ + materials` : "All at their peak",
    // One hall to a crew: none can start while every crew is at work.
    ready: freeCrews(state) === 0 ? 0 : builds.filter((c) => canPay(state, c)).length,
    cheapest: min(builds.map((c) => c.stones ?? 0)),
    go: { tab: "sect", sub: "city" },
  });

  // Acupoints (stones and Qi).
  const acu = nextFreeAcupoints(state.cultivation?.acupoints ?? [], state.realmIndex, 1)[0];
  const acuCost = acu ? acupointCostFor(state, acu).stones : null;
  rows.push({
    id: "acupoints",
    glyph: "穴",
    title: "Acupoints",
    line: acuCost !== null ? `Next ${k(acuCost)}◆ + Qi` : "All open for this realm",
    ready: acuCost !== null && acuCost <= s ? 1 : 0,
    cheapest: acuCost,
    go: { tab: "cultivate", sub: "meridians" },
  });

  // Absorb Spirit Stones (Qi now; the price grows each use and resets daily).
  const ab = absorbInfo(state, now);
  rows.push({
    id: "absorb",
    glyph: "吸",
    title: "Absorb stones",
    line: `${k(ab.cost)}◆ · 10 min of Qi · resets daily`,
    ready: ab.cost <= s ? 1 : 0,
    cheapest: ab.cost,
    go: { tab: "cultivate", sub: "abode" },
  });

  // Refine Dao Insight (42% dearer each time).
  const ins = getInsightRefineCost(state.boughtInsight ?? 0);
  rows.push({
    id: "insight",
    glyph: "悟",
    title: "Refine Insight",
    line: `+1 Insight · ${k(ins)}◆`,
    ready: ins <= s ? 1 : 0,
    cheapest: ins,
    go: { tab: "character", sub: "skills" },
  });

  // Spirit roots.
  const roots = (state.cultivation?.roots ?? []).map((r) => purifyCost(r)?.stones).filter((x): x is number => typeof x === "number");
  if (roots.length)
    rows.push({
      id: "roots",
      glyph: "根",
      title: "Purify roots",
      line: `From ${k(min(roots)!)}◆ + materials`,
      ready: roots.filter((c) => c <= s).length,
      cheapest: min(roots),
      go: { tab: "cultivate", sub: "path" },
    });

  // Gear: tempering and re-forging in the Bag.
  rows.push({
    id: "gear",
    glyph: "鍛",
    title: "Temper & re-forge",
    line: "Forge › Refine · stones + essence",
    ready: null,
    cheapest: null,
    go: { tab: "sect", sub: "forge:refine" },
  });

  // Tools for the gathering crafts.
  const tools = TOOLS.filter((t) => t.buyPrice && !state.lifeSkills?.toolsOwned.includes(t.id)).map((t) => t.buyPrice!);
  if (tools.length)
    rows.push({
      id: "tools",
      glyph: "具",
      title: "Tools",
      line: `${tools.length} to buy · from ${k(min(tools)!)}◆`,
      ready: tools.filter((c) => c <= s).length,
      cheapest: min(tools),
      go: { tab: "character", sub: "life" },
    });

  // City stalls, blueprints and techniques.
  const city = CITIES.flatMap((c) => [c.exclusiveRecipeCost, c.exclusiveTechniqueCost]).filter((x): x is number => typeof x === "number");
  rows.push({
    id: "cities",
    glyph: "市",
    title: "City stalls",
    line: `Wares, blueprints, techniques${city.length ? ` · from ${k(min(city)!)}◆` : ""}`,
    ready: null,
    cheapest: min(city),
    go: { tab: "expeditions", sub: "world" },
  });

  // Seeds for the Herb Terrace.
  const farmLv = levelForXp(state.skillXp?.farming ?? 0);
  const seeds = (Object.keys(CROP_DEFS) as CropKey[]).filter((c) => cropUnlocked(c, farmLv)).map((c) => CROP_DEFS[c].cost);
  rows.push({
    id: "seeds",
    glyph: "種",
    title: "Seeds",
    line: seeds.length ? `From ${k(min(seeds)!)}◆ a plot` : "None yet",
    ready: null,
    cheapest: min(seeds),
    go: { tab: "sect", sub: "farm" },
  });

  // Secret-realm expeditions and early hunting-ground writs.
  const exps = EXPEDITIONS.filter((e) => expeditionAvailable(state, e)).map((e) => expeditionCost(e));
  const writs = ZONES.map((_, zi) => groundWritCost(state, zi)).filter((x): x is number => x !== null);
  rows.push({
    id: "expeditions",
    glyph: "征",
    title: "Expeditions & writs",
    line: `${exps.length} realm${exps.length === 1 ? "" : "s"}${writs.length ? ` · ${writs.length} writ${writs.length === 1 ? "" : "s"}` : ""}${exps.length || writs.length ? ` · from ${k(min([...exps, ...writs])!)}◆` : ""}`,
    ready: [...exps, ...writs].filter((c) => c <= s).length,
    cheapest: min([...exps, ...writs]),
    go: { tab: "expeditions", sub: "world" },
  });

  // A story-led game lists only what the tale has opened: a row whose “Go” answered “opens in Chapter II” was noise
  // on a new game (Ventures 0/123 tiers, tools, expeditions; second quality check, Dec 2026).
  if (!state.storyLed) return rows;
  return rows.filter((r) => (r.go === "ventures" ? featureOpen(state, "companions") : placeOpen(state, r.go.tab, r.go.sub)));
}
