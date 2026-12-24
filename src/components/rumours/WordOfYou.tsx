// The world talks about you two ways (game/rumours.ts): every deed is told in the sects' halls (正, vermilion) and on
// the roads (民, jade). The sheet is a deck (owner, Dec 2026: “a wall of text cards”): only the newest telling lies
// open, the older ones are the edges of the stack beneath it, swiped or stepped through one at a time; the same
// telling heard again is one card with its count. On the Abode only a slim slip while there is word you have not
// heard; it is always found in Character › Hero beside Renown and Dread.
import React, { useEffect, useMemo, useRef, useState } from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Seal } from "../ui";
import { rumoursOf, twoNames, type Rumour } from "../../game/rumours";
import { haptic } from "../../utils/haptics";
import "../companions/moments.css";
import { skipWhileClosed } from "../../utils/closedSheet";

/** One card of the deck: a telling, how often it has gone round, and whether it is new to you. */
export interface WordCard {
  r: Rumour;
  times: number;
  fresh: boolean;
}

/** The deck, newest first; a telling heard again joins its newest card (the rulings repeat). */
export function wordDeck(game: GameState, limit = 60): WordCard[] {
  const seen = game.rumoursSeen ?? 0;
  const out: WordCard[] = [];
  const byText = new Map<string, WordCard>();
  for (const r of rumoursOf(game, limit)) {
    const had = byText.get(r.hall);
    if (had) {
      had.times += 1;
      continue;
    }
    const card = { r, times: 1, fresh: r.at > seen };
    byText.set(r.hall, card);
    out.push(card);
  }
  return out;
}

/** “An elder of the Azure Peak Sect, to his disciples: “…”” → the words and who said them. */
const splitTelling = (s: string): { who: string; words: string } => {
  const m = s.match(/^([^“”]{3,120}?):\s*“([\s\S]+)”\s*$/);
  return m ? { who: m[1].trim(), words: m[2].trim() } : { who: "", words: s };
};

const KIND_LABEL: Record<string, string> = {
  conquest: "A realm taken",
  ruling: "A ruling",
  arrival: "One who came",
  wedding: "A wedding",
  realm: "A breakthrough",
  office: "An office sealed",
  unwritten: "One unwritten",
  shadow: "Under your shadow",
};

/** The open card: one telling, turned over by a tap (the sects' side first). */
const TellingFace: React.FC<{ card: WordCard; side: "hall" | "road" }> = ({ card, side }) => {
  const hall = side === "hall";
  const { who, words } = splitTelling(hall ? card.r.hall : card.r.road);
  return (
    <div
      className={`tell-face ${hall ? "" : "tell-back"} word-card flex flex-col rounded-xl border bg-paper-4 px-4 pb-3.5 pt-3 ${
        hall ? "border-vermilion/30 word-hall" : "border-jade/30 word-road"
      }`}
    >
      <div className="flex items-center gap-2">
        <Seal glyph={hall ? "正" : "民"} tone={hall ? "vermilion" : "jade"} size={26} />
        <span className={`text-[10.5px] font-bold uppercase tracking-[0.1em] ${hall ? "text-vermilion" : "text-jade"}`}>
          {hall ? "The sects’ halls" : "The roads"}
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] text-ink-3">
          {card.fresh && <span className="h-1.5 w-1.5 rounded-full bg-vermilion" aria-label="New" />}
          {card.times > 1 && <span className="rounded-full bg-paper-3 px-1.5 py-px font-semibold tabular-nums">×{card.times}</span>}
          <span className="font-seal text-[14px] leading-none text-ink-2">{card.r.glyph}</span>
        </span>
      </div>
      <p className="word-quote mt-2.5 text-[14.5px] leading-relaxed text-ink">“{words}”</p>
      {who && <p className="mt-2 text-[11.5px] leading-snug text-ink-3">{who}</p>}
      <p className="mt-auto flex items-center justify-between pt-3 text-[10.5px] text-ink-3">
        <span>{KIND_LABEL[card.r.kind] ?? "Word of you"}</span>
        <span aria-hidden="true">{hall ? "民 ↻" : "正 ↻"}</span>
      </p>
    </div>
  );
};

/** Renown against Dread: two bars meeting in the middle. */
const TwoNames: React.FC<{ game: GameState }> = ({ game }) => {
  const { renown, dread } = twoNames(game);
  const total = Math.max(1, renown + dread);
  return (
    <div className="space-y-1.5">
      <div className="flex justify-between text-[11.5px] font-semibold">
        <span className="text-jade">民 Renown {renown.toLocaleString("en-GB")}</span>
        <span className="text-vermilion">Dread {dread.toLocaleString("en-GB")} 正</span>
      </div>
      <div className="odds-bar" style={{ background: "color-mix(in srgb, var(--color-vermilion, #b8382c) 75%, transparent)" }}>
        <div className="odds-fill bg-jade" style={{ width: `${(renown / total) * 100}%` }} />
      </div>
    </div>
  );
};

/** The deck: the open card on top, the older ones as edges beneath; swipe or step to the next. */
const WordDeck: React.FC<{ cards: WordCard[] }> = ({ cards }) => {
  const [at, setAt] = useState(0);
  const [road, setRoad] = useState(false);
  // The card leaving: to the left (on to older word) or the right (back to newer).
  const [leaving, setLeaving] = useState<"older" | "newer" | null>(null);
  const [came, setCame] = useState<"older" | "newer" | null>(null);
  const timer = useRef(0);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const n = cards.length;
  const card = cards[Math.min(at, n - 1)];
  const step = (dir: "older" | "newer") => {
    const to = dir === "older" ? at + 1 : at - 1;
    if (leaving || to < 0 || to >= n) return;
    haptic.notch();
    setLeaving(dir);
    timer.current = window.setTimeout(() => {
      setAt(to);
      setRoad(false);
      setLeaving(null);
      setCame(dir);
    }, 200);
  };
  const flip = () => {
    if (swiped.current) {
      swiped.current = false;
      return;
    }
    haptic.turn();
    setRoad((v) => !v);
  };
  const edges = Math.min(2, n - at - 1);
  const newer = cards.slice(0, at).filter((c) => c.fresh).length;

  return (
    <div>
      <div
        className="relative isolate pb-4"
        onPointerDown={(e) => {
          touch.current = { x: e.clientX, y: e.clientY };
        }}
        onPointerUp={(e) => {
          const t = touch.current;
          touch.current = null;
          if (!t) return;
          const dx = e.clientX - t.x;
          if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(e.clientY - t.y) * 1.4) {
            swiped.current = true;
            step(dx < 0 ? "older" : "newer");
          }
        }}
        onPointerCancel={() => (touch.current = null)}
        style={{ touchAction: "pan-y" }}
      >
        {/* The older word beneath: only the edges of the stack show. */}
        {Array.from({ length: edges }, (_, i) => (
          <div
            key={`edge${i}`}
            aria-hidden="true"
            className="word-edge absolute inset-x-0 top-0 bottom-4 rounded-xl border border-ink/15 bg-paper-3"
            style={{ transform: `translateY(${(i + 1) * 8}px) scale(${1 - (i + 1) * 0.05})`, opacity: 1 - i * 0.3, zIndex: -1 - i }}
          />
        ))}
        <button
          key={card.r.key}
          type="button"
          data-haptic="none"
          onClick={flip}
          aria-label={road ? "Turn to the sects’ telling" : "Turn to the people’s telling"}
          className={`tell block w-full text-left ${leaving ? `word-out-${leaving}` : came ? `word-in-${came}` : ""}`}
        >
          <div className={`tell-inner ${road ? "is-road" : ""}`}>
            <TellingFace card={card} side="hall" />
            <TellingFace card={card} side="road" />
          </div>
        </button>
      </div>
      {n > 1 && (
        <div className="mt-2 flex items-center justify-between">
          <button
            type="button"
            onClick={() => step("newer")}
            disabled={at === 0}
            className="pressable flex h-9 min-w-[72px] items-center gap-1 rounded-full px-3 text-[12.5px] font-semibold text-ink-2 disabled:opacity-30"
          >
            ‹ Newer
            {newer > 0 && <span className="ml-0.5 h-1.5 w-1.5 rounded-full bg-vermilion" aria-label="New" />}
          </button>
          <span className="text-[11.5px] tabular-nums text-ink-3">
            {at + 1} / {n}
          </span>
          <button
            type="button"
            onClick={() => step("older")}
            disabled={at >= n - 1}
            className="pressable flex h-9 min-w-[72px] items-center justify-end rounded-full px-3 text-[12.5px] font-semibold text-ink-2 disabled:opacity-30"
          >
            Older ›
          </button>
        </div>
      )}
    </div>
  );
};

const WordOfYouSheetView: React.FC<{ game: GameState; open: boolean; onClose: () => void }> = ({ game, open, onClose }) => {
  // Read once as it opens, so the “new” dots stay while you leaf through (closing marks them heard).
  const [cards, setCards] = useState<WordCard[]>([]);
  const [opened, setOpened] = useState(0);
  useEffect(() => {
    if (open) {
      setCards(wordDeck(game));
      setOpened((k) => k + 1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  return (
    <ParchmentDialog open={open} onClose={onClose} title="Word of you" leading={<Seal glyph="聞" tone="gold" size={36} />}>
      <div className="space-y-4 pb-2">
        <TwoNames game={game} />
        {cards.length ? <WordDeck key={opened} cards={cards} /> : <p className="text-[12.5px] text-ink-3">No word of you yet.</p>}
      </div>
    </ParchmentDialog>
  );
};

/** On the Abode, only while there is word you have not heard: who is talking, and how much. */
export const WordOfYouSlip: React.FC<{ game: GameState; onOpen: () => void }> = ({ game, onOpen }) => {
  const fresh = useMemo(() => wordDeck(game, 20).filter((c) => c.fresh), [game.reign?.events, game.rumoursSeen]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!fresh.length) return null;
  const { who } = splitTelling(fresh[0].r.road);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="pressable anim-unroll flex min-h-[56px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-gold bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
    >
      <span className="word-whisper relative shrink-0">
        <Seal glyph="聞" tone="gold" size={32} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[13.5px] font-bold text-ink">
          Word of you
          <span className="rounded-full bg-vermilion/12 px-1.5 py-px text-[10.5px] font-bold tabular-nums text-vermilion">{fresh.length} new</span>
        </span>
        <span className="block truncate text-[11.5px] italic text-ink-3">{who || "The roads are talking"}</span>
      </span>
      <span className="shrink-0 pl-1 text-[13px] font-bold cta-link text-vermilion">Hear ›</span>
    </button>
  );
};

/** Character › Hero, under Renown and Dread: the deck, always to hand. */
export const WordOfYouLink: React.FC<{ game: GameState; onOpen: () => void }> = ({ game, onOpen }) => {
  const deck = useMemo(() => wordDeck(game, 60), [game.reign?.events, game.rumoursSeen]); // eslint-disable-line react-hooks/exhaustive-deps
  if (!deck.length) return null;
  const fresh = deck.filter((c) => c.fresh).length;
  return (
    <button
      type="button"
      onClick={onOpen}
      className="pressable mt-3 flex w-full items-center gap-2.5 rounded-lg border border-ink/10 bg-paper-3/60 px-3 py-2 text-left"
    >
      <Seal glyph="聞" tone="gold" size={26} />
      <span className="min-w-0 flex-1 text-[13px] font-semibold text-ink">
        Word of you
        <span className="ml-1.5 text-[11.5px] font-normal text-ink-3">· {deck.length}</span>
      </span>
      {fresh > 0 && <span className="h-2 w-2 rounded-full bg-vermilion" aria-label="New" />}
      <span className="text-[13px] font-bold text-ink-3">›</span>
    </button>
  );
};

/** Closed, it skips the game's ticks (skipWhileClosed). */
export const WordOfYouSheet = React.memo(WordOfYouSheetView, skipWhileClosed);
