// A realm maiden's court as a place you walk into (components/world/RealmHall.tsx): her throne hall, the places of
// her realm with their lore, things to ask her about, strolls through her realm with her, and her realm's regalia
// (owner, Dec 2026: “all realm maiden stuff needs to be more epic, full screen, illustrated in her style… a ton of
// substance, lore things to find and things to talk about… a nice expensive maiden armour set and weapon”).
// One file per realm, written to match docs/STORY_BIBLE.md and her court (data/domains/courtsA.ts, courtsB.ts).

import type { DomainStage } from "../../types/companionStory";
import type { CombatStyle } from "../../types/martial";

export interface RealmHallDef {
  realmId: string;
  companionId: string;
  /** Her throne hall's name, e.g. "The Hall of a Hundred Lotus Lamps". */
  hallName: string;
  /** Arriving in her hall: 2–3 sentences of prose (no dialogue). */
  hallDesc: string;
  /** For Gemini: the empty throne hall in her realm's colours (9:16, full screen backdrop, no people). */
  hallArt: string;
  /** For Gemini: she on her throne, in her court robes (9:16, full screen). */
  throneArt: string;
  /** For Gemini: she alone with the Sovereign in her private chambers, at ease (4:5). */
  chamberArt: string;
  /** Five places of her realm to visit. */
  places: RealmPlaceDef[];
  /** Eight things to ask her about: two at each stage (aligned, sworn, pact, wed). */
  topics: RealmTopicDef[];
  /** Six strolls through her realm with her, one or two per place. */
  strolls: RealmStrollDef[];
  regalia: RegaliaDef;
}

export interface RealmPlaceDef {
  /** Short id, unique in the realm, e.g. "terraces". */
  id: string;
  name: string;
  /** One CJK character for its seal. */
  glyph: string;
  /** What you see: 1–2 sentences. */
  desc: string;
  /**
   * Three notes of lore, each 2–4 sentences, deeper each time: I is what any visitor learns; II (once she is sworn
   * to you and you have held court a few times) what her people tell only friends; III (after the pact, many
   * visits on) a secret of hers or the realm's that only her lord would be told.
   */
  notes: [string, string, string];
  /** For Gemini: the place itself (16:9, no people or one small figure far off). */
  art: string;
}

export interface RealmTopicDef {
  id: string;
  /** What you ask about, 2–6 words: "The mist that answers her". */
  title: string;
  /** The stage from which she will talk about it. */
  stage: DomainStage;
  /** Her answer: 90–170 words, her voice, “dialogue” in curly quotes with *actions* in asterisks. */
  text: string;
  /** Asked only while this holds (game/realmHall.ts topicShown); once heard, a topic stays to be heard again. */
  req?: RealmTopicReq;
}

export interface RealmTopicReq {
  /** true: once the court knows who he was (game/reveal.ts pastRevealed); false: only before that. */
  revealed?: boolean;
  /** Any of these story flags (e.g. how her realm's Son of Destiny ended). */
  anyFlag?: string[];
  /** Her couple in the Concord of Thrones is sealed with this maiden (game/concord.ts partnerOf). */
  partner?: string;
  /** From this chapter of the main story (1-based). */
  minChapter?: number;
}

export interface RealmStrollDef {
  id: string;
  /** The place it happens (a RealmPlaceDef id). */
  placeId: string;
  /** 60–120 words: a small moment walking there with her, *actions* and “dialogue”. */
  text: string;
}

export type RegaliaSlot = "weapon" | "head" | "armor" | "cape" | "hands";

export interface RegaliaDef {
  /** The set's name, e.g. "Regalia of the Azure Mist". */
  setName: string;
  /** 1–2 sentences: what the set is and why she would give it. */
  setDesc: string;
  /** The weapon's fighting style. */
  weaponStyle: CombatStyle;
  /** Five pieces: weapon, head, armor, cape, hands (in that order). */
  pieces: RegaliaPieceDef[];
}

export interface RegaliaPieceDef {
  slot: RegaliaSlot;
  name: string;
  /** 1–2 sentences of lore. */
  desc: string;
  /** For Gemini: the piece alone, cut out on a plain background (square icon). */
  art: string;
}
