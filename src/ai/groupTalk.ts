// Group Free talk: typing freely with two companions at once, apart from the story.
// Same rules as one-on-one Free talk (src/ai/freeTalk.ts): it reads each member's story with the
// player and how they get along, but never changes stats, the story or the chronicle. One Gemini
// call voices everyone; each answers (or doesn't) in their own voice and mood.

import type { Companion, DialogueTone, GameState } from "../types/game";
import { PAIR_ARCS } from "../data/companions";
import { REALMS } from "../data/gameData";
import {
  FREE_TALK_KEEP,
  FREE_TALK_WINDOW,
  FreeTalkError,
  MOOD_HINT,
  allowedMoods,
  clampMood,
  describeCompanion,
  plain,
  requestJson,
  romanceBoundary,
  storySoFar,
  type FreeTalkMessage,
} from "./freeTalk";

/** At most this many companions (owner, Dec 2026: a third voice never answered the others properly). */
export const GROUP_MAX = 2;

/** One thread per set of people, whatever order they were invited in. */
export const groupKey = (ids: string[]) => [...new Set(ids)].sort().join("+");

export interface GroupReply {
  lines: { speakerId: string; text: string; thought: string; mood: DialogueTone }[];
  suggestions: string[];
}

const nameOf = (members: Companion[], id?: string) => members.find((m) => m.id === id)?.name ?? "";

/** How the members stand with each other: liking, rivalry, a shared storyline. */
function between(members: Companion[], state: GameState): string {
  const out: string[] = [];
  for (let i = 0; i < members.length; i++)
    for (let j = i + 1; j < members.length; j++) {
      const a = members[i];
      const b = members[j];
      const feel = (x: Companion, y: Companion) =>
        x.likes?.includes(y.id) ? `${x.name} is fond of ${y.name}` : x.dislikes?.includes(y.id) ? `${x.name} can't stand ${y.name}` : "";
      const arc = PAIR_ARCS.find((p) => (p.a === a.id && p.b === b.id) || (p.a === b.id && p.b === a.id));
      const step = arc ? state.pairArcs?.[arc.id]?.step ?? 0 : 0;
      // The romance web between the women (interRomance): a crush or a quiet bond the story knows about.
      const web = (x: Companion, y: Companion) =>
        x.gender === "female" && y.gender === "female" && x.interRomance?.partnerId === y.id
          ? `${x.name} and ${y.name} share a bond of their own (${x.interRomance.status?.replace(/_/g, " ") ?? "tender"}): ${x.interRomance.note}`
          : "";
      const parts = [
        feel(a, b),
        feel(b, a),
        web(a, b) || web(b, a),
        arc && step > 0 ? `their story together, “${arc.title}” (${arc.kind}), is ${step >= arc.steps.length ? "resolved" : "under way"}` : "",
      ].filter(Boolean);
      out.push(`- ${a.name} and ${b.name}: ${parts.length ? parts.join("; ") : "no strong feelings either way"}.`);
    }
  return out.join("\n");
}

export function buildGroupTalkPrompt(
  members: Companion[],
  state: GameState,
  thread: FreeTalkMessage[],
  message: string,
  extra: { alignmentLabel: string }
): { systemInstruction: string; contents: string } {
  const realm = REALMS[state.realmIndex]?.name ?? "Mortal Body";
  const player = state.protagonist?.name || "Mo Xuanye";
  const people = members
    .map(
      (c) => `=== ${c.name} (speakerId "${c.id}") ===
${describeCompanion(c)}
${c.name} and ${player}:
${storySoFar(c, state)}
Romance: ${romanceBoundary(c, state)}
Moods ${c.name} may show: ${allowedMoods(c, state).map((m) => MOOD_HINT[m]).join("; ")}.`
    )
    .join("\n\n");
  const systemInstruction = `You voice several companions of ${player} in one relaxed, unscripted conversation: ${members.map((m) => m.name).join(", ")}.

THE WORLD
A xianxia world: Cloudpeak Sect above the Qingyun Border Market, the Nine Provinces, the Heavenly Script that casts some people as heroes and others as villains. ${player} is the Sovereign of Cloudpeak, a sect founder reborn in a weak body who sees fate threads. He is at ${realm}, on the ${extra.alignmentLabel} path. Day ${state.day} of his new life.

THE PEOPLE
${people}

BETWEEN THEM
${between(members, state)}

THIS CONVERSATION
A quiet moment together between the events of the story. He types freely; they answer as themselves and talk to each other too (teasing, agreeing, rivalry, jealousy where it fits who they are).
- The first line answers exactly what he just said. Every line after it replies to the line right before it (agreeing, teasing, needling, finishing a thought), so it reads as one conversation, not separate answers to him. Carry on from the conversation so far: no fresh greetings, no summing up, no one repeating a point just made.
- Reply with 1 to ${members.length + 1} lines. Not everyone has to speak every time; whoever has something to say speaks. Each line is 1 to 3 sentences of vivid spoken dialogue; short actions in *asterisks* are welcome. No emoji.
- Each person keeps to their own romance limits above. The women are loyal to him; no new romance between the companions, except a bond of their own named under BETWEEN THEM, which they may show in looks, teasing and small touches. The sworn brothers stay brothers.
- Do not invent big events (battles, deaths, betrayals, confessions that change the story, a personal quest resolving). If he asks about the future, stay in character and uncertain.
- Never mention games, stats, numbers, quests or being an AI.
- House style: British spelling (colour, honour), curly quotes “ ” ‘ ’, no em dashes.
- For each line give the speakerId, the text, a one-sentence unspoken thought, and its mood (from that person's list). Also give three short things he might say next (under 12 words each, his voice).`;

  const history = thread
    .slice(-FREE_TALK_WINDOW)
    .map((m) => `${m.role === "user" ? player : nameOf(members, m.speakerId) || "Someone"}: ${plain(m.text)}`)
    .join("\n");
  const contents = `${history ? `The conversation so far:\n${history}\n\n` : ""}${player} says: “${message.trim()}”`;
  return { systemInstruction, contents };
}

const GROUP_SCHEMA = {
  type: "OBJECT",
  properties: {
    lines: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          speakerId: { type: "STRING" },
          text: { type: "STRING" },
          thought: { type: "STRING" },
          mood: { type: "STRING" },
        },
        required: ["speakerId", "text"],
      },
    },
    suggestions: { type: "ARRAY", items: { type: "STRING" } },
  },
  required: ["lines", "suggestions"],
} as const;

/** Reads Gemini's group answer: only real members speak, each mood within what the story allows. */
export function parseGroupReply(raw: string, members: Companion[], state: GameState): GroupReply {
  let data: { lines?: unknown; suggestions?: unknown } = {};
  try {
    data = JSON.parse(raw.trim().replace(/^```(?:json)?\s*|\s*```$/g, ""));
  } catch {
    data = {};
  }
  const byId = new Map(members.map((m) => [m.id, m]));
  const byName = new Map(members.map((m) => [m.name.toLowerCase(), m]));
  const lines = (Array.isArray(data.lines) ? data.lines : [])
    .map((l: { speakerId?: string; text?: string; thought?: string; mood?: string }) => {
      const who = byId.get(String(l.speakerId ?? "")) ?? byName.get(String(l.speakerId ?? "").toLowerCase());
      const text = typeof l.text === "string" ? l.text.trim() : "";
      if (!who || !text) return null;
      return { speakerId: who.id, text, thought: typeof l.thought === "string" ? l.thought.trim() : "", mood: clampMood(who, state, l.mood) };
    })
    .filter(Boolean)
    .slice(0, members.length + 1) as GroupReply["lines"];
  if (!lines.length) throw new FreeTalkError("empty", "They glance at one another and say nothing. Try saying it another way.");
  const suggestions = Array.isArray(data.suggestions)
    ? (data.suggestions as unknown[]).filter((s): s is string => typeof s === "string" && Boolean(s.trim())).slice(0, 3)
    : [];
  return { lines, suggestions };
}

export async function requestGroupTalk(
  prompt: { systemInstruction: string; contents: string },
  members: Companion[],
  state: GameState
): Promise<GroupReply> {
  return parseGroupReply(await requestJson(prompt, GROUP_SCHEMA), members, state);
}

/** Adds lines to a group thread (and nothing else in the game). */
export function addGroupTalk(state: GameState, key: string, msgs: FreeTalkMessage[]): GameState {
  const thread = [...(state.groupTalk?.[key] ?? []), ...msgs].slice(-FREE_TALK_KEEP);
  return { ...state, groupTalk: { ...(state.groupTalk ?? {}), [key]: thread } };
}
