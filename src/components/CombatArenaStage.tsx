import React from "react";
import { AlertTriangle, Shield, Sparkles, Zap } from "lucide-react";
import { CombatState, Companion } from "../types/game";
import { DaoImg } from "./DaoImg";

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
      <ellipse cx="30" cy="58" rx="16" ry="4" fill="#221d18" opacity="0.18" />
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
      <circle cx="30" cy="19" r="7" fill="#f7dec8" stroke="#221d18" strokeWidth="1.5" />
      <path
        d="M23 18 C24 11, 36 11, 37 18 C34 15, 26 15, 23 18 Z"
        fill="#221d18"
      />
      <circle cx="30" cy="10" r="3" fill="#221d18" />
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
      <ellipse cx="24" cy="43" rx="11" ry="3" fill="#221d18" opacity="0.16" />
      <path
        d="M17 22 L31 22 L34 40 L14 40 Z"
        fill={slot.cloakColor}
        stroke={slot.primaryColor}
        strokeWidth="1.8"
      />
      <circle cx="24" cy="15" r="5.5" fill="#f7dec8" stroke="#221d18" strokeWidth="1.4" />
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
      <ellipse cx="34" cy="58" rx="17" ry="4" fill="#221d18" opacity="0.2" />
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
          <circle cx="34" cy="18" r="7.5" fill="#ecd2c2" stroke="#221d18" strokeWidth="1.5" />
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
            stroke="#221d18"
            strokeWidth="1.2"
          />
          <circle cx="21" cy="26" r="1.8" fill="#ffe08c" />
          <circle cx="26" cy="26" r="1.8" fill="#ffe08c" />
          <path d="M12 37 L22 34 L16 42 Z" fill="#fffaf0" stroke={slot.primaryColor} strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
};

interface CombatArenaStageProps {
  combat: CombatState;
  protagonistName: string;
  costumeId: string;
  weaponName: string;
  enemyName: string;
  enemyKind: "guardian" | "beast";
  enemyAtk: number;
  partyMembers: Companion[];
  techName: string;
  techElement: string;
  techMasteryLevel: number;
  critChancePct: number;
  lifestealPct: number;
}

export const CombatArenaStage: React.FC<CombatArenaStageProps> = ({
  combat,
  protagonistName,
  costumeId,
  weaponName,
  enemyName,
  enemyKind,
  enemyAtk,
  partyMembers,
  techName,
  techElement,
  techMasteryLevel,
  critChancePct,
  lifestealPct,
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
    ? "anim-hit-shake"
    : "anim-idle-stance";

  const enemyAnimClass = didEnemyTakeHit
    ? "anim-hit-shake"
    : didEnemyLunge
    ? "anim-dash-left"
    : "anim-idle-stance";

  const slashColor =
    combat.lastActionKind === "palm"
      ? "#a46a10"
      : combat.lastActionKind === "combo"
      ? "#9e2433"
      : combat.lastActionKind === "dodge"
      ? "#245a8a"
      : combat.wasCrit
      ? "#a46a10"
      : "#1b7a58";

  return (
    <div className="space-y-2.5">
      {/* Miniature Character Battleground Stage */}
      <div className="relative overflow-hidden rounded-xl border border-[#c9b99c] bg-gradient-to-b from-[#e9e2d2] via-[#f7f1e3] to-[#e6dcc6] px-3 py-4 shadow-inner">
        {/* Ink-wash mountain ridge background + drifting mist */}
        <svg
          viewBox="0 0 400 120"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          aria-hidden="true"
        >
          <path d="M0 105 L70 54 L135 90 L215 36 L295 85 L350 48 L400 95 L400 120 L0 120 Z" fill="#8b7d65" />
          <circle cx="320" cy="28" r="14" fill="#a46a10" opacity="0.45" />
          <g className="anim-mist">
            <ellipse cx="110" cy="46" rx="54" ry="8" fill="#faf5ea" opacity="0.55" />
            <ellipse cx="270" cy="38" rx="64" ry="9" fill="#faf5ea" opacity="0.45" />
          </g>
        </svg>

        {/* Ground Horizon Line */}
        <div
          className="pointer-events-none absolute inset-x-4 bottom-6 h-px bg-[#b8a789]/60"
          aria-hidden="true"
        />

        {/* Arena Status Badges */}
        <div className="relative z-10 mb-2 flex flex-wrap items-center justify-between gap-1.5 text-[10px] font-semibold">
          <div className="flex flex-wrap items-center gap-1">
            {combat.shielded && (
              <span className="flex items-center gap-0.5 rounded border border-[#1b7a58]/40 bg-[#e4f2eb] px-1.5 py-0.5 text-[#145c42]">
                <Shield className="h-2.5 w-2.5" />
                Ward Active
              </span>
            )}
            {combat.counterReady && (
              <span className="flex items-center gap-0.5 rounded border border-[#a46a10]/50 bg-[#f9efdc] px-1.5 py-0.5 text-[#8a570b]">
                <Zap className="h-2.5 w-2.5" />
                Counter +35% Ready
              </span>
            )}
          </div>

          {combat.enemyTelegraph && combat.outcome === "ongoing" && (
            <span className="anim-telegraph-pulse flex items-center gap-1 rounded border border-[#9e2433]/60 bg-[#fae9ec] px-2 py-0.5 text-[#851c29]">
              <AlertTriangle className="h-2.5 w-2.5" />
              Heavy Strike Incoming! (Dodge or Guard)
            </span>
          )}
        </div>

        {/* Left / Center / Right Stage Fighters */}
        <div className="relative z-10 grid grid-cols-12 items-end gap-1 pt-2">
          {/* Left: Hero + Allies Sprite Cluster */}
          <div className="col-span-5 flex flex-col items-center">
            {/* Miniature Floating Numbers */}
            <div className="relative h-6 w-full text-center">
              {didHeroDodge && (
                <span
                  key={`dodge-${stamp}`}
                  className="anim-float-num inline-block rounded bg-[#e3edf6] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#245a8a] shadow-sm"
                >
                  DODGE! +20 Spirit
                </span>
              )}
              {!didHeroDodge && didHeroTakeHit && (
                <span
                  key={`ehit-${stamp}`}
                  className="anim-float-num inline-block font-mono text-xs font-bold text-[#9e2433] drop-shadow"
                >
                  -{combat.lastEnemyDmg}
                </span>
              )}
              {(combat.lastHealAmt ?? 0) > 0 && (
                <span
                  key={`hheal-${stamp}`}
                  className="anim-float-num ml-1.5 inline-block font-mono text-[11px] font-bold text-[#145c42] drop-shadow"
                >
                  +{combat.lastHealAmt} HP
                </span>
              )}
            </div>

            {/* Miniature Sprites Row */}
            <div className="flex items-end justify-center gap-1">
              {partyMembers.slice(0, 2).map((m) => {
                const allyActing = combat.activeActorId === m.id;
                const allySlot = COMBAT_SPRITE_SLOTS.companionByRole[m.combatRole];
                return (
                  <div
                    key={`${m.id}-${allyActing ? stamp : "idle"}`}
                    className={allyActing ? "anim-dash-right" : "anim-idle-stance"}
                    title={`${m.name} (${m.combatRole})`}
                  >
                    <AllyMiniSprite slot={allySlot} role={m.combatRole} name={m.name} />
                  </div>
                );
              })}

              <div key={`hero-sprite-${stamp}`} className={heroAnimClass}>
                <HeroMiniSprite
                  slot={heroSlot}
                  shielded={combat.shielded}
                  counterReady={combat.counterReady}
                />
              </div>
            </div>

            {/* Miniature Hero Name & Health Bar */}
            <div className="mt-1 w-full max-w-[148px]">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#145c42]">
                <span className="truncate">{protagonistName}</span>
                <span className="font-mono tabular-nums">
                  {Math.max(0, combat.playerHp)}
                </span>
              </div>
              <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full border border-[#9ecdb9] bg-[#d8eee3]">
                <div
                  className="h-full rounded-full bg-[#1b7a58] transition-[width] duration-150 ease-out"
                  style={{ width: `${heroPct}%` }}
                />
              </div>
              <div className="mt-0.5 flex items-center justify-between text-[9px] text-[#593b8b]">
                <span>Spirit</span>
                <span className="font-mono tabular-nums">{spirit}/100</span>
              </div>
            </div>
          </div>

          {/* Center: Clash / Slash / Dodge Exchange Visual */}
          <div className="col-span-2 flex flex-col items-center justify-center pb-8">
            {combat.turn > 1 && combat.outcome === "ongoing" ? (
              didHeroDodge ? (
                <div
                  key={`evade-${stamp}`}
                  className="anim-slash-arc flex h-12 w-12 items-center justify-center rounded-full border border-[#245a8a]/40 bg-[#e3edf6]/90 text-[10px] font-bold text-[#245a8a]"
                >
                  EVADE
                </div>
              ) : (
                <div
                  key={`arc-${stamp}`}
                  className="anim-slash-arc flex h-14 w-14 items-center justify-center"
                  aria-hidden="true"
                >
                  <svg viewBox="0 0 64 64" className="h-14 w-14">
                    <path
                      d="M12 50 C 24 18, 42 14, 54 12 C 44 26, 30 36, 16 54 Z"
                      fill={slashColor}
                      opacity="0.92"
                    />
                    <path
                      d="M18 48 C 28 24, 40 20, 50 18"
                      stroke="#faf5ea"
                      strokeWidth="2.5"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              )
            ) : (
              <div
                className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#d8ad4c] bg-[#faf5ea] text-xs font-bold text-[#9e2433] shadow-sm"
                style={{ fontFamily: "var(--font-display)" }}
              >
                鬥
              </div>
            )}
          </div>

          {/* Right: Enemy Sprite */}
          <div className="col-span-5 flex flex-col items-center">
            {/* Enemy Damage Popup */}
            <div className="relative h-6 w-full text-center">
              {didEnemyTakeHit && (
                <span
                  key={`edmg-${stamp}`}
                  className={`anim-float-num inline-block font-mono font-bold drop-shadow ${
                    combat.wasCrit
                      ? "text-sm text-[#a46a10]"
                      : "text-xs text-[#9e2433]"
                  }`}
                >
                  {combat.wasCrit ? "CRIT! " : ""}-{combat.lastHitDmg}
                </span>
              )}
              {didHeroDodge && !didEnemyTakeHit && (
                <span
                  key={`emiss-${stamp}`}
                  className="anim-float-num inline-block font-mono text-[11px] font-semibold text-[#5c5243]"
                >
                  MISS!
                </span>
              )}
            </div>

            <div key={`enemy-sprite-${stamp}`} className={enemyAnimClass}>
              <EnemyMiniSprite
                slot={enemySlot}
                kind={enemyKind}
                telegraph={combat.enemyTelegraph && combat.outcome === "ongoing"}
              />
            </div>

            {/* Miniature Enemy Name & Health Bar */}
            <div className="mt-1 w-full max-w-[148px]">
              <div className="flex items-center justify-between text-[10px] font-bold text-[#851c29]">
                <span className="truncate">{enemyName}</span>
                <span className="font-mono tabular-nums">
                  {Math.max(0, combat.enemyHp)}
                </span>
              </div>
              <div className="mt-0.5 h-2 w-full overflow-hidden rounded-full border border-[#deb1b7] bg-[#edd2d6]">
                <div
                  className="h-full rounded-full bg-[#9e2433] transition-[width] duration-150 ease-out"
                  style={{ width: `${enemyPct}%` }}
                />
              </div>
              <div className="mt-0.5 flex items-center justify-between text-[9px] text-[#5c5243]">
                <span>{enemyKind === "guardian" ? "Guardian" : "Spirit Beast"}</span>
                <span className="font-mono tabular-nums">ATK {enemyAtk}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Last Exchange Callout */}
        {combat.lastSkillText && (
          <p className="relative z-10 mt-2.5 border-t border-[#d5c7ad] pt-2 text-center text-xs font-semibold text-[#a46a10]">
            {combat.lastSkillText}
          </p>
        )}
      </div>

      {/* Equipped Loadout & Technique Impact Strip */}
      <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] px-2.5 py-1.5 text-[10.5px] text-[#4a4033]">
        <span className="flex items-center gap-1 font-semibold text-[#221d18]">
          <Sparkles className="h-3 w-3 text-[#a46a10]" />
          Loadout:
        </span>
        <span className="rounded border border-[#c9b99c] bg-[#faf5ea] px-1.5 py-0.5 font-medium text-[#1b7a58]">
          {weaponName}
        </span>
        <span className="rounded border border-[#c9b99c] bg-[#faf5ea] px-1.5 py-0.5 font-medium text-[#593b8b]">
          {techName} ({techElement} · Mv.{techMasteryLevel})
        </span>
        <span className="rounded border border-[#c9b99c] bg-[#faf5ea] px-1.5 py-0.5 font-mono tabular-nums">
          Crit {critChancePct}%
        </span>
        {lifestealPct > 0 && (
          <span className="rounded border border-[#c9b99c] bg-[#faf5ea] px-1.5 py-0.5 font-mono tabular-nums text-[#145c42]">
            Leech {lifestealPct}%
          </span>
        )}
      </div>
    </div>
  );
};
