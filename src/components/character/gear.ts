import { RARITY_STYLE, getEffectiveGearStats } from "../../data/craftingData";
import { SLOT_NAMES } from "../../data/martial/slots";
import { gearFightStats } from "../../game/martialEngine";
import type { EquipSlot, GameState, GearAffixStat, GearInstance, GearRarity } from "../../types/game";

/** Slots shown on the hero (see data/martial/slots.ts for the full paper doll). */
export const EQUIP_SLOTS: EquipSlot[] = ["weapon", "armor", "treasure"];
export const SLOT_LABEL: Record<EquipSlot, string> = SLOT_NAMES;

/** Rarity edge colour for gear tiles. */
export const rarityColor = (g: GearInstance) => (RARITY_STYLE[g.rarity] ?? RARITY_STYLE.Common).border;

/** A rarity named in words takes `className="rarity-text" data-rarity={rarityKey(r)}` (index.css): its own colour on
 *  paper and a lighter one in the dark theme (an inline colour can't follow the theme). */
export const rarityKey = (r: GearRarity) => r.toLowerCase();

const AFFIX_NAME: Record<GearAffixStat, string> = {
  attack: "Atk",
  defense: "Def",
  hp: "HP",
  critChanceBonus: "Crit",
  lifestealPct: "Lifesteal",
  spoilsPct: "Spoils",
  qiPerSecBonus: "Qi/s",
  breakBonus: "Break",
  power: "Power",
};
/** A piece's rolled bonus stats, short ("+3 Def · +2% Crit"); empty when it has none. */
export function affixLine(g: GearInstance): string {
  return (g.affixes ?? [])
    .map((a) =>
      a.stat === "critChanceBonus"
        ? `+${Math.round(a.value * 1000) / 10}% Crit`
        : a.stat === "lifestealPct" || a.stat === "spoilsPct" || a.stat === "breakBonus"
        ? `+${a.value}% ${AFFIX_NAME[a.stat]}`
        : `+${a.value} ${AFFIX_NAME[a.stat]}`
    )
    .join(" · ");
}

/** uid → name of whoever wears it ("You" for the hero). */
export function wornByMap(game: GameState): Map<string, { holder: string; companionId?: string }> {
  const map = new Map<string, { holder: string; companionId?: string }>();
  Object.values(game.protagonistGear ?? {}).forEach((uid) => {
    if (uid) map.set(uid, { holder: "You" });
  });
  game.companions.forEach((c) => {
    const cg = game.companionGear[c.id];
    if (!cg) return;
    EQUIP_SLOTS.forEach((s) => {
      const uid = cg[s];
      if (uid) map.set(uid, { holder: c.name, companionId: c.id });
    });
  });
  return map;
}

export function gearStatLine(g: GearInstance): string {
  const e = getEffectiveGearStats(g);
  // Fighting stats as a fight reads them (older pieces carry only Power and are rebuilt on their tier).
  const f = gearFightStats(g);
  const styleName = g.style === "flyingsword" ? "Flying Sword" : g.style === "spellcraft" ? "Spell" : g.style === "blade" ? "Blade" : "";
  return [
    `+${e.power} Power`,
    f.attack ? `+${f.attack} ${styleName ? `${styleName} ` : ""}Atk` : "",
    f.defense ? `+${f.defense} Def` : "",
    f.hp ? `+${f.hp} HP` : "",
    e.qiPerSecBonus ? `+${e.qiPerSecBonus} Qi/s` : "",
    e.breakBonus ? `+${e.breakBonus}% Break` : "",
    e.critChanceBonus ? `+${Math.round(e.critChanceBonus * 100)}% Crit` : "",
    e.lifestealPct ? `+${e.lifestealPct}% Lifesteal` : "",
    e.spoilsPct ? `+${e.spoilsPct}% Spoils` : "",
  ]
    .filter(Boolean)
    .join(" · ");
}

export const temperCost = (g: GearInstance) => ({
  essence: (g.temperLevel + 1) * 2,
  stones: (g.temperLevel + 1) * 25,
});
