// The Throne Audience (design: owner-approved Dec 2026). The Sovereign appoints companions to offices; once a
// real day an audience convenes in the Hall of the Sovereign: a petitioner brings a case from one of the
// regions, the office holders argue, the Empress (if any) speaks, and the player rules. Rulings set flags that
// domain courts, story and epilogue can read, and move renown, dread, tribute, trust and a region's Order.
import type { BuffEffects } from "./skills";

/** Phase 1 offices; Marshal, Works and Astrologer follow later. */
export type OfficeId = "chancellor" | "justice" | "physician" | "spymaster" | "envoy";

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
}
