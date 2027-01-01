import React from "react";
import { formatDuration } from "../../data/timedActions";
import { Piece } from "../minigames/playArt";
import "./seclusionScene.css";

const PEARLS = [0, 1, 2, 3, 4, 5];
const R = 46;
const C = 2 * Math.PI * R;

/**
 * The Abode while you are shut away: the cave dark, you seated in the fine dial, a thread of gold closing round you as
 * the hours pass and Qi drawn in slowly. Motion is transform and opacity only, and rests with the phone (`data-idle`).
 */
export const SeclusionScene: React.FC<{ painting?: string; startedAt: number; endsAt: number; onLeave: () => void }> = ({ painting, startedAt, endsAt, onLeave }) => {
  const now = Date.now();
  const p = Math.max(0, Math.min(1, (now - startedAt) / Math.max(1, endsAt - startedAt)));
  return (
    <div className="sec-scene">
      {painting && <img src={painting} alt="" aria-hidden="true" draggable={false} decoding="async" className="sec-cave" />}
      <span aria-hidden="true" className="sec-dark" />
      <div aria-hidden="true" className="sec-wheel">
        <span className="sec-glow" />
        <Piece id="dial" className="sec-dial" />
        <svg viewBox="0 0 100 100" className="sec-arc">
          <circle cx="50" cy="50" r={R} fill="none" stroke="#f0d48a" strokeOpacity=".16" strokeWidth=".7" />
          <circle cx="50" cy="50" r={R} fill="none" stroke="#f0d48a" strokeWidth="1.1" strokeLinecap="round" strokeDasharray={C} strokeDashoffset={C * (1 - p)} transform="rotate(-90 50 50)" />
        </svg>
        <span className="sec-bead" style={{ transform: `rotate(${p * 360}deg)` }}>
          <i />
        </span>
        {PEARLS.map((i) => (
          <span key={i} className="sec-pearl" style={{ "--a": `${i * 60 + (i % 2) * 24}deg`, animationDelay: `${(i * 1.7) % 7.2}s` } as React.CSSProperties}>
            <Piece id={i % 3 ? "bead_jade" : "bead_gold"} className="h-full w-full" />
          </span>
        ))}
        <Piece id="seated" className="sec-seated" />
      </div>
      <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-3">
        <div className="min-w-0" role="progressbar" aria-label="Seclusion" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(p * 100)}>
          <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.1em] text-gold-2">In seclusion</p>
          <p className="truncate font-heading text-[22px] font-bold leading-tight tabular-nums text-[#faf3e3]">{formatDuration(Math.max(0, endsAt - now))}</p>
        </div>
        <button type="button" onClick={onLeave} className="sec-leave pressable">
          Leave early
        </button>
      </div>
    </div>
  );
};
