import React, { useEffect, useMemo, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { artFor, faceFor, thumbFor } from "../../data/artRegistry";
import { COMPANION_ART_SETS } from "../../data/companionIllustrations";
import { shortName } from "../../data/domains";
import { pastimeOf } from "../../data/tables/pastimes";
import { tableWords, type TableAsk, type TableGame, type TableReply, type TableTalk, type TableWish } from "../../data/tables";
import { markArtSeen } from "../../game/artSeen";
import {
  answerCheckIn,
  answerTalk,
  askAtTable,
  checkInDue,
  checkInLine,
  checkInMoods,
  chooseDress,
  dressChoices,
  finishPastime,
  finishRound,
  grantWish,
  hearWish,
  heardTalk,
  isLate,
  lateTable,
  maidenRealm,
  nextTableTalk,
  nextClaim,
  nextTheirQuestion,
  nextWish,
  openWish,
  pastimeLine,
  pastimeTalk,
  peekCards,
  peekHints,
  roundLine,
  satDown,
  seatAtTable,
  seatMien,
  tableAsks,
  tableGames,
  tableGreeting,
  tableProgress,
  tableSeat,
  tableSkill,
  tookPeek,
  wishCost,
  wishGives,
  type RoundEnd,
  type TableDress,
  type TableSeat,
} from "../../game/gameTable";
import { PASTIME, pastimeEnd, pastimeParams } from "../../game/pastimes";
import { personalize } from "../../game/playerName";
import type { Companion, GameState } from "../../types/game";
import { seasonNow } from "../../game/seasons";
import { formatNum } from "../../utils/formatNum";
import { sound } from "../../utils/sound";
import { claimEscape } from "../../utils/windowNav";
import { ArtView } from "../ArtView";
import { nightLook } from "../companions/maidenLook";
import { useLacquer } from "../companions/lacquer";
import { haptic } from "../minigames/haptics";
import { MinigameHost } from "../minigames/MinigameHost";
import type { MinigameParams, MinigameResult } from "../minigames/types";
import { InkIcon, cx, useSceneLayer } from "../ui";
import { LOUD_CUES } from "../../game/tableGames/cues";
import { RULES_FIRST } from "../../data/tables/rules";
import { playLines, type TableClaim } from "../../data/tables/plays";
import { LEAST_PAD, SeatedFigure, TABLE_GLIDE } from "./SeatedFigure";
import { TableFigure, type FigureAct } from "./TableFigure";
import { Stone, tableArt } from "./games/art";
import { CraneGame } from "./games/CraneGame";
import { DuetGame, type DuetVoice } from "./games/DuetGame";
import { DraughtsGame } from "./games/DraughtsGame";
import { FourGame } from "./games/FourGame";
import { RulesSheet } from "./games/RulesSheet";
import { PitchGame } from "./games/PitchGame";
import { ShogiGame } from "./games/ShogiGame";
import { TilesGame } from "./games/TilesGame";
import type { Beat, TableGameProps } from "./games/types";
import "./table.css";

const GAMES: Record<TableGame, React.FC<TableGameProps & { faces: [string, string]; back?: string }>> = {
  tiles: TilesGame,
  four: FourGame,
  draughts: DraughtsGame,
  shogi: ShogiGame,
  crane: CraneGame,
  pitch: PitchGame,
};

const glideTable = (el: HTMLElement, from: number) => el.animate([{ transform: `translate3d(0, ${from}px, 0)` }, { transform: "none" }], TABLE_GLIDE);

/** The games whose rules you have had open (on this phone). */
const RULES_KEY = "dao:table-rules";
const rulesRead = (): string[] => {
  try {
    return (localStorage.getItem(RULES_KEY) ?? "").split(",").filter(Boolean);
  } catch {
    return [];
  }
};

type Phase = "seat" | "play" | "after";
interface Round {
  /** Something done side by side has no winner. */
  end: RoundEnd | "together";
  title?: string;
  line: string;
  pays: string;
}
/** What the panel under them shows once a round is over. */
type After = { kind: "prize" } | { kind: "asks" } | { kind: "dress"; list: TableDress[] } | { kind: "peek"; cards: { key: string; url: string }[]; hints: string[]; open: number | null } | { kind: "question"; talk: TableTalk } | { kind: "claim"; claim: TableClaim; card: { key: string; url: string } | null; paid?: boolean } | { kind: "wish"; wish: TableWish } | { kind: "rest" };

/** What each of the musicians plays beside your guqin. */
const VOICES: Record<string, DuetVoice> = { liuqing: "flute", shuyao: "bells" };

/** How long a remark stays before another may take its place. */
const readMs = (text: string) => 1600 + text.split(/\s+/).length * 230;
/** Moves of yours between two things they tell you. */
const TALK_EVERY = 4;
/** You have been thinking this long: she has advice, or a plan she cannot keep to herself. */
const MUSE_MS = 13000;

/**
 * The game table (game/gameTable.ts, words in data/tables): a companion sits across from you in a portrait of theirs
 * cut free of its page, and talks while you play. They ask how you are, tell you things between moves (answer, or
 * play on: nothing waits for you), and they remark on the very move just made (data/tables/plays). After a round the
 * winner is owed: your win late at night may be paid with a peek at one of her own pictures, only if you want it; when a
 * realm maiden wins she asks you something, or takes a prize of her own.
 */
export const TableScene: React.FC<{
  game: GameState;
  companion: Companion;
  act: (fn: (prev: GameState) => GameState) => void;
  onClose: () => void;
}> = ({ game, companion: c, act, onClose }) => {
  const words = tableWords(c.id)!;
  const { sceneClass, leave } = useSceneLayer(onClose);
  // A minigame of theirs over the table takes Escape first (its own ✕ does the same).
  const cancel = useRef<(() => void) | null>(null);
  useEffect(() => claimEscape(60, () => (cancel.current ?? leave)(), true), [leave]);
  const realm = maidenRealm(c.id);
  const look = useMemo(() => nightLook(c.id), [c.id]);
  useLacquer(c.id);
  const name = shortName(c.name);
  const her = c.gender === "female";
  const canLate = lateTable(c);
  const [late, setLate] = useState(() => canLate && isLate(Date.now()));
  const [phase, setPhase] = useState<Phase>("seat");
  const [which, setWhich] = useState<TableGame | null>(null);
  /** Their own pastime, going on: a duet at this table, or one of the minigames with them beside you. */
  const pastime = pastimeOf(c.id);
  const [doing, setDoing] = useState<{ n: number; start: string; mid: string[]; params: MinigameParams } | null>(null);
  const duet = Boolean(doing && pastime && PASTIME[pastime.kind].game === "duet");
  const playing = phase === "play" || duet;
  const [n, setN] = useState(0);
  const [round, setRound] = useState<Round | null>(null);
  const [after, setAfter] = useState<After>({ kind: "rest" });
  const [greeting] = useState(() => tableGreeting(game, words, canLate && isLate(Date.now()), Date.now()));
  const [say, setSay] = useState<{ text: string; n: number }>(() => ({ text: greeting.line, n: 0 }));
  const [talk, setTalk] = useState<TableTalk | null>(null);
  const [due, setDue] = useState(() => checkInDue(game, c.id, Date.now()));
  const [askLine] = useState(() => checkInLine(game, words));
  const [gesture, setGesture] = useState<{ kind: FigureAct; n: number } | null>(null);
  const [mood, setMood] = useState<{ glyph: string; n: number } | null>(null);
  const [full, setFull] = useState<string | null>(null);
  const [seat] = useState(() => tableSeat(game, c.id));
  const [dress, setDress] = useState<TableSeat>(() => seatAtTable(game, c, Date.now(), seat, late));
  /** How she takes the end of a round, for as long as she speaks of it. */
  const [mien, setMien] = useState<{ id: string; url: string } | null>(null);
  useEffect(() => {
    if (!mien) return;
    const t = window.setTimeout(() => setMien(null), 14_000);
    return () => window.clearTimeout(t);
  }, [mien]);
  const games = tableGames(words);
  const p = tableProgress(game, c.id);
  const live = useRef({ game, talk, late });
  live.current = { game, talk, late };
  const holdUntil = useRef(0);
  const spokeAt = useRef(0);
  const beats = useRef({ moves: 0, quip: 0, told: [] as string[], cues: {} as Record<string, number> });
  const muse = useRef(0);
  useEffect(() => () => window.clearTimeout(muse.current), []);
  const used = useRef<Record<string, number>>({});

  // They have said what they remembered: next time it is something else.
  useEffect(() => {
    act((prev) => satDown(prev, c.id));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const speak = (text: string, g?: FigureAct, glyph?: string) => {
    const at = Date.now();
    spokeAt.current = at;
    setMien(null);
    holdUntil.current = at + readMs(text);
    setSay({ text, n: at });
    if (g) setGesture({ kind: g, n: at });
    if (glyph) setMood({ glyph, n: at });
  };
  /** The next line of a list, in turn, starting somewhere new each day. */
  const line = (key: string, list: readonly string[] | undefined): string | undefined => {
    if (!list?.length) return undefined;
    const at = used.current[key] ?? Math.floor(Math.random() * list.length);
    used.current[key] = at + 1;
    return list[at % list.length];
  };

  /** The hour named beside the sun or the moon for a moment, each time it is changed. */
  const [hour, setHour] = useState(0);
  const sitLate = (v: boolean) => {
    if (v === late) return;
    haptic.turn();
    setLate(v);
    setHour((n) => n + 1);
    setDress(seatAtTable(game, c, Date.now(), seat, v));
    const l = line(v ? "night" : "day", v ? words.greet.night : words.greet.day);
    if (l) speak(l, "lean", v ? "♥" : undefined);
  };

  /** How to play, open over the game: it waits, and so does whoever sits across. */
  const [rules, setRules] = useState<TableGame | null>(null);
  const openRules = (id: TableGame) => {
    window.clearTimeout(muse.current);
    try {
      localStorage.setItem(RULES_KEY, [...new Set([...rulesRead(), id])].join(","));
    } catch {
      /* they open again next time */
    }
    setRules(id);
  };

  const play = (id: TableGame) => {
    setWhich(id);
    setRound(null);
    setTalk(null);
    setN((x) => x + 1);
    setPhase("play");
    // A dress you chose, or simply a new sitting's: never changed in the middle of a round.
    const sits = seatAtTable(game, c, Date.now(), seat, late);
    setDress(sits);
    // How it may end is ready before it does.
    for (const m of ["pleased", "beaten"] as const) {
      const ready = seatMien(sits.seated, m);
      if (ready) new Image().src = ready.url;
    }
    beats.current = { moves: 0, quip: 0, told: beats.current.told, cues: {} };
    if (RULES_FIRST.includes(id) && !rulesRead().includes(id)) openRules(id);
    else ponderAloud(id);
    speak(words.pick[id] ?? "", words.love?.includes(id) ? "proud" : words.poor === id ? "sulk" : "nod");
  };

  /** What you do together instead of a game against each other. */
  const together = () => {
    if (!pastime) return;
    const start = line("p/start", pastime.start) ?? "";
    const turn = Math.floor(Math.random() * pastime.mid.length);
    setTalk(null);
    setWhich(null);
    setRound(null);
    setDoing({ n: (doing?.n ?? 0) + 1, start, mid: pastime.mid.map((_, i) => pastime.mid[(i + turn) % pastime.mid.length]), params: pastimeParams(pastime.kind) });
    speak(start, "lean");
  };
  const pastimeWords = (r: { success: boolean; quality: number }) => {
    const end = pastimeEnd(r.success, r.quality);
    return { end, line: line(`p/${end}`, pastime![end]) ?? "", pays: pastimeLine(live.current.game, c.id, end, Date.now()) };
  };
  const pastimeDone = (r: { success: boolean; quality: number }, said: string, pays: string, detail: string) => {
    const now = Date.now();
    const end = pastimeEnd(r.success, r.quality);
    act((prev) => finishPastime(prev, c.id, end, r.quality, now));
    setDoing(null);
    setRound({ end: "together", title: end === "splendid" ? "Splendid" : end === "fair" ? "Well enough" : "Next time", line: detail, pays });
    setPhase("after");
    speak(said, end === "splendid" ? "laugh" : end === "fair" ? "nod" : "sulk", end === "poor" ? "…" : "♥");
    // Something they tell you while things are put away, once you have read how it went.
    const t = pastimeTalk(live.current.game, words, live.current.late, now);
    if (!t) return setAfter({ kind: "rest" });
    act((prev) => heardTalk(prev, c.id, t.id, now));
    setAfter({ kind: "question", talk: t });
  };
  /** The minigame was closed: finished, or left halfway. */
  const minigameDone = (r: MinigameResult) => {
    const w = ended.current;
    ended.current = null;
    if (!w) {
      setDoing(null);
      speak(line("think", words.quips.think) ?? "", "nod");
      return;
    }
    pastimeDone(r, w.line, w.pays, r.detail);
  };
  const ended = useRef<{ line: string; pays: string; r: MinigameResult } | null>(null);

  /** What she says about something in this game, each line once a round. */
  const remark = (id: TableGame, cue: string): string | undefined => {
    const list = playLines(c.id, id, cue);
    const said = beats.current.cues[cue] ?? 0;
    if (!list || said >= list.length) return undefined;
    beats.current.cues[cue] = said + 1;
    return line(`${id}/${cue}`, list);
  };
  /** You take your time: she thinks aloud about the game (true advice, or a scheme). */
  const ponderAloud = (id: TableGame) => {
    window.clearTimeout(muse.current);
    muse.current = window.setTimeout(() => {
      // The vase has only been moved once somebody has thrown.
      if (live.current.talk || Date.now() < holdUntil.current || (id === "pitch" && !beats.current.moves)) return;
      const l = remark(id, "plan");
      if (l) speak(l, "lean", "…");
    }, MUSE_MS);
  };

  /** Something happened on the board. */
  const onBeat = (beat: Beat, lead: number, cue?: string) => {
    sound.stone(beat === "yours");
    const b = beats.current;
    b.moves++;
    const now = Date.now();
    window.clearTimeout(muse.current);
    if (cue === "end") return;
    ponderAloud(which!);
    if (beat === "yours") setMood({ glyph: "！", n: now });
    if (beat === "hers") setMood({ glyph: "♪", n: now });
    if (live.current.talk) {
      // They have waited long enough for an answer; the game goes on.
      if (b.moves - b.quip > 7) setTalk(null);
      else return;
    }
    // A great move cuts in once her last words have been up a moment; a common one waits its turn.
    const loud = Boolean(cue && LOUD_CUES.has(cue));
    if (now < holdUntil.current && !(loud && now - spokeAt.current > 1500)) {
      if (beat === "yours") setGesture({ kind: "sulk", n: now });
      if (beat === "hers") setGesture({ kind: "laugh", n: now });
      return;
    }
    const mine = !cue?.endsWith("Hers");
    if (cue && (loud || Math.random() < 0.75)) {
      const l = remark(which!, cue);
      if (l) {
        const scared = mine && !["slip", "near", "low", "miss", "stir"].includes(cue);
        speak(l, scared ? "sulk" : mine ? "laugh" : cue === "missHers" ? "sulk" : "proud");
        return;
      }
    }
    if (b.moves - b.quip >= TALK_EVERY * 2 - 1 || (b.quip === 0 && b.moves >= 4)) {
      const t = nextTableTalk(live.current.game, words, live.current.late, b.told);
      if (t) {
        b.told.push(t.id);
        b.quip = b.moves;
        setTalk(t);
        act((prev) => heardTalk(prev, c.id, t.id, now));
        speak(t.line, "lean", "…");
        haptic.knock();
        return;
      }
    }
    const q = words.quips;
    const roll = Math.random();
    if (beat === "yours") speak(line("yours", q.yours)!, "sulk");
    else if (beat === "hers") speak(line("hers", q.hers)!, "laugh");
    else if (live.current.late && q.night && roll < 0.3) speak(line("qnight", q.night)!, "lean", "♥");
    else if (lead > 0 && roll < 0.5) speak(line("behind", q.behind)!, "sulk");
    else if (lead < 0 && roll < 0.5) speak(line("ahead", q.ahead)!, "proud");
    else if (roll < 0.7) speak(line("think", q.think)!, "nod");
  };

  // A long story on a small phone: the whole of it first, the answers behind one tap (they cut its last lines off).
  const bubble = useRef<HTMLDivElement>(null);
  const across = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLDivElement>(null);
  /** How far a seated maiden's hands hang onto the wood: what lies on it starts below them. */
  const [hang, setHang] = useState(LEAST_PAD);
  // The table grows and shrinks with what lies on it: its edge, and she with it, glide there; the things on it stay put.
  const tall = useRef(0);
  useLayoutEffect(() => {
    const el = table.current;
    if (!el) return;
    const d = el.offsetHeight - tall.current;
    const first = !tall.current;
    tall.current = el.offsetHeight;
    if (first || Math.abs(d) < 6 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    glideTable(el, d);
    glideTable(el.lastElementChild as HTMLElement, -d);
  });
  const [read, setRead] = useState(false);
  useLayoutEffect(() => {
    const el = bubble.current;
    setRead(Boolean(talk && el && el.scrollHeight > el.clientHeight + 4));
  }, [talk]);

  const reply = (t: TableTalk, i: number) => {
    const r: TableReply = t.replies[i];
    haptic.select();
    act((prev) => answerTalk(prev, c.id, t.id, i));
    setTalk(null);
    beats.current.quip = beats.current.moves;
    speak(r.back, i === 1 ? "laugh" : "nod", i === 1 ? "♪" : "♥");
  };
  const again = () => (round?.end === "together" ? together() : play(which!));

  /** Her prize, paid. Late at night she also hands you what she turned up. */
  const pay = (a: Extract<After, { kind: "claim" }>) => {
    haptic.select();
    if (a.card) {
      const { key, url } = a.card;
      act((prev) => tookPeek(prev, c.id, key));
      markArtSeen(url);
      haptic.rare();
      setAfter({ ...a, paid: true });
      setFull(url);
    } else {
      speak(a.claim.back, "laugh", "♥");
      setAfter({ kind: "rest" });
    }
  };

  const onEnd = (r: { end: RoundEnd; good: boolean; score?: number; line: string }) => {
    if (!which) return;
    const now = Date.now();
    const pays = roundLine(live.current.game, c.id, r.end, now);
    const next = finishRound(live.current.game, c.id, which, r.end, now, r.score);
    act((prev) => finishRound(prev, c.id, which, r.end, now, r.score));
    if (r.end === "won") sound.pluck();
    window.clearTimeout(muse.current);
    setTalk(null);
    if (late && !dress.seated) setDress(seatAtTable(live.current.game, c, now, seat, true, r.end === "won"));
    setRound({ end: r.end, line: r.line, pays });
    setPhase("after");
    speak(line(r.end, r.end === "won" ? words.lost : r.end === "lost" ? words.won : words.draw) ?? "", r.end === "won" ? "sulk" : r.end === "lost" ? "proud" : "laugh", r.end === "won" ? "♥" : "♪");
    setMien((r.end !== "drawn" && seatMien(dress.seated, r.end === "won" ? "beaten" : "pleased")) || null);
    if (r.end === "won") {
      const more = (her && !late && words.dress && dressChoices(next, c).length > 1) || (late && words.peek && peekCards(next, c).length === 3);
      setAfter({ kind: more ? "prize" : "asks" });
    }
    else if (r.end === "lost") {
      const claim = nextClaim(next, c.id, late);
      const q = claim ? undefined : nextTheirQuestion(next, words, late);
      const card = claim && late ? peekCards(next, c)[0] ?? null : null;
      if (claim) window.setTimeout(() => haptic.turn(), 900);
      setAfter(claim ? { kind: "claim", claim, card } : q ? { kind: "question", talk: q } : { kind: "rest" });
    } else setAfter({ kind: "rest" });
  };

  /** A prize taken: a wish may slip out behind it. */
  const settle = () => {
    const w = nextWish(live.current.game, words);
    if (w && round?.end === "won") {
      act((prev) => hearWish(prev, c.id, w.id));
      setAfter({ kind: "wish", wish: w });
      speak(w.text, "lean", "願");
    } else setAfter({ kind: "rest" });
  };

  const give = (w: TableWish) => {
    if (!grantWish(game, c.id, w.id)) return;
    act((prev) => grantWish(prev, c.id, w.id) ?? prev);
    haptic.fanfare();
    sound.pluck();
    speak(w.granted, "lean", "♥");
    setAfter({ kind: "rest" });
    setPhase((x) => (x === "seat" ? x : "after"));
  };

  const asks = after.kind === "asks" || after.kind === "prize" ? tableAsks(game, words, late) : [];
  const dresses = useMemo(() => (after.kind === "prize" && her && !late && words.dress ? dressChoices(game, c) : []), [after.kind]); // eslint-disable-line react-hooks/exhaustive-deps
  const cards = useMemo(() => (after.kind === "prize" && late && words.peek ? peekCards(game, c) : []), [after.kind]); // eslint-disable-line react-hooks/exhaustive-deps
  const wish = openWish(game, words);
  /** Something they want slips out before the next round. */
  const waits = after.kind === "rest" && round?.end === "won" && Boolean(nextWish(game, words));
  const Game = which ? GAMES[which] : null;
  // Her hall's own painting (the one of its rooms nobody is painted in); anyone else sits with you in the Abode.
  const back = realm ? artFor("realmhall", `${realm}_hall`, "mid") : artFor("seasons", seasonNow().season, "mid");
  const cut = dress.slot ? `${c.id}_${dress.slot}` : undefined;
  const faces = useMemo<[string, string]>(() => [artFor("figures/hero", "ready", "tile") ?? c.portraitUrl, (COMPANION_ART_SETS[c.id] ?? [c.portraitUrl])[0]], [c.id, c.portraitUrl]);

  const wishRow = (w: TableWish) => {
    const cost = wishCost(game, words, w.id);
    const can = game.stones >= cost;
    return (
      <button type="button" disabled={!can} onClick={() => give(w)} className="tb-row tb-row-gold pressable disabled:opacity-75">
        <span aria-hidden className="tb-seal">願</span>
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-bold leading-tight text-white">{w.gift}</span>
          <span className="mt-0.5 block text-[11.5px] font-semibold text-white/75">{wishGives(c)}</span>
        </span>
        <span className={cx("shrink-0 text-[13px] font-bold tabular-nums", can ? "text-[#f2c152]" : "text-[#ff9d8a]")}><InkIcon name="stones" size={14} className="mr-1 inline-block align-[-2px]" />{formatNum(cost)}</span>
      </button>
    );
  };

  const mini = doing && pastime && !duet ? PASTIME[pastime.kind].game : null;
  cancel.current = mini ? () => minigameDone(ended.current?.r ?? { success: false, quality: 0, detail: "" }) : null;
  // In a picture painted for this table her hands lie at its edge, so she sits as she plays: to the left, her words beside her.
  const aside = playing || Boolean(dress.seated);
  return createPortal(
    <>
    <div role="dialog" aria-modal="true" aria-label={`The game table with ${c.name}`} className={cx("tb-scene book-ink cs-dark fixed inset-0 z-[56] flex flex-col overflow-clip", late && "tb-late", dress.seated && "tb-oil", sceneClass)} style={look.style}>
      <div aria-hidden className="tb-backdrop absolute inset-x-0 top-0">
        {back && <img key={back} src={back} alt="" decoding="async" className="h-full w-full object-cover" />}
        <span className="tb-veil absolute inset-0" />
      </div>
      {late && (
        <div aria-hidden data-ambient="" className="pointer-events-none absolute inset-0">
          {[12, 30, 52, 71, 88].map((x, i) => (
            <i key={x} className="tb-mote absolute" style={{ left: `${x}%`, bottom: "52%", animationDelay: `${-i * 1.9}s`, animationDuration: `${8 + (i % 3) * 2}s` }} />
          ))}
        </div>
      )}

      <header className="relative z-[4] flex items-center gap-2 px-3" style={{ paddingTop: "calc(env(safe-area-inset-top) + 8px)" }}>
        {phase === "seat" && !duet && canLate && words.greet.night ? (
          <button type="button" data-haptic="none" aria-label={late ? "By day" : "Late night"} onClick={() => sitLate(!late)} className="pressable relative grid h-10 w-10 shrink-0 place-items-center rounded-full round-lacquer">
            <DayNight key={String(late)} night={late} />
            {hour > 0 && (
              <span key={hour} aria-hidden className="tb-hour">
                {late ? "Late night" : "By day"}
              </span>
            )}
          </button>
        ) : phase === "seat" && !duet ? (
          <span className="h-10 w-10 shrink-0" />
        ) : (
          <button type="button" aria-label="Back to the table" onClick={() => { window.clearTimeout(muse.current); setDoing(null); setPhase("seat"); setTalk(null); setWhich(null); setRound(null); }} className="pressable grid h-10 w-10 shrink-0 place-items-center rounded-full round-lacquer">
            <InkIcon name="back" size={17} />
          </button>
        )}
        {phase === "play" && <span className="h-10 w-10 shrink-0" />}
        <div className="min-w-0 flex-1 text-center">
          <h1 className="truncate font-heading text-[18px] leading-tight text-white">{duet || round?.end === "together" ? pastime?.title : phase === "seat" ? name : games.find((g) => g.id === which)?.name}</h1>
          {duet || round?.end === "together" ? (
            <p className="truncate text-[11.5px] font-semibold text-white/75">{pastime?.place}</p>
          ) : p.won + p.lost > 0 && (
            <p className="text-[11.5px] font-semibold tabular-nums text-white/75">
              You {p.won} · {name} {p.lost}
            </p>
          )}
        </div>
        {phase === "play" && which && (
          <button type="button" data-haptic="none" onClick={() => openRules(which)} aria-label="How to play" className="pressable grid h-10 w-10 shrink-0 place-items-center rounded-full font-heading text-[20px] leading-none round-lacquer">
            ?
          </button>
        )}
        <button type="button" onClick={leave} aria-label="Leave the table" className="pressable grid h-10 w-10 shrink-0 place-items-center rounded-full round-lacquer">
          <InkIcon name="close" size={17} />
        </button>
      </header>

      {/* Across the table: them, and what they say. */}
      <div ref={across} className={cx("tb-across relative min-h-0 flex-1", playing && "tb-across-play")}>
        {!dress.seated && <TableFigure key={playing ? "play" : "seat"} url={dress.url} cut={cut} alt={c.name} act={gesture} at={playing ? 0.23 : 0.5} className="tb-in absolute inset-0" />}
        {mood && (
          <span key={mood.n} aria-hidden className="tb-emote absolute z-[4] font-heading" style={{ left: aside ? "42%" : "66%", top: aside ? "7%" : "10%" }}>
            {mood.glyph}
          </span>
        )}
        <div className={cx("tb-words absolute z-[4] flex flex-col gap-1.5", aside ? "tb-words-side" : "tb-words-foot", aside && (say.text?.length ?? 0) > 140 && "tb-words-long")}>
          {say.text && (
            <div key={say.n} ref={bubble} className={cx("tb-bubble", aside && "tb-bubble-side")} aria-live="polite">
              <Said text={say.text} />
            </div>
          )}
          {talk && read && (
            <button type="button" data-haptic="none" onClick={() => setRead(false)} className="answer answer-night tb-answer pressable shrink-0">
              Answer
            </button>
          )}
          {talk && !read && (
            <div className="flex shrink-0 flex-col items-end gap-1.5">
              {talk.replies.map((r, i) => (
                <button key={i} type="button" data-haptic="none" onClick={() => reply(talk, i)} className="answer answer-night tb-answer pressable" style={{ animationDelay: `${0.5 + i * 0.12}s` }}>
                  {personalize(r.say)}
                </button>
              ))}
            </div>
          )}
          </div>
      </div>

      {/* The table. */}
      <div ref={table} className={cx("tb-table relative z-[3] shrink-0", playing && "tb-table-play", phase === "play" && which === "shogi" && "tb-table-shogi")}>
        <span aria-hidden className="tb-edge absolute inset-x-0 top-0" />
        {dress.seated && <SeatedFigure key={dress.seated} id={dress.seated} url={dress.url} mien={mien} alt={c.name} act={gesture} room={across} pad={playing ? 0 : hang} onPad={setHang} />}
        <div className="relative mx-auto h-full w-full max-w-[460px] px-3 pb-[calc(var(--safe-bottom)+12px)] pt-5" style={dress.seated && !playing ? { paddingTop: hang } : undefined}>
          {phase === "play" && Game && (
            <Game key={n} skill={tableSkill(game, words, which!)} companionId={c.id} name={name} best={p.best?.[which!]} faces={faces} back={back} paused={rules !== null} onBeat={onBeat} onEnd={onEnd} />
          )}

          {duet && doing && pastime && (
            <DuetGame
              key={doing.n}
              name={name}
              voice={VOICES[c.id] ?? "qin"}
              tune={(p.pastime?.n ?? 0) + doing.n - 1}
              onBeat={(what, k) => {
                const now = Date.now();
                if (what === "slip") setGesture({ kind: "laugh", n: now });
                else setMood({ glyph: "♪", n: now });
                // A line between phrases, once they have had time to be read.
                if (what !== "yours" && now > holdUntil.current && doing.mid.length) speak(doing.mid[(k + beats.current.moves++) % doing.mid.length], what === "slip" ? "laugh" : "nod");
              }}
              onDone={(quality, detail) => {
                const w = pastimeWords({ success: quality > 0.36, quality });
                pastimeDone({ success: quality > 0.36, quality }, w.line, w.pays, detail);
              }}
            />
          )}

          {phase === "seat" && !duet && (
            <div className="tb-in space-y-3">
              {due && (
                <div>
                  <p className="mb-2 px-1 text-[13.5px] italic leading-snug text-white/90"><Said text={askLine} /></p>
                  <div className="grid grid-cols-2 gap-2">
                    {checkInMoods(words).map((m) => (
                      <button
                        key={m.mood}
                        type="button"
                        data-haptic="none"
                        onClick={() => {
                          haptic.select();
                          setDue(false);
                          act((prev) => answerCheckIn(prev, c.id, m.mood, Date.now()));
                          speak(words.checkIn.moods[m.mood]!.back, m.mood === "good" ? "laugh" : "lean", "♥");
                        }}
                        className="answer answer-night tb-answer tb-ask pressable"
                      >
                        {personalize(m.say)}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              {wish && wishRow(wish)}
              <div className={cx("tb-games grid gap-2", due && "tb-games-wait", games.length > 2 ? "grid-cols-3" : games.length > 1 ? "grid-cols-2" : "grid-cols-1")}>
                {pastime && (
                  <button type="button" onClick={together} className="tb-game tb-pastime pressable">
                    <span aria-hidden className="tb-pastime-seal font-heading">{PASTIME[pastime.kind].glyph}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#f2c152]">Together</span>
                      <span className="mt-0.5 block font-heading text-[16px] leading-tight text-white">{pastime.title}</span>
                      <span className="mt-0.5 block truncate text-[11.5px] font-semibold text-white/75">{pastime.place}</span>
                    </span>
                    {p.pastime ? <Pips best={p.pastime.best} /> : <span className="shrink-0 text-[11px] font-bold text-[#f2c152]">New</span>}
                  </button>
                )}
                {games.map((g) => {
                  const rec = p.games?.[g.id];
                  const hand = words.love?.includes(g.id) ? "best" : words.poor === g.id ? "worst" : "";
                  return (
                    <button key={g.id} type="button" onClick={() => play(g.id)} className={cx("tb-game pressable", games.length === 1 && "tb-game-one")}>
                      <GameIcon game={g.id} companionId={c.id} />
                      <span className="block font-heading text-[14px] leading-tight text-white">{g.name}</span>
                      <span className="mt-0.5 block whitespace-nowrap text-[11px] font-semibold tabular-nums text-white/70">
                        {hand && <span className={hand === "best" ? "text-[#f2c152]" : "text-[#9fd8b4]"}>{`${her ? "Her" : "His"} ${hand}`}</span>}
                        {hand && rec && " · "}
                        {rec ? `${rec[0]} – ${rec[1]}` : hand ? "" : "New"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {phase === "after" && round && !duet && (
            <div className="tb-in space-y-3">
              <div className="text-center">
                <p className="font-heading text-[21px] leading-tight text-white">{round.title ? round.title : round.end === "won" ? "You win" : round.end === "lost" ? `${name} wins` : "Even"}</p>
                <p className="mt-0.5 text-[12px] font-semibold tabular-nums text-white/75">{[round.line, round.pays].filter(Boolean).join(" · ")}</p>
              </div>

              {after.kind === "prize" && (
                <div className="flex gap-2">
                  <Prize glyph="問" title={her ? "Ask her" : "Ask him"} onTap={() => setAfter({ kind: "asks" })} />
                  {dresses.length > 1 && <Prize glyph="衣" title="Her dress" onTap={() => setAfter({ kind: "dress", list: dresses })} />}
                  {cards.length === 3 && (
                    <Prize
                      glyph="夜"
                      title="A peek"
                      warm
                      onTap={() => {
                        setAfter({ kind: "peek", cards, hints: peekHints(words, p.peeks?.length ?? 0), open: null });
                        speak(line("offer", words.peek!.offer)!, "lean", "♥");
                      }}
                    />
                  )}
                </div>
              )}

              {after.kind === "asks" && (
                <div className="space-y-2">
                  {asks.map((a) => (
                    <AskRow
                      key={a.id}
                      ask={a}
                      onTap={() => {
                        act((prev) => askAtTable(prev, c.id, a.id));
                        speak(a.text, "lean");
                        setAfter({ kind: "rest" });
                      }}
                    />
                  ))}
                </div>
              )}

              {after.kind === "dress" && (
                <div className="grid grid-cols-3 gap-2">
                  {after.list.map((d) => (
                    <button
                      key={d.slot}
                      type="button"
                      onClick={() => {
                        act((prev) => chooseDress(prev, c.id, d.slot));
                        setDress({ url: d.url, slot: d.slot });
                        speak(line("dress", words.dress)!, "proud", "♪");
                        setAfter({ kind: "rest" });
                      }}
                      className="tb-dress pressable relative aspect-[3/4] overflow-hidden rounded-lg"
                    >
                      <img src={thumbFor(artFor("looks", `${c.id}_${d.slot}`) ?? d.url)} alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
                      <span className="tb-dress-name absolute inset-x-0 bottom-0 px-1 pb-1.5 pt-5 text-center text-[11.5px] font-semibold leading-tight text-white">{d.label}</span>
                    </button>
                  ))}
                </div>
              )}

              {after.kind === "peek" && (
                after.open === null ? (
                  // Three things she might show you, in her own words; you say which.
                  <div className="space-y-2">
                    {after.cards.map((x, i) => (
                      <button
                        key={x.key}
                        type="button"
                        data-haptic="none"
                        onClick={() => {
                          haptic.turn();
                          setAfter({ ...after, open: i });
                          act((prev) => tookPeek(prev, c.id, x.key));
                          window.setTimeout(() => {
                            markArtSeen(x.url);
                            haptic.rare();
                            setFull(x.url);
                          }, 1500);
                        }}
                        className="answer answer-night tb-answer pressable w-full"
                      >
                        {personalize(after.hints[i])}
                      </button>
                    ))}
                  </div>
                ) : (
                  <Behind url={after.cards[after.open].url} className="mx-auto w-[38%] max-w-[148px]" />
                )
              )}

              {after.kind === "question" && (
                <div className="space-y-2">
                  <p className="px-1 text-[14px] italic leading-relaxed text-white"><Said text={after.talk.line} /></p>
                  {after.talk.replies.map((r, i) => (
                    <button
                      key={i}
                      type="button"
                      data-haptic="none"
                      onClick={() => {
                        reply(after.talk, i);
                        setAfter({ kind: "rest" });
                      }}
                      className="answer answer-night tb-answer pressable w-full"
                    >
                      {personalize(r.say)}
                    </button>
                  ))}
                </div>
              )}

              {after.kind === "claim" && (
                <div className="tb-in flex items-center gap-3">
                  {after.card && (
                    <Behind url={after.card.url} className="w-[31%] max-w-[128px] shrink-0" />
                  )}
                  <div className="min-w-0 flex-1 space-y-2">
                    <p className="px-1 text-[14px] italic leading-relaxed text-white"><Said text={after.claim.line} /></p>
                    <div className={after.card ? "space-y-2" : "grid grid-cols-2 gap-2"}>
                      {after.claim.pay.map((say) => (
                        <button key={say} type="button" data-haptic="none" disabled={after.paid} onClick={() => pay(after)} className="answer answer-night tb-answer pressable w-full">
                          {personalize(say)}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {after.kind === "wish" && wishRow(after.wish)}

              {(after.kind === "rest" || after.kind === "wish") && (
                <div className="flex gap-2">
                  <button type="button" onClick={() => (waits ? settle() : again())} className="tb-go pressable flex-[2]">
                    {waits ? "Go on" : "Again"}
                  </button>
                  <button type="button" onClick={() => { setPhase("seat"); setWhich(null); setRound(null); }} className="tb-go tb-go-quiet pressable flex-1">
                    {games.length > 1 || pastime ? "Other games" : "Rest"}
                  </button>
                </div>
              )}
              {(after.kind === "prize" || after.kind === "asks") && (
                <button type="button" onClick={settle} className="mx-auto block min-h-[36px] px-4 text-[12.5px] font-semibold text-white/75">
                  Play on
                </button>
              )}
            </div>
          )}
        </div>
      </div>
      {full && (
        <ArtView
          images={[{ src: full }]}
          onClose={() => {
            setFull(null);
            speak(after.kind === "claim" ? after.claim.back : line("peeked", words.peek?.after) ?? "", "lean", "♥");
            setAfter({ kind: "rest" });
          }}
        />
      )}
      {rules && (
        <RulesSheet
          game={rules}
          title={games.find((g) => g.id === rules)?.name ?? ""}
          name={name}
          companionId={c.id}
          faces={faces}
          onClose={() => {
            setRules(null);
            ponderAloud(rules);
          }}
        />
      )}
    </div>
    {mini && mini !== "duet" && doing && pastime && (
      <MinigameHost
        key={doing.n}
        id={mini}
        title={pastime.title}
        bonusLabel={pastime.place}
        params={doing.params}
        company={{ name, glyph: PASTIME[pastime.kind].glyph, url: dress.url, cut: dress.seated ? undefined : cut, start: doing.start, mid: doing.mid, end: (r) => (ended.current = { ...pastimeWords(r), r }) }}
        onFinish={minigameDone}
      />
    )}
    </>,
    document.body
  );
};

/** Their words: *actions* set apart in italics. */
const Said: React.FC<{ text: string }> = ({ text }) => (
  <>
    {personalize(text)
      .split(/(\*[^*]+\*)/g)
      .filter(Boolean)
      .map((b, i) => (b.startsWith("*") ? <em key={i} className="tb-act-text">{b.slice(1, -1)}</em> : <React.Fragment key={i}>{b}</React.Fragment>))}
  </>
);

/** The best it has gone: one, two or three jade pips. */
const Pips: React.FC<{ best: number }> = ({ best }) => (
  <span className="flex shrink-0 gap-1" aria-label={best >= 0.72 ? "Splendid" : best >= 0.4 ? "Well enough" : "Tried"}>
    {[0, 0.4, 0.72].map((min) => (
      <i key={min} className={cx("dt-bead", best >= min && "dt-bead-lit")} />
    ))}
  </span>
);

/** A lacquer screen in two leaves, and her behind it: the leaves slide apart. */
const Behind: React.FC<{ url: string; className?: string }> = ({ url, className }) => (
  <div aria-hidden className={cx("tb-behind relative overflow-hidden rounded-lg", className)}>
    <img src={thumbFor(url)} alt="" decoding="async" className="h-full w-full object-cover object-top" />
    <span className="tb-leaf tb-leaf-l absolute inset-y-0 left-0 w-1/2" />
    <span className="tb-leaf tb-leaf-r absolute inset-y-0 right-0 w-1/2" />
  </div>
);

/** The sun by day, the moon late at night (a phone's own sign for it), rising into place. */
const DayNight: React.FC<{ night: boolean }> = ({ night }) => (
  <svg aria-hidden viewBox="0 0 24 24" className="tb-daynight h-[21px] w-[21px]" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
    {night ? (
      <path d="M19.6 14.6A8.2 8.2 0 0 1 9.4 4.4a8.2 8.2 0 1 0 10.2 10.2Z" fill="currentColor" stroke="none" />
    ) : (
      <>
        <circle cx="12" cy="12" r="4.3" fill="currentColor" stroke="none" />
        {Array.from({ length: 8 }, (_, i) => <path key={i} d="M12 2.6v2.6" transform={`rotate(${i * 45} 12 12)`} />)}
      </>
    )}
  </svg>
);

const Prize: React.FC<{ glyph: string; title: string; warm?: boolean; onTap: () => void }> = ({ glyph, title, warm, onTap }) => (
  <button type="button" onClick={onTap} className={cx("tb-game pressable flex-1", warm && "tb-game-warm")}>
    <span aria-hidden className="tb-game-glyph font-heading">{glyph}</span>
    <span className="block font-heading text-[14px] leading-tight text-white">{title}</span>
  </button>
);

const AskRow: React.FC<{ ask: TableAsk & { heard: boolean }; onTap: () => void }> = ({ ask, onTap }) => (
  <button type="button" onClick={onTap} className="tb-row pressable">
    <span aria-hidden className="tb-seal">問</span>
    <span className="min-w-0 flex-1 text-[13.5px] font-semibold leading-snug text-white">{personalize(ask.title)}</span>
    {ask.heard && <span className="shrink-0 text-[11.5px] font-semibold text-white/70">Again</span>}
  </button>
);

/** What each game is played with, laid out as on a tray. */
const GameIcon: React.FC<{ game: TableGame; companionId: string }> = ({ game, companionId }) => {
  const img = (src: string | undefined, className: string) => <img src={src} alt="" draggable={false} decoding="async" className={cx("absolute", className)} />;
  return (
    <span aria-hidden className="tb-game-pic relative mb-1 block h-[52px] w-[74px]">
      {game === "four" && (
        <>
          <Stone kind="face" side={2} companionId={companionId} className="absolute left-0 top-2 w-[38px]" />
          <Stone kind="face" side={1} companionId={companionId} className="absolute right-0 top-1.5 w-[42px]" />
        </>
      )}
      {game === "draughts" && (
        <>
          <Stone side={2} companionId={companionId} className="absolute left-0 top-3 w-[38px]" />
          <Stone kind="king" side={1} companionId={companionId} className="absolute right-0 top-0 w-[44px]" />
        </>
      )}
      {game === "shogi" && (
        <>
          {img(tableArt("koma2_R"), "left-1 top-1 w-[36px] -rotate-12")}
          {img(tableArt("koma1_K"), "right-1 top-1 w-[40px] rotate-6")}
        </>
      )}
      {game === "tiles" &&
        [
          ["tile", "crop/nightlotus", "left-1 top-1 -rotate-6"],
          ["tiledear", "crop/pantao", "right-1 top-0.5 rotate-6"],
        ].map(([body, pic, at]) => (
          <span key={pic} className={cx("absolute h-[48px] w-[36px]", at)}>
            {img(tableArt(body), "inset-0 h-full w-full")}
            {img(artFor("items", pic, true), "left-[8%] top-[12%] h-[66%] w-[74%] object-contain")}
          </span>
        ))}
      {game === "crane" && (
        <>
          {img(tableArt("pagoda"), "right-1 top-0 h-[104px] w-auto max-w-none [clip-path:inset(0_0_50%_0)]")}
          {img(artFor("treasures", "tt_errand_crane", true), "left-0 top-1 w-[46px]")}
        </>
      )}
      {game === "pitch" && (
        <>
          {img(tableArt("arrow_you"), "left-[-6px] top-3 w-[58px] rotate-[38deg]")}
          {img(tableArt("vase"), "right-0 top-[-2px] w-[48px]")}
        </>
      )}
    </span>
  );
};
