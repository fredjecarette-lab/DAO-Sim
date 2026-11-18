// Samsara echoes: what companions and the Script remember of your past lives.
import type { CompanionTalk } from "../../types/companionStory";

/** Déjà-vu conversations, unlocked with `unlock.pastLife`. */
export const ECHO_TALKS: Record<string, CompanionTalk[]> = {};

/** Arrival scene when she was close to you in a past life (replaces the pack's arrivalScene). */
export const ECHO_ARRIVALS: Record<string, string> = {};

/** "The Script remembers": shown under each main-story chapter (1–12) after a rebirth. */
export const CHAPTER_ECHOES: Record<number, string> = {};
