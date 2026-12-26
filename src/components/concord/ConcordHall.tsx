import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import "./concord.css";
import type { GameState } from "../../types/game";
import type { ConcordKind, ConcordSceneDef } from "../../data/concord/types";
import { CONCORD_SCENES } from "../../data/concord";
import {
  CONCORD_MAX_WEIGHT,
  CONCORD_ORDER,
  CONCORD_RANKS,
  CONCORD_TUNING,
  concordRank,
  concordReady,
  concordRestLeft,
  concordSeen,
  concordWeight,
  concordWithinReach,
  couplesSealed,
  maidenStage,
} from "../../game/concord";
import { stageAtLeast } from "../../data/domains";
import { formatDuration } from "../../data/timedActions";
import { smallArt } from "../../utils/smallArt";
import { haptic } from "../../utils/haptics";
import { BOOK_THEMES, ThemeFrame } from "../companions/bookThemes";
import { FoldToggle, InkIcon, SmoothCollapse, Stagger, cx, useSceneLayer } from "../ui";
import { ConcordScene, CONCORD_STYLE } from "./ConcordScene";
import { inkVars, MarriedDivider, MarriedFrame, MarriedGround, MemberFaces } from "./ConcordParts";
import { blockWords, costWords, KIND_GLYPH, KIND_ORDER, KIND_TITLE, maidenGlyph, maidenInk, nameOf, namesOf, pairKey, sceneArt, sceneState, type SceneState } from "./concordView";

/**
 * The Concord of Thrones (owner, Dec 2026: “the best art of the whole game… make something high quality with it like
 * the ultimate goals”): the ten realm maidens as one night court around you. Its hall plays full screen over a starfield:
 * the court's painting, the Concord's weight and rank, a constellation of the ten thrones (a line for every tie between
 * two of them: dotted within reach, drawn once seen, doubled in gold for a couple sealed), then every scene, grouped.
 * Rules in game/concord.ts; a scene plays in ConcordScene.
 */

type Filter = { k: "maiden"; id: string } | { k: "pair"; key: string } | { k: "court" } | null;
const HEAD_PX = 64;
/** Where each throne stands round the ring (percent of the square), the first at the top. */
const SPOT = CONCORD_ORDER.map((_, i) => {
  const a = ((-90 + i * 36) * Math.PI) / 180;
  return { x: 50 + 40 * Math.cos(a), y: 50 + 40 * Math.sin(a) };
});
const spotOf = (id: string) => SPOT[CONCORD_ORDER.indexOf(id as (typeof CONCORD_ORDER)[number])];
const MOTES = Array.from({ length: 9 }, (_, i) => ({ x: (i * 29 + 7) % 92 + 4, y: (i * 41 + 23) % 70 + 22, delay: (i * 1.1) % 9, size: 3 + (i % 3) }));
const isTie = (s: ConcordSceneDef) => s.members.length === 2;

export const ConcordHall: React.FC<{
  game: GameState;
  now: number;
  /** Hold a summit (its answer, the first time) or read one again. */
  onHold: (sceneId: string, answer?: number) => void;
  onClose: () => void;
}> = ({ game, now, onHold, onClose }) => {
  const [filter, setFilter] = useState<Filter>(null);
  const [playing, setPlaying] = useState<{ id: string; first: boolean } | null>(null);
  /** A first summit just held: shown on the ring when its scene closes (the tie drawn, a rank reached). */
  const fresh = useRef<{ id: string; rank: string | undefined } | null>(null);
  const [flash, setFlash] = useState<{ id: string; rank?: string; key: number } | null>(null);
  const ringRef = useRef<HTMLElement>(null);
  useEffect(() => {
    haptic.court();
  }, []);
  const rootRef = useRef<HTMLDivElement>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const playingRef = useRef(playing);
  playingRef.current = playing;
  // The one scene entrance and exit; the page beneath rests while the hall covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  const closeRef = useRef(closeScene);
  closeRef.current = closeScene;
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || playingRef.current) return;
      const dialogs = document.querySelectorAll('[role="dialog"]');
      if (dialogs[dialogs.length - 1] === rootRef.current) closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const seenIds = game.concord?.seen ?? [];
  const states = useMemo(() => new Map(CONCORD_SCENES.map((s) => [s.id, sceneState(game, s, concordSeen(game, s.id), now)])), [game, now]);
  const reach = useMemo(() => new Set(concordWithinReach(game).map((s) => s.id)), [game]);
  const weight = concordWeight(game);
  const rank = concordRank(game);
  const nextRank = CONCORD_RANKS.find((r) => r.at > weight);
  const rest = concordRestLeft(game, now);
  const ready = concordReady(game, now);
  const courtSeen = CONCORD_SCENES.some((s) => s.kind === "court" && concordSeen(game, s.id));
  const hero = courtSeen ? sceneArt("throne", true) ?? sceneArt("banquet", true) : sceneArt("banquet", true);
  const bonus = Math.round(weight * CONCORD_TUNING.perWeight * 1000) / 10;

  const shown = CONCORD_SCENES.filter((s) =>
    !filter ? true : filter.k === "maiden" ? s.members.includes(filter.id) : filter.k === "court" ? s.kind === "court" : isTie(s) && pairKey(s.members[0], s.members[1]) === filter.key
  );
  const pick = (f: Filter) => {
    haptic.select();
    setFilter((cur) => (JSON.stringify(cur) === JSON.stringify(f) ? null : f));
    // The list comes into view under the ring when it is filtered.
    window.setTimeout(() => {
      const box = scroller.current;
      const list = listRef.current;
      if (!box || !list || !f) return;
      const top = list.offsetTop - HEAD_PX;
      if (top > box.scrollTop + box.clientHeight * 0.6) box.scrollTo({ top: top - box.clientHeight * 0.35 });
    }, 0);
  };
  const play = (s: ConcordSceneDef) => {
    const st = states.get(s.id);
    if (!st || (st.k !== "seen" && st.k !== "ready")) return;
    setPlaying({ id: s.id, first: st.k === "ready" });
  };
  // A line tapped: its scene ready (or the last one seen); otherwise the pair's scenes in the list.
  const openPair = (key: string) => {
    const pair = CONCORD_SCENES.filter((s) => isTie(s) && pairKey(s.members[0], s.members[1]) === key);
    const target = pair.find((s) => states.get(s.id)?.k === "ready") ?? [...pair].reverse().find((s) => states.get(s.id)?.k === "seen");
    if (target) {
      haptic.select();
      setPlaying({ id: target.id, first: states.get(target.id)?.k === "ready" });
    } else pick({ k: "pair", key });
  };
  const playingScene = playing ? CONCORD_SCENES.find((s) => s.id === playing.id) : undefined;
  // After a first summit: the ring comes into view, the tie is drawn (the whole court rings out for a court scene),
  // and a new rank is proclaimed.
  const flashTimer = useRef(0);
  useEffect(() => () => window.clearTimeout(flashTimer.current), []);
  const celebrate = (f: { id: string; rank: string | undefined }) => {
    const box = scroller.current;
    const ring = ringRef.current;
    if (box && ring) box.scrollTo({ top: Math.max(0, ring.offsetTop - 24) });
    const after = concordRank(game)?.title;
    const risen = after && after !== f.rank ? after : undefined;
    const sc = CONCORD_SCENES.find((x) => x.id === f.id);
    setFlash({ id: f.id, rank: risen, key: Date.now() });
    window.setTimeout(() => (sc && sc.members.length > 3 ? haptic.cascade(10) : haptic.tie()), 350);
    if (risen) window.setTimeout(() => haptic.fanfare(), 1500);
    window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setFlash(null), risen ? 5600 : 2800);
  };
  const flashScene = flash ? CONCORD_SCENES.find((x) => x.id === flash.id) : undefined;
  const filterLabel = !filter
    ? null
    : filter.k === "maiden"
      ? nameOf(game, filter.id)
      : filter.k === "court"
        ? "The court"
        : namesOf(game, filter.key.split("_"));

  return createPortal(
    <div ref={rootRef} role="dialog" aria-modal="true" aria-label="The Concord" className={cx("concord campaign-scene book-ink fixed inset-0 z-[55] overflow-clip", sceneClass)} style={CONCORD_STYLE}>
      <div aria-hidden className="cc-stars pointer-events-none absolute inset-0" />
      <header className="cc-head cs-dark absolute inset-x-0 top-0 z-[3] flex items-start gap-2 px-3 pb-5" style={{ paddingTop: "calc(env(safe-area-inset-top) + 10px)" }}>
        <span className="h-11 w-11 shrink-0" />
        <div className="min-w-0 flex-1 pt-1 text-center">
          <p className="cc-gold truncate text-[10.5px] font-bold uppercase tracking-[0.3em]">Ten Thrones</p>
          <h1 className="truncate font-heading text-[19px] leading-tight text-white">The Concord</h1>
        </div>
        <button type="button" onClick={closeScene} aria-label="Close" data-haptic="none" className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-full bg-black/45 text-white backdrop-blur-[2px]">
          <InkIcon name="close" size={18} />
        </button>
      </header>

      <div ref={scroller} className="cs-window cs-fade-top smooth-scroll absolute inset-x-0 bottom-0 overflow-y-auto overscroll-contain" style={{ top: `calc(env(safe-area-inset-top) + ${HEAD_PX}px)`, paddingBottom: "calc(var(--safe-bottom) + 24px)" }}>
        {/* The court's painting, its weight and rank beneath. */}
        <section className="relative">
          <div className="relative aspect-video w-full overflow-hidden">
            {hero && <img src={hero} alt="" decoding="async" className={cx("absolute inset-0 h-full w-full object-cover", !courtSeen && "cc-veil")} />}
            <span aria-hidden className="cc-hero-fade absolute inset-0" />
            {!courtSeen && (
              <span className="cs-dark absolute inset-0 grid place-items-center">
                <span className="cc-heart-seal-dim grid h-12 w-12 place-items-center rounded-[6px] font-heading text-[22px]">朝</span>
              </span>
            )}
          </div>
          <div className="cs-dark relative -mt-10 px-4 text-center">
            <p className="font-heading text-[22px] leading-tight text-white">{rank?.title ?? "The Thrones Await"}</p>
            {/* The rank bar alone: its weight beside the scenes' count read as two totals for one thing. */}
            <div className="mx-auto mt-2 flex max-w-[300px] items-center">
              <span className="cc-bar relative h-1.5 flex-1 overflow-hidden rounded-full" aria-label={`Concord ${weight} of ${CONCORD_MAX_WEIGHT}`}>
                <span style={{ transform: `scaleX(${CONCORD_MAX_WEIGHT ? weight / CONCORD_MAX_WEIGHT : 0})` }} />
              </span>
            </div>
            <p className="mt-1.5 text-[11.5px] font-semibold tabular-nums text-white/70">
              {[
                `${seenIds.length}/${CONCORD_SCENES.length} scenes`,
                bonus ? `+${bonus}% Qi · XP · power` : "",
                nextRank ? `${nextRank.title} at ${nextRank.at}` : "",
              ]
                .filter(Boolean)
                .join(" · ")}
            </p>
            <p className={cx("mt-1 text-[12px] font-bold", ready.length ? "cc-gold" : "text-white/60")}>
              {ready.length ? `${ready.length === 1 ? "A summit" : `${ready.length} summits`} ready` : rest > 0 ? `The court rests · ${formatDuration(rest)}` : reach.size ? "Their favour is wanting" : "The thrones gather"}
            </p>
          </div>
        </section>

        {/* The ten thrones. */}
        <section ref={ringRef} className="cc-ring-in relative mx-auto mt-4 w-full max-w-[360px] px-4">
          <div className="relative aspect-square w-full">
            {/* The turning rings, clipped to their circle (turned, their boxes would widen the page). */}
            <span aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-full">
              <span className="cc-ring absolute inset-[10%] rounded-full" />
              <span className="cc-ring cc-ring-b absolute inset-[4%] rounded-full" />
            </span>
            {MOTES.map((m, i) => (
              <span key={i} aria-hidden className="cc-mote pointer-events-none absolute rounded-full" style={{ left: `${m.x}%`, top: `${m.y}%`, width: m.size, height: m.size, animationDelay: `${m.delay}s` }} />
            ))}
            <Ties game={game} reach={reach} states={states} onTie={openPair} />
            {flash && flashScene && <RingFlash key={flash.key} scene={flashScene} />}
            {flash?.rank && <RankBanner key={`r${flash.key}`} title={flash.rank} />}
            <span aria-hidden className="pointer-events-none absolute inset-[14%] rounded-full" style={{ opacity: 0.3 + 0.7 * (CONCORD_MAX_WEIGHT ? weight / CONCORD_MAX_WEIGHT : 0) }}>
              <span className="cc-rays absolute inset-0 rounded-full" />
              <span className="cc-rays cc-rays-b absolute inset-[12%] rounded-full" />
            </span>
            <span aria-hidden className="cc-heart pointer-events-none absolute left-[36%] top-[36%] h-[28%] w-[28%] rounded-full" />
            <button
              type="button"
              onClick={() => pick({ k: "court" })}
              aria-label="The court"
              className="absolute left-1/2 top-1/2 z-[1] grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center"
            >
              <span className={cx("relative grid h-11 w-11 place-items-center rounded-[6px] font-heading text-[22px]", courtSeen ? "cc-heart-seal" : "cc-heart-seal-dim", filter?.k === "court" && "ring-2 ring-white/70")}>合</span>
            </button>
            {CONCORD_ORDER.map((id, i) => (
              <Throne
                key={id}
                index={i}
                game={game}
                id={id}
                at={SPOT[i]}
                on={filter?.k === "maiden" && filter.id === id}
                ready={ready.some((s) => s.members.includes(id))}
                onTap={() => pick({ k: "maiden", id })}
              />
            ))}
          </div>
        </section>

        <div ref={listRef} className="mx-4 mt-2 space-y-4">
          {filter && (
            <button type="button" onClick={() => setFilter(null)} className="cc-filter cs-dark pressable flex min-h-[40px] w-full items-center gap-2 rounded-full px-4 text-left">
              <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-white">
                {filterLabel} · {shown.filter((s) => concordSeen(game, s.id)).length}/{shown.length}
              </span>
              <span className="cc-gold shrink-0 text-[12px] font-bold">All ✕</span>
            </button>
          )}
          {CONCORD_SCENES.length === 0 && <p className="text-center text-[12.5px] italic text-white/60">The thrones are still gathering.</p>}
          {KIND_ORDER.map((kind) => {
            const list = shown.filter((s) => s.kind === kind);
            if (!list.length) return null;
            return <Group key={kind} game={game} kind={kind} list={list} states={states} onPlay={play} />;
          })}
        </div>
      </div>

      {playingScene && playing && (
        <ConcordScene
          game={game}
          scene={playingScene}
          first={playing.first}
          onAnswer={(i) => {
            if (playing.first) fresh.current = { id: playingScene.id, rank: concordRank(game)?.title };
            onHold(playingScene.id, i);
          }}
          onClose={() => {
            setPlaying(null);
            const f = fresh.current;
            fresh.current = null;
            if (f) celebrate(f);
          }}
        />
      )}
    </div>,
    document.body
  );
};

/** A throne on the ring: her portrait in her ink once she is sworn to you; before that, a dim seal. */
const Throne: React.FC<{ game: GameState; id: string; index: number; at: { x: number; y: number }; on: boolean; ready: boolean; onTap: () => void }> = ({ game, id, index, at, on, ready, onTap }) => {
  const her = game.companions.find((c) => c.id === id);
  const sworn = stageAtLeast(maidenStage(game, id), "sworn");
  const ink = { "--cc-ink": maidenInk(id) } as React.CSSProperties;
  return (
    <button
      type="button"
      onClick={onTap}
      aria-label={her?.name ?? id}
      className={cx("cc-throne absolute z-[1] h-[15%] w-[15%] min-h-[44px] min-w-[44px]", on && "cc-throne-on", !sworn && "cc-throne-off")}
      style={{ left: `${at.x}%`, top: `${at.y}%`, ...ink, "--d": `${0.1 + index * 0.07}s` } as React.CSSProperties}
    >
      {sworn && her?.portraitUrl ? (
        <span className="cc-throne-face block h-full w-full overflow-hidden rounded-full bg-[#15110d]">
          <img src={smallArt(her.portraitUrl) ?? her.portraitUrl} alt="" decoding="async" className="h-full w-full object-cover object-top" />
        </span>
      ) : (
        <span className="cc-throne-sealed grid h-full w-full place-items-center rounded-full font-heading text-[18px]">{maidenGlyph(id)}</span>
      )}
      {sworn && (
        <span aria-hidden className="cc-throne-glyph absolute -bottom-1 -right-1 grid h-[38%] w-[38%] place-items-center rounded-[3px] font-heading text-[10px]">
          {maidenGlyph(id)}
        </span>
      )}
      {ready && sworn && <span aria-hidden className="cc-orbit pointer-events-none absolute -inset-[3px] rounded-full" style={{ animationDelay: `${-index * 0.6}s` }} />}
      {ready && <span aria-hidden className="cc-dot absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full" />}
    </button>
  );
};

/** The lines between thrones, one for each pair with a tie: dotted within reach, drawn once seen, doubled in gold once sealed. */
const Ties: React.FC<{ game: GameState; reach: Set<string>; states: Map<string, SceneState>; onTie: (key: string) => void }> = ({ game, reach, states, onTie }) => {
  const sealed = new Set(couplesSealed(game).map(([a, b]) => pairKey(a, b)));
  const pairs = new Map<string, { a: string; b: string; seen: boolean; reach: boolean; ready: boolean }>();
  for (const s of CONCORD_SCENES) {
    if (!isTie(s)) continue;
    const key = pairKey(s.members[0], s.members[1]);
    const [a, b] = key.split("_");
    const p = pairs.get(key) ?? { a, b, seen: false, reach: false, ready: false };
    const st = states.get(s.id);
    p.seen ||= st?.k === "seen";
    p.ready ||= st?.k === "ready";
    p.reach ||= reach.has(s.id);
    pairs.set(key, p);
  }
  const drawn = [...pairs.entries()].filter(([, p]) => p.seen || p.reach);
  return (
    <>
      <svg aria-hidden viewBox="0 0 100 100" className="cc-ties-in pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        <defs>
          {drawn.map(([key, p]) => {
            const A = spotOf(p.a);
            const B = spotOf(p.b);
            return (
              <linearGradient key={key} id={`cc-g-${key}`} gradientUnits="userSpaceOnUse" x1={A.x} y1={A.y} x2={B.x} y2={B.y}>
                <stop offset="0" stopColor={maidenInk(p.a)} />
                <stop offset="1" stopColor={maidenInk(p.b)} />
              </linearGradient>
            );
          })}
        </defs>
        {drawn.map(([key, p]) => {
          const A = spotOf(p.a);
          const B = spotOf(p.b);
          const line = { x1: A.x, y1: A.y, x2: B.x, y2: B.y };
          if (sealed.has(key) || p.seen) return null;
          return <line key={key} {...line} stroke="#e8c069" strokeWidth={0.55} strokeDasharray="0.1 1.6" strokeLinecap="round" opacity={p.ready ? 0.95 : 0.45} />;
        })}
      </svg>
      {/* Wider, unseen lines to tap. */}
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible">
        {drawn.map(([key, p]) => {
          const A = spotOf(p.a);
          const B = spotOf(p.b);
          return (
            <line key={key} x1={A.x} y1={A.y} x2={B.x} y2={B.y} className="cc-tie cc-tie-hit" onClick={() => onTie(key)}>
              <title>{`${nameOf(game, p.a)} & ${nameOf(game, p.b)}`}</title>
            </line>
          );
        })}
      </svg>
      {/* A tie made: a silk thread in their two inks (a sheen runs it now and then); a couple sealed: a rope of
          both inks and gold twisted together, light running along it, a gold knot breathing at its middle. */}
      {drawn
        .filter(([key, p]) => p.seen || sealed.has(key))
        .map(([key, p], i) => {
          const A = spotOf(p.a);
          const B = spotOf(p.b);
          const bound = sealed.has(key);
          return (
            <span
              key={`t${key}`}
              aria-hidden
              className={cx("pointer-events-none absolute origin-left", bound ? "cc-rope" : "cc-silk")}
              style={{
                left: `${A.x}%`,
                top: `${A.y}%`,
                width: `${Math.hypot(B.x - A.x, B.y - A.y)}%`,
                transform: `translateY(-50%) rotate(${Math.atan2(B.y - A.y, B.x - A.x)}rad)`,
                "--fa": maidenInk(p.a),
                "--fb": maidenInk(p.b),
              } as React.CSSProperties}
            >
              <span className="cc-shine" style={{ animationDelay: `${1.6 + i * 0.9}s` }} />
            </span>
          );
        })}
      {/* A couple sealed: a gold knot breathing at the middle of their line. */}
      {drawn
        .filter(([key]) => sealed.has(key))
        .map(([key, p]) => {
          const A = spotOf(p.a);
          const B = spotOf(p.b);
          return (
            <span key={`k${key}`} aria-hidden className="cc-knot cc-knot-ring pointer-events-none absolute grid h-5 w-5 place-items-center rounded-[3px] font-heading text-[10px]" style={{ left: `${(A.x + B.x) / 2}%`, top: `${(A.y + B.y) / 2}%` }}>
              緣
            </span>
          );
        })}
      {/* A tie ready to be made: a spark running from one throne to the other. */}
      {drawn
        .filter(([key, p]) => p.ready && !sealed.has(key))
        .map(([key, p]) => {
          const A = spotOf(p.a);
          const B = spotOf(p.b);
          return (
            <span key={`r${key}`} aria-hidden className="cc-run pointer-events-none absolute inset-0" style={{ "--dx": `${B.x - A.x}%`, "--dy": `${B.y - A.y}%` } as React.CSSProperties}>
              <span className="cc-spark absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${A.x}%`, top: `${A.y}%` }} />
            </span>
          );
        })}
      {/* A tie ready to be made: a gold bead at its middle. */}
      {drawn
        .filter(([key, p]) => p.ready && !sealed.has(key))
        .map(([key, p]) => {
          const A = spotOf(p.a);
          const B = spotOf(p.b);
          return <span key={key} aria-hidden className="cc-dot pointer-events-none absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full" style={{ left: `${(A.x + B.x) / 2}%`, top: `${(A.y + B.y) / 2}%` }} />;
        })}
    </>
  );
};

/** One kind of scene: its seal, name and count, then its tiles. */
const Group: React.FC<{ game: GameState; kind: ConcordKind; list: ConcordSceneDef[]; states: Map<string, SceneState>; onPlay: (s: ConcordSceneDef) => void }> = ({
  game,
  kind,
  list,
  states,
  onPlay,
}) => {
  const seen = list.filter((s) => states.get(s.id)?.k === "seen").length;
  const locked = (s: ConcordSceneDef) => states.get(s.id)?.k === "locked";
  // Those still locked by the story fold into slim rows (about 1,700 px of grey cards stood under the ring, Dec 2026).
  const couples = kind === "couple" ? couplesIn(list) : [];
  const openCouples = couples.filter((steps) => !steps.every(locked));
  const shutCouples = couples.filter((steps) => steps.every(locked));
  const openTiles = kind === "couple" ? [] : list.filter((s) => !locked(s));
  const shutTiles = kind === "couple" ? [] : list.filter(locked);
  const shut = [
    ...shutCouples.map((steps) => ({ key: steps[0].members.join("_"), s: steps[0], name: namesOf(game, steps[0].members) })),
    ...shutTiles.map((s) => ({ key: s.id, s, name: s.title })),
  ];
  return (
    <section className="cs-dark">
      <div className="mb-3 flex items-center gap-2.5">
        <span className="cc-heart-seal grid h-7 w-7 shrink-0 place-items-center rounded-[4px] font-heading text-[14px]">{KIND_GLYPH[kind]}</span>
        <h2 className="min-w-0 flex-1 font-heading text-[17px] leading-tight text-white">{KIND_TITLE[kind]}</h2>
        <span className="cc-gold shrink-0 text-[12px] font-bold tabular-nums">
          {seen}/{list.length}
        </span>
      </div>
      {openCouples.length > 0 && (
        <Stagger className="space-y-2">
          {openCouples.map((steps) => (
            <CoupleCard key={steps[0].members.join("_")} game={game} steps={steps} states={states} onPlay={onPlay} />
          ))}
        </Stagger>
      )}
      {openTiles.length > 0 && (
        <Stagger className="grid grid-cols-2 gap-2">
          {openTiles.map((s) => (
            <Tile key={s.id} game={game} s={s} st={states.get(s.id) ?? { k: "seen" }} onPlay={() => onPlay(s)} />
          ))}
        </Stagger>
      )}
      {shut.length > 0 && <LockedRows game={game} rows={shut} states={states} spaced={openCouples.length + openTiles.length > 0} />}
    </section>
  );
};

/** Ties and summits still locked by the story: one fold of slim rows, each with what it waits for. */
const LockedRows: React.FC<{ game: GameState; rows: { key: string; s: ConcordSceneDef; name: string }[]; states: Map<string, SceneState>; spaced: boolean }> = ({
  game,
  rows,
  states,
  spaced,
}) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={cx("rounded-lg bg-black/30", spaced && "mt-2")}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="pressable flex min-h-[44px] w-full items-center gap-2 px-3 text-left">
        <InkIcon name="lock" size={13} className="shrink-0 text-white/60" />
        <span className="min-w-0 flex-1 text-[12.5px] font-semibold text-white/80">
          Locked · <span className="tabular-nums">{rows.length}</span>
        </span>
        <FoldToggle open={open} className="text-white/70" />
      </button>
      <SmoothCollapse open={open}>
        <ul className="divide-y divide-white/10 border-t border-white/10 px-3">
          {rows.map(({ key, s, name }) => {
            const st = states.get(s.id);
            return (
              <li key={key} className="flex min-h-[40px] items-center gap-2 py-1.5">
                <span className="min-w-0 flex-1 truncate text-[12.5px] font-semibold text-white/85">{name}</span>
                {st?.k === "locked" && (
                  <span className="cc-chip max-w-[55%] shrink-0 truncate rounded-full px-2 py-0.5 text-[10.5px] font-bold leading-tight">{blockWords(game, s, st.block)}</span>
                )}
              </li>
            );
          })}
        </ul>
      </SmoothCollapse>
    </div>
  );
};

/** A scene's tile: its painting (or the two of them side by side), its name, who, and what it waits for. */
const Tile: React.FC<{ game: GameState; s: ConcordSceneDef; st: SceneState; onPlay: () => void }> = ({ game, s, st, onPlay }) => {
  const open = st.k === "seen" || st.k === "ready";
  const chip = st.k === "seen" ? "Read again" : st.k === "ready" ? `Ready · ${costWords(s).replace(/ each$/, "")}` : blockWords(game, s, st.block);
  const court = s.kind === "court";
  return (
    <button
      type="button"
      disabled={!open}
      onClick={onPlay}
      className={cx(
        "cc-tile cc-blend cc-blend-night pressable relative block overflow-hidden rounded-lg text-left disabled:cursor-not-allowed",
        court ? "col-span-2 aspect-[16/7]" : "aspect-square",
        st.k === "ready" && "cc-tile-ready",
        st.k === "seen" && "cc-tile-seen",
        st.k === "locked" && "cc-tile-locked"
      )}
      style={inkVars(s.members)}
    >
      {/* No painting here: it waits inside the scene. Their pages married behind them, their flourishes, their faces. */}
      <MarriedGround members={s.members} className={cx(st.k === "near" && "opacity-70", st.k === "locked" && "opacity-45")} />
      <MarriedFrame members={s.members} />
      <span className="absolute inset-x-0 top-0 flex flex-col items-center pt-4">
        <MemberFaces game={game} members={s.members} size={court ? 28 : s.members.length === 3 ? 36 : 42} overlap={court ? 0.16 : 0.14} dim={st.k === "locked" ? () => true : undefined} />
        {!court && <MarriedDivider members={s.members} className="mt-1.5" />}
      </span>
      {st.k === "ready" && <span aria-hidden className="cc-sheen" style={{ animationDelay: `${(s.title.length % 7) * 0.7}s` }} />}
      {st.k === "ready" && <span aria-hidden className="cc-dot absolute right-2.5 top-2.5 h-2.5 w-2.5 rounded-full" />}
      {st.k === "seen" && s.id.startsWith("kiss_") && (
        <span aria-hidden className="cc-heart-seal absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-[4px] font-heading text-[12px]">緣</span>
      )}
      <span className="absolute inset-x-0 bottom-0 px-4 pb-3 text-center">
        <span className="line-clamp-2 block font-heading text-[14px] leading-tight text-white">{s.title}</span>
        <span className="mt-0.5 block truncate text-[10.5px] font-semibold text-white/70">{s.members.length > 3 ? "The whole court" : namesOf(game, s.members)}</span>
        <span className={cx("mt-1 inline-block max-w-full truncate rounded-full px-2 py-0.5 text-[10.5px] font-bold leading-tight", st.k === "ready" ? "cc-chip-ready" : "cc-chip")}>
          {st.k === "locked" && <InkIcon name="lock" size={9} className="-mt-px mr-1 inline" />}
          {chip}
        </span>
      </span>
    </button>
  );
};

/**
 * The Concord on the Realms tab, above the ten sovereigns: the court's painting, its weight and rank, a strip of the
 * ten seals (lit once sworn), and a gold dot when a summit is ready.
 */
export const ConcordCard: React.FC<{ game: GameState; now: number; onOpen: () => void }> = ({ game, now, onOpen }) => {
  const weight = concordWeight(game);
  const rank = concordRank(game);
  const ready = concordReady(game, now).length;
  const seen = (game.concord?.seen ?? []).length;
  const courtSeen = CONCORD_SCENES.some((s) => s.kind === "court" && concordSeen(game, s.id));
  return (
    <button type="button" onClick={onOpen} aria-label="The Concord" className="concord sv-card pressable relative block w-full overflow-hidden rounded-xl text-left" style={CONCORD_STYLE}>
      <span className="relative block aspect-[16/7] w-full overflow-hidden">
        {/* No painting: the night court's own ground, its gold frame, a breathing heart behind its seal. */}
        <span aria-hidden className="cc-card-ground absolute inset-0" />
        <span aria-hidden className="cc-stars absolute inset-0" />
        <span className="book-ink absolute inset-0"><ThemeFrame theme={BOOK_THEMES.chronicle} small /></span>
        <span aria-hidden className="cc-heart absolute right-1 top-1/2 h-28 w-28 -translate-y-1/2 rounded-full" />
        {ready > 0 && (
          <>
            <span className="cc-chip-ready absolute right-2 top-2 rounded-full px-2 py-0.5 text-[10.5px] font-bold leading-tight">{ready === 1 ? "Summit ready" : `${ready} ready`}</span>
            <span aria-hidden className="cc-dot absolute left-3 top-3 h-2.5 w-2.5 rounded-full" />
          </>
        )}
        <span className="absolute inset-x-0 bottom-0 flex items-end gap-3 px-4 pb-3.5">
          <span className="min-w-0 flex-1">
            <span className="cc-gold block text-[10.5px] font-bold uppercase tracking-[0.26em]">Ten Thrones</span>
            <span className="block font-heading text-[21px] leading-tight text-white">The Concord</span>
            <span className="mt-0.5 block truncate text-[11.5px] font-semibold tabular-nums text-white/75">
              {seen}/{CONCORD_SCENES.length} · {rank?.title ?? "No summit yet"}
            </span>
            <span className="cc-bar relative mt-1.5 block h-1 w-full max-w-[200px] overflow-hidden rounded-full">
              <span style={{ transform: `scaleX(${CONCORD_MAX_WEIGHT ? weight / CONCORD_MAX_WEIGHT : 0})` }} />
            </span>
          </span>
          <span className={cx("relative grid h-11 w-11 shrink-0 place-items-center rounded-[5px] font-heading text-[21px]", courtSeen || seen ? "cc-heart-seal" : "cc-heart-seal-dim")}>合</span>
        </span>
      </span>
      <span className="flex items-center justify-center bg-[#15110d] px-3 py-2">
        <MemberFaces game={game} members={[...CONCORD_ORDER]} size={28} overlap={0} alone className="w-full justify-between" dim={(id) => !stageAtLeast(maidenStage(game, id), "sworn")} />
      </span>
    </button>
  );
};

/** A group's couple scenes, step by step for each couple (their spark, their courting, their kiss). */
function couplesIn(list: ConcordSceneDef[]): ConcordSceneDef[][] {
  const by = new Map<string, ConcordSceneDef[]>();
  for (const s of list) {
    const key = s.members.join("_");
    by.set(key, [...(by.get(key) ?? []), s]);
  }
  return [...by.values()];
}

const STEP_GLYPH = ["一", "二", "緣"];

/**
 * A couple, one card for their whole road: their two pages married behind them (their kiss's painting once it is
 * shared), their seals with a thread between them, and the three steps beneath, each to read, to hold, or waiting.
 */
const CoupleCard: React.FC<{ game: GameState; steps: ConcordSceneDef[]; states: Map<string, SceneState>; onPlay: (s: ConcordSceneDef) => void }> = ({ game, steps, states, onPlay }) => {
  const members = steps[0].members;
  const kiss = steps.find((s) => s.id.startsWith("kiss_"));
  const sealed = !!kiss && states.get(kiss.id)?.k === "seen";
  const done = steps.filter((s) => states.get(s.id)?.k === "seen").length;
  const ink = { "--ta": maidenInk(members[0]), "--tb": maidenInk(members[1]), "--tc": maidenInk(members[1]) } as React.CSSProperties;
  return (
    <section className={cx("cc-couple cc-blend cc-blend-night relative overflow-hidden rounded-lg", sealed && "cc-couple-sealed")} style={{ ...ink, ...inkVars(members) }}>
      <div className="relative aspect-[16/7]">
        <MarriedGround members={members} />
        <MarriedFrame members={members} />
        <span className="absolute inset-x-0 top-0 flex items-center justify-center gap-0 pt-4">
          <MemberFaces game={game} members={[members[0]]} size={46} />
          <span aria-hidden className="relative flex w-14 items-center" style={{ "--fa": maidenInk(members[0]), "--fb": maidenInk(members[1]) } as React.CSSProperties}>
            <span className={cx("relative w-full", sealed ? "cc-rope" : done > 0 ? "cc-silk" : "cc-thread h-px")}>{done > 0 && <span className="cc-shine" />}</span>
            {sealed && <span className="cc-knot cc-knot-ring absolute left-1/2 top-1/2 grid h-6 w-6 place-items-center rounded-[4px] font-heading text-[12px]">緣</span>}
          </span>
          <MemberFaces game={game} members={[members[1]]} size={46} />
        </span>
        <span className="absolute inset-x-0 bottom-0 flex flex-col items-center px-12 pb-3 text-center">
          <span className="max-w-full truncate font-heading text-[15px] leading-tight text-white">{namesOf(game, members)}</span>
          <MarriedDivider members={members} className="mt-1" />
          <span className={cx("mt-0.5 text-[11px] font-bold tabular-nums", sealed ? "cc-gold" : "text-white/70")}>{sealed ? "Sealed" : `${done}/${steps.length}`}</span>
        </span>
      </div>
      <div className="grid grid-cols-3 gap-px bg-black/40">
        {steps.map((s, i) => {
          const st = states.get(s.id) ?? { k: "seen" as const };
          const open = st.k === "seen" || st.k === "ready";
          const words = st.k === "seen" ? "Read again" : st.k === "ready" ? costWords(s) : blockWords(game, s, st.block);
          return (
            <button
              key={s.id}
              type="button"
              disabled={!open}
              onClick={() => onPlay(s)}
              className={cx("cc-step pressable flex min-h-[64px] min-w-0 flex-col items-start gap-0.5 px-2 py-2 text-left disabled:cursor-not-allowed", st.k === "ready" && "cc-step-ready", !open && "opacity-60")}
            >
              <span className="flex w-full items-center gap-1.5">
                <span className={cx("grid h-5 w-5 shrink-0 place-items-center rounded-[3px] font-heading text-[11px]", st.k === "seen" ? "cc-heart-seal" : "cc-heart-seal-dim")}>{STEP_GLYPH[i] ?? i + 1}</span>
                {st.k === "ready" && <span aria-hidden className="cc-dot h-2 w-2 rounded-full" />}
                {st.k === "locked" && <InkIcon name="lock" size={10} className="text-white/50" />}
              </span>
              <span className="line-clamp-2 text-[12px] font-semibold leading-tight text-white">{s.title}</span>
              <span className={cx("truncate text-[10.5px] font-semibold leading-tight", st.k === "ready" ? "cc-gold" : "text-white/55")} style={{ maxWidth: "100%" }}>
                {words}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
};

/**
 * A first summit, seen on the ring as its scene closes: their thrones flare one after another, a spark runs the line
 * between them (a gold knot blooms at its middle for a kiss); for the court, every throne flares round the ring.
 */
const RingFlash: React.FC<{ scene: ConcordSceneDef }> = ({ scene }) => {
  const ids = scene.members.length > 3 ? [...CONCORD_ORDER] : scene.members;
  const kiss = scene.id.startsWith("kiss_");
  const A = spotOf(scene.members[0]);
  const B = scene.members[1] ? spotOf(scene.members[1]) : A;
  return (
    <span aria-hidden className="pointer-events-none absolute inset-0 z-[2]">
      {ids.map((id, i) => {
        const at = spotOf(id);
        return (
          <span
            key={id}
            className={cx("cc-flare absolute h-[18%] w-[18%] rounded-full", kiss && "cc-flare-gold")}
            style={{ left: `${at.x}%`, top: `${at.y}%`, "--cc-ink": maidenInk(id), animationDelay: `${0.25 + i * (ids.length > 3 ? 0.08 : 0.35)}s` } as React.CSSProperties}
          />
        );
      })}
      {scene.members.length === 2 && (
        <span className="cc-run-once absolute inset-0" style={{ "--dx": `${B.x - A.x}%`, "--dy": `${B.y - A.y}%` } as React.CSSProperties}>
          <span className={cx("cc-spark cc-spark-big absolute -translate-x-1/2 -translate-y-1/2 rounded-full", kiss && "cc-spark-gold")} style={{ left: `${A.x}%`, top: `${A.y}%` }} />
        </span>
      )}
      {kiss && (
        <span className="cc-knot cc-knot-bloom absolute grid h-9 w-9 place-items-center rounded-[5px] font-heading text-[17px]" style={{ left: `${(A.x + B.x) / 2}%`, top: `${(A.y + B.y) / 2}%` }}>
          緣
        </span>
      )}
      {scene.members.length > 3 && <span className="cc-court-ring absolute inset-[6%] rounded-full" />}
    </span>
  );
};

/** A new rank of the Concord, proclaimed over the ring: gold rays behind its name. */
const RankBanner: React.FC<{ title: string }> = ({ title }) => (
  <span className="cc-rank pointer-events-none absolute inset-0 z-[3] grid place-items-center">
    <span className="relative grid place-items-center text-center">
      <span aria-hidden className="cc-rank-rays absolute h-64 w-64 rounded-full" />
      <span className="cc-rank-plate relative rounded-md px-5 py-3">
        <span className="cc-gold block text-[10.5px] font-bold uppercase tracking-[0.3em]">The Concord</span>
        <span className="mt-1 block font-heading text-[22px] leading-tight text-white">{title}</span>
      </span>
    </span>
  </span>
);

