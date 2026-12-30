// Phase 8 save state: defaults, normalisation and the one-time migration of older saves.

import type { CultivationState, SpiritRoot } from "../../types/cultivation";
import { ACUPOINT_COUNT, ACUPOINT_ORDER, parseAcupoint } from "./meridians";
import { ELEMENTS } from "./roots";
import { CULTIVATION_TUNING as T } from "./tuning";

export function defaultCultivation(): CultivationState {
  return {
    version: 1,
    reserve: 0,
    layerSeen: 1,
    roots: [],
    rootChoicePending: true,
    acupoints: [],
    opening: null,
    foundationEvents: 0,
    coreGrade: 0,
    daoHeart: T.daoHeartStart,
    comprehension: T.comprehensionStart,
    toxicity: 0,
    seclusion: null,
    lastSeclusion: null,
    absorbDay: "",
    absorbCount: 0,
    perfectMeditations: 0,
    heartDemonsPassed: [],
    attunedSpots: [],
    comprehendReadyAt: 0,
    dualUntil: 0,
    dualMult: 0,
    dualCooldowns: {},
  };
}

const num = (v: unknown, d: number) => (typeof v === "number" && Number.isFinite(v) ? v : d);

function cleanRoots(v: unknown): SpiritRoot[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((r): r is SpiritRoot => Boolean(r) && typeof r === "object" && typeof (r as SpiritRoot).element === "string" && Boolean(ELEMENTS[(r as SpiritRoot).element]))
    .map((r) => ({ element: r.element, purity: Math.max(1, Math.min(5, Math.round(num(r.purity, 2)))) }))
    .slice(0, 3);
}

/** Cleans a saved cultivation state (any field may be missing or broken). */
export function normalizeCultivation(raw: Partial<CultivationState> | undefined): CultivationState {
  const base = defaultCultivation();
  if (!raw || typeof raw !== "object") return base;
  const roots = cleanRoots(raw.roots);
  const acupoints = Array.isArray(raw.acupoints)
    ? Array.from(new Set(raw.acupoints.filter((id): id is string => typeof id === "string" && Boolean(parseAcupoint(id)))))
    : [];
  const opening =
    raw.opening && typeof raw.opening === "object" && typeof raw.opening.id === "string" && parseAcupoint(raw.opening.id) && !acupoints.includes(raw.opening.id)
      ? { id: raw.opening.id, startedAt: num(raw.opening.startedAt, Date.now()), endsAt: num(raw.opening.endsAt, Date.now()) }
      : null;
  const sec = raw.seclusion;
  return {
    ...base,
    reserve: Math.max(0, num(raw.reserve, 0)),
    layerSeen: num(raw.layerSeen, 1),
    roots,
    rootChoicePending: roots.length === 0 ? true : Boolean(raw.rootChoicePending && roots.length === 0),
    acupoints,
    opening,
    ...(raw.openInTurn === true ? { openInTurn: true } : {}),
    ...(typeof raw.spill === "number" && raw.spill > 0 ? { spill: raw.spill } : {}),
    foundationEvents: Math.max(-30, Math.min(30, num(raw.foundationEvents, 0))),
    coreGrade: Math.max(0, Math.min(9, Math.round(num(raw.coreGrade, 0)))),
    daoHeart: Math.max(0, Math.min(100, num(raw.daoHeart, base.daoHeart))),
    comprehension: Math.max(0, Math.min(100, num(raw.comprehension, base.comprehension))),
    toxicity: Math.max(0, Math.min(T.toxicityMax, num(raw.toxicity, 0))),
    seclusion:
      sec && typeof sec === "object" && typeof sec.endsAt === "number" && typeof sec.startedAt === "number"
        ? {
            startedAt: sec.startedAt,
            endsAt: sec.endsAt,
            hours: num(sec.hours, 1),
            mult: num(sec.mult, 2),
            risk: num(sec.risk, 0.05),
            guardId: typeof sec.guardId === "string" ? sec.guardId : undefined,
            wards: Array.isArray(sec.wards) ? sec.wards.filter((w): w is string => typeof w === "string") : [],
            bonusQi: num(sec.bonusQi, 0),
            realmAtStart: num(sec.realmAtStart, 0),
            layerAtStart: num(sec.layerAtStart, 1),
          }
        : null,
    lastSeclusion: raw.lastSeclusion && typeof raw.lastSeclusion === "object" ? raw.lastSeclusion : null,
    inscriptions: Math.max(0, Math.round(num(raw.inscriptions, 0))),
    laws:
      raw.laws && typeof raw.laws === "object" && !Array.isArray(raw.laws)
        ? Object.fromEntries(Object.entries(raw.laws).filter((e): e is [string, string] => typeof e[1] === "string"))
        : undefined,
    recentSeclusions: Array.isArray(raw.recentSeclusions)
      ? raw.recentSeclusions.filter((r) => r && typeof r.at === "number" && typeof r.hours === "number").slice(-6)
      : undefined,
    absorbDay: typeof raw.absorbDay === "string" ? raw.absorbDay : "",
    absorbCount: Math.max(0, num(raw.absorbCount, 0)),
    perfectMeditations: Math.max(0, num(raw.perfectMeditations, 0)),
    heartDemonsPassed: Array.isArray(raw.heartDemonsPassed) ? raw.heartDemonsPassed.filter((x): x is number => typeof x === "number") : [],
    attunedSpots: Array.isArray(raw.attunedSpots) ? raw.attunedSpots.filter((x): x is string => typeof x === "string") : [],
    comprehendReadyAt: num(raw.comprehendReadyAt, 0),
    dualUntil: num(raw.dualUntil, 0),
    dualMult: num(raw.dualMult, 0),
    dualCooldowns:
      raw.dualCooldowns && typeof raw.dualCooldowns === "object" && !Array.isArray(raw.dualCooldowns)
        ? Object.fromEntries(Object.entries(raw.dualCooldowns).filter(([, v]) => typeof v === "number"))
        : {},
    migratedMeridianRanks: typeof raw.migratedMeridianRanks === "number" ? raw.migratedMeridianRanks : undefined,
  };
}

/**
 * First load of a pre-Phase-8 save:
 *  - Qi keeps the same fraction of the realm (so the player lands on a sensible layer),
 *  - each old meridian rank becomes 3 opened acupoints (same +12% Qi / +45 power per rank),
 *    ranks beyond the chart (20) are refunded as Spirit Stones,
 *  - saves already past Golden Core get a middling core grade,
 *  - the spirit root choice is offered once.
 */
export function migrateToCultivation(old: { realmIndex: number; qi: number; meridianLevel: number }) {
  const r = Math.max(0, Math.min(T.realmQi.length - 1, old.realmIndex));
  const oldMax = T.legacyRealmQi[r];
  const frac = oldMax > 0 ? Math.max(0, Math.min(1, old.qi / oldMax)) : 0;
  const qi = Math.floor(frac * T.realmQi[r]);
  const ranks = Math.max(0, Math.floor(old.meridianLevel || 0));
  const want = Math.min(ACUPOINT_COUNT, ranks * T.acupointsPerOldRank);
  const acupoints = ACUPOINT_ORDER.slice(0, want);
  const extraRanks = Math.max(0, ranks - Math.floor(ACUPOINT_COUNT / T.acupointsPerOldRank));
  const refundStones = Array.from({ length: extraRanks }, (_, i) => Math.round(35 * Math.pow(1.55, 20 + i))).reduce((s, v) => s + v, 0);
  const cultivation: CultivationState = {
    ...defaultCultivation(),
    acupoints,
    coreGrade: r >= 5 ? T.migratedCoreGrade : 0,
    // Saves past these realms already earned their heart-demon trials.
    heartDemonsPassed: T.heartDemonRealms.filter((x) => x <= r),
    migratedMeridianRanks: ranks,
  };
  return { qi, cultivation, refundStones };
}
