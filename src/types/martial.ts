// Phase 9 · The Martial Path: hunting grounds, combat skills, bestiary mastery.
// Data lives in src/data/martial/*, logic in src/game/martialEngine.ts.

import type { ResourceKey } from "./game";

/** The three fighting styles (Iron Body levels from every fight). */
export type CombatStyle = "blade" | "flyingsword" | "spellcraft";
/** The fighting skills: a style (how often your blows land: Attack), Might (how hard: Strength), Iron Body (how
 *  often you are hit: Defence) and Vitality (your health: Hitpoints). The Martial overhaul, Dec 2026. */
export type CombatStance = "balanced" | "precise" | "fierce" | "guarded";
/** What a ground is hunted for (game/huntFocus.ts): each gives up some of the rest. */
export type HuntFocus = "even" | "spoils" | "training" | "trophies";

export type CombatSkillId = CombatStyle | "might" | "ironbody" | "vitality";

/** What a creature is; used for lore, art and which style it fears. */
export type MonsterKind = "beast" | "spirit" | "construct" | "cultivator" | "demon" | "undead" | "dragon" | "celestial";

export interface MonsterDrop {
  /** Resource key, or "stones" for Spirit Stones. */
  key: ResourceKey | "stones";
  min: number;
  max: number;
  /** 0..1 per kill. */
  chance: number;
}

export interface MonsterDef {
  id: string;
  name: string;
  /** Short epithet ("Mist-Stalker", "Warden of the Third Gate"). */
  title: string;
  kind: MonsterKind;
  /** Takes extra damage from this style. */
  weak?: CombatStyle;
  /** Takes reduced damage from this style. */
  resist?: CombatStyle;
  /** 1 = weakest in its zone; stats grow with this (1–8 regular, 9 = elite, 10 = guardian). */
  rank: number;
  /** Bestiary lore revealed at 1 / 100 / 1000 kills (2–4 sentences each). */
  lore: [string, string, string];
  drops: MonsterDrop[];
}

export interface ZoneDef {
  id: string;
  name: string;
  /** Short line under the name. */
  subtitle: string;
  /** Major realm needed to enter (index into REALMS). */
  realmIndex: number;
  /** 2–3 sentences shown on the zone card. */
  desc: string;
  /** Material the zone's gear line is forged from (dropped here). */
  material: ResourceKey;
  /** Eight ordinary creatures (ranks 1–8), each a step tougher. */
  monsters: MonsterDef[];
  /** A tougher creature with better drops (rank 9), unlocked after some kills here. */
  elite: MonsterDef;
  /** The zone guardian (rank 10), hunted like any creature but slow to rise again. Its first fall opens the next zone. */
  boss: MonsterDef;
  /** The zone's gear line (forged from its material; worn together for set bonuses). */
  gear?: ZoneGearLine;
}

export interface ZoneGearLine {
  /** Set name, e.g. "Mist-Fox Hunter's Regalia". */
  setName: string;
  /** Word placed before each piece, e.g. "Mist-Fox" → "Mist-Fox Robe". */
  prefix: string;
  /** One line about the set. */
  desc: string;
  /** The guardian's named artifact (drop only). */
  legendary: {
    slot: import("./game").EquipSlot;
    style?: CombatStyle;
    name: string;
    /** 2–3 sentences of lore. */
    desc: string;
  };
}

/** Final stats of a creature (computed from its zone and rank). */
export interface MonsterStats {
  level: number;
  hp: number;
  atk: number;
  def: number;
  /** Milliseconds between its attacks. */
  attackMs: number;
  xp: number;
  /** How long its fight is built to last against the typical fighter of its level (ms): its XP pays for that time. */
  designMs?: number;
}

export interface MartialState {
  /** Your health while hunting (kept between fights; refills when you stop). */
  hp: number;
  /** When `hp` was last set (each hunting step, a stop, a fall-back): out of the hunt it comes back over time
   *  (MARTIAL_TUNING.restRegenPerSec). Older saves have none and start a hunt at full health. */
  hpAt?: number;
  /** Fighting style in use (gear loadout follows it). */
  style: CombatStyle;
  /** Eat the provision dish when health falls below this share of max (0.2–0.9). */
  eatAt: number;
  autoEat: boolean;
  /** An idle hunt moves on to the next stronger creature once the one it is on is mastered and outgrown
   *  (martialEngine.climbAfterMastery). Optional: off unless turned on. */
  moveOnMastered?: boolean;
  /** Kills per monster id (bestiary). */
  kills: Record<string, number>;
  /** Zone ids whose guardian you have defeated. */
  bossesDefeated: string[];
  /** Hunting grounds opened early with a hunting writ (stones), before your realm reached them. Optional: older saves
   *  have none. */
  groundWrits?: string[];
  /** Saved gear per style: position → gear uid. */
  loadouts: Partial<Record<CombatStyle, Record<string, string>>>;
  /** Lifetime totals for the Adventure Log. */
  totals: { kills: number; deaths: number; foodEaten: number; gearFound: number };
  /** Latest fight results for the live view (newest first). */
  recent: { at: number; monsterId: string; text: string }[];
  /** The one companion hunting beside you (World › Hunt), if any. Optional: older saves have none. */
  companionId?: string;
  /** Where your fighting XP goes (the stances, Dec 2026): Balanced shares it; Precise to your style (landing blows),
   *  Fierce to Might (damage), Guarded to Iron Body (guard). Vitality always gains a share. Optional: Balanced. */
  stance?: CombatStance;
  /** What each ground is hunted for (zone id → focus; none is even), kept until changed (game/huntFocus.ts). */
  focus?: Record<string, HuntFocus>;
  /** The week's hunt: this local week's kills made the asked way per ground, and the grounds already paid. */
  weekly?: { week: number; kills: Record<string, number>; paid: string[] };
  /** The spoils of the latest kill(s), for the live view to show them flying out (optional). */
  lastSpoils?: { at: number; monsterId: string; kills: number; stones: number; drops: Partial<Record<string, number>>; trophy?: "new" | "again" };
}

/** The hunt running in the activity slot. */
export interface HuntTask {
  kind: "hunt";
  /** The ground it runs in (for a grove hunt, the ground the grove lies in). */
  zoneId: string;
  /** A ground's creature, or a Secret Grove's id ("grove_…") for an idle grove hunt (martialEngine.groveHunt). */
  monsterId: string;
  progressMs: number;
}
