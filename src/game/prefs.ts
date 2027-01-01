// Small per-device display preferences (not part of the save: they describe how this phone shows the
// game, not what happened in it). Read with usePref; every component using the same key updates together.
import { useEffect, useState } from "react";

export interface Prefs {
  /** Show the numbers a choice changed (Affection, Trust…) next to choices and replies. Off by default: romance, not a spreadsheet. */
  showChoiceEffects: boolean;
  /**
   * Free talk: the player's own Gemini API key, kept on this device only (never in the save file,
   * so an exported save never carries it). Empty: Free talk is off in the app.
   */
  geminiKey: string;
  /** Gemini model for Free talk; empty uses the default (src/ai/freeTalk.ts). */
  geminiModel: string;
  /** Sound off (Menu, Settings): kept on this device, so it stays off after the app restarts. */
  muted?: boolean;
  /** Vibration off (Menu): the tap tick and the bigger moments' buzzes (utils/haptics.ts). On unless turned off. */
  noVibration?: boolean;
  /** The same feelings, each lighter, for playing at night (components/shell/VibrationChoice.tsx). */
  softVibration?: boolean;
  /** Names in the story, the books and talks can be tapped for their lore (game/glossary.ts). On unless turned off. */
  loreLinks?: boolean;
  /** The last story scene whose “ready” slip was shown, so it is said once, not again at every launch. */
  storyFlashFor?: string;
  /** The newest update read in What's new (data/whatsNew.ts), so its dot shows once an update. */
  newsSeen?: string;
}

const DEFAULTS: Prefs = { showChoiceEffects: false, geminiKey: "", geminiModel: "", muted: false, storyFlashFor: "", loreLinks: true };
const KEY = "dao:prefs";
const EVENT = "dao:prefs-changed";

function readAll(): Prefs {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? { ...DEFAULTS, ...JSON.parse(raw) } : DEFAULTS;
  } catch {
    return DEFAULTS;
  }
}

export function getPref<K extends keyof Prefs>(key: K): Prefs[K] {
  return readAll()[key];
}

export function setPref<K extends keyof Prefs>(key: K, value: Prefs[K]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [key]: value }));
  } catch {
    // Storage blocked (private mode): the choice still applies until the app closes.
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { key, value } }));
}

export function usePref<K extends keyof Prefs>(key: K): Prefs[K] {
  const [value, setValue] = useState<Prefs[K]>(() => getPref(key));
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<{ key: keyof Prefs; value: Prefs[K] }>).detail;
      if (d?.key === key) setValue(d.value);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, [key]);
  return value;
}

/** "★★ Loved Gift! · +3 Affection · +2 Trust" → "★★ Loved Gift!" (keeps the words, drops the numbers). */
export function withoutStatNumbers(summary: string | undefined): string | undefined {
  if (!summary) return summary;
  const kept = summary.split(" · ").filter((part) => !/[+−-]\s?\d/.test(part));
  return kept.length ? kept.join(" · ") : undefined;
}

/** True when a chip/label is just a stat change ("♥ +3 Affection"). */
export const isStatDelta = (label: string) => /[+−-]\s?\d/.test(label);
