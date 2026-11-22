import { StrikeFx } from "./StrikeFx";
import type { CombatStyle } from "../../types/martial";
// The hunt, drawn: you and your quarry face off on an ink-wash strip. Swings, hits and damage
// numbers follow the real fight rhythm (your attack speed vs its), all with transform/opacity
// animations (cheap on phones). Creature art comes from src/art/gemini/creatures/<id>.svg;
// until it exists, an ink seal stands in.

import React from "react";
import type { MonsterDef } from "../../types/martial";
import { artFor } from "../../data/artRegistry";
import inkMountains from "../../art/ink-mountains.webp";
import { Seal, cx } from "../ui";

export const KIND_GLYPH: Record<MonsterDef["kind"], string> = {
  beast: "獸",
  spirit: "靈",
  construct: "傀",
  cultivator: "修",
  demon: "魔",
  undead: "屍",
  dragon: "龍",
  celestial: "仙",
};

/** A creature's portrait: drop-in art, or its kind glyph as an ink seal. */
export const CreatureArt: React.FC<{ monster: MonsterDef; size: number; className?: string; tone?: "ink" | "vermilion" | "gold" | "jade" | "muted" }> = ({
  monster,
  size,
  className,
  tone = "ink",
}) => {
  const src = artFor("creatures", monster.id);
  return src ? (
    <img decoding="async" src={src} alt="" aria-hidden="true" width={size} height={size} className={cx("shrink-0 object-contain", className)} style={{ width: size, height: size }} />
  ) : (
    <Seal glyph={KIND_GLYPH[monster.kind]} tone={tone} size={size} className={className} />
  );
};

export const HuntStage: React.FC<{
  monster: MonsterDef;
  heroPortrait?: string;
  /** Your swing interval and the creature's, in ms. */
  heroMs: number;
  foeMs: number;
  /** Share of the current fight done (0..1): the creature's health bar. */
  fightDone: number;
  hit: number;
  foeHit: number;
  className?: string;
  /** Your fighting style: shapes the strike effect. */
  combatStyle?: CombatStyle;
}> = ({ monster, heroPortrait, heroMs, foeMs, fightDone, hit, foeHit, className, combatStyle }) => {
  const foeHp = Math.max(0, 1 - fightDone);
  return (
    <div
      className={cx("hs-root relative h-[132px] overflow-hidden rounded-md border border-ink/10", className)}
      style={{ background: `url(${inkMountains}) center 35% / cover no-repeat, linear-gradient(var(--paper-4), var(--paper-2))` }}
      aria-hidden="true"
    >
      <style>{STAGE_CSS}</style>
      <div className="absolute inset-x-3 bottom-4 h-px bg-ink/15" />
      {/* You */}
      <div className="hs-hero absolute bottom-5 left-5" style={{ animationDuration: `${heroMs}ms` }}>
        {heroPortrait ? (
          <img decoding="async" src={heroPortrait} alt="" className="h-[74px] w-[58px] rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]" />
        ) : (
          <Seal glyph="主" tone="vermilion" size={58} />
        )}
      </div>
      {/* The strike, at the peak of your lunge (same cycle as the lunge). */}
      <div className="hs-strike absolute bottom-10 left-[42%]" style={{ animationDuration: `${heroMs}ms` }}>
        <StrikeFx style={combatStyle} color="#1b7a58" size={46} />
      </div>
      <span className="hs-dmg absolute right-16 top-6 text-[15px] font-extrabold tabular-nums text-vermilion" style={{ animationDuration: `${heroMs}ms` }}>
        −{Math.round(hit).toLocaleString()}
      </span>
      {/* It */}
      <div className="hs-foe absolute bottom-5 right-5" style={{ animationDuration: `${foeMs}ms` }}>
        <div className="hs-foe-hit" style={{ animationDuration: `${heroMs}ms` }}>
          <CreatureArt monster={monster} size={70} />
        </div>
      </div>
      <span className="hs-dmg absolute left-16 top-8 text-[13px] font-bold tabular-nums text-ink-2" style={{ animationDuration: `${foeMs}ms`, animationDelay: `${-foeMs * 0.31}ms` }}>
        −{Math.round(foeHit).toLocaleString()}
      </span>
      {/* Its health */}
      <div className="absolute right-3 top-2 w-[42%]">
        <div className="h-1.5 overflow-hidden rounded-full bg-ink/15">
          <div className="h-full rounded-full bg-vermilion w-full transition-transform duration-700 ease-out" style={{ transform: `translateX(${foeHp * 100 - 100}%)` }} />
        </div>
      </div>
    </div>
  );
};

const STAGE_CSS = `
.hs-hero { animation: hsLunge infinite ease-in-out; transform-origin: bottom center; }
.hs-foe { animation: hsLungeBack infinite ease-in-out; transform-origin: bottom center; }
.hs-foe-hit { animation: hsShake infinite linear; }
.hs-dmg { opacity: 0; animation: hsFloat infinite ease-out; }
.hs-strike { opacity: 0; animation: hsStrike infinite linear; transform-origin: center; }
@keyframes hsStrike { 0%, 77% { opacity: 0; transform: scale(0.5) } 81% { opacity: 1; transform: scale(1.05) } 90% { opacity: 0; transform: scale(1.3) } 100% { opacity: 0 } }
@keyframes hsLunge { 0%, 70%, 100% { transform: translateX(0) } 80% { transform: translateX(26px) scale(1.04) } 88% { transform: translateX(8px) } }
@keyframes hsLungeBack { 0%, 40%, 100% { transform: translateX(0) } 50% { transform: translateX(-22px) scale(1.04) } 58% { transform: translateX(-6px) } }
@keyframes hsShake { 0%, 78%, 100% { transform: translateX(0) } 81% { transform: translateX(5px) rotate(2deg) } 85% { transform: translateX(-4px) } 89% { transform: translateX(2px) } }
@keyframes hsFloat { 0%, 79% { opacity: 0; transform: translateY(6px) scale(0.85) } 83% { opacity: 1; transform: translateY(0) scale(1.1) } 100% { opacity: 0; transform: translateY(-18px) scale(1) } }
@media (prefers-reduced-motion: reduce) { .hs-hero, .hs-foe, .hs-foe-hit, .hs-dmg, .hs-strike { animation: none !important; } .hs-strike { opacity: 0; } .hs-dmg { opacity: 0; } }
`;
