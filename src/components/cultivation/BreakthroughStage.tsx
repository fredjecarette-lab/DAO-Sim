// What a breakthrough looks like (BreakthroughModal.tsx), in the game's own carved pieces (scripts/table-art/crown.py):
// Qi gathers round the seated Sovereign inside a ring of jade and the bronze dial the tribulation is then fought on; the
// new realm's emblem opens in a lotus; a failure leaves the ring in three. Transform and opacity only.
import React, { useEffect, useRef } from "react";
import { artFor } from "../../data/artRegistry";
import { ASCENT_REALMS } from "../../data/cultivation/ascent";
import { GoldBurst, Piece, playArt } from "../minigames/playArt";
import { useTempest } from "../minigames/useTempest";
import type { TempestKind } from "../../fx/tempest";
import { Seal, cx } from "../ui";
import "./breakthroughStage.css";

const emblem = (index: number) => {
  const r = ASCENT_REALMS[index];
  return { src: r && artFor("ascent", r.id, true), glyph: r?.glyph ?? "道" };
};

/** A realm's painted emblem in a rim of gold. */
const Medal: React.FC<{ realm: number; className?: string }> = ({ realm, className }) => {
  const e = emblem(realm);
  return (
    <span className={cx("bt-medal", className)}>
      {e.src ? <img src={e.src} alt="" draggable={false} decoding="async" /> : <span className="font-seal text-gold-2">{e.glyph}</span>}
    </span>
  );
};

/** Fetched and decoded while you read the offerings, so nothing comes in late. */
export function useBreakthroughArt(realm: number) {
  useEffect(() => {
    const held = [emblem(realm).src, ...["halo", "dial", "seated", "bloom0", "bloom1", "rays", "bead_jade", "bead_gold", "broken0", "broken1", "broken2"].map(playArt)].flatMap((src) => {
      if (!src) return [];
      const im = new Image();
      im.src = src;
      void im.decode?.().catch(() => undefined);
      return [im];
    });
    return () => void held.splice(0);
  }, [realm]);
}

/** From this realm to the next, before the attempt. */
export const RealmStep: React.FC<{ from: number; to: number }> = ({ from, to }) => (
  <div aria-hidden="true" className="flex items-center justify-center gap-3">
    <Medal realm={from} className="h-12 w-12 opacity-60" />
    <span className="h-px w-8 bg-gradient-to-r from-transparent to-gold-2" />
    <Medal realm={to} className="bt-medal-lit h-20 w-20" />
    {/* As wide as the realm you leave, so the one ahead stands in the middle. */}
    <span className="w-[92px]" />
  </div>
);

const PEARLS = Array.from({ length: 12 }, (_, i) => ({ a: (i * 137.5) % 360, d: -((i * 0.37) % 2.2) }));

/** The gathering: `step` 0 to 2, one more part of the array with each line. */
export const Gathering: React.FC<{ step: number; kind: TempestKind }> = ({ step, kind }) => {
  const ref = useRef<HTMLDivElement>(null);
  // Heaven stirs while you gather, and goes over into the trial without a break.
  const { storm } = useTempest(kind, ref);
  useEffect(() => {
    if (!storm.current) return;
    storm.current.charge = 0.25 + step * 0.25;
    storm.current.heat = step * 0.15;
  }, [step, storm]);
  return (
  <div ref={ref} aria-hidden="true" className="bt-stage" data-step={step}>
    <span className="bt-glow" />
    <span className="bt-dial"><Piece id="dial" className="bt-turn h-full w-full" /></span>
    <span className="bt-halo"><Piece id="halo" className="bt-turn-back h-full w-full" /></span>
    {PEARLS.map((p, i) => (
      <span key={i} className="bt-pearl" style={{ "--a": `${p.a}deg`, animationDelay: `${p.d}s` } as React.CSSProperties}>
        <Piece id={i % 3 ? "bead_jade" : "bead_gold"} className="h-full w-full" />
      </span>
    ))}
    <Piece id="seated" className="bt-seated" />
    <span className="bt-heart" />
  </div>
  );
};

/** The heavens have answered: a lotus opens round the new realm's emblem. */
export const Ascended: React.FC<{ realm: number }> = ({ realm }) => (
  <div className="bt-stage bt-stage-crown" role="img" aria-label="Breakthrough success">
    <span className="bt-rays"><Piece id="rays" className="bt-turn h-full w-full" /></span>
    <Piece id="bloom0" className="bt-bloom bt-bloom-0" />
    <Piece id="bloom1" className="bt-bloom bt-bloom-1" />
    <span className="bt-crown"><Medal realm={realm} className="bt-medal-lit h-full w-full" /></span>
    <span className="bt-sparks"><GoldBurst size={260} /></span>
    <Seal glyph="成" tone="vermilion" size={36} className="bt-seal" />
  </div>
);

/** The ring did not hold. */
export const Broken: React.FC = () => (
  <div className="bt-stage bt-stage-broken" role="img" aria-label="Breakthrough failed">
    {[0, 1, 2].map((i) => (
      <Piece key={i} id={`broken${i}`} className={`bt-shard bt-shard-${i}`} />
    ))}
    <Seal glyph="敗" tone="muted" size={48} stamp="moment" className="bt-seal-mid" />
  </div>
);
