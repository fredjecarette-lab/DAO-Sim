// The companion who hunts beside you (one at most, World › Hunt). Every companion brings two effects:
// the first follows their role (Vanguards strike with you, Tacticians set up crits and weaken the foe,
// Supports mend, guard and stretch your food), the second is themed on their signature skill. No two
// companions share the same pair. Effects grow with the companion's level (they gain combat XP hunting
// with you) and your bond (Affection or Brotherhood). Used by huntProfile/stepHunt (martialEngine.ts).

import type { Companion } from "../../types/game";
import type { CombatStyle, MonsterKind } from "../../types/martial";

export type HuntPerkKind =
  | "strike" // fights beside you: extra damage, a share of your attack, every swing
  | "crit" // finds the opening: extra critical chance
  | "guard" // shields you: less damage taken
  | "weaken" // hinders the foe: it strikes more slowly
  | "mend" // heals you after each kill (a share of your health)
  | "leech" // more of the damage you deal comes back as health
  | "haste" // you swing faster
  | "spoils" // more Spirit Stones from each kill
  | "insight" // more hunting XP (for you and for them)
  | "provision" // a chance that a dish you eat isn't used up
  | "bane" // extra damage against one kind of creature
  | "style"; // extra damage while you fight with one style

export interface HuntPerkDef {
  kind: HuntPerkKind;
  /** Full strength (scale 1): a share, e.g. 0.15 = 15%. */
  base: number;
  /** For "bane": the creature kind. */
  target?: MonsterKind;
  /** For "style": the fighting style. */
  style?: CombatStyle;
}

const p = (kind: HuntPerkKind, base: number, extra: Partial<HuntPerkDef> = {}): HuntPerkDef => ({ kind, base, ...extra });

/** companion id → [role effect, signature effect]. */
export const HUNT_PERKS: Record<string, [HuntPerkDef, HuntPerkDef]> = {
  linyue: [p("mend", 0.06), p("insight", 0.1)],
  waner: [p("weaken", 0.16), p("crit", 0.06)],
  qingxue: [p("strike", 0.18), p("style", 0.15, { style: "blade" })],
  shenlian: [p("mend", 0.05), p("provision", 0.3)],
  ruoxi: [p("strike", 0.2), p("haste", 0.06)],
  qingcheng: [p("crit", 0.08), p("spoils", 0.15)],
  sutang: [p("provision", 0.35), p("guard", 0.1)],
  luchen: [p("strike", 0.17), p("bane", 0.3, { target: "demon" })],
  hanfeng: [p("strike", 0.22), p("guard", 0.08)],
  yunxi: [p("guard", 0.16), p("mend", 0.04)],
  mingyue: [p("weaken", 0.18), p("insight", 0.12)],
  huaqian: [p("strike", 0.16), p("crit", 0.07)],
  xiewuyou: [p("crit", 0.07), p("style", 0.15, { style: "spellcraft" })],
  chilian: [p("weaken", 0.14), p("leech", 0.05)],
  zhaolinyu: [p("spoils", 0.25), p("provision", 0.2)],
  liuqing: [p("weaken", 0.2), p("spoils", 0.1)],
  baizhan: [p("strike", 0.19), p("spoils", 0.12)],
  fengzhi: [p("crit", 0.09), p("insight", 0.1)],
  yaoling: [p("mend", 0.07), p("bane", 0.3, { target: "undead" })],
  xiuyin: [p("weaken", 0.15), p("haste", 0.07)],
  guwen: [p("guard", 0.14), p("leech", 0.04)],
  xuanji: [p("mend", 0.06), p("spoils", 0.12)],
  qinshuang: [p("strike", 0.2), p("style", 0.16, { style: "flyingsword" })],
  yingxue: [p("crit", 0.08), p("bane", 0.35, { target: "beast" })],
  yanfeiyan: [p("strike", 0.18), p("insight", 0.12)],
  lengshuang: [p("strike", 0.24), p("weaken", 0.12)],
  duguxue: [p("strike", 0.23), p("leech", 0.04)],
  yanming: [p("guard", 0.12), p("haste", 0.08)],
  tieshan: [p("guard", 0.18), p("weaken", 0.1)],
  fengling: [p("strike", 0.25), p("bane", 0.3, { target: "undead" })],
  meiying: [p("crit", 0.08), p("leech", 0.04)],
  shuyao: [p("weaken", 0.17), p("bane", 0.35, { target: "spirit" })],
  yanluo: [p("strike", 0.22), p("bane", 0.3, { target: "cultivator" })],
  yemo: [p("crit", 0.09), p("bane", 0.35, { target: "celestial" })],
  shenyi: [p("strike", 0.21), p("style", 0.16, { style: "spellcraft" })],
  qingmo: [p("insight", 0.18), p("guard", 0.1)],
  lingxiao: [p("strike", 0.22), p("bane", 0.35, { target: "dragon" })],
  moqing: [p("crit", 0.1), p("guard", 0.08)],
  huaqing: [p("weaken", 0.16), p("style", 0.14, { style: "blade" })],
  xinglan: [p("crit", 0.1), p("haste", 0.08)],
  chiyue: [p("weaken", 0.2), p("mend", 0.05)],
};

/** A companion without an entry (new content) still helps: by role. */
const ROLE_FALLBACK: Record<Companion["combatRole"], [HuntPerkDef, HuntPerkDef]> = {
  Vanguard: [p("strike", 0.18), p("guard", 0.06)],
  Tactician: [p("crit", 0.07), p("weaken", 0.1)],
  Support: [p("mend", 0.05), p("provision", 0.2)],
};

export function huntPerksOf(c: Companion): [HuntPerkDef, HuntPerkDef] {
  return HUNT_PERKS[c.id] ?? ROLE_FALLBACK[c.combatRole] ?? ROLE_FALLBACK.Vanguard;
}

/**
 * How strong a companion's effects are now: 0.65 at the start, up to 1 with level (full at Lv 60), plus up to
 * 0.2 from your bond. So a new companion gives about two thirds, a seasoned close one a fifth more than full.
 */
export function huntPerkScale(c: Companion): number {
  const lv = Math.min(1, Math.max(0, (c.level ?? 1) / 60));
  const bond = Math.min(1, Math.max(0, (c.affection ?? 0) / 100));
  return 0.65 + 0.35 * lv + 0.2 * bond;
}

/** The effects at their current strength. */
export function huntPerks(c: Companion): (HuntPerkDef & { value: number })[] {
  const s = huntPerkScale(c);
  return huntPerksOf(c).map((d) => ({ ...d, value: d.base * s }));
}

const KIND_NAMES: Record<MonsterKind, string> = {
  beast: "beasts",
  spirit: "spirits",
  construct: "constructs",
  cultivator: "cultivators",
  demon: "demons",
  undead: "the undead",
  dragon: "dragons",
  celestial: "celestials",
};
const STYLE_NAMES: Record<CombatStyle, string> = { blade: "the blade", flyingsword: "the flying sword", spellcraft: "spellcraft" };

/** A compact line for a perk ("Strikes with you · +18% damage"), for quick reading. */
export function huntPerkLabel(d: HuntPerkDef & { value: number }): { title: string; effect: string } {
  const pct = `${Math.round(d.value * 100)}%`;
  switch (d.kind) {
    case "strike":
      return { title: "Fights beside you", effect: `+${pct} damage` };
    case "crit":
      return { title: "Finds the opening", effect: `+${pct} critical chance` };
    case "guard":
      return { title: "Shields you", effect: `−${pct} damage taken` };
    case "weaken":
      return { title: "Hinders the foe", effect: `foe strikes ${pct} slower` };
    case "mend":
      return { title: "Mends you", effect: `heals ${pct} health per kill` };
    case "leech":
      return { title: "Blood-drinking edge", effect: `+${pct} lifesteal` };
    case "haste":
      return { title: "Quickens you", effect: `${pct} faster swings` };
    case "spoils":
      return { title: "Eye for treasure", effect: `+${pct} Spirit Stones` };
    case "insight":
      return { title: "Shared lessons", effect: `+${pct} hunting XP` };
    case "provision":
      return { title: "Keeps the larder", effect: `${pct} chance a dish isn't used up` };
    case "bane":
      return { title: `Bane of ${KIND_NAMES[d.target ?? "beast"]}`, effect: `+${pct} damage against them` };
    case "style":
      return { title: `In step with ${STYLE_NAMES[d.style ?? "blade"]}`, effect: `+${pct} damage while you use it` };
  }
}
