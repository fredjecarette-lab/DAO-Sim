// First-time feature cards ("discoveries"): one short card the first time a system becomes
// relevant, so the opening tutorial can stay short. Each shows once (seenDiscoveries), at most
// one every few minutes, and never while the tutorial or another screen is open.

import type { GameState, JumpTarget } from "../types/game";
import { canSponsor, patronageTier, ventureFor } from "../game/patronage";
import { CHOICE_CONSEQUENCES } from "./consequences/choices";
import { PAIR_ARCS } from "./companions";
import { ZONES } from "./martial/zones";
import { MARTIAL_TUNING } from "./martial/tuning";
import { canSpendTime, closenessKinds } from "../game/livingTogether";

export interface Discovery {
  id: string;
  glyph: string;
  tone: "vermilion" | "jade" | "gold" | "ink";
  title: string;
  /** One in-world line (Fate Sight / the sect). */
  quote: string;
  /** What it is and how it works, in 2–3 plain sentences. */
  body: string;
  when: (g: GameState) => boolean;
  /** Where "Show me" goes; a companion id opens her page. */
  cta?: { label: string; tab?: JumpTarget; sub?: string; companion?: (g: GameState) => string | undefined; /** A Guide chapter to open. */ guide?: string };
}

/** Minimum time between two discovery cards. */
export const DISCOVERY_COOLDOWN_MS = 10 * 60 * 1000;

const consequenceFlags = new Set(CHOICE_CONSEQUENCES.map((c) => c.flag));
const recruited = (g: GameState) => g.companions.filter((c) => c.recruited);

export const DISCOVERIES: Discovery[] = [
  {
    // After the prologue's first choice: the story speaks of threads, villains and Sons of Destiny from the start.
    id: "fate_sight",
    glyph: "天",
    tone: "gold",
    title: "Fate Sight: what you see",
    quote: "“Every life trails a thread. Heaven chose the colours. You don’t have to keep them.”",
    body: "The threads you see show what Heaven’s Script intends: gold for its favoured heroes, the Sons of Destiny; red for those bound to their stories; grey for the free; black for those marked for Correction. The Script has cast you as this era’s villain, and every choice you make leans you toward a path. The Guide’s first chapter tells the whole of it.",
    when: (g) => g.storyChapterIndex > 0 || (g.storyLog ?? []).some((e) => e.choice !== undefined),
    cta: { label: "About the Script", guide: "script" },
  },
  {
    id: "choices",
    glyph: "業",
    tone: "vermilion",
    title: "Your choices are remembered",
    quote: "“Every thread you pull, someone at court feels it.”",
    body: "Story choices change things for good. Companions who were there approve or disapprove, and the lasting effects are written in the Fate Ledger at the bottom of Journal › Dao Path.",
    when: (g) => g.storyFlags.some((f) => consequenceFlags.has(f)),
    cta: { label: "Open the Fate Ledger", tab: "journal", sub: "path" },
  },
  {
    id: "strained",
    glyph: "隙",
    tone: "vermilion",
    title: "A bond under strain",
    quote: "“Hurt is not an ending. It's a door you have to keep knocking on.”",
    body: "Someone was hurt by a choice you made. It can always be mended: over a few days, give gifts (ones they love count more), talk every day and bring them to a Pavilion gathering. When the bar on their page is full, make amends.",
    when: (g) => g.companions.some((c) => c.strained),
    cta: { label: "Go to them", companion: (g) => g.companions.find((c) => c.strained)?.id },
  },
  {
    id: "spendtime",
    glyph: "伴",
    tone: "jade",
    title: "Spend the day together",
    quote: "“Not every hour has to be cultivation. Some of them can just be ours.”",
    body: "On a companion's page, invite them to tea, sparring, an herb walk, cooking, stargazing or the valley market: one activity each a day. Everyone loves different things, and their page remembers what you've learned.",
    when: (g) => g.companions.some((c) => canSpendTime(c)),
    cta: { label: "Go to them", companion: (g) => g.companions.find((c) => canSpendTime(c))?.id },
  },
  {
    id: "closeness",
    glyph: "緣",
    tone: "vermilion",
    title: "Something has changed",
    quote: "“There's a moment when a bond stops being a question.”",
    body: "Someone is ready to be closer to you: a kiss she starts herself, or for the brothers, a first shared jar. It happens once, the way only they would do it. Find it on their page under Spend the day.",
    when: (g) => g.companions.some((c) => closenessKinds(g, c).length > 0),
    cta: { label: "Go to them", companion: (g) => g.companions.find((c) => closenessKinds(g, c).length > 0)?.id },
  },
  {
    id: "meridians",
    glyph: "脈",
    tone: "jade",
    title: "The meridians open",
    quote: "“A cultivator is a riverbed. Clear the channels and the flood comes easier.”",
    body: "Cultivate › Meridians shows your body's channels. Opening an acupoint costs Qi, stones and a little time, and each one makes you stronger. Complete a whole channel for its own bonus.",
    when: (g) => g.realmIndex >= 1,
    cta: { label: "Open the chart", tab: "cultivate", sub: "meridians" },
  },
  {
    id: "food",
    glyph: "食",
    tone: "gold",
    title: "Hunters eat",
    quote: "“Even immortals bring rations.”",
    body: "When your health runs low on a hunt and you have no food, you fall back and the hunt stops. Cook dishes, choose one as provisions in World › Hunt, and set when to eat. The hunt then carries on while you're away.",
    when: (g) => (g.martial?.totals?.deaths ?? 0) > 0,
    cta: { label: "Choose provisions", tab: "expeditions", sub: "groves" },
  },
  {
    id: "guardian",
    glyph: "守",
    tone: "gold",
    title: "A guardian stirs",
    quote: "“The ground has a master. It has noticed you.”",
    body: "Each hunting ground has an elite and a guardian. Hunt the guardian like any creature (it takes a while to rise again); its first fall opens the next ground and always drops its legendary artifact. Weaknesses matter: Blade beats beasts, Flying Sword the swift, Spellcraft spirits.",
    when: (g) => {
      const elite = ZONES[0]?.elite.id;
      return Boolean(elite && (g.martial?.kills?.[elite] ?? 0) >= MARTIAL_TUNING.bossUnlockEliteKills);
    },
    cta: { label: "See the guardian", tab: "expeditions", sub: "groves" },
  },
  {
    id: "reforge",
    glyph: "鍛",
    tone: "gold",
    title: "Strike it again",
    quote: "“A good blade is forged twice: once by fire, once by patience.”",
    body: "Gear can be re-forged in the Bag: roll new bonus stats, or raise its rarity a step at a time up to Immortal. It costs Spirit Stones, Refining Essence (from salvaged gear) and that zone's creature material.",
    when: (g) => g.inventoryGear.some((x) => x.rarity !== "Common"),
    cta: { label: "Open the Bag", tab: "character", sub: "bag" },
  },
  {
    id: "gatherings",
    glyph: "宴",
    tone: "vermilion",
    title: "Evenings at the Pavilion",
    quote: "“Lanterns, wine, and four people who all want your attention.”",
    body: "With two or more companions, host a gathering in Companions › Gatherings. Pick an occasion and guests; rivals spark, friends grow closer, and couples between them deepen. It also helps mend a strained bond.",
    when: (g) => recruited(g).length >= 2,
    cta: { label: "Host a gathering", tab: "companions", sub: "pavilion" },
  },
  {
    id: "pairarcs",
    glyph: "緣",
    tone: "jade",
    title: "Their own story",
    quote: "“Not every thread runs through you. Some only cross you.”",
    body: "Some companions share a story of their own: rivals, sisters, lovers. When both are in your sect, their arc appears in Companions › Living Pulse, and your choices there decide how it ends.",
    when: (g) => {
      const ids = new Set(recruited(g).map((c) => c.id));
      return PAIR_ARCS.some((a) => ids.has(a.a) && ids.has(a.b));
    },
    cta: { label: "See the Living Pulse", tab: "companions", sub: "pulse" },
  },
  {
    id: "patronage",
    glyph: "資",
    tone: "gold",
    title: "A dream to fund",
    quote: "“She's been carrying that sketch for years. She just told you about it.”",
    body: "Once a companion trusts you enough, they share a venture they dream of: a clinic, an opera house, a war college. Fund it in three steps on their page; each step opens a scene and a small bonus for the rest of this life.",
    when: (g) => g.companions.some((c) => canSponsor(c) && ventureFor(c.id) && patronageTier(g, c.id) === 0),
    cta: {
      label: "Hear the pitch",
      companion: (g) => g.companions.find((c) => canSponsor(c) && ventureFor(c.id) && patronageTier(g, c.id) === 0)?.id,
    },
  },
  {
    id: "courts",
    glyph: "朝",
    tone: "ink",
    title: "Courts beyond the sect",
    quote: "“A realm you won is a realm you must now keep.”",
    body: "A won realm has a ruler and a court. Visit it from the World map: hold audiences, answer petitions and, in time, win its sovereign's heart. Their fate there shapes your epilogue.",
    when: (g) => g.conqueredRealms.length >= 1,
    cta: { label: "Open the World map", tab: "expeditions", sub: "world" },
  },
];

/** The next card to show, or null. */
export function nextDiscovery(g: GameState, now = Date.now()): Discovery | null {
  if (g.tutorial && g.tutorial.status !== "done") return null;
  if (now - (g.lastDiscoveryAt ?? 0) < DISCOVERY_COOLDOWN_MS) return null;
  const seen = new Set(g.seenDiscoveries ?? []);
  return DISCOVERIES.find((d) => !seen.has(d.id) && d.when(g)) ?? null;
}

export function markDiscoverySeen(g: GameState, id: string, now = Date.now()): GameState {
  if ((g.seenDiscoveries ?? []).includes(id)) return g;
  return { ...g, seenDiscoveries: [...(g.seenDiscoveries ?? []), id], lastDiscoveryAt: now };
}
