// What the companion beside you talks of while you work (words in data/workTalk, shown by components/skills/WorkCompany.tsx).
// In order: what belongs to the undertaking in hand, the conversation you two are in the middle of, news, gossip and small
// talk from their table (each told once, wherever it is told), and now and then a word about the work itself. When
// everything has been said they simply work on beside you: nothing goes round again.
import { tableWords } from "../data/tables";
import type { TableReply } from "../data/tables/types";
import { workWords } from "../data/workTalk";
import type { GameState, IdleSkillId } from "../types/game";
import { withBond } from "./bond";
import { answerTalk, heardTalk, nextTableTalk, tableProgress } from "./gameTable";
import { undertakingAsides } from "./undertakings";
import { workDef } from "./workTogether";

export interface WorkTalkProgress {
  /** Asides and remarks said. */
  said?: string[];
  /** Conversations: your answer to each part so far. */
  threads?: Record<string, number[]>;
  /** When the last part of a conversation was answered. */
  threadAt?: number;
  /** Talks from their table told here today. */
  day?: { key: string; table: number };
}
export const WORK_TALK_TUNING = { threadRestMs: 25 * 60_000, tableADay: 4 };
const T = WORK_TALK_TUNING;
const dayKey = (now: number) => new Date(now).toDateString();

export interface WorkSay {
  key: string;
  kind: "aside" | "thread" | "table" | "remark";
  /** A conversation's name, once it has begun. */
  title?: string;
  line: string;
  replies: Pick<TableReply, "say" | "back">[];
}
export const workTalkProgress = (state: Pick<GameState, "workTalk">, id: string): WorkTalkProgress => state.workTalk?.[id] ?? {};

/** The next thing they would say; null when there is nothing new. */
export function nextWorkTalk(state: GameState, id: string, skill: IdleSkillId, now: number): WorkSay | null {
  const p = workTalkProgress(state, id);
  const said = p.said ?? [];
  const aside = undertakingAsides(state, id).find((a) => !said.includes(a.id));
  if (aside) return { key: aside.id, kind: "aside", line: aside.line, replies: aside.replies };
  const w = workWords(id);
  const thread = w?.threads.find((t) => (p.threads?.[t.id]?.length ?? 0) < t.parts.length);
  if (thread && now - (p.threadAt ?? 0) >= T.threadRestMs) {
    const answers = p.threads?.[thread.id] ?? [];
    const part = thread.parts[answers.length];
    return {
      key: `${thread.id}:${answers.length}`,
      kind: "thread",
      title: answers.length ? thread.title : undefined,
      line: typeof part.line === "string" ? part.line : part.line.say[answers[part.line.by] ?? 0],
      replies: part.replies,
    };
  }
  const remark = nextRemark(state, id, skill, now);
  // A word about the work between two longer talks.
  if (remark && said.length % 2 === 1) return remark;
  const words = tableWords(id);
  if (words && (p.day?.key === dayKey(now) ? p.day.table : 0) < T.tableADay) {
    const t = nextTableTalk(state, words, false, [], now);
    if (t && !(tableProgress(state, id).told ?? []).includes(t.id)) return { key: t.id, kind: "table", line: t.line, replies: t.replies };
  }
  return remark;
}
function nextRemark(state: GameState, id: string, skill: IdleSkillId, now: number): WorkSay | null {
  const w = workWords(id);
  if (!w) return null;
  const said = workTalkProgress(state, id).said ?? [];
  const hour = new Date(now).getHours();
  const mine = workDef(id)?.craft === skill ? w.own.map((line, i) => ({ key: `own:${i}`, line })) : [];
  const craft = w.crafts[skill];
  const list = [
    ...(hour >= 22 || hour < 5 ? w.late.map((line, i) => ({ key: `late:${i}`, line })) : hour < 10 ? w.early.map((line, i) => ({ key: `early:${i}`, line })) : []),
    ...mine,
    ...(craft ? [{ key: `craft:${skill}`, line: craft }] : []),
  ].filter((x) => !said.includes(x.key));
  return list[0] ? { ...list[0], kind: "remark", replies: [] } : null;
}
/** What they say when something rare turns up, or your craft goes up a level: the next of theirs in turn. */
export function workCheer(state: GameState, id: string, what: "find" | "level", n: number): string | undefined {
  const list = workWords(id)?.[what];
  return list?.length ? list[n % list.length] : undefined;
}

const put = (state: GameState, id: string, p: WorkTalkProgress): GameState => ({ ...state, workTalk: { ...(state.workTalk ?? {}), [id]: p } });
/** They said it (a remark, an aside or a table talk is not said again; a conversation waits for your answer). */
export function heardWorkTalk(state: GameState, id: string, say: WorkSay, now: number): GameState {
  if (say.kind === "thread") return state;
  const p = workTalkProgress(state, id);
  const next = put(state, id, {
    ...p,
    said: [...(p.said ?? []), say.key].slice(-240),
    ...(say.kind === "table" ? { day: { key: dayKey(now), table: (p.day?.key === dayKey(now) ? p.day.table : 0) + 1 } } : {}),
  });
  return say.kind === "table" ? heardTalk(next, id, say.key, now) : next;
}
/** You answered: a little bond, and a conversation moves on (its next part another time). */
export function answerWorkTalk(state: GameState, id: string, say: WorkSay, reply: number, now: number): GameState {
  if (say.kind === "table") return answerTalk(state, id, say.key, reply);
  const warm = (s: GameState): GameState => ({ ...s, companions: s.companions.map((c) => (c.id === id ? withBond(c, { affection: 1 }) : c)) });
  if (say.kind !== "thread") return warm(state);
  const p = workTalkProgress(state, id);
  const [threadId, part] = say.key.split(":");
  const answers = p.threads?.[threadId] ?? [];
  if (answers.length !== Number(part)) return state;
  return warm(put(state, id, { ...p, threads: { ...(p.threads ?? {}), [threadId]: [...answers, reply] }, threadAt: now }));
}
