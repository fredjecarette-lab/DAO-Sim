// The moment something is bought, learned or begun (game/acquisitions.ts): a small lacquer card rises from the
// button you tapped, its seal stamping down with a ring of ink and a few gold motes, for a few seconds.
// Items go to the loot feed instead. The card never takes a touch; the big scroll can be tapped away. Mounted once in App.
import React, { useEffect, useState } from "react";
import { Seal } from "./ui";
import type { Acquisition } from "../game/acquisitions";
import { captureRewardOrigin, emitItemBurst } from "./RewardFlyOverlay";
import { resolveItemArt } from "./ui";
import { haptic } from "./minigames/haptics";
import rollerArt from "../art/gates/roller.webp";
import "./acquiredStamp.css";

type StampAcq = Extract<Acquisition, { type: "stamp" }>;
type LearnedAcq = Extract<Acquisition, { type: "learned" }>;
interface Learned extends LearnedAcq {
  id: number;
  src?: string;
}
const LEARN_EVENT = "dao:acquired-learned";
const LEARN_MS = 5600;
interface Stamp extends StampAcq {
  id: number;
  x: number;
  y: number;
}
const EVENT = "dao:acquired-stamp";
const LIFE_MS = 3650;
let nextId = 1;

const RING: Record<StampAcq["tone"], string> = {
  gold: "rgba(232, 185, 84, 0.9)",
  jade: "rgba(46, 178, 128, 0.85)",
  vermilion: "rgba(218, 72, 72, 0.85)",
};

/** Show what a tap just acquired: stamps for learned arts and upgrades, the loot feed for items. */
export function showAcquisitions(list: Acquisition[]): void {
  if (typeof window === "undefined" || list.length === 0) return;
  const o = captureRewardOrigin() ?? { x: window.innerWidth / 2, y: window.innerHeight * 0.5 };
  const items = list.filter((a): a is Extract<Acquisition, { type: "item" }> => a.type === "item");
  const stamps = list.filter((a): a is StampAcq => a.type === "stamp");
  const learned = list.filter((a): a is LearnedAcq => a.type === "learned");
  // Learned for good: the scroll, one after another if several.
  learned.slice(0, 3).forEach((l, i) => {
    const src = l.recipeId && l.slot ? resolveItemArt("gear", l.slot, l.recipeId).src ?? undefined : undefined;
    window.setTimeout(() => window.dispatchEvent(new CustomEvent<Omit<Learned, "id">>(LEARN_EVENT, { detail: { ...l, src } })), i * (LEARN_MS - 300));
  });
  // A new art or piece is a gain; items alone land with a soft stamp (utils/haptics.ts).
  if (learned.length || stamps.length) haptic.gain();
  else if (items.length) haptic.stamp();
  if (items.length) {
    emitItemBurst(
      items.map((i) => ({ src: resolveItemArt(i.kind, i.key).src ?? undefined, name: i.name, qty: i.qty })),
      o,
      { lift: 60, size: 30 }
    );
  }
  stamps.slice(0, 3).forEach((s, i) => {
    window.setTimeout(() => window.dispatchEvent(new CustomEvent<Omit<Stamp, "id">>(EVENT, { detail: { ...s, x: o.x, y: o.y - i * 64 } })), i * 260);
  });
}

/** The gates' roller (scripts/table-art/gates.py), stood on end and as tall as the scroll. */
const Roller: React.FC = () => (
  <span className="acq-roller relative w-3.5 [container-type:size]">
    <img src={rollerArt} alt="" draggable={false} className="pointer-events-none absolute left-1/2 top-1/2 h-[26px] w-[calc(100cqh+34px)] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 select-none" />
  </span>
);

export const AcquiredStamp: React.FC = () => {
  const [stamps, setStamps] = useState<Stamp[]>([]);
  const [learned, setLearned] = useState<Learned | null>(null);
  useEffect(() => {
    const on = (e: Event) => {
      const id = nextId++;
      setLearned({ ...(e as CustomEvent<Omit<Learned, "id">>).detail, id });
      window.setTimeout(() => setLearned((cur) => (cur?.id === id ? null : cur)), LEARN_MS);
    };
    window.addEventListener(LEARN_EVENT, on);
    return () => window.removeEventListener(LEARN_EVENT, on);
  }, []);
  useEffect(() => {
    const on = (e: Event) => {
      const d = (e as CustomEvent<Omit<Stamp, "id">>).detail;
      const id = nextId++;
      setStamps((cur) => [...cur.slice(-2), { ...d, id }]);
      window.setTimeout(() => setStamps((cur) => cur.filter((s) => s.id !== id)), LIFE_MS);
    };
    window.addEventListener(EVENT, on);
    return () => window.removeEventListener(EVENT, on);
  }, []);
  if (stamps.length === 0 && !learned) return null;
  const w = typeof window !== "undefined" ? window.innerWidth : 400;
  const h = typeof window !== "undefined" ? window.innerHeight : 800;
  return (
    <div className="pointer-events-none fixed inset-0 z-[91]" aria-live="polite">
      {learned && <LearnedScroll key={learned.id} l={learned} onDone={() => setLearned(null)} />}
      {stamps.map((s) => {
        // Above the button, kept on screen.
        const x = Math.min(Math.max(s.x, 150), w - 150);
        const y = Math.min(Math.max(s.y - 70, 70), h - 140);
        return (
          <div
            key={s.id}
            className="acq-card ui-lacquer absolute flex w-max max-w-[300px] items-center gap-3 rounded-xl border border-gold/70 py-2.5 pl-2.5 pr-4 shadow-[0_10px_30px_-8px_rgba(0,0,0,0.65)]"
            style={{ left: x, top: y }}
            role="status"
          >
            <span className="relative isolate grid shrink-0 place-items-center">
              <span className="acq-ring pointer-events-none absolute -inset-3 rounded-full" style={{ background: `radial-gradient(closest-side, color-mix(in srgb, ${RING[s.tone]} 40%, transparent), transparent)` }} />
              {[...Array(6)].map((_, i) => {
                const a = (i / 6) * Math.PI * 2 + 0.4;
                return (
                  <span
                    key={i}
                    className="acq-mote absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full"
                    style={{ background: RING[s.tone], ["--dx" as string]: `${Math.cos(a) * 34}px`, ["--dy" as string]: `${Math.sin(a) * 34}px` }}
                  />
                );
              })}
              <span className="acq-seal block">
                <Seal glyph={s.glyph} tone={s.tone === "jade" ? "jade" : s.tone === "gold" ? "gold" : "vermilion"} size={40} />
              </span>
            </span>
            <span className="min-w-0">
              <span className="block whitespace-nowrap text-[11px] font-bold uppercase tracking-[0.12em] text-gold-2">{s.label}</span>
              <span className="block font-heading text-[15px] font-bold leading-snug text-[#f1eee6]">{s.name}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
};

const INK = "#1f1a14";
const INK_SOFT = "#5b5146";
const INK_RED = "#a5321f";

/** The bigger moment: a scroll unrolls, the picture and name are written in, a vermilion seal lands. */
const LearnedScroll: React.FC<{ l: Learned; onDone: () => void }> = ({ l, onDone }) => {
  const w = typeof window !== "undefined" ? Math.min(300, window.innerWidth - 80) : 300;
  return (
    // It stays a while to be read; a tap anywhere puts it away sooner.
    <div className="acq-learn pointer-events-auto absolute inset-0" role="status" onClick={onDone}>
      <div className="acq-learn-veil absolute inset-0" />
      {[...Array(10)].map((_, i) => (
        <span
          key={i}
          className="acq-rise absolute top-[46%] h-1.5 w-1.5 rounded-full bg-[#ffe9a8] shadow-[0_0_8px_2px_rgba(232,185,84,0.8)]"
          style={{ left: `calc(50% + ${(i - 4.5) * 26}px)`, animationDelay: `${450 + (i % 5) * 90}ms`, ["--dx" as string]: `${(i % 2 ? 1 : -1) * (8 + (i % 3) * 6)}px` }}
        />
      ))}
      <div className="acq-scroll absolute left-1/2 top-[26%] flex -translate-x-1/2 items-stretch" style={{ ["--scroll-w" as string]: `${w}px` }}>
        <span className="acq-ride-l relative z-[1] flex"><Roller /></span>
        <div className="acq-paper relative overflow-hidden shadow-[0_14px_36px_-10px_rgba(0,0,0,0.75)]"
          // Parchment in both themes (inline, so the dark theme generator leaves it alone).
          style={{ background: "linear-gradient(180deg, #f6eedb, #efe3c8)" }}>
          <div className="flex flex-col items-center px-5 pb-5 pt-4 text-center" style={{ width: w }}>
            <span className="text-[11px] font-bold uppercase tracking-[0.2em]" style={{ color: INK_RED }}>{l.label}</span>
            <div className="acq-pic mt-2 grid h-24 w-24 place-items-center">
              {l.src ? (
                <img src={l.src} alt="" draggable={false} className="h-full w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.25)]" />
              ) : (
                <span className="font-seal text-[64px] leading-none" style={{ color: INK }}>{l.glyph}</span>
              )}
            </div>
            <span className="acq-write mt-2 block font-heading text-[19px] font-bold leading-tight" style={{ color: INK }}>{l.name}</span>
            {l.detail && <span className="acq-sub mt-1 block text-[12px]" style={{ color: INK_SOFT }}>{l.detail}</span>}
            <span className="acq-big-seal absolute bottom-3 right-3">
              <Seal glyph="得" tone="vermilion" size={34} />
            </span>
          </div>
        </div>
        <span className="acq-ride-r relative z-[1] flex"><Roller /></span>
      </div>
    </div>
  );
};
