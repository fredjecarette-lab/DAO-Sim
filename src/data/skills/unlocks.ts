// What each skill level opens: spots, recipes, tools, blessings, gear tiers. One list for the skill's record (Character ›
// Life › Level by level) and for the level-up news in the top bar (“Cooking reached Lv.15 · Opens Jade Carp Soup”).

import type { IdleSkillId } from "../../types/game";
import type { ItemKind } from "../../components/ui/ItemIcon";
import { ZONES } from "../martial/zones";
import { GEAR_LINE_RECIPES, LINE_FORGING_LEVEL } from "../martial/gearLines";
import { FORGE_RECIPES, SCROLL_RECIPES } from "../craftingData";
import { CROPS, PILLS, REALMS } from "../gameData";
import { CROP_ORDER } from "./farming";
import { nodesForSkill } from "./nodes";
import { BLESSINGS, MEDITATION_SPOTS } from "./inner";
import { DISHES, TEMPERING_SESSIONS } from "./recipes";
import { isGatheringSkill } from "./skillDefs";
import { SKILL_TUNING } from "./tuning";
import { TOOLS } from "./tools";
import { COMBAT, levelForTier } from "../../game/combatMath";
import { STANCE_ARTS } from "../martial/stanceArts";

export interface SkillUnlock {
  /** “Dish: Jade Carp Soup”: the line on the skill's record. */
  text: string;
  /** The thing itself (“Jade Carp Soup”), for the level-up news. */
  name: string;
  /** Its picture, where it has one. */
  icon?: { kind: ItemKind; key: string; artKey?: string };
  /** Otherwise its drop-in seal art (spots, blessings) or just a glyph. */
  seal?: { category?: string; id?: string; glyph: string };
}

const STYLE_SKILLS = new Set(["blade", "flyingsword", "spellcraft"]);

const cache = new Map<IdleSkillId, Map<number, SkillUnlock[]>>();

/** Level → what it opens, for one skill. */
export function unlocksFor(skill: IdleSkillId): Map<number, SkillUnlock[]> {
  const hit = cache.get(skill);
  if (hit) return hit;
  const m = new Map<number, SkillUnlock[]>();
  const add = (lvl: number, label: string, name: string, icon?: SkillUnlock["icon"], seal?: SkillUnlock["seal"]) =>
    m.set(lvl, [...(m.get(lvl) ?? []), { text: `${label}: ${name}`, name, icon, seal }]);
  if (isGatheringSkill(skill)) {
    nodesForSkill(skill).forEach((n) =>
      add(n.reqLevel, "Location", `${n.name}${n.reqRealm ? ` (needs ${REALMS[n.reqRealm]?.name})` : ""}`, { kind: "resource", key: n.primaryDrop.key })
    );
    TOOLS.filter((t) => t.skill === skill).forEach((t) => add(t.reqSkill, "Wield", t.name, { kind: "tool", key: t.id }));
  }
  if (skill === "farming") CROP_ORDER.forEach((k) => add(CROPS[k].reqLevel, "Seed", CROPS[k].name, { kind: "seed", key: k }));
  if (skill === "alchemy") PILLS.forEach((p) => add(p.reqSkillLevel, "Pill", p.name, { kind: "pill", key: p.key }));
  if (skill === "forging") {
    FORGE_RECIPES.filter((r) => r.line === undefined && !r.dropOnly).forEach((r) =>
      add(r.reqSkillLevel, "Gear", r.name, { kind: "gear", key: r.slot, artKey: r.id })
    );
    ZONES.forEach((z, zi) => {
      const blade = GEAR_LINE_RECIPES.find((r) => r.line === zi && r.slot === "weapon");
      add(LINE_FORGING_LEVEL[zi], "Gear line", `${z.gear?.setName ?? z.name} (13 pieces)`, blade ? { kind: "gear", key: "weapon", artKey: blade.id } : undefined);
    });
    TOOLS.forEach((t) => add(t.reqForging, "Tool", t.name, { kind: "tool", key: t.id }));
  }
  if (skill === "scribing") SCROLL_RECIPES.forEach((s) => add(s.reqSkillLevel, "Talisman", s.name, { kind: "scroll", key: s.key }));
  if (skill === "cooking") DISHES.forEach((d) => add(d.reqLevel, "Dish", d.name, { kind: "dish", key: d.id }));
  if (skill === "tempering") {
    TEMPERING_SESSIONS.forEach((d) => {
      const mat = Object.keys(d.materials)[0];
      add(d.reqLevel, "Session", d.name, mat ? { kind: "resource", key: mat } : undefined, { glyph: "淬" });
    });
    SKILL_TUNING.temperingMeridianLevels.forEach((l) => add(l, "Meridian", "+1 Meridian Rank", undefined, { glyph: "脈" }));
  }
  if (skill === "meditation")
    MEDITATION_SPOTS.forEach((s) =>
      add(s.reqLevel, "Spot", `${s.name}${s.reqRealm ? ` (needs ${REALMS[s.reqRealm]?.name})` : ""}`, undefined, { category: "spots", id: s.id, glyph: s.glyph })
    );
  if (skill === "rites") {
    BLESSINGS.forEach((b) => add(b.reqLevel, "Blessing", b.name, undefined, { category: "blessings", id: b.id, glyph: b.glyph }));
    SKILL_TUNING.blessingSlotLevels.forEach((l) => add(l, "Blessing slot", "+1 Blessing slot", undefined, { glyph: "祈" }));
  }
  // The fighting skills open heavier gear (game/combatMath.ts): a style its weapons, Iron Body its armour.
  if (STYLE_SKILLS.has(skill) || skill === "ironbody") {
    for (let t = 2; t <= COMBAT.maxTier; t += 1) {
      const lvl = skill === "ironbody" ? levelForTier(t) - COMBAT.ironTrail : levelForTier(t);
      const what = skill === "ironbody" ? "armour" : "weapons";
      m.set(lvl, [
        ...(m.get(lvl) ?? []),
        { text: `${what === "armour" ? "Armour" : "Weapons"}: tier ${t}`, name: `tier ${t} ${what}`, icon: { kind: "gear", key: what === "armour" ? "armor" : "weapon" } },
      ]);
    }
  }
  // Might and Vitality open their stance arts (data/martial/stanceArts.ts).
  STANCE_ARTS.filter((a) => a.skill === skill).forEach((a) => add(a.level, "Art", `${a.name} (${a.text})`, undefined, { glyph: skill === "might" ? "力" : "命" }));
  cache.set(skill, m);
  return m;
}

/** Everything opened between two levels (exclusive → inclusive), lowest first. */
export function unlocksBetween(skill: IdleSkillId, from: number, to: number): SkillUnlock[] {
  const m = unlocksFor(skill);
  const out: SkillUnlock[] = [];
  for (let l = from + 1; l <= to; l += 1) out.push(...(m.get(l) ?? []));
  return out;
}
