import { StrikeFx, strikeAnimClass } from "./world/StrikeFx";
import { creatureFacesRight } from "../data/groveCreatures";
import type { CombatStyle } from "../types/martial";
import React from "react";
import inkMountains from "../art/ink-mountains.webp";
import { AlertTriangle, Shield, Zap } from "lucide-react";
import { CombatState, Companion } from "../types/game";
import { DaoImg } from "./DaoImg";
import { ProgressBar, Seal } from "./ui";
import { Tag } from "./world/parts";
import { artFor } from "../data/artRegistry";
import "./world/huntStage.css";

/**
 * Pluggable Combat Sprite Registry.
 * Add real sprite image URLs (PNG/WebP/SVG) to any slot here to replace the
 * placeholder miniature figures without changing combat or animation logic.
 */
export interface CombatSpriteSlot {
  spriteUrl?: string;
  primaryColor: string;
  accentColor: string;
  cloakColor: string;
}

export const COMBAT_SPRITE_SLOTS: {
  protagonistByCostume: Record<string, CombatSpriteSlot>;
  companionByRole: Record<Companion["combatRole"], CombatSpriteSlot>;
  enemyByKind: Record<"guardian" | "beast", CombatSpriteSlot>;
} = {
  protagonistByCostume: {
    novice_jade: {
      primaryColor: "#1b7a58",
      accentColor: "#e8b954",
      cloakColor: "#d8eee3",
    },
    crimson_marshal: {
      primaryColor: "#9e2433",
      accentColor: "#e8b954",
      cloakColor: "#f2cbd0",
    },
    snow_immortal: {
      primaryColor: "#2d7888",
      accentColor: "#d6f2f7",
      cloakColor: "#e8f6f9",
    },
    obsidian_villain: {
      primaryColor: "#593b8b",
      accentColor: "#d9b97e",
      cloakColor: "#dcd2ef",
    },
    nine_heavens_monarch: {
      primaryColor: "#a46a10",
      accentColor: "#ffe08c",
      cloakColor: "#faeccb",
    },
  },
  companionByRole: {
    Vanguard: {
      primaryColor: "#9e2433",
      accentColor: "#e8b954",
      cloakColor: "#f5dbe0",
    },
    Tactician: {
      primaryColor: "#593b8b",
      accentColor: "#c8b5e3",
      cloakColor: "#e8dff5",
    },
    Support: {
      primaryColor: "#1b7a58",
      accentColor: "#9ecdb9",
      cloakColor: "#d8eee3",
    },
  },
  enemyByKind: {
    guardian: {
      primaryColor: "#851c29",
      accentColor: "#d48d46",
      cloakColor: "#f0cdd2",
    },
    beast: {
      primaryColor: "#6d214f",
      accentColor: "#e06d53",
      cloakColor: "#ebd2e1",
    },
  },
};

const HeroMiniSprite: React.FC<{
  slot: CombatSpriteSlot;
  shielded?: boolean;
  counterReady?: boolean;
}> = ({ slot, shielded, counterReady }) => {
  if (slot.spriteUrl) {
    return (
      <DaoImg
        src={slot.spriteUrl}
        alt=""
        className="h-16 w-16 object-contain drop-shadow-md"
      />
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 drop-shadow-sm" aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="30" cy="58" rx="16" ry="4" fill="#1d1e23" opacity="0.18" />
      {/* Counter aura ring */}
      {counterReady && (
        <circle
          cx="30"
          cy="34"
          r="24"
          fill="none"
          stroke="#e8b954"
          strokeWidth="2"
          strokeDasharray="5 3"
        />
      )}
      {/* Jade shield dome */}
      {shielded && (
        <circle
          cx="31"
          cy="33"
          r="26"
          fill="#1b7a58"
          fillOpacity="0.14"
          stroke="#1b7a58"
          strokeWidth="2"
        />
      )}
      {/* Flowing cultivator robe & sash */}
      <path
        d="M21 29 L38 29 L43 54 L16 54 Z"
        fill={slot.cloakColor}
        stroke={slot.primaryColor}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M24 31 L34 31 L36 44 L23 44 Z" fill={slot.primaryColor} />
      <rect x="23" y="37" width="12" height="3" rx="1" fill={slot.accentColor} />
      {/* Head & topknot */}
      <circle cx="30" cy="19" r="7" fill="#f7dec8" stroke="#1d1e23" strokeWidth="1.5" />
      <path
        d="M23 18 C24 11, 36 11, 37 18 C34 15, 26 15, 23 18 Z"
        fill="#1d1e23"
      />
      <circle cx="30" cy="10" r="3" fill="#1d1e23" />
      <rect x="28" y="8" width="4" height="2" rx="1" fill={slot.accentColor} />
      {/* Spirit Blade */}
      <path
        d="M36 36 L55 19 L57 21 L38 39 Z"
        fill="#eaf6f3"
        stroke={slot.primaryColor}
        strokeWidth="1.6"
      />
      <line
        x1="34"
        y1="34"
        x2="40"
        y2="40"
        stroke={slot.accentColor}
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
};

const AllyMiniSprite: React.FC<{
  slot: CombatSpriteSlot;
  role: Companion["combatRole"];
  name: string;
}> = ({ slot, role, name }) => {
  if (slot.spriteUrl) {
    return (
      <DaoImg
        src={slot.spriteUrl}
        alt={name}
        className="h-10 w-10 object-contain drop-shadow"
      />
    );
  }
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10 drop-shadow-sm" aria-hidden="true">
      <ellipse cx="24" cy="43" rx="11" ry="3" fill="#1d1e23" opacity="0.16" />
      <path
        d="M17 22 L31 22 L34 40 L14 40 Z"
        fill={slot.cloakColor}
        stroke={slot.primaryColor}
        strokeWidth="1.8"
      />
      <circle cx="24" cy="15" r="5.5" fill="#f7dec8" stroke="#1d1e23" strokeWidth="1.4" />
      <path d="M18 14 C19 8, 29 8, 30 14 Z" fill="#2b211b" />
      {role === "Vanguard" && (
        <line x1="29" y1="29" x2="42" y2="16" stroke={slot.primaryColor} strokeWidth="2.2" strokeLinecap="round" />
      )}
      {role === "Tactician" && (
        <circle cx="35" cy="24" r="3.5" fill={slot.accentColor} stroke={slot.primaryColor} strokeWidth="1.4" />
      )}
      {role === "Support" && (
        <path d="M35 20 L35 28 M31 24 L39 24" stroke={slot.primaryColor} strokeWidth="2.2" strokeLinecap="round" />
      )}
    </svg>
  );
};

const EnemyMiniSprite: React.FC<{
  slot: CombatSpriteSlot;
  kind: "guardian" | "beast";
  telegraph?: boolean;
}> = ({ slot, kind, telegraph }) => {
  if (slot.spriteUrl) {
    return (
      <DaoImg
        src={slot.spriteUrl}
        alt=""
        className="h-16 w-16 object-contain drop-shadow-md"
      />
    );
  }
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16 drop-shadow-sm" aria-hidden="true">
      <ellipse cx="34" cy="58" rx="17" ry="4" fill="#1d1e23" opacity="0.2" />
      {telegraph && (
        <circle
          cx="34"
          cy="34"
          r="25"
          fill="#9e2433"
          fillOpacity="0.12"
          stroke="#9e2433"
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
      )}
      {kind === "guardian" ? (
        <>
          {/* Armored Sect Guardian */}
          <path
            d="M22 27 L46 27 L50 54 L18 54 Z"
            fill={slot.cloakColor}
            stroke={slot.primaryColor}
            strokeWidth="2"
          />
          <path d="M25 29 L43 29 L41 44 L27 44 Z" fill={slot.primaryColor} />
          <path d="M19 27 L27 24 L27 32 Z M49 27 L41 24 L41 32 Z" fill={slot.accentColor} />
          <circle cx="34" cy="18" r="7.5" fill="#ecd2c2" stroke="#1d1e23" strokeWidth="1.5" />
          <path d="M26 16 L34 9 L42 16 Z" fill={slot.primaryColor} />
          {/* Halberd / Demon Blade pointing left */}
          <path
            d="M26 37 L7 20 L10 18 L28 35 Z"
            fill="#f5e6e8"
            stroke={slot.primaryColor}
            strokeWidth="1.8"
          />
        </>
      ) : (
        <>
          {/* Spirit Beast */}
          <path
            d="M18 39 C18 25, 48 23, 51 39 L48 53 L20 53 Z"
            fill={slot.cloakColor}
            stroke={slot.primaryColor}
            strokeWidth="2"
          />
          <circle cx="24" cy="27" r="9.5" fill={slot.primaryColor} />
          {/* Beast Horns & Glowing Eyes */}
          <path
            d="M19 19 L14 9 L23 16 M29 19 L34 9 L26 16"
            fill={slot.accentColor}
            stroke="#1d1e23"
            strokeWidth="1.2"
          />
          <circle cx="21" cy="26" r="1.8" fill="#ffe08c" />
          <circle cx="26" cy="26" r="1.8" fill="#ffe08c" />
          <path d="M12 37 L22 34 L16 42 Z" fill="#fffdf8" stroke={slot.primaryColor} strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
};

interface CombatArenaStageProps {
  combat: CombatState;
  /** The place's painting behind the fight (a grove's hunting ground, a realm's domain); the ink ridge without it. */
  backdrop?: string;
  protagonistName: string;
  costumeId: string;
  weaponName: string;
  enemyName: string;
  enemyKind: "guardian" | "beast";
  /** What the foe is called under its bar, when not a guardian or a beast (a venture's champion). */
  enemyLabel?: string;
  enemyAtk: number;
  partyMembers: Companion[];
  techName: string;
  techElement: string;
  techMasteryLevel: number;
  critChancePct: number;
  lifestealPct: number;
  /** Your fighting style: shapes the strike effect (sword arc, sword-light streak, Qi burst). */
  combatStyle?: CombatStyle;
  /** The foe's painting; `silhouette` draws it as an ink shape (a stand-in of its kind). */
  enemyArt?: { src: string; silhouette?: boolean };
  /** A Son of Destiny's words (game/invaderVoice.ts): a band over the stage that fades in and out by itself, laid
   *  over the fight so nothing moves. `id` changes for each new line. */
  speech?: { id: string; speaker: string; text: string; note?: string; noteTone?: "jade" | "vermilion" } | null;
}

/** Your pose for the blow, by fighting style (figures/hero). */
const STRIKE_POSE: Record<CombatStyle, string> = { blade: "blade_strike", flyingsword: "flyingsword_cast", spellcraft: "spellcraft_cast" };

/**
 * A painted cut-out standing on the arena floor. `flash` is a second pose that shows for the
 * moment of a blow (or of being hit) and then gives way to the stance again.
 */
const Cutout: React.FC<{ src: string; flash?: string; w: number; h: number; className?: string }> = ({ src, flash, w, h, className }) => (
  <div className={`relative ${className ?? ""}`} style={{ width: w, height: h }}>
    <img src={src} alt="" decoding="async" className={`absolute inset-0 h-full w-full object-contain object-bottom ${flash ? "ca-pose-out" : ""}`} />
    {flash && <img src={flash} alt="" decoding="async" className="ca-pose-in absolute inset-0 h-full w-full object-contain object-bottom" />}
  </div>
);
const FloorShadow: React.FC<{ w: number }> = ({ w }) => (
  <div aria-hidden="true" className="mx-auto -mt-1.5 h-2 rounded-[50%] bg-ink/20 blur-[2px]" style={{ width: w }} />
);

export const CombatArenaStage: React.FC<CombatArenaStageProps> = ({
  combat,
  protagonistName,
  costumeId,
  weaponName,
  enemyName,
  enemyKind,
  enemyLabel,
  enemyAtk,
  partyMembers,
  techName,
  techElement,
  techMasteryLevel,
  critChancePct,
  lifestealPct,
  combatStyle,
  enemyArt,
  backdrop,
  speech,
}) => {
  const stamp = combat.roundStamp ?? combat.turn;
  const heroSlot =
    COMBAT_SPRITE_SLOTS.protagonistByCostume[costumeId] ??
    COMBAT_SPRITE_SLOTS.protagonistByCostume.novice_jade;
  const enemySlot = COMBAT_SPRITE_SLOTS.enemyByKind[enemyKind];

  const heroPct = Math.max(0, Math.min(100, (combat.playerHp / combat.playerMaxHp) * 100));
  const enemyPct = Math.max(0, Math.min(100, (combat.enemyHp / combat.enemyMaxHp) * 100));
  const spirit = combat.heroSpirit ?? 25;

  const didHeroAttack =
    combat.turn > 1 &&
    combat.activeActorId !== "enemy" &&
    (combat.lastHitDmg ?? 0) > 0 &&
    !combat.lastPlayerDodged;
  const didHeroDodge = Boolean(combat.lastPlayerDodged);
  const didHeroTakeHit = (combat.lastEnemyDmg ?? 0) > 0;
  const didEnemyTakeHit = (combat.lastHitDmg ?? 0) > 0;
  const didEnemyLunge = combat.turn > 1 && combat.outcome !== "victory";

  const heroAnimClass = didHeroDodge
    ? "anim-dodge-back"
    : didHeroAttack
    ? "anim-dash-right"
    : didHeroTakeHit
    ? "anim-hit-shake fx-at-impact"
    : "anim-idle-stance";

  // Painted cut-outs (figures/hero): the stance, and the blow or the flinch for this round.
  const heroReady = artFor("figures/hero", "ready", "mid");
  const heroFlash = didHeroAttack
    ? artFor("figures/hero", combat.lastActionKind === "palm" ? "spellcraft_cast" : STRIKE_POSE[combatStyle ?? "blade"], "mid")
    : didHeroTakeHit && !didHeroDodge
    ? artFor("figures/hero", "hurt", "mid")
    : undefined;

  // The struck enemy reacts on the impact frame of your dash, with a brief flash.
  const enemyAnimClass = didEnemyTakeHit
    ? "anim-hit-shake fx-at-impact"
    : didEnemyLunge
    ? "anim-dash-left"
    : "anim-idle-stance";

  const slashColor =
    combat.lastActionKind === "palm"
      ? "#e0a53a"
      : combat.lastActionKind === "combo"
      ? "#e0604f"
      : combat.lastActionKind === "dodge"
      ? "#7ab6e2"
      : combat.wasCrit
      ? "#f0b848"
      : "#a9e3cc";

  const floatNum = "anim-float-num inline-block font-extrabold tabular-nums [text-shadow:0_1px_0_rgba(255,250,240,0.9)]";

  return (
    <div className="space-y-2">
      {/* Arena stage: ink-wash ridge, fighters, floating numbers */}
      <div
        className="relative overflow-hidden rounded-lg border border-ink-2/20 px-2.5 pb-3 pt-2"
        style={{ background: "linear-gradient(var(--paper-4), var(--paper-2) 58%, var(--paper-3))" }}
      >
        {backdrop ? (
          // The place itself (playtest: “the groves are missing a background”), under a paper wash so the fighters and
          // their bars stay clear, deeper at the bottom where the health bars sit.
          <>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: `url(${backdrop}) center 40% / cover no-repeat` }} />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(color-mix(in srgb, var(--paper-4) 18%, transparent), color-mix(in srgb, var(--paper-2) 30%, transparent) 45%, color-mix(in srgb, var(--paper-3) 88%, transparent) 78%)" }}
            />
          </>
        ) : (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{ background: `url(${inkMountains}) center 30% / cover no-repeat` }}
          />
        )}
        {/* The red sun and drifting mist only dress the plain ink ridge: over a painted place, stretched to a tall phone
            stage, they swirled like an eclipse (playtest). */}
        {!backdrop && (
        <svg
          viewBox="0 0 400 120"
          preserveAspectRatio="xMidYMid slice"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle cx="320" cy="28" r="12" fill="#a8322a" opacity="0.22" />
          <g className="anim-mist">
            <ellipse cx="110" cy="46" rx="54" ry="8" fill="#fcfbf8" opacity="0.6" />
            <ellipse cx="270" cy="38" rx="64" ry="9" fill="#fcfbf8" opacity="0.5" />
          </g>
        </svg>
        )}
        {/* (A ground line used to sit a fixed 58 px from the bottom; with the result line below the fighters it ran
            through the Spirit labels: playtest. The figures' floor shadows ground them instead.) */}

        {speech && (
          <div
            key={speech.id}
            role="status"
            className="cv-speech pointer-events-none absolute inset-x-2 top-2 z-20 rounded-md bg-[#14100d]/80 px-2.5 py-1.5 text-left shadow-md"
          >
            <span className="block text-[10px] font-bold uppercase tracking-[0.12em] text-[#e8b954]">{speech.speaker}</span>
            <span className="line-clamp-2 block text-[12.5px] italic leading-snug text-[#fbfaf6]">“{speech.text}”</span>
            {speech.note && (
              <span className={`mt-0.5 block text-[11px] font-semibold ${speech.noteTone === "jade" ? "text-[#8fd6b4]" : "text-[#f2a0a8]"}`}>{speech.note}</span>
            )}
          </div>
        )}

        {/* Status badges */}
        <div className="relative z-10 flex min-h-[22px] flex-wrap items-center gap-1">
          {combat.shielded && (
            <Tag tone="jade">
              <Shield className="h-3 w-3" />
              Ward
            </Tag>
          )}
          {combat.counterReady && (
            <Tag tone="gold">
              <Zap className="h-3 w-3" />
              Counter +35%
            </Tag>
          )}
          {combat.enemyTelegraph && combat.outcome === "ongoing" && (
            <Tag tone="vermilion" className="anim-telegraph-pulse ml-auto bg-vermilion/15">
              <AlertTriangle className="h-3 w-3" />
              Heavy strike! Dodge or Guard
            </Tag>
          )}
        </div>

        {/* Fighters */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-1 pt-1">
          {/* Hero + allies */}
          <div className="col-span-5 flex min-w-0 flex-col items-center">
            <div className="relative h-6 w-full text-center">
              {didHeroDodge && (
                <span key={`dodge-${stamp}`} className={`${floatNum} text-[12px] text-[#245a8a]`}>
                  Dodge! +20 Spirit
                </span>
              )}
              {!didHeroDodge && combat.lastFoeMissed && (
                <span key={`hmiss-${stamp}`} className={`${floatNum} text-[12px] text-ink-3`}>
                  Miss
                </span>
              )}
              {!didHeroDodge && didHeroTakeHit && (
                <span
                  key={`ehit-${stamp}`}
                  className={`${floatNum} ${didHeroAttack ? "fx-at-counter" : "fx-at-impact"} text-[15px] text-vermilion`}
                >
                  -{combat.lastEnemyDmg}
                </span>
              )}
              {(combat.lastHealAmt ?? 0) > 0 && (
                <span key={`hheal-${stamp}`} className={`${floatNum} ml-1.5 text-[13px] text-jade`}>
                  +{combat.lastHealAmt}
                </span>
              )}
            </div>

            <div className="flex items-end justify-center gap-0.5">
              {partyMembers.slice(0, 2).map((m) => {
                const allyActing = combat.activeActorId === m.id;
                const allySlot = COMBAT_SPRITE_SLOTS.companionByRole[m.combatRole];
                return (
                  <div
                    key={`${m.id}-${allyActing ? stamp : "idle"}`}
                    className={allyActing ? "anim-dash-right" : "anim-idle-stance"}
                    title={`${m.name} (${m.combatRole})`}
                  >
                    {artFor("figures/companions", m.id, "mid") ? (
                      <div className="-mr-3">
                        <Cutout src={artFor("figures/companions", m.id, "mid")!} w={52} h={66} />
                        <FloorShadow w={34} />
                      </div>
                    ) : (
                      <AllyMiniSprite slot={allySlot} role={m.combatRole} name={m.name} />
                    )}
                  </div>
                );
              })}
              <div key={`hero-sprite-${stamp}`} className={heroAnimClass}>
                {heroReady ? (
                  <div className={combat.shielded ? "drop-shadow-[0_0_6px_rgba(27,122,88,0.55)]" : combat.counterReady ? "drop-shadow-[0_0_6px_rgba(232,185,84,0.7)]" : undefined}>
                    <Cutout src={heroReady} flash={heroFlash} w={74} h={92} />
                    <FloorShadow w={46} />
                  </div>
                ) : (
                  <HeroMiniSprite slot={heroSlot} shielded={combat.shielded} counterReady={combat.counterReady} />
                )}
              </div>
            </div>

            <div className="mt-1.5 w-full">
              <div className="flex items-baseline justify-between gap-1 text-[11px] font-bold text-ink">
                <span className="truncate">{protagonistName}</span>
                <span className="shrink-0 tabular-nums text-jade">
                  {Math.max(0, combat.playerHp)}
                  <span className="font-medium text-ink-3">/{combat.playerMaxHp}</span>
                </span>
              </div>
              <ProgressBar value={heroPct / 100} tone="jade" size="lg" label="Your health" className="mt-0.5" />
              <ProgressBar value={spirit / 100} tone="violet" size="sm" label="Spirit" className="mt-1" />
              <div className="mt-0.5 flex justify-between text-[10px] text-ink-3">
                <span>Spirit</span>
                <span className="tabular-nums">{spirit}/100</span>
              </div>
            </div>
          </div>

          {/* Clash */}
          <div className="col-span-2 flex flex-col items-center justify-center pb-12">
            {combat.turn > 1 && combat.outcome === "ongoing" ? (
              didHeroDodge ? (
                <div
                  key={`evade-${stamp}`}
                  className="anim-slash-arc grid h-11 w-11 place-items-center rounded-full bg-[#245a8a]/12 text-[10px] font-bold text-[#245a8a]"
                >
                  Evade
                </div>
              ) : (
                <div
                  key={`arc-${stamp}`}
                  className={`${combat.lastActionKind === "palm" ? "fx-strike-burst" : strikeAnimClass(combatStyle)} fx-at-impact grid h-14 w-14 place-items-center`}
                  aria-hidden="true"
                >
                  <StrikeFx style={combat.lastActionKind === "palm" ? "spellcraft" : combatStyle} color={slashColor} />
                </div>
              )
            ) : (
              <Seal glyph="鬥" size={34} />
            )}
          </div>

          {/* Enemy */}
          <div className="col-span-5 flex min-w-0 flex-col items-center">
            <div className="relative h-6 w-full text-center">
              {didEnemyTakeHit && (
                <span
                  key={`edmg-${stamp}`}
                  className={`${floatNum} fx-at-impact ${combat.wasCrit ? "text-[18px] text-gold" : "text-[15px] text-vermilion"}`}
                >
                  {combat.wasCrit ? "Crit! " : ""}-{combat.lastHitDmg}
                </span>
              )}
              {(combat.lastHeroMissed || (didHeroDodge && !didEnemyTakeHit)) && (
                <span key={`emiss-${stamp}`} className={`${floatNum} text-[12px] text-ink-3`}>
                  Miss
                </span>
              )}
            </div>

            <div key={`enemy-sprite-${stamp}`} className={enemyAnimClass}>
              <div className={didEnemyTakeHit ? "fx-hit-flash fx-at-impact" : undefined}>
                {enemyArt ? (
                  <div className={combat.enemyTelegraph && combat.outcome === "ongoing" ? "anim-telegraph-pulse drop-shadow-[0_0_8px_rgba(158,36,51,0.6)]" : undefined}>
                    {enemyArt.silhouette ? (
                      <div className="hs-silhouette relative" style={{ width: 96, height: 92 }}>
                        <div className="hs-silhouette-ink absolute inset-0" style={{ WebkitMaskImage: `url(${enemyArt.src})`, maskImage: `url(${enemyArt.src})`, transform: creatureFacesRight(enemyArt.src) ? "scaleX(-1)" : undefined }} />
                      </div>
                    ) : (
                      // A painting that faces right is mirrored, so the foe faces you (groveCreatures.ts).
                      <Cutout src={enemyArt.src} w={96} h={92} className={creatureFacesRight(enemyArt.src) ? "-scale-x-100" : undefined} />
                    )}
                    <FloorShadow w={64} />
                  </div>
                ) : (
                  <EnemyMiniSprite slot={enemySlot} kind={enemyKind} telegraph={combat.enemyTelegraph && combat.outcome === "ongoing"} />
                )}
              </div>
            </div>

            <div className="mt-1.5 w-full">
              <div className="flex items-baseline justify-between gap-1 text-[11px] font-bold text-ink">
                <span className="truncate">{enemyName}</span>
                <span className="shrink-0 tabular-nums text-vermilion">
                  {Math.max(0, combat.enemyHp)}
                  <span className="font-medium text-ink-3">/{combat.enemyMaxHp}</span>
                </span>
              </div>
              <ProgressBar value={enemyPct / 100} tone="vermilion" size="lg" label="Enemy health" className="mt-0.5" />
              <div className="mt-1.5 flex justify-between text-[10px] text-ink-3">
                <span>{enemyLabel ?? (enemyKind === "guardian" ? "Guardian" : "Spirit Beast")}</span>
                <span className="tabular-nums">ATK {enemyAtk}</span>
              </div>
            </div>
          </div>
        </div>

        {combat.lastSkillText && (
          <p
            key={`skill-${stamp}`}
            className="anim-stagger relative z-10 mt-2 border-t border-[color:var(--hairline)] pt-1.5 text-center text-[12px] font-semibold text-[#8a6418]"
          >
            {combat.lastSkillText}
          </p>
        )}
      </div>

      {/* Loadout */}
      <div className="flex flex-wrap items-center gap-1">
        <Tag tone="jade">{weaponName}</Tag>
        <Tag tone="violet">
          {techName} · {techElement} Mv.{techMasteryLevel}
        </Tag>
        <Tag>Crit {critChancePct}%</Tag>
        {lifestealPct > 0 && <Tag tone="jade">Leech {lifestealPct}%</Tag>}
      </div>
    </div>
  );
};
