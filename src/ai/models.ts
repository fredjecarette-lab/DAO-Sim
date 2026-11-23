// Which Gemini model to use. Google renames and retires models often (gemini-2.5-flash was retired in
// October 2026), so instead of trusting a fixed name the game asks Gemini which models this key can
// use, picks a fast, stable one, remembers it (prefs geminiModel), and looks again when a model it
// was using disappears.

import { getPref, setPref } from "../game/prefs";
import { geminiCall, replyText, toRestBody, type GenRequest } from "./geminiRest";

/** Used only when the model list can't be read (offline, odd key). */
export const FALLBACK_MODEL = "gemini-3.8-flash";


interface ListedModel {
  name?: string;
  supportedGenerationMethods?: string[];
}

/** Text models this key can call with generateContent (ids without the "models/" prefix). */
export async function listTextModels(key: string): Promise<string[]> {
  const data = (await geminiCall(key, "GET", "/models?pageSize=1000", undefined, 20_000)) as { models?: ListedModel[] };
  return (data.models ?? [])
    .filter((m) => (m.supportedGenerationMethods ?? []).includes("generateContent"))
    .map((m) => String(m.name ?? "").replace(/^models\//, ""))
    .filter(isChatModel);
}

/** A Gemini text model fit for conversation (not speech, images, live audio, embeddings…). */
const isChatModel = (id: string) =>
  /gemini/i.test(id) && !/(tts|image|imagen|live|embed|audio|native|vision|robotics|computer-use|veo|lyria)/i.test(id);

const version = (id: string) => {
  const m = /gemini-(\d+(?:\.\d+)?)/i.exec(id);
  return m ? parseFloat(m[1]) : 0;
};

/**
 * The best model for conversation: a stable Flash (fast and cheap) of the newest version first,
 * then any stable model, then previews. Null when none is listed.
 */
export function pickModel(ids: string[]): string | null {
  return rankModels(ids)[0] ?? null;
}

/** All usable models, best first (stable Flash newest first, other stable, Flash previews, the rest). */
export function rankModels(ids: string[]): string[] {
  ids = ids.filter(isChatModel);
  const unstable = (id: string) => /(preview|exp|experimental|latest)/i.test(id);
  const tiers = [
    (id: string) => /flash/i.test(id) && !/lite/i.test(id) && !unstable(id),
    (id: string) => !unstable(id) && !/lite/i.test(id),
    (id: string) => /flash/i.test(id) && !unstable(id),
    (id: string) => /flash/i.test(id),
    () => true,
  ];
  const out: string[] = [];
  for (const tier of tiers) {
    const pool = ids.filter((id) => tier(id) && !out.includes(id)).sort((a, b) => version(b) - version(a) || a.length - b.length);
    out.push(...pool);
  }
  return out;
}

// The key's models, read once per session (for falling back when one is busy).
let knownModels: string[] | null = null;
async function modelsFor(key: string): Promise<string[]> {
  if (!knownModels) {
    try {
      knownModels = rankModels(await listTextModels(key));
    } catch {
      return [];
    }
  }
  return knownModels;
}

/** The model in use: the one in Settings, else the one found before, else the fallback. */
export const currentModel = () => getPref("geminiModel").trim() || FALLBACK_MODEL;

/** Looks up the models this key can use, picks one and saves it in Settings. */
export async function discoverModel(key: string): Promise<string | null> {
  try {
    knownModels = rankModels(await listTextModels(key));
    const chosen = knownModels[0] ?? null;
    if (chosen) setPref("geminiModel", chosen);
    return chosen;
  } catch {
    return null;
  }
}

export const isModelMissing = (err: unknown) =>
  /not found|404|is not supported|no longer available|deprecated|retired/i.test(err instanceof Error ? err.message : String(err));

/** Google's servers are overloaded for that model (503 "high demand"), not a problem with the call. */
export const isBusy = (err: unknown) =>
  /\b503\b|UNAVAILABLE|overloaded|high demand|try again later/i.test(err instanceof Error ? err.message : String(err));
/** The model didn't answer in time (our limit, or the phone's own read timeout). */
export const isSlow = (err: unknown) => /timeout|timed out|took too long|abort/i.test(err instanceof Error ? err.message : String(err));

const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));

// Models that were busy or slow lately rest for a while, so every message doesn't wait on them.
const RESTING_MS = 10 * 60_000;
const resting = new Map<string, number>();
const isResting = (m: string, now = Date.now()) => (resting.get(m) ?? 0) > now;
/** The model that answered last (may be a stand-in while the saved one rests). */
let lastUsed: string | null = null;
export const lastUsedModel = () => lastUsed ?? currentModel();

/**
 * Runs a Gemini call with the best model available right now.
 * - If the saved model is gone (or none was ever chosen), finds one this key can use.
 * - If it's busy (503), tries once more after a moment; if it's busy again or too slow, it rests for
 *   ten minutes and the next-best models from the key's list stand in. The saved choice stays, so it
 *   comes back once it has rested.
 */
export async function withModel<T>(key: string, call: (model: string) => Promise<T>): Promise<T> {
  if (!getPref("geminiModel").trim()) await discoverModel(key);
  const saved = currentModel();
  const attempt = async (model: string) => {
    const out = await call(model);
    lastUsed = model;
    return out;
  };

  let last: unknown = null;
  if (!isResting(saved)) {
    try {
      return await attempt(saved);
    } catch (err) {
      if (isModelMissing(err)) {
        const next = await discoverModel(key);
        if (!next || next === saved) throw err;
        return attempt(next);
      }
      if (!isBusy(err) && !isSlow(err)) throw err;
      last = err;
      if (isBusy(err)) {
        await pause(1500);
        try {
          return await attempt(saved);
        } catch (again) {
          if (!isBusy(again) && !isSlow(again)) throw again;
          last = again;
        }
      }
      resting.set(saved, Date.now() + RESTING_MS);
    }
  }
  const standIns = (await modelsFor(key)).filter((m) => m !== saved && !isResting(m)).slice(0, 2);
  for (const alt of standIns) {
    try {
      return await attempt(alt);
    } catch (e) {
      last = e;
      if (!isBusy(e) && !isSlow(e) && !isModelMissing(e)) throw e;
      resting.set(alt, Date.now() + RESTING_MS);
    }
  }
  // Everything is resting: give the saved model one more go rather than failing without trying.
  if (!last) return attempt(saved);
  throw last;
}

/** How long a Gemini call may take before the game gives up (it never waits forever). */
export const AI_TIMEOUT_MS = 30_000;
// Newer models "think" before answering, which can take long; ask for little thinking (a chat
// reply doesn't need it). A model that refuses the setting gets plain calls from then on.
let lowThinking = true;

/**
 * One generateContent call (REST, see geminiRest.ts) with a time limit and light thinking; falls
 * back without the thinking setting for a model that refuses it.
 */
export async function generateQuick(key: string, req: GenRequest): Promise<{ text: string; promptFeedback?: { blockReason?: string } }> {
  const run = async (thinking: boolean) =>
    replyText(await geminiCall(key, "POST", `/models/${encodeURIComponent(req.model)}:generateContent`, toRestBody(req, thinking), AI_TIMEOUT_MS));
  if (lowThinking) {
    try {
      return await run(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!/thinking/i.test(msg)) throw err;
      lowThinking = false;
    }
  }
  return run(false);
}
