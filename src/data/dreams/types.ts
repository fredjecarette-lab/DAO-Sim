// "Her dream": what a woman wants to build with the Sovereign once her tale is told and the bond is whole. It is
// the life after max affection: five chapters over real weeks, each asking something real of you, a celebration
// with its own painting when it comes true, everyday beats that unlock as it grows, and messages (letters from her
// court, for a realm sovereign) that follow it. Engine: src/game/dreams.ts. Content: dreamsA–H.ts.
import type { ResourceDef } from "../../types/game";

/** What a chapter of the dream asks of you. The engine sets the amounts from your realm, so content only picks the kind. */
export type DreamNeed =
  /** Spirit Stones (scaled by realm and chapter). */
  | { kind: "stones" }
  /** Two materials of this category, of a tier you can gather now. */
  | { kind: "materials"; category: ResourceDef["category"] }
  /** A sect building raised to a level (rising with the chapter). */
  | {
      kind: "building";
      id:
        | "spirit_vein"
        | "herb_terrace"
        | "alchemy_hall"
        | "scripture_tower"
        | "martial_arena"
        | "jade_pavilion"
        | "shadow_hall"
        | "grand_gate"
        | "artifact_forge"
        | "talisman_pavilion"
        | "spirit_kitchen";
    }
  /** Your cultivation reaching a higher great realm. */
  | { kind: "realm" }
  /** Realm sovereigns only: you, in person, at her court. */
  | { kind: "court" }
  /** Only time and your company. */
  | { kind: "time" };

export interface DreamStep {
  /** Short chapter title (max ~40 chars). */
  title: string;
  /** What she needs from you now, one line (max ~120 chars), in her voice or in-world. Shown while the chapter waits. */
  ask: string;
  need: DreamNeed;
  /** 120–220 words: what happens when you help. *Actions* in asterisks, “dialogue” in curly quotes. */
  scene: string;
}

/** An everyday moment of the life you share (same shape as a CompanionMoment), unlocking as the dream grows. */
export interface DreamBeat {
  /** 0 = once she has told you her dream; 1–4 = after that chapter; 5 = after the dream came true. */
  stage: 0 | 1 | 2 | 3 | 4 | 5;
  /** Stage 5 only: this many real days after the celebration. */
  daysAfter?: number;
  /** Only once she is wed to you (Principal Consort, consort, or wed in her realm). */
  wed?: boolean;
  /** Max ~40 chars. */
  title: string;
  /** 2–4 sentences: where you find her and what she says. *Actions* in asterisks. May use {other}: another woman of your court. */
  scene: string;
  /** Exactly three replies, three different tones. */
  options: {
    tone: "noble" | "charm" | "villain" | "intimate";
    label: string;
    prompt: string;
    reply: string;
    thought: string;
  }[];
}

/** A message she sends you (a realm sovereign's arrive as letters from her court). */
export interface DreamNote {
  /** Arrives while the dream is at this stage (0 = told, not yet begun; 5 = after it came true). */
  stage: 0 | 1 | 2 | 3 | 4 | 5;
  /** 1–3 sentences. */
  text: string;
  /** Her private thought. */
  thought: string;
}

export interface Dream {
  /** The dream's name, e.g. “The Clinic at the Foot of the Mountain” (max ~45 chars). */
  title: string;
  /** One sentence: what she dreams of, as her page states it. */
  goal: string;
  /** 100–160 words: the scene where she first tells you, after her tale is done. */
  opening: string;
  /** Exactly five chapters. */
  steps: [DreamStep, DreamStep, DreamStep, DreamStep, DreamStep];
  celebration: {
    /** Max ~45 chars. */
    title: string;
    /** 220–320 words: the day it comes true. The Gemini painting of this moment heads the scene. */
    scene: string;
    /** One CJK character for the seal. */
    glyph: string;
    /** The lasting gift to the sect. */
    boon: "qi" | "power" | "gather";
    /** What the gift is in the world, e.g. “Her clinic's tonics” (max ~40 chars). */
    boonLabel: string;
    /** One sentence for the Gemini painting: the moment, the place, who is there. */
    painting: string;
  };
  /** Ten beats: stage 0, 1, 2, 2, 3, 4, then four at stage 5 (daysAfter 0, 3, 7, 14). */
  beats: DreamBeat[];
  /** Twelve notes: two per stage 0–5. */
  notes: DreamNote[];
  /** Realm sovereigns only: six greetings at her court once wed, the dream showing through. */
  courtGreetings?: string[];
  /** Realm sovereigns only: six notes (one per stage 0–5) for when she lives at Cloudpeak with you instead of
   *  ruling in person; her `notes` (letters from her court) arrive only while she rules there. */
  homeNotes?: DreamNote[];
}
