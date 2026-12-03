// Guardian marks and cubs (owner, Dec 2026: the RuneScape boss loop). Every guardian keeps a count of how often you
// have felled it. At its 25th, 100th and 500th fall you earn a mark on its ground (more damage and spoils against its
// creatures) and the companion beside you remembers the fights you shared (companions/guardianMarkLines.ts). Now and
// then a guardian leaves a cub behind: a little spirit beast that follows you for good (+1% hunting attack each) and
// fills a slot in the Collection Log. Read by martialEngine.ts (huntProfile), groveSpoils.ts and the duel's victory card.

import { ZONES } from "./zones";

export interface GuardianMark {
  /** Falls needed. */
  at: number;
  /** Roman numeral of the mark. */
  roman: string;
  /** Against the guardian's ground: extra damage and spoils (0.04 = +4%). */
  dmg: number;
  spoils: number;
  /** Bond the companion beside you gains for the memory. */
  bond: number;
}

export const GUARDIAN_MARKS: GuardianMark[] = [
  { at: 25, roman: "I", dmg: 0.04, spoils: 0.05, bond: 3 },
  { at: 100, roman: "II", dmg: 0.04, spoils: 0.05, bond: 5 },
  { at: 500, roman: "III", dmg: 0.06, spoils: 0.1, bond: 8 },
];

/** The marks a guardian's falls have earned. */
export const marksFor = (falls: number) => GUARDIAN_MARKS.filter((m) => falls >= m.at);
/** The next mark, if any. */
export const nextMark = (falls: number) => GUARDIAN_MARKS.find((m) => falls < m.at) ?? null;

/** One in this many guardian duels won leaves its cub. */
export const CUB_ODDS = 40;
/** Each cub that follows you: hunting attack. */
export const CUB_HUNT_ATTACK = 0.01;

export interface GuardianCub {
  id: string;
  zoneId: string;
  name: string;
  glyph: string;
  desc: string;
}

const CUB_WORDS: Record<string, { name: string; glyph: string; desc: string }> = {
  bamboo_hollows: { name: "Fog-Kit", glyph: "狐", desc: "A silver kit with iron-tipped claws, who hides your brush whenever you work too late." },
  misty_thickets: { name: "Velvet Fawn", glyph: "鹿", desc: "Its antlers are only nubs, but mist gathers round them like a crown it has not grown into." },
  ironback_ravine: { name: "Pebble-Back", glyph: "甲", desc: "A ravine cub with a hide like river stones; it cracks walnuts by sitting on them." },
  lotus_marshes: { name: "Bloodbud", glyph: "蓮", desc: "A lotus seedling that walks on its roots and turns its single red petal towards you." },
  coldiron_caverns: { name: "Little Sentinel", glyph: "石", desc: "A golem no taller than your knee, still keeping a watch nobody gave it." },
  frostveil_steppe: { name: "Moon-Pup", glyph: "狼", desc: "A white wolf pup that howls once at every full moon, very seriously, and then wants a fuss." },
  ashen_wastes: { name: "Lantern Wisp", glyph: "燐", desc: "A pale soldier’s flame that salutes when you pass and sulks when you do not salute back." },
  wyrm_trench: { name: "Ember Hatchling", glyph: "龍", desc: "A wyrmling the size of a cat, warm as a hand-stove, who sleeps in the forge ashes." },
  abyss_underways: { name: "Thread-Spinner", glyph: "蛛", desc: "A tiny weaver of the dark that mends your torn sleeves overnight, uninvited." },
  roc_peaks: { name: "Stormling", glyph: "鵬", desc: "A roc chick whose sneezes crackle; your hair stands up whenever it is pleased." },
  cloud_sea: { name: "Mist Calf", glyph: "鯨", desc: "A whale calf that swims through the air of the sect and sings in the bathhouse." },
  starfall_ruins: { name: "Cog-Star", glyph: "星", desc: "A little brass orrery that ticks along beside you and predicts the weather, badly." },
  relic_ruins: { name: "Crownling", glyph: "冠", desc: "A small revenant in a paper crown who insists on being called Your Majesty." },
  unwritten_edge: { name: "Red Comma", glyph: "朱", desc: "A drop of heaven’s red ink that keeps trying to correct your handwriting." },
};

export const GUARDIAN_CUBS: GuardianCub[] = ZONES.map((z) => ({
  id: `cub_${z.id}`,
  zoneId: z.id,
  ...(CUB_WORDS[z.id] ?? { name: `${z.boss.name}’s Cub`, glyph: "獸", desc: "A small spirit beast that follows you home." }),
}));
export const CUB_BY_ZONE = new Map(GUARDIAN_CUBS.map((c) => [c.zoneId, c]));
