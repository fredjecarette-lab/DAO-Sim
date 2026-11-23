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
    .filter((id) => /gemini/i.test(id) && !/(tts|image|imagen|live|embed|audio|native|vision|robotics|computer-use|veo|lyria)/i.test(id));
}

const version = (id: string) => {
  const m = /gemini-(\d+(?:\.\d+)?)/i.exec(id);
  return m ? parseFloat(m[1]) : 0;
};

/**
 * The best model for conversation: a stable Flash (fast and cheap) of the newest version first,
 * then any stable model, then previews. Null when none is listed.
 */
export function pickModel(ids: string[]): string | null {
  const unstable = (id: string) => /(preview|exp|experimental|latest)/i.test(id);
  const tiers = [
    (id: string) => /flash/i.test(id) && !/lite/i.test(id) && !unstable(id),
    (id: string) => !unstable(id) && !/lite/i.test(id),
    (id: string) => /flash/i.test(id),
    () => true,
  ];
  for (const tier of tiers) {
    const pool = ids.filter(tier).sort((a, b) => version(b) - version(a) || a.length - b.length);
    if (pool.length) return pool[0];
  }
  return null;
}

/** The model in use: the one in Settings, else the one found before, else the fallback. */
export const currentModel = () => getPref("geminiModel").trim() || FALLBACK_MODEL;

/** Looks up the models this key can use, picks one and saves it in Settings. */
export async function discoverModel(key: string): Promise<string | null> {
  try {
    const chosen = pickModel(await listTextModels(key));
    if (chosen) setPref("geminiModel", chosen);
    return chosen;
  } catch {
    return null;
  }
}

export const isModelMissing = (err: unknown) =>
  /not found|404|is not supported|no longer available|deprecated|retired/i.test(err instanceof Error ? err.message : String(err));

/**
 * Runs a Gemini call with the current model; if that model is gone (or none was ever chosen), finds
 * one this key can use and tries once more with it.
 */
export async function withModel<T>(key: string, call: (model: string) => Promise<T>): Promise<T> {
  if (!getPref("geminiModel").trim()) await discoverModel(key);
  const first = currentModel();
  try {
    return await call(first);
  } catch (err) {
    if (!isModelMissing(err)) throw err;
    const next = await discoverModel(key);
    if (!next || next === first) throw err;
    return call(next);
  }
}

/** How long a Gemini call may take before the game gives up (it never waits forever). */
export const AI_TIMEOUT_MS = 45_000;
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
