// Free talk: typing freely to a companion, answered by Gemini in her voice.
//
// It is kept apart from the story on purpose:
// - its own thread per companion (GameState.freeTalk), never mixed into the story chat;
// - it reads the story so far (her bond, the scenes you've shared, what was said lately), so she
//   knows you, but it never writes to the story, the chronicle or any stat;
// - it is a quiet moment between scenes: no new plot events, no resolving her personal quest.
//
// The app calls Gemini straight from the device with the player's own API key (Settings ›
// Free talk); on the web dev server without a key it falls back to /api/companion/freetalk.

import { heartsFromBond } from "../game/hearts";
import type { ChatMessage, Companion, DialogueTone, GameState } from "../types/game";
import { resolveConversationMoodIllustration } from "../data/companionIllustrations";
import { PERSONA_GUIDES } from "./personas";
import { getCompanionMilestones } from "../data/guidedDialogue";
import { bondRung } from "../game/bondLadder";
import { REALMS } from "../data/gameData";
import { MAIN_STORY_CHAPTERS } from "../data/mainStory";
import { COMPANION_TALKS, PAIR_ARCS, getCompanionPack } from "../data/companions";
import { COURT_SCENES } from "../data/companions/courtScenes";
import { JOINT_SCENES } from "../data/companions/jointScenes";
import { COMPANION_GIFT_CATALOG } from "../data/guidedDialogue";
import { getCompanionBondQuest } from "../data/storyQuests";
import { AI_AVAILABLE } from "../utils/platform";
import { getPref } from "../game/prefs";
import { personalize } from "../game/playerName";
import { currentModel, generateQuick, withModel } from "./models";

export interface FreeTalkMessage {
  id: string;
  role: "user" | "companion";
  text: string;
  /** Her unspoken thought (companion lines only). */
  thought?: string;
  /** The mood of her reply (companion lines only): picks the illustration, like the story chat. */
  mood?: DialogueTone;
  /** Who said it, in a group talk (companion lines only; one-on-one talks leave it out). */
  speakerId?: string;
  at: number;
}

export interface FreeTalkReply {
  reply: string;
  thought: string;
  /** Three short things the player might say next. */
  suggestions: string[];
  /** The mood she gave her reply (checked against what the romance allows). */
  mood?: DialogueTone;
}

/** The default model; can be changed in Settings › Free talk. */
export { FALLBACK_MODEL as DEFAULT_FREE_TALK_MODEL } from "./models";
/** Messages kept per companion. */
export const FREE_TALK_KEEP = 80;
/** The latest messages she sees word for word; older ones live on in her summary (FreeTalkMemory). */
export const FREE_TALK_WINDOW = 14;
/** Fold older messages into the summary once this many have piled up outside the window. */
const SUMMARY_BATCH = 10;

/** Her memory of earlier free talks: a short summary, and the time of the last message it covers. */
export interface FreeTalkMemory {
  summary: string;
  through: number;
}

export const freeTalkKey = () => getPref("geminiKey").trim();
export const freeTalkModel = () => currentModel();
/** Free talk works with a key on this device, or on the web dev server (its own key). */
export const freeTalkAvailable = () => Boolean(freeTalkKey()) || AI_AVAILABLE;

export const plain = (s: string) => s.replace(/\s+/g, " ").trim();

type RomanceLevel = "brother" | "guarded" | "flirt" | "kiss" | "night";

/** Has her bond story played this scene yet (the first kiss, or the first night: the fade-to-black one)? */
export function bondSceneDone(c: Companion, kind: "kiss" | "night"): boolean {
  const ms = getCompanionMilestones(c).filter((m) => (kind === "kiss" ? m.kind === "kiss" : m.kind === "intimate"));
  const m = kind === "night" ? ms.find((x) => x.isFadeToBlack) ?? ms[ms.length - 1] : ms[0];
  return Boolean(m && c.completedMilestones?.includes(m.id));
}

/** How far the romance has gone, as the scripted story allows it: the kiss and the night open only once her
 *  bond scenes have played them, so Free talk never runs ahead of the story (review). */
export function romanceLevel(c: Companion, state: GameState): RomanceLevel {
  if (c.gender === "male") return "brother";
  const questStage = state.companionQuests?.[c.id] ?? 0;
  const weighted = Math.round(c.affection * 0.58 + c.trust * 0.28 + c.awe * 0.14);
  const cap = questStage <= 0 ? 3 : questStage === 1 ? 5 : questStage === 2 ? 7 : questStage === 3 ? 8 : 10;
  const hearts = Math.min(heartsFromBond(weighted), cap);
  const kissed = bondSceneDone(c, "kiss");
  if (kissed && bondSceneDone(c, "night")) return "night";
  if (kissed) return "kiss";
  if (hearts >= 3 && c.trust >= 24 && questStage >= 1) return "flirt";
  return "guarded";
}

/** Moods her reply may take: the intimate ones only once the story has opened them. */
export function allowedMoods(c: Companion, state: GameState): DialogueTone[] {
  const level = romanceLevel(c, state);
  const base: DialogueTone[] = ["noble", "charm", "villain"];
  return level === "night" ? [...base, "intimate", "sultry"] : level === "kiss" ? [...base, "intimate"] : base;
}

export const MOOD_HINT: Record<DialogueTone, string> = {
  noble: "noble (earnest, dutiful, sincere)",
  charm: "charm (warm, playful, teasing, tender)",
  villain: "villain (sharp, scheming, cold, defiant)",
  intimate: "intimate (close, loving, romantic)",
  sultry: "sultry (heated, seductive, candlelit)",
};

export function romanceBoundary(c: Companion, state: GameState): string {
  const level = romanceLevel(c, state);
  if (level === "brother")
    return "You are his sworn brother (or ally): banter, loyalty, rivalry, scheming. Never romantic interest in him or in any of the women.";
  const flirt = level !== "guarded";
  const kiss = level === "kiss" || level === "night";
  const night = level === "night";
  if (!flirt)
    return "You have not fallen for him. Kisses, romantic touching or invitations to bed: refuse, deflect or tease him firmly, in character; he has to earn it.";
  if (!kiss)
    return "Warmth and light flirting are welcome and you may blush, but kisses and the bedchamber are not earned yet: stop him softly or playfully.";
  if (!night)
    return "Embraces and kisses are earned and welcome. The bedchamber is not yet: tease that it must still wait.";
  return "You are deeply devoted. Kisses and intimacy are welcome; anything past a kiss fades to black (never explicit).";
}

/**
 * How each companion usually addresses the player in their written talks (counted from the talks, Dec 2026).
 * Free talk had only "Sovereign of Cloudpeak" to go on, so Su Tang, who says “Sect Master”, said “Sovereign”.
 */
export const FORM_OF_ADDRESS: Record<string, string> = {
  linyue: "Senior Brother",
  sutang: "Sect Master",
  waner: "my saint",
  qingxue: "Sect Master {surname}",
  luchen: "Big Brother",
  hanfeng: "Commander",
  yunxi: "Young Master",
  mingyue: "darling",
  xiewuyou: "my lord",
  ruoxi: "darling",
  qingcheng: "my lord",
  liuqing: "my dear",
  baizhan: "Brother",
  xiuyin: "Teacher",
  guwen: "Brother",
  xuanji: "Patriarch",
  yanfeiyan: "My Lord",
  tieshan: "Sect Master",
  fengling: "Patriarch",
  meiying: "darling",
  yanluo: "Sect Master",
  yemo: "Patriarch",
  shenyi: "Sect Master",
  qingmo: "Patriarch",
  lingxiao: "Sect Master",
  moqing: "Brother",
  huaqing: "Patriarch",
};

const ADDRESS_WORDS = new Set([
  ...Object.values(FORM_OF_ADDRESS).map((a) => a.replace(/\s*\{surname\}/, "").toLowerCase()),
  "sect master", "young master", "my lord", "my dear", "my saint", "big brother", "senior brother",
]);

/** Her pet phrases, quoted in her voice note ('between you and me', ‘my saint’). */
export function voicePhrases(c: Companion): string[] {
  const voice = getCompanionPack(c.id)?.voice ?? "";
  // A quote opens after a space or bracket and closes before punctuation, so the apostrophe in “didn't” is no quote.
  return [...voice.matchAll(/(?:^|[\s(,])['‘]([^'‘’\n]{3,40}?)['’](?=[\s,.;:)!?…]|$)/g)]
    .map((m) => m[1].replace(/[….!?]+$/, "").trim())
    // Phrases of two words or more, and not a form of address (those are covered on their own).
    .filter((p) => p.includes(" ") && !p.includes("{") && !ADDRESS_WORDS.has(p.toLowerCase()));
}

export function describeCompanion(c: Companion): string {
  const guide = PERSONA_GUIDES[c.id];
  // Every companion's own voice note from her story pack (review: guides covered 6 of 41).
  const voice = getCompanionPack(c.id)?.voice;
  const address = personalize(FORM_OF_ADDRESS[c.id] ?? "Sovereign");
  const details = [
    voice ? `How you speak: ${personalize(voice)}` : "",
    `You usually call him “${address}”; his name only in tender or serious moments.`,
    voice
      ? "Your pet phrases are seasoning, not a refrain: use any one of them at most once in three or four replies, and never open two replies the same way."
      : "",
    c.bio ? `Who you are: ${c.bio}` : "",
    c.backstory ? `Backstory: ${c.backstory}` : "",
    c.personalityTags?.length ? `Traits: ${c.personalityTags.join(", ")}` : "",
    c.favoriteThings?.length ? `You love: ${c.favoriteThings.join(", ")}` : "",
    c.petPeeves?.length ? `You can't stand: ${c.petPeeves.join(", ")}` : "",
  ]
    .filter(Boolean)
    .join("\n");
  return guide
    ? `${guide}\n${details}`
    : `You are ${c.name}, ${c.title}${c.sectRole ? ` (${c.sectRole} of Cloudpeak Sect)` : ""}.\n${details}`;
}

const ACTIVITY: Record<string, string> = {
  tea: "tea on the terrace",
  spar: "sparring in the arena",
  herbwalk: "herb walks along the ridge",
  cooking: "cooking in the kitchen",
  stargazing: "stargazing from the rooftops",
  market: "trips down to the valley market",
};

const latest = <T,>(xs: T[], n: number) => xs.slice(Math.max(0, xs.length - n));
const nameOf = (state: GameState, id: string) => state.companions.find((x) => x.id === id)?.name ?? id;

/**
 * What she and the player have lived through together, from the game's own records (read only):
 * the main story's chapter, her personal quest, the talks, milestone scenes, gifts, court and joint
 * scenes, shared days and firsts, and the threads between her and the others. Kept short: the
 * latest few of each, so the prompt stays small and the newest memories matter most.
 */
export function storySoFar(c: Companion, state: GameState): string {
  const lines: string[] = [];

  // Where the main story is.
  const chapter = MAIN_STORY_CHAPTERS[state.storyChapterIndex];
  if (chapter) {
    const beat = chapter.beats[state.storyBeatIndex];
    lines.push(`The main story is at ${chapter.title}${beat ? `, “${beat.title}”` : ""}.`);
  }

  // The bond in numbers you'd feel, and the ladder.
  lines.push(
    `Bond: ${c.gender === "male" ? "Brotherhood" : "Affection"} ${c.affection}/100, Trust ${c.trust}/100${
      bondRung(c) > 0 ? `, rung ${bondRung(c)} of 5 on your bond ladder` : ""
    }${c.recruited ? "" : " (not yet part of his sect)"}.`
  );

  // Her personal quest.
  const quest = getCompanionBondQuest(c, state);
  const stage = state.companionQuests?.[c.id] ?? 0;
  if (quest.steps.length) {
    const done = quest.steps.slice(0, stage).map((st) => st.title);
    const next = quest.steps[stage];
    lines.push(
      `Your personal quest, “${quest.title}”: ${done.length ? `done so far: ${done.join("; ")}` : "not begun"}${
        next ? `; next: ${next.title} (not yet happened)` : "; complete"
      }.`
    );
  }

  // Milestone scenes and talks you've had.
  const doneMs = new Set(c.completedMilestones ?? []);
  const shared = getCompanionMilestones(c).filter((m) => doneMs.has(m.id)).map((m) => m.title);
  if (shared.length) lines.push(`Great moments you have shared: ${shared.join("; ")}.`);
  const talkIds = state.companionStoryProgress?.[c.id]?.completedEpisodes ?? [];
  const talkTitle = new Map((COMPANION_TALKS[c.id] ?? []).map((t) => [t.id, t.title]));
  const talks = latest(talkIds.map((id) => talkTitle.get(id)).filter(Boolean) as string[], 8);
  if (talks.length) lines.push(`Talks you've had lately: ${talks.join("; ")}.`);

  // Gifts.
  const gifts = (state.giftsTried?.[c.id] ?? []).map((k) => COMPANION_GIFT_CATALOG.find((g) => g.key === k)?.name ?? k);
  if (gifts.length) lines.push(`Gifts he has given you: ${gifts.join(", ")}.`);

  // Days together and firsts.
  const lv = state.living?.[c.id];
  if (lv) {
    const acts = (lv.tried ?? []).map((t) => ACTIVITY[t] ?? t);
    if (acts.length) lines.push(`Things you've done together: ${acts.join(", ")}.`);
    const firsts = [
      lv.firstKiss ? `your first kiss${lv.kisses ? ` (and ${lv.kisses} since)` : ""}` : "",
      lv.firstNight ? "your first night together" : "",
      lv.firstOath ? "a sworn oath between you" : "",
    ].filter(Boolean);
    if (firsts.length) lines.push(`Firsts: ${firsts.join(", ")}.`);
  }

  // Court and joint scenes she was part of (newest first).
  const log = state.sceneLog ?? {};
  const court = COURT_SCENES.filter((sc) => (sc.actorId === c.id || sc.targetId === c.id) && log[`court_${sc.id}`])
    .sort((x, y) => log[`court_${y.id}`].last - log[`court_${x.id}`].last)
    .slice(0, 5)
    .map((sc) => `${sc.title} (with ${nameOf(state, sc.actorId === c.id ? sc.targetId : sc.actorId)}): ${plain(sc.summary)}`);
  if (court.length) lines.push(`Court scenes you were part of:\n- ${court.join("\n- ")}`);
  const joint = JOINT_SCENES.filter((j) => (j.hostId === c.id || j.guestId === c.id) && log[`joint_${j.id}`])
    .slice(0, 4)
    .map((j) => `${j.title} (with ${nameOf(state, j.hostId === c.id ? j.guestId : j.hostId)})`);
  if (joint.length) lines.push(`Evenings shared with him and another: ${joint.join("; ")}.`);

  // Threads between her and the others.
  const arcs = PAIR_ARCS.filter((arc) => (arc.a === c.id || arc.b === c.id) && (state.pairArcs?.[arc.id]?.step ?? 0) > 0)
    .slice(0, 4)
    .map((arc) => {
      const step = state.pairArcs![arc.id].step;
      return `${arc.title} with ${nameOf(state, arc.a === c.id ? arc.b : arc.a)} (${arc.kind}; ${step >= arc.steps.length ? "resolved" : `${step} of ${arc.steps.length} steps`})`;
    });
  if (arcs.length) lines.push(`Your story with others in the sect: ${arcs.join("; ")}.`);

  // Standing and feelings.
  if (state.innerCircle?.includes(c.id)) lines.push("You are in his Inner Circle, the people he keeps closest.");
  if (state.favoriteCompanionId === c.id) lines.push("He has crowned you his favourite.");
  if (c.lastThought) lines.push(`Lately you've been thinking: ${plain(c.lastThought)}`);

  // The latest words in the story chat.
  const recent = (state.chatHistory?.[c.id] ?? [])
    .slice(-6)
    .map((m) => `${m.role === "user" ? "He" : c.name}: ${plain(m.text).slice(0, 220)}`);
  if (recent.length) lines.push(`The last things said between you in the story:\n${recent.join("\n")}`);

  lines.push(
    "Use these memories naturally when they fit (a gift, a scene, a quarrel, a promise), the way someone remembers; don't recite them. Anything marked “not yet happened” hasn't happened yet."
  );
  return lines.join("\n");
}

/** Pet phrases she used in her last three replies: she leaves them out this time (playtest: one in five of eight). */
function recentPhraseNote(c: Companion, thread: FreeTalkMessage[]): string {
  const recent = thread.filter((m) => m.role !== "user").slice(-3).map((m) => m.text.toLowerCase());
  const used = voicePhrases(c).filter((p) => recent.some((t) => t.includes(p.toLowerCase())));
  return used.length ? `\n- You said ${used.map((p) => `“${p}”`).join(" and ")} lately: not in this reply.` : "";
}

export function buildFreeTalkPrompt(
  c: Companion,
  state: GameState,
  thread: FreeTalkMessage[],
  message: string,
  extra: { alignmentLabel: string }
): { systemInstruction: string; contents: string } {
  const realm = REALMS[state.realmIndex]?.name ?? "Mortal Body";
  const player = state.protagonist?.name || "Mo Xuanye";
  const systemInstruction = `${describeCompanion(c)}

THE WORLD
A xianxia world: Cloudpeak Sect above the Qingyun Border Market, the Nine Provinces, the Heavenly Script that casts some people as heroes and others as villains. The man you're talking to is ${player}, Sovereign of Cloudpeak, a sect founder reborn in a weak body who sees fate threads. He is at ${realm}, on the ${extra.alignmentLabel} path. Day ${state.day} of his new life.

YOU AND HIM
${storySoFar(c, state)}

THIS CONVERSATION
This is a quiet, unscripted moment between the events of the story: talking over tea, on a walk, late at night. He types freely and you answer as yourself.
- ${romanceBoundary(c, state)}
- Do not invent big events (battles, deaths, betrayals, confessions that change the story, your personal quest resolving). Small, everyday things are fine. If he asks about the future of the story, stay in character and uncertain.
- Never mention games, stats, numbers, quests or being an AI. If he steps out of the world, gently pull him back into it.
- Women companions are loyal to him alone; no romance with any other man.
- Answer what he just said first, so he can tell you heard it (his words, his question, his tone), then add your own turn: a feeling, a tease, a question back. Carry on from the conversation so far instead of starting over: no fresh greetings, no summing up, no repeating what you already said.
- Talk like a person, not a narrator: contractions, short and long sentences, a thought you leave unfinished. Your mood carries over from your last line unless what he said changes it.
- Reply in 2 to 4 sentences of vivid spoken dialogue in your own voice. Short actions in *asterisks* are welcome. No emoji.
- House style: British spelling (colour, honour), curly quotes “ ” ‘ ’, no em dashes.
- Also give a one-sentence unspoken thought, and three short things he might say next (under 12 words each, his voice).
- And the mood of your reply, one of: ${allowedMoods(c, state).map((m) => MOOD_HINT[m]).join("; ")}.${recentPhraseNote(c, thread)}`;

  const memory = state.freeTalkMemory?.[c.id]?.summary;
  const history = thread
    .slice(-FREE_TALK_WINDOW)
    .map((m) => `${m.role === "user" ? player : c.name}: ${plain(m.text)}`)
    .join("\n");
  const contents = `${memory ? `What you remember from your earlier free talks with him:\n${memory}\n\n` : ""}${
    history ? `Your conversation so far:\n${history}\n\n` : ""
  }${player} says: “${message.trim()}”`;
  return { systemInstruction, contents };
}

const SCHEMA = {
  type: "OBJECT",
  properties: {
    reply: { type: "STRING" },
    thought: { type: "STRING" },
    suggestions: { type: "ARRAY", items: { type: "STRING" } },
    mood: { type: "STRING" },
  },
  required: ["reply", "thought", "suggestions"],
} as const;

function parseReply(raw: string): FreeTalkReply {
  let data: Partial<FreeTalkReply> = {};
  try {
    data = JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
  } catch {
    data = { reply: raw };
  }
  const reply = typeof data.reply === "string" && data.reply.trim() ? data.reply.trim() : "";
  if (!reply) throw new FreeTalkError("empty", "She falls quiet for a moment. Try saying it another way.");
  return {
    reply,
    thought: typeof data.thought === "string" ? data.thought.trim() : "",
    suggestions: Array.isArray(data.suggestions) ? data.suggestions.filter((s) => typeof s === "string" && s.trim()).slice(0, 3) : [],
    mood: typeof data.mood === "string" ? (data.mood.trim().toLowerCase() as DialogueTone) : undefined,
  };
}

export class FreeTalkError extends Error {
  constructor(
    public kind: "nokey" | "badkey" | "quota" | "blocked" | "network" | "model" | "empty",
    message: string,
    /** Gemini's own words, for Settings › Test (helps when something new goes wrong). */
    public detail = ""
  ) {
    super(message);
  }
}

/** Turns an API failure into a line the player can act on. */
function explain(err: unknown): FreeTalkError {
  if (err instanceof FreeTalkError) return err;
  const msg = err instanceof Error ? err.message : String(err);
  // Gemini's errors are often JSON; keep just its message for the detail line.
  const detail = (/"message"\s*:\s*"([^"]+)"/.exec(msg)?.[1] ?? msg).slice(0, 200);
  const make = (kind: FreeTalkError["kind"], text: string) => new FreeTalkError(kind, text, detail);
  if (/API key not valid|API_KEY_INVALID|PERMISSION_DENIED|UNAUTHENTICATED|ACCESS_TOKEN_TYPE_UNSUPPORTED|API key not found|\b401\b|\b403\b/i.test(msg))
    return make("badkey", "Gemini didn't accept the API key. Check it in Settings › Free talk & Gemini.");
  if (/RESOURCE_EXHAUSTED|\b429\b|quota/i.test(msg))
    return make(
      "quota",
      "Your free Gemini allowance is used up for now (Google's free-tier limits). It refills over time; turning on billing in AI Studio removes the limits, and a chat message costs a fraction of a cent."
    );
  if (/not found|\b404\b|is not supported|no longer available|deprecated|retired/i.test(msg))
    return make("model", "No Gemini model this key can use was found. Clear the model field in Settings › Free talk & Gemini and tap Test.");
  if (/SAFETY|blocked|PROHIBITED/i.test(msg))
    return make("blocked", "Gemini declined to answer that one. Try putting it another way.");
  if (/\b503\b|UNAVAILABLE|overloaded|high demand/i.test(msg))
    return make("network", "Gemini's servers are very busy right now (Google's side, not the game). Try again in a minute.");
  if (/timeout|took too long|abort/i.test(msg))
    return make("network", "Gemini is answering very slowly right now (Google's side, not the game). Try again in a minute.");
  // The phone couldn't look up Google's server address: offline, Wi-Fi without internet, or Private
  // DNS / an ad blocker / a VPN blocking googleapis.com (Android: "Unable to resolve host").
  if (/Unable to resolve host|No address associated|UnknownHost|ENOTFOUND|EAI_AGAIN|getaddrinfo|NAME_NOT_RESOLVED/i.test(msg))
    return make(
      "network",
      "Your phone couldn't find Google's Gemini server. Check that you're online (try mobile data instead of Wi-Fi), and that Private DNS, an ad blocker or a VPN isn't blocking googleapis.com."
    );
  if (/fetch|network|Failed to|ECONN/i.test(msg))
    return make("network", "Couldn't reach Gemini. Check your connection and try again.");
  return make("network", "Gemini didn't answer.");
}

/** Ask Gemini for her reply. Throws FreeTalkError with a readable message. */
export async function requestFreeTalk(prompt: { systemInstruction: string; contents: string }): Promise<FreeTalkReply> {
  const raw = await requestJson(prompt, SCHEMA);
  try {
    return parseReply(raw);
  } catch (err) {
    throw explain(err);
  }
}

/**
 * One Gemini call that answers as JSON (the given schema), returning the raw text. With the
 * player's key it goes straight to Gemini; on the web dev server it falls back to its own key.
 * Throws FreeTalkError with a readable message.
 */
export async function requestJson(prompt: { systemInstruction: string; contents: string }, schema: unknown): Promise<string> {
  const key = freeTalkKey();
  try {
    if (key) {
      // The current model; if Google has retired it, the key's own model list picks a new one.
      const response = await withModel(key, (model) =>
        generateQuick(key, {
          model,
          contents: prompt.contents,
          config: {
            systemInstruction: prompt.systemInstruction,
            temperature: 0.95,
            responseMimeType: "application/json",
            responseSchema: schema,
            // A romance story: only clearly harmful content is blocked (the prompt keeps it tasteful).
            safetySettings: [
              "HARM_CATEGORY_HARASSMENT",
              "HARM_CATEGORY_HATE_SPEECH",
              "HARM_CATEGORY_SEXUALLY_EXPLICIT",
              "HARM_CATEGORY_DANGEROUS_CONTENT",
            ].map((category) => ({ category, threshold: "BLOCK_ONLY_HIGH" })),
          },
        })
      );
      const text = response.text ?? "";
      if (!text && response.promptFeedback?.blockReason) throw new Error(`blocked: ${response.promptFeedback.blockReason}`);
      return text;
    }
    if (!AI_AVAILABLE) throw new FreeTalkError("nokey", "Add your Gemini API key in Settings › Free talk & Gemini to talk freely.");
    const res = await fetch("/api/companion/freetalk", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...prompt, schema }),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : `HTTP ${res.status}`);
    return typeof data.text === "string" ? data.text : "";
  } catch (err) {
    throw explain(err);
  }
}

/** Adds the exchange to her Free talk thread (and nothing else in the game). */
export function addFreeTalk(state: GameState, companionId: string, msgs: FreeTalkMessage[]): GameState {
  const thread = [...(state.freeTalk?.[companionId] ?? []), ...msgs].slice(-FREE_TALK_KEEP);
  return { ...state, freeTalk: { ...(state.freeTalk ?? {}), [companionId]: thread } };
}

/** Messages that have slipped out of her word-for-word window and aren't in her summary yet. */
export function unsummarised(thread: FreeTalkMessage[], memory?: FreeTalkMemory): FreeTalkMessage[] {
  const older = thread.slice(0, Math.max(0, thread.length - FREE_TALK_WINDOW));
  return older.filter((m) => m.at > (memory?.through ?? 0));
}

export const needsSummary = (thread: FreeTalkMessage[], memory?: FreeTalkMemory) =>
  unsummarised(thread, memory).length >= SUMMARY_BATCH;

/**
 * Folds older free talk into her running summary (what a person would remember: promises, plans,
 * things he told her, how it felt), so it outlives the word-for-word window. Null if Gemini fails;
 * it will try again after the next message.
 */
export async function summariseFreeTalk(
  c: Companion,
  playerName: string,
  thread: FreeTalkMessage[],
  memory?: FreeTalkMemory
): Promise<FreeTalkMemory | null> {
  const fresh = unsummarised(thread, memory);
  if (!fresh.length) return null;
  const lines = fresh.map((m) => `${m.role === "user" ? playerName : c.name}: ${plain(m.text)}`).join("\n");
  try {
    const r = await requestFreeTalk({
      systemInstruction: `You keep ${c.name}'s memory of ${c.gender === "male" ? "his" : "her"} private conversations with ${playerName}. Write in the second person, as notes to ${c.name} ("He told you…", "You promised…"). Keep what a person would remember: promises and plans, things he told you about himself, nicknames and jokes, how the talks felt, anything left unresolved. At most 120 words. Put the notes in "reply"; "thought" and "suggestions" can be empty. British spelling, no em dashes.`,
      contents: `${memory?.summary ? `Your notes so far:\n${memory.summary}\n\n` : ""}New conversation to add:\n${lines}\n\nRewrite the notes to include it.`,
    });
    return { summary: r.reply.slice(0, 1200), through: fresh[fresh.length - 1].at };
  } catch {
    return null;
  }
}

/** Her mood, kept within what the story allows (an unknown or not-yet-earned mood becomes "charm"). */
export function clampMood(c: Companion, state: GameState, mood?: string): DialogueTone {
  const ok = allowedMoods(c, state);
  return mood && (ok as string[]).includes(mood) ? (mood as DialogueTone) : ok.includes("charm") ? "charm" : ok[0];
}

/**
 * The illustration for Free talk: the story chat's own picker (resolveConversationMoodIllustration),
 * fed with her latest mood and words, so the same bond and milestone rules decide which art shows.
 */
export function freeTalkIllustration(c: Companion, thread: FreeTalkMessage[]) {
  const messages: ChatMessage[] = thread.slice(-4).map((m) => ({
    id: m.id,
    role: m.role,
    text: m.text,
    innerThought: m.thought,
    tone: m.mood,
    timestamp: m.at,
  }));
  const lastMood = [...thread].reverse().find((m) => m.role === "companion" && m.mood)?.mood ?? null;
  return resolveConversationMoodIllustration(c, { messages, explicitTone: lastMood });
}
