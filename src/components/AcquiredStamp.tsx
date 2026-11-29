// The moment something is bought, learned or begun (game/acquisitions.ts): a small lacquer card rises from the
// button you tapped, its seal stamping down with a ring of ink and a few gold motes, for about two seconds.
// Items go to the loot feed instead. Never takes a touch. Mounted once in App.
import React, { useEffect, useState } from "react";
import { Seal } from "./ui";
import type { Acquisition } from "../game/acquisitions";
import { captureRewardOrigin, emitItemBurst } from "./RewardFlyOverlay";
import { resolveItemArt } from "./ui";
import { haptic } from "./minigames/haptics";
import "./acquiredStamp.css";

type StampAcq = Extract<Acquisition, { type: "stamp" }>;
interface Stamp extends StampAcq {
  id: number;
  x: number;
  y: number;
}
const EVENT = "dao:acquired-stamp";
const LIFE_MS = 2150;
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
  if (stamps.length) haptic.success();
  else haptic.tap();
}

export const AcquiredStamp: React.FC = () => {
  const [stamps, setStamps] = useState<Stamp[]>([]);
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
  if (stamps.length === 0) return null;
  const w = typeof window !== "undefined" ? window.innerWidth : 400;
  const h = typeof window !== "undefined" ? window.innerHeight : 800;
  return (
    <div className="pointer-events-none fixed inset-0 z-[91]" aria-live="polite">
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
            <span className="relative grid shrink-0 place-items-center">
              <span className="acq-ring absolute -inset-1 rounded-full border-2" style={{ borderColor: RING[s.tone] }} />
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
