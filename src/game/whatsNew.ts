// What's new, against this save (words in data/whatsNew.ts, window components/WhatsNewSheet.tsx): whether each addition
// is open to you yet, whether you have tried it, and where its button goes: for what you do with someone, straight to
// someone it can be done with, your Inner Circle first.
import { WHATS_NEW, type NewsId, type NewsItem } from "../data/whatsNew";
import { shortName } from "../data/domains";
import { friendOf } from "../data/tables/friends";
import { SKILL_DEFS } from "../data/skills/skillDefs";
import type { GameState, JumpTarget } from "../types/game";
import { LAWS, lawWritten } from "../data/cultivation/laws";
import { endingFlag } from "./consequences";
import { crews } from "./buildQueue";
import { lateTable, maidenRealm, paintedForTable, tableOpen } from "./gameTable";
import { innerCircle } from "./innerCircle";
import { REIGN_TALE_TUNING, reignTaleState, taleReady } from "./reignTales";
import { SPECIALITY_CRAFTS, SPECIALITY_RULES, specialityPending } from "./speciality";
import { skillLevel } from "./skillsEngine";
import { placeOpen, placeOpensWith } from "./storyUnlocks";
import { standingPlaces } from "./standingWork";
import { TIE_TUNING, tieReady } from "./ties";
import { undertakingList, undertakingOpen } from "./undertakings";
import { favourList, visitNew, visitOpen } from "./visits";
import { workDef } from "./workTogether";

export type NewsGo =
  | { kind: "jump"; label: string; tab: JumpTarget; sub?: string }
  | { kind: "visit" | "table" | "work"; label: string; id: string };

export interface NewsStatus {
  open: boolean;
  /** Shut: what opens it, when the tale does (else the item's own `needs`). */
  opens?: string;
  /** You have done this at least once. null: nothing to try, it works by itself, or the save does not say. */
  tried: boolean | null;
  /** How many wait for you there now. */
  waits?: number;
  go?: NewsGo;
}

/** The newest update's id: what the “new” dot is measured against (prefs `newsSeen`). */
export const NEWS_LATEST = WHATS_NEW[0].id;

/** Someone to go to, your Inner Circle first, then whoever is fondest of you. */
function someone(state: GameState, fits: (id: string) => boolean): string | undefined {
  const circle = innerCircle(state);
  return state.companions
    .filter((c) => fits(c.id))
    .sort((a, b) => Number(circle.includes(b.id)) - Number(circle.includes(a.id)) || b.affection - a.affection)[0]?.id;
}

function person(state: GameState, id: NewsId, now: number): { open: boolean; go?: NewsGo } | null {
  const name = (who: string) => shortName(state.companions.find((c) => c.id === who)?.name ?? "");
  const to = (kind: "visit" | "table" | "work", who: string | undefined, label: (n: string) => string) =>
    who ? { open: true, go: { kind, id: who, label: label(name(who)) } } : { open: false };
  switch (id) {
    case "visits":
      return to("visit", someone(state, (c) => visitNew(state, c, now) === "scene") ?? someone(state, (c) => visitOpen(state, c)), (n) => `Look in on ${n}`);
    case "beside":
      return to("work", someone(state, (c) => Boolean(workDef(c)) && Boolean(state.companions.find((x) => x.id === c)?.recruited)), (n) => `Work with ${n}`);
    case "pastimes":
      return to("table", someone(state, (c) => tableOpen(state, c) && !maidenRealm(c) && Boolean(friendOf(c))), (n) => `Time with ${n}`);
    case "seated":
    case "mien":
      return to("table", someone(state, (c) => tableOpen(state, c) && paintedForTable(c)), (n) => `Sit down with ${n}`);
    case "hands":
    case "rules":
      return to("table", someone(state, (c) => tableOpen(state, c) && Boolean(maidenRealm(c))) ?? someone(state, (c) => tableOpen(state, c)), (n) => `Sit down with ${n}`);
    case "table":
    case "plays":
      return to("table", someone(state, (c) => tableOpen(state, c) && Boolean(maidenRealm(c))), (n) => `Sit down with ${n}`);
    case "late":
      return to(
        "table",
        someone(state, (c) => tableOpen(state, c) && Boolean(maidenRealm(c)) && lateTable(state.companions.find((x) => x.id === c)!)),
        (n) => `Sit down with ${n}`
      );
    default:
      return null;
  }
}

/** What the save remembers of having done it. */
function tried(state: GameState, id: NewsId): boolean | null {
  const tables = Object.entries(state.tables ?? {});
  const played = (p: { won: number; lost: number; drawn: number }) => p.won + p.lost + p.drawn > 0;
  switch (id) {
    case "between":
      return Boolean(state.ties?.on.length || state.ties?.done.length);
    case "visits":
      return Object.values(state.visits ?? {}).some((v) => v.n > 0);
    case "favours":
      return Object.values(state.visits ?? {}).some((v) => v.favour || Object.keys(v.done ?? {}).length > 0);
    case "undertakings":
      return Object.keys(state.undertakings ?? {}).length > 0;
    case "beside":
      return Object.keys(state.workTalk ?? {}).length > 0;
    case "tales":
      return reignTaleState(state).done.length > 0 || Boolean(reignTaleState(state).now);
    case "pastimes":
      return tables.some(([, p]) => Boolean(p.pastime?.n));
    case "table":
      return tables.some(([who, p]) => Boolean(maidenRealm(who)) && played(p));
    case "late":
      return tables.some(([, p]) => Boolean(p.peeks?.length));
    case "racks":
      return Boolean(state.autoSmelt);
    case "shrine":
      return state.lifeSkills.standingOffer !== undefined;
    case "walk":
      return Boolean(state.walkMood);
    case "heart":
      return Object.keys(state.heartPath ?? {}).length > 0;
    case "orders":
      return Object.values(state.standingCraft ?? {}).some(Boolean);
    case "crews":
      return crews(state) > 1;
    case "speciality":
      return Object.keys(state.specialities ?? {}).length > 0;
    case "focus":
      return Object.keys(state.martial?.focus ?? {}).length > 0;
    case "beyond":
      return LAWS.some((l) => lawWritten(state, l.realm));
    default:
      return null;
  }
}

export function newsStatus(state: GameState, item: NewsItem, now: number): NewsStatus {
  const done = tried(state, item.id);
  const who = person(state, item.id, now);
  if (who) return { ...who, tried: done };
  const go: NewsGo | undefined = item.go && { kind: "jump", ...item.go };
  if (item.go && state.storyLed && !placeOpen(state, item.go.tab, item.go.sub)) {
    const at = placeOpensWith(state, item.go.tab, item.go.sub);
    return { open: false, opens: at ? `Chapter ${ROMAN[at.chapter] ?? at.chapter}` : undefined, tried: done };
  }
  let open = true;
  let waits: number | undefined;
  if (item.id === "undertakings") {
    open = state.companions.some((c) => undertakingOpen(state, c.id));
    waits = undertakingList(state, now).filter((x) => x.step.kind !== "done").length;
  } else if (item.id === "between") {
    open = state.storyChapterIndex + 1 >= TIE_TUNING.fromChapter;
    waits = tieReady(state, now).length;
  } else if (item.id === "standing") open = standingPlaces(state).length > 0;
  else if (item.id === "favours") waits = favourList(state).length;
  else if (item.id === "tales") {
    open = state.storyChapterIndex + 1 >= REIGN_TALE_TUNING.fromChapter;
    waits = taleReady(state, now) ? 1 : 0;
  } else if (item.id === "speciality") {
    open = SPECIALITY_CRAFTS.some((s) => skillLevel(state, s) >= SPECIALITY_RULES.levels.t1);
    // Straight to a craft whose choice waits.
    const craft = SPECIALITY_CRAFTS.find((s) => specialityPending(state, s));
    if (open && craft) return { open, tried: done, go: { kind: "jump", label: `Choose for ${SKILL_DEFS[craft].name}`, tab: "character", sub: `life:${craft}` } };
  } else if (item.id === "beyond") open = Boolean(endingFlag(state.storyFlags));
  return { open, tried: done, waits: waits || undefined, go: open ? go : undefined };
}

const ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
