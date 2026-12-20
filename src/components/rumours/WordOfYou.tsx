// The world talks about you two ways (game/rumours.ts): on the Abode, the newest word of you, a card that turns over
// between the sects' telling (正, vermilion) and the people's (民, jade); its sheet holds them all and how far each
// name has spread (Renown and Dread).
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Seal } from "../ui";
import { rumoursOf, twoNames, type Rumour } from "../../game/rumours";
import "../companions/moments.css";

/** One telling that turns over when tapped. */
const TellingCard: React.FC<{ r: Rumour; compact?: boolean }> = ({ r, compact }) => {
  const [road, setRoad] = useState(false);
  const face = (side: "hall" | "road") => (
    <div
      className={`tell-face ${side === "road" ? "tell-back" : ""} flex gap-2.5 rounded-lg border px-3 py-2.5 ${
        side === "hall" ? "border-vermilion/25 bg-vermilion/[0.06]" : "border-jade/25 bg-jade/[0.07]"
      }`}
    >
      <Seal glyph={side === "hall" ? "正" : "民"} tone={side === "hall" ? "vermilion" : "jade"} size={compact ? 28 : 30} />
      <div className="min-w-0 flex-1">
        <p className={`text-[10.5px] font-bold uppercase tracking-[0.08em] ${side === "hall" ? "text-vermilion" : "text-jade"}`}>
          {side === "hall" ? "In the sects’ halls" : "On the roads"} · {r.glyph}
          <span className="float-right font-normal opacity-60" aria-hidden="true">↻</span>
        </p>
        <p className={`mt-0.5 text-[12.5px] leading-snug text-ink ${compact ? "line-clamp-3" : ""}`}>{side === "hall" ? r.hall : r.road}</p>
      </div>
    </div>
  );
  return (
    <button type="button" className="tell pressable block w-full text-left" onClick={() => setRoad((v) => !v)} aria-label="Turn over">
      <div className={`tell-inner ${road ? "is-road" : ""}`}>
        {face("hall")}
        {face("road")}
      </div>
    </button>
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

export const WordOfYouSheet: React.FC<{ game: GameState; open: boolean; onClose: () => void }> = ({ game, open, onClose }) => {
  const all = open ? rumoursOf(game, 60) : [];
  return (
    <ParchmentDialog open={open} onClose={onClose} title="Word of you" leading={<Seal glyph="聞" tone="gold" size={36} />}>
      <div className="space-y-4 pb-2">
        <TwoNames game={game} />
        {all.length ? (
          <div className="space-y-2">
            {all.map((r) => (
              <TellingCard key={r.key} r={r} />
            ))}
          </div>
        ) : (
          <p className="text-[12.5px] text-ink-3">No word of you yet.</p>
        )}
      </div>
    </ParchmentDialog>
  );
};

/** On the Abode: the newest word of you (a dot when it is new). */
export const WordOfYouSlip: React.FC<{ game: GameState; onOpen: () => void }> = ({ game, onOpen }) => {
  const [latest] = rumoursOf(game, 1);
  if (!latest) return null;
  const fresh = latest.at > (game.rumoursSeen ?? 0);
  return (
    <div className="anim-unroll rounded-[2px_8px_8px_2px] border-l-4 border-gold bg-paper-4 px-3 py-2.5 shadow-[0_1px_3px_rgba(20,20,30,0.15)]">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="flex items-center gap-1.5 text-[13.5px] font-bold text-ink">
          Word of you
          {fresh && <span className="h-2 w-2 rounded-full bg-vermilion" aria-label="New" />}
        </span>
        <button type="button" onClick={onOpen} className="pressable text-[13px] font-bold cta-link text-vermilion">
          All ›
        </button>
      </div>
      <TellingCard r={latest} compact />
    </div>
  );
};
