// Masterworks: a piece of gear that comes out Immortal (forged, dropped or re-forged up to it) gets a name of
// its own and a line of lore, so the rarest result of the forge is a moment and not just a gold frame.
// Picked from the tables below by the piece's own id, so a piece always keeps the same name.

import type { CombatStyle } from "../types/martial";
import type { EquipSlot, GearInstance } from "../types/game";
import { ZONES } from "./martial/zones";

const EPITHETS = [
  "Thousand-Autumn", "Frost-Moon", "Nine-Dragon", "Weeping-Willow", "Silent-Thunder", "Ash-Lotus",
  "Star-Falling", "Cloud-Severing", "Heaven-Mocking", "Ink-Drinking", "Soul-Calling", "Dawn-Breaking",
  "Cinder-Heart", "Mirror-Lake", "Crane-Feather", "Unbowed", "Red-Dust", "Script-Breaking",
  "Moon-Drowned", "Iron-Vow", "Ten-Thousand-Li", "Peach-Blossom", "Grave-Quiet", "Sky-Mending",
];

const NOUN: Record<EquipSlot, string[]> = {
  weapon: ["Edge", "Blade"],
  offhand: ["Ward", "Aegis"],
  head: ["Crown", "Diadem"],
  treasure: ["Pendant", "Talisman"],
  armor: ["Robe", "Vestment"],
  cape: ["Mantle", "Cloak"],
  hands: ["Bracers", "Gauntlets"],
  belt: ["Sash", "Girdle"],
  legs: ["Greaves", "Legguards"],
  feet: ["Boots", "Striders"],
  ring: ["Ring", "Seal"],
};
const STYLE_NOUN: Record<CombatStyle, string[]> = {
  blade: ["Edge", "Blade", "Sabre"],
  flyingsword: ["Flying Sword", "Sword"],
  spellcraft: ["Brush", "Script-Brush"],
};

/** A line of lore: {where} is the piece's hunting ground (or Cloudpeak), {noun} its kind. */
const LORE = [
  "Forged at Cloudpeak; the hammer rang nine times and the ninth note never faded.",
  "Its metal remembers {where}, and turns cold whenever it is carried away from it.",
  "The forge-fire went white as it cooled. Old smiths say that happens once in a generation.",
  "Whoever holds this {noun} dreams, once, of a sect that burned and a man who did not run.",
  "Heaven did not write this {noun} into any story. That is why it cuts so cleanly.",
  "A single hair laid across it falls in two; a single word spoken over it is remembered.",
  "Made from what {where} gave up, and it seems to know what that cost.",
  "In moonlight a line of script shows along it, in a hand no one at Cloudpeak can read but you.",
  "It was quenched in snowmelt and Qi, and it has never once grown warm.",
  "Every master who sees it asks who made it. The answer makes them quiet.",
  "Wear it into {where} and the beasts there remember being afraid.",
  "It weighs nothing in the hand of whoever it chooses, and a mountain in anyone else’s.",
];

const hash = (s: string) => [...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 17);

/** A masterwork's name and lore for this piece (its rarity is up to the caller). */
export function masterworkOf(g: Pick<GearInstance, "uid" | "slot" | "style" | "line">): { name: string; lore: string } {
  const h = hash(g.uid);
  const nouns = g.slot === "weapon" && g.style ? STYLE_NOUN[g.style] : NOUN[g.slot] ?? ["Treasure"];
  const noun = nouns[(h >>> 8) % nouns.length];
  const where = g.line != null && ZONES[g.line] ? ZONES[g.line].name.replace(/^The /, "the ") : "Cloudpeak";
  const lore = LORE[(h >>> 16) % LORE.length].replace("{where}", where).replace("{noun}", noun.toLowerCase());
  return { name: `${EPITHETS[h % EPITHETS.length]} ${noun}`, lore: lore.charAt(0).toUpperCase() + lore.slice(1) };
}

/** The piece as a masterwork if it is Immortal (and not a guardian's legendary, which has its own name). */
export function asMasterwork(g: GearInstance): GearInstance {
  if (g.rarity !== "Immortal" || g.legendary || g.masterLore) return g;
  const m = masterworkOf(g);
  return { ...g, baseName: g.baseName ?? g.name, name: m.name, masterLore: m.lore };
}
