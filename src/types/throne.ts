// The Throne Audience (design: owner-approved Dec 2026). The Sovereign appoints companions to offices; once a
// real day an audience convenes in the Hall of the Sovereign: a petitioner brings a case from one of the
// regions, the office holders argue, the Empress (if any) speaks, and the player rules. Rulings set flags that
// domain courts, story and epilogue can read, and move renown, dread, tribute, trust and a region's Order.
import type { BuffEffects } from "./skills";

/** The eight offices (Chancellor, Justice, Physician at ch III; Spymaster, Envoy at IV; Marshal, Works at VI; Astrologer at IX). */
export type OfficeId = "chancellor" | "justice" | "physician" | "spymaster" | "envoy" | "marshal" | "works" | "astrologer";

export interface OfficeDef {
  id: OfficeId;
  name: string;
  /** One CJK glyph for the seal. */
  seal: string;
  /** Story chapter (1-based, as in “Chapter III”) from which the office can be filled. */
  minChapter: number;
  /** Companion ids who suit the office best: full bonus and their own lines. Anyone else gives 60%. */
  fits: string[];
  /** What the office gives at full fit (scaled by 0.6 for someone else). */
  effects: Partial<BuffEffects> & {
    tributeMult?: number;
    /** Venture parcels' Spirit Stones (0.05 = +5%). */
    ventureMult?: number;
    /** Renown / Dread gained from rulings (0.25 = +25%). */
    renownMult?: number;
    dreadMult?: number;
    /** Share of a ruling's region Order loss prevented (0.5 = halved). */
    orderGuard?: number;
    /** Campaign power in the throne duel (0.08 = +8%), on top of the march's morale. */
    campaignMult?: number;
    /** Hall upgrades' Spirit Stone cost (0.08 = −8%). */
    worksDiscount?: number;
    /** Righteous Alliance pressure each audience day (−1 = falls by one). */
    pressurePerDay?: number;
  };
  /** Short fact line for the office (UI, ≤ 6 words), e.g. “Tribute +10%”. */
  perk: string;
  /** The seal scene: what a best fit says on taking the seal (by companion id), and a generic line. */
  sealLines: Record<string, string> & { generic: string };
}

/** One office holder's say in a case: a line, and which ruling (index) they back. */
export interface CourtVoice {
  line: string;
  leans?: number;
}

export interface AudienceRuling {
  label: string;
  /** Story path the ruling leans to, as in story choices. */
  path?: "right" | "demon" | "villain";
  /** What came of it (prose, 1-3 sentences; {name}, {surname}, {fullName} for the player). */
  outcome: string;
  renown?: number;
  dread?: number;
  influence?: number;
  stones?: number;
  /** Change to the case's region Order (0-100). */
  order?: number;
  /** Trust change for office holders, by office (or companion id). */
  trust?: Partial<Record<OfficeId, number>> & Record<string, number | undefined>;
  setFlag?: string;
  /** Change to the Righteous Alliance's pressure on Cloudpeak (0-100). */
  pressure?: number;
  /** The ruling only shows if this office is held (the Spymaster finds things out). */
  req?: { office?: OfficeId };
}

export interface AudiencePetition {
  id: string;
  title: string;
  /** Index into ZONES (0-13): the case waits until that hunting ground is open. */
  region: number;
  minChapter: number;
  /** Who must be met or which flag set for the case to come. */
  needs?: { recruited?: string[]; flag?: string; notFlag?: string };
  petitioner: { name: string; /** petitioners/<figure> art id, e.g. "farmer_elder". */ figure: string };
  /** The case, 2-4 sentences. */
  text: string;
  /** Offices that speak, in order (only filled ones do). */
  offices: OfficeId[];
  /** Generic line per office. */
  voices: Partial<Record<OfficeId, CourtVoice>>;
  /** Lines for best-fitting holders, by companion id (used instead of the generic when they hold the office). */
  overrides: Record<string, CourtVoice>;
  /** The Empress's line, by her nature; optional brides' own lines by companion id. */
  empress?: { pure: string; grey: string; wicked: string; brides?: Record<string, string> };
  rulings: AudienceRuling[];
  /** An Alliance case: it comes only once Alliance pressure reaches this (30 protest, 60 ultimatum, 90 the Conclave). */
  alliance?: number;
  /** A grave case: jumps the queue, sends a letter to Messages, and the Empress may stay the ruling (once a chapter). */
  grave?: boolean;
  /** An unrest case: not tied to one region; it comes for a region whose Order has fallen to 30 or below, and its text
   *  may use {region} for that region's name. Its `region` field is ignored. */
  unrest?: boolean;
  /** A grave case's letter to Messages when it comes (one short in-world line); a generic one otherwise. */
  letter?: string;
  /** What an office holder says after: pleased if the ruling was the one they backed, displeased if not. */
  reactions?: Partial<Record<OfficeId, [pleased: string, displeased: string]>>;
}

export interface ThroneState {
  /** Office → companion id. */
  offices: Partial<Record<OfficeId, string>>;
  /** Local date key of the last audience banked. */
  day?: string;
  /** Audiences waiting (0-2). */
  banked: number;
  /** Petition ids heard. */
  heard: string[];
  /** Petition id → ruling index chosen. */
  rulings: Record<string, number>;
  /** Order per region (index into ZONES), 0-100, 50 when unset. */
  order?: number[];
  /** Righteous Alliance pressure, 0-100 (0 when unset). */
  pressure?: number;
  /** The highest pressure ever reached: Alliance cases come by it (a ruling that eases pressure keeps their sequel). */
  pressurePeak?: number;
  /** Chapter (1-based) in which the Empress last stayed a ruling. */
  vetoChapter?: number;
  /** Petition ids the Empress decided (the player deferred or yielded to her). */
  deferred?: string[];
  /** Unrest cases heard: petition id → the region (index into ZONES) it was for. */
  unrestFor?: Record<string, number>;
  /** Grave cases whose letter has gone to Messages. */
  letters?: string[];
  /** Chapter climaxes played as court scenes (beat ids). */
  climaxSeen?: string[];
}

/** A chapter climax played as a court scene before the beat's choices (src/data/throne/climaxes.ts). */
export interface ClimaxPage {
  /** Who speaks: an office (its holder at play time), "empress" (the Principal Consort), a companion id, or "narrator". */
  speaker: OfficeId | "empress" | "narrator" | (string & {});
  text: string;
  /** Narration used instead when the office or Empress is empty (or the companion is not recruited). */
  fallback?: string;
}

export interface ClimaxScene {
  /** The main-story beat id (src/data/mainStory.ts) it plays before. */
  beatId: string;
  title?: string;
  pages: ClimaxPage[];
}
