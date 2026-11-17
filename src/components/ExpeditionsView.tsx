import React, { useEffect, useState } from "react";
import {
  Swords,
  Shield,
  Clock,
  CheckCircle2,
  Crown,
  Users,
  Sparkles,
  MessageSquare,
  ScrollText,
  Compass,
  Pause,
  Play,
  FastForward,
  RotateCcw,
} from "lucide-react";
import { REALM_TARGETS, TRAINING_MISSIONS } from "../data/gameData";
import { MAIDEN_QUESTLINES } from "../data/skillsAndQuests";
import { RESOURCES, SECRET_GROVES } from "../data/craftingData";
import { formatDuration } from "../data/timedActions";
import {
  ActiveMission,
  CombatState,
  Companion,
  FameState,
  ScrollKey,
  PillKey,
  ResourceKey,
  CropKey,
} from "../types/game";
import { costLines } from "../data/sectBuildings";
import { CostChips } from "./SectBuildingPanels";

const EXPEDITION_DRAGON_IMAGE =
  "/src/assets/images/expedition_dragon_inkwash_1794843255056.jpg";

export type ExpSubView = "raids" | "groves" | "training" | "fame";

interface ExpeditionsViewProps {
  subView?: ExpSubView;
  onChangeSubView?: (view: ExpSubView) => void;
  protagonistName?: string;
  protagonistPortrait?: string;
  protagonistFilter?: string;
  protagonistWeaponName?: string;
  companions: Companion[];
  partyIds: string[];
  maxPartySize?: number;
  playerPower: number;
  partySynergy: { bonusPct: number; label: string | null };
  grandGateLevel: number;
  missionTimeMult: number;
  activeMissions: ActiveMission[];
  activeCombat: CombatState | null;
  conqueredRealms: string[];
  destroyedRealms: string[];
  recruitedRulers: string[];
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  domainBenefitCooldowns: Record<string, number>;
  maidenQuests?: Record<string, number>;
  domainBonuses?: {
    activeCount: number;
    qiMult: number;
    powerBonus: number;
    breakBonus: number;
    growBonus: number;
  };
  fame: FameState;
  publicTitle: string;
  scrolls: Record<ScrollKey, number>;
  qiPillCount: number;
  /** All pills (for expedition supplies). */
  pills?: Record<PillKey, number>;
  storyCombatHint?: {
    title: string;
    objectiveLabel: string;
  } | null;
  onTogglePartyMember: (companionId: string) => void;
  onStartCombat: (targetId: string) => void;
  onStartGroveCombat: (groveId: string) => void;
  onCombatAction: (
    action: "strike" | "palm" | "guard" | "combo" | "retreat"
  ) => void;
  onUseCombatItem: (
    item: "shieldTalisman" | "lightningScroll" | "bloodSeal" | "qiPill"
  ) => void;
  onToggleAutoBattle?: () => void;
  onToggleCombatSpeed?: () => void;
  onToggleAutoScrolls?: () => void;
  onResolveVictory: (verdict: "help" | "takeover" | "destroy") => void;
  onResolveGroveVictory: () => void;
  onHuntGroveAgain?: (groveId: string) => void;
  onStartMission: (missionId: string) => void;
  onClaimMission: (missionIndex: number) => void;
  onVisitDomain: (companionId: string) => void;
  onReapDomainBenefit: (realmId: string) => void;
}

export const ExpeditionsView: React.FC<ExpeditionsViewProps> = ({
  subView: controlledSubView,
  onChangeSubView,
  protagonistName = "You",
  protagonistPortrait,
  protagonistFilter,
  protagonistWeaponName = "Bare Spirit Blade",
  companions,
  partyIds,
  maxPartySize = 2,
  playerPower,
  partySynergy,
  grandGateLevel,
  missionTimeMult,
  activeMissions,
  activeCombat,
  conqueredRealms,
  destroyedRealms,
  recruitedRulers,
  realmStatus,
  domainBenefitCooldowns,
  maidenQuests = {},
  domainBonuses,
  fame,
  publicTitle,
  scrolls,
  qiPillCount,
  pills,
  storyCombatHint,
  onTogglePartyMember,
  onStartCombat,
  onStartGroveCombat,
  onCombatAction,
  onUseCombatItem,
  onToggleAutoBattle,
  onToggleCombatSpeed,
  onToggleAutoScrolls,
  onResolveVictory,
  onResolveGroveVictory,
  onHuntGroveAgain,
  onStartMission,
  onClaimMission,
  onVisitDomain,
  onReapDomainBenefit,
}) => {
  const [internalSubView, setInternalSubView] = useState<ExpSubView>("raids");
  const subView = controlledSubView ?? internalSubView;
  const setSubView = (view: ExpSubView) => {
    setInternalSubView(view);
    onChangeSubView?.(view);
  };
  const [now, setNow] = useState(() => Date.now());
  const [dragonImgError, setDragonImgError] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const busyCompanionIds = new Set(
    activeMissions.flatMap((m) => m.companionIds)
  );
  const sectFighters = companions.filter(
    (c) => c.recruited && !c.staysInDomain
  );
  const availableForTraining = sectFighters.filter(
    (c) => !busyCompanionIds.has(c.id) && !partyIds.includes(c.id)
  );
  const partyMembers = companions.filter((c) => partyIds.includes(c.id));

  const isGroveCombat = activeCombat?.mode === "grove";
  const activeTarget =
    activeCombat && !isGroveCombat
      ? REALM_TARGETS.find((t) => t.id === activeCombat.targetId) ?? null
      : null;
  const activeGrove =
    activeCombat && isGroveCombat
      ? SECRET_GROVES.find((g) => g.id === activeCombat.targetId) ?? null
      : null;
  const combatHeading = activeTarget
    ? `Invading ${activeTarget.name}`
    : activeGrove
    ? `Exploring ${activeGrove.name}`
    : "";
  const combatEnemyName = activeTarget
    ? `${activeTarget.enemyName} (${activeTarget.enemyTitle})`
    : activeGrove
    ? activeGrove.enemyName
    : "";

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-4 gap-1 rounded-xl border border-[#d5c7ad] bg-[#f1e9d7] p-1">
        {(
          [
            { id: "raids", label: "Realms" },
            { id: "groves", label: "Groves" },
            {
              id: "training",
              label: `Training${activeMissions.length > 0 ? ` (${activeMissions.length})` : ""}`,
            },
            { id: "fame", label: "Fame" },
          ] as { id: ExpSubView; label: string }[]
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setSubView(tab.id)}
            className={`min-h-[40px] whitespace-nowrap rounded-lg px-1.5 py-1.5 text-xs font-semibold transition-colors ${
              subView === tab.id
                ? "bg-[#faf5ea] text-[#a46a10] shadow-sm"
                : "text-[#5c5243] hover:text-[#221d18]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {(subView === "raids" || subView === "groves") && (
        <>
          {/* Compact Deployed Fighter Bar when in battle; Full Squad Selector otherwise */}
          {activeCombat ? (
            <section className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#d5c7ad] bg-[#faf5ea] px-4 py-2.5 text-xs shadow-sm">
              <div className="flex items-center gap-2 font-semibold text-[#221d18]">
                <Swords className="h-4 w-4 text-[#9e2433]" />
                <span>
                  In Battle: {protagonistName} ({protagonistWeaponName})
                  {partyMembers.length > 0
                    ? ` + ${partyMembers.map((m) => m.name).join(", ")}`
                    : " (Solo)"}
                </span>
              </div>
              <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                Power {playerPower.toLocaleString()}
              </span>
            </section>
          ) : (
            <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-[#a46a10]" />
                  <h3
                    className="text-sm font-semibold text-[#a46a10]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    Fight Together ({protagonistName} + {partyMembers.length}/{maxPartySize} Allies)
                  </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {partySynergy.label && (
                    <span className="font-medium text-[#593b8b]">
                      {partySynergy.label} (+{partySynergy.bonusPct}%)
                    </span>
                  )}
                  <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
                    Power: {playerPower.toLocaleString()}
                  </span>
                </div>
              </div>

              <p className="mt-1 text-[11px] text-[#5c5243]">
                <strong>You fight directly every round</strong> with your forged{" "}
                <strong className="text-[#221d18]">{protagonistWeaponName}</strong> and Martial Arts (Qi Slash, Azure Lotus Palm, Jade Guard). Recruited allies add bonus damage, weaken enemies, or heal you.
              </p>

              {sectFighters.length === 0 ? (
                <div className="mt-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-xs leading-relaxed text-[#5c5243]">
                  No companions recruited yet—you fight solo right away! Start with{" "}
                  <strong className="text-[#221d18]">{REALM_TARGETS[0]?.name ?? "the first realm"}</strong> (Realms tab) or{" "}
                  <strong className="text-[#1b7a58]">{SECRET_GROVES[0]?.name ?? "the first grove"}</strong> (Groves tab) to earn Stones, ore, and gear.
                </div>
              ) : (
                <div className="dao-scroll mt-3 grid max-h-[190px] grid-cols-2 gap-2 overflow-y-auto pr-1 sm:grid-cols-3">
                  {sectFighters.map((c) => {
                    const selected = partyIds.includes(c.id);
                    const busy = busyCompanionIds.has(c.id);
                    return (
                      <button
                        key={c.id}
                        type="button"
                        disabled={busy}
                        onClick={() => onTogglePartyMember(c.id)}
                        className={`flex items-center gap-2.5 rounded-lg border p-2 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45 ${
                          selected
                            ? "border-[#a46a10] bg-[#f9efdc]"
                            : "border-[#dcd0b6] bg-[#f1e9d7] hover:border-[#a46a10]"
                        }`}
                      >
                        <img
                          src={c.portraitUrl}
                          alt={c.name}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 shrink-0 rounded-lg border border-[#c9b99c] object-cover object-top"
                        />
                        <div className="min-w-0">
                          <div className="truncate text-xs font-semibold text-[#221d18]">
                            {c.name}
                          </div>
                          <div className="truncate text-[10px] text-[#5c5243]">
                            {busy
                              ? "Training..."
                              : `${selected ? "With You · " : ""}${c.combatRole} Lv.${c.level}`}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {storyCombatHint && (
                <div className="mt-3 rounded-lg border border-[#d8c08a] bg-[#f9efdc] px-3 py-2 text-xs text-[#7c4d08]">
                  <span className="font-semibold">Active Story Goal:</span>{" "}
                  {storyCombatHint.title} — {storyCombatHint.objectiveLabel}
                </div>
              )}
            </section>
          )}

          {/* Live Animated Martial Duel Arena */}
          {activeCombat && (activeTarget || activeGrove) && (() => {
            const stamp = activeCombat.roundStamp ?? activeCombat.turn;
            const spirit = activeCombat.heroSpirit ?? 25;
            const palmCd = activeCombat.palmCd ?? 0;
            const guardCd = activeCombat.guardCd ?? 0;
            const heroAttacked =
              activeCombat.turn > 1 &&
              activeCombat.activeActorId !== "enemy" &&
              (activeCombat.lastHitDmg ?? 0) > 0;
            const enemyStruck = (activeCombat.lastHitDmg ?? 0) > 0;
            const heroHit = (activeCombat.lastEnemyDmg ?? 0) > 0;

            return (
              <section className="rounded-xl border-2 border-[#deb1b7] bg-[#faf5ea] p-4 shadow-md">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-[#9e2433]">
                      {combatHeading} · Round {activeCombat.turn}
                      {activeCombat.shielded ? " · Jade Shield Active" : ""}
                      {(activeCombat.enemyWeakenPct ?? 0) > 0
                        ? ` · Weakened (-${Math.round((activeCombat.enemyWeakenPct ?? 0) * 100)}% ATK)`
                        : ""}
                    </p>
                    <h3
                      className="text-base font-semibold text-[#221d18]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {protagonistName} vs. {combatEnemyName}
                    </h3>
                  </div>

                  {activeCombat.outcome === "ongoing" && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {onToggleAutoBattle && (
                        <button
                          type="button"
                          onClick={onToggleAutoBattle}
                          className={`flex min-h-[34px] items-center gap-1 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            activeCombat.autoBattle !== false
                              ? "border-[#1b7a58] bg-[#e4f2eb] text-[#145c42]"
                              : "border-[#c9b99c] bg-[#f1e9d7] text-[#5c5243]"
                          }`}
                        >
                          {activeCombat.autoBattle !== false ? (
                            <>
                              <Pause className="h-3 w-3" />
                              <span>Auto: ON</span>
                            </>
                          ) : (
                            <>
                              <Play className="h-3 w-3" />
                              <span>Auto: Paused</span>
                            </>
                          )}
                        </button>
                      )}
                      {onToggleCombatSpeed && (
                        <button
                          type="button"
                          onClick={onToggleCombatSpeed}
                          className="flex min-h-[34px] items-center gap-1 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#a46a10] hover:border-[#a46a10]"
                        >
                          <FastForward className="h-3 w-3" />
                          <span>{activeCombat.speed ?? 1}x</span>
                        </button>
                      )}
                      {onToggleAutoScrolls && (
                        <button
                          type="button"
                          onClick={onToggleAutoScrolls}
                          className={`min-h-[34px] rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                            activeCombat.autoUseScrolls !== false
                              ? "border-[#c8b5e3] bg-[#efe9f7] text-[#492f75]"
                              : "border-[#d5c7ad] bg-[#f1e9d7] text-[#5c5243]"
                          }`}
                        >
                          Auto-Heal: {activeCombat.autoUseScrolls !== false ? "ON" : "OFF"}
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Animated Duel Stage */}
                <div className="relative mt-3 overflow-hidden rounded-xl border border-[#dcd0b6] bg-gradient-to-r from-[#ece5d5] via-[#faf5ea] to-[#f5e1e4] p-3.5">
                  <div className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
                    {/* Left: Protagonist Fighter + Companions */}
                    <div className="space-y-2 sm:col-span-5">
                      <div
                        key={`hero-${stamp}`}
                        className={`relative flex items-center gap-2.5 rounded-xl border-2 px-3 py-2 shadow-sm ${
                          heroAttacked
                            ? "anim-lunge-right border-[#1b7a58] bg-[#e4f2eb]"
                            : heroHit
                            ? "anim-hit-shake border-[#9e2433] bg-[#fae9ec]"
                            : "border-[#a46a10] bg-[#faf5ea]"
                        }`}
                      >
                        {protagonistPortrait && (
                          <img
                            src={protagonistPortrait}
                            alt={protagonistName}
                            referrerPolicy="no-referrer"
                            className="h-12 w-12 shrink-0 rounded-lg border border-[#a46a10] object-cover object-top"
                            style={protagonistFilter ? { filter: protagonistFilter } : undefined}
                          />
                        )}
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-1">
                            <span className="truncate text-xs font-bold text-[#221d18]">
                              {protagonistName}
                            </span>
                            <span className="font-mono text-[10px] font-semibold text-[#593b8b]">
                              Spirit {spirit}/100
                            </span>
                          </div>
                          <div className="truncate text-[10px] font-medium text-[#1b7a58]">
                            {protagonistWeaponName}
                          </div>
                          <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-[#d7d0c2]">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#593b8b] to-[#a46a10] transition-all duration-200"
                              style={{ width: `${spirit}%` }}
                            />
                          </div>
                        </div>

                        {(activeCombat.lastHealAmt ?? 0) > 0 && (
                          <span
                            key={`heal-${stamp}`}
                            className="anim-float-num pointer-events-none absolute -top-2 right-3 font-mono text-xs font-bold text-[#145c42] drop-shadow"
                          >
                            +{activeCombat.lastHealAmt} HP
                          </span>
                        )}
                        {heroHit && (
                          <span
                            key={`edmg-${stamp}`}
                            className="anim-float-num pointer-events-none absolute -top-2 left-3 font-mono text-xs font-bold text-[#9e2433] drop-shadow"
                          >
                            -{activeCombat.lastEnemyDmg}
                          </span>
                        )}
                      </div>

                      {partyMembers.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {partyMembers.map((m) => {
                            const isActing = activeCombat.activeActorId === m.id;
                            return (
                              <div
                                key={`${m.id}-${isActing ? stamp : "idle"}`}
                                className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 ${
                                  isActing
                                    ? "anim-lunge-right border-[#a46a10] bg-[#f9efdc]"
                                    : "border-[#c9b99c] bg-[#faf5ea]"
                                }`}
                              >
                                <img
                                  src={m.portraitUrl}
                                  alt={m.name}
                                  referrerPolicy="no-referrer"
                                  className="h-7 w-7 rounded object-cover object-top"
                                />
                                <div className="min-w-0">
                                  <div className="truncate text-[10px] font-semibold text-[#221d18]">
                                    {m.name}
                                  </div>
                                  <div className="truncate text-[9px] text-[#593b8b]">
                                    {m.combatRole}
                                  </div>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    {/* Center: Animated Slash Crescent */}
                    <div className="flex flex-col items-center justify-center sm:col-span-2">
                      {activeCombat.turn > 1 && activeCombat.outcome === "ongoing" ? (
                        <div
                          key={`slash-${stamp}`}
                          className="anim-slash-arc flex h-14 w-14 items-center justify-center"
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 64 64" className="h-14 w-14">
                            <path
                              d="M12 50 C 24 18, 42 14, 54 12 C 44 26, 30 36, 16 54 Z"
                              fill={activeCombat.wasCrit ? "#a46a10" : "#1b7a58"}
                              opacity="0.9"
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
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[#c9b99c] bg-[#faf5ea] text-xs font-bold text-[#a46a10]">
                          VS
                        </div>
                      )}
                      {activeCombat.shielded && (
                        <span className="mt-1 flex items-center gap-0.5 text-[10px] font-semibold text-[#1b7a58]">
                          <Shield className="h-3 w-3" />
                          <span>Ward</span>
                        </span>
                      )}
                    </div>

                    {/* Right: Enemy / Beast / Guardian Card */}
                    <div className="sm:col-span-5">
                      <div
                        key={`enemy-${stamp}`}
                        className={`relative flex items-center justify-end gap-3 rounded-xl border-2 px-3 py-2.5 text-right shadow-sm ${
                          enemyStruck
                            ? "anim-hit-shake border-[#9e2433] bg-[#fae9ec]"
                            : activeCombat.activeActorId === "enemy"
                            ? "anim-lunge-left border-[#9e2433] bg-[#fae9ec]"
                            : "border-[#deb1b7] bg-[#fff5f6]"
                        }`}
                      >
                        {enemyStruck && (
                          <span
                            key={`hdmg-${stamp}`}
                            className={`anim-float-num pointer-events-none absolute -top-3 left-3 font-mono font-bold drop-shadow ${
                              activeCombat.wasCrit
                                ? "text-sm text-[#a46a10]"
                                : "text-xs text-[#9e2433]"
                            }`}
                          >
                            {activeCombat.wasCrit ? "CRIT! " : ""}-{activeCombat.lastHitDmg}
                          </span>
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="truncate text-xs font-bold text-[#851c29]">
                            {combatEnemyName}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] tabular-nums text-[#5c5243]">
                            {activeTarget
                              ? `Guardian · ATK ${activeTarget.enemyAtk}`
                              : activeGrove
                              ? `Spirit Beast · ATK ${activeGrove.enemyAtk}`
                              : ""}
                          </div>
                        </div>

                        <div
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#deb1b7] bg-[#fae9ec]"
                          aria-hidden="true"
                        >
                          <svg viewBox="0 0 36 36" className="h-7 w-7">
                            <polygon
                              points="18,4 31,13 26,30 10,30 5,13"
                              fill="#9e2433"
                              opacity="0.18"
                              stroke="#9e2433"
                              strokeWidth="1.8"
                            />
                            <path
                              d="M12 15 L16 18 L12 21 M24 15 L20 18 L24 21"
                              stroke="#851c29"
                              strokeWidth="2"
                              fill="none"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>
                      </div>
                    </div>
                  </div>

                  {activeCombat.lastSkillText && (
                    <p className="mt-2.5 border-t border-[#e4dac4] pt-2 text-center text-xs font-semibold text-[#a46a10]">
                      {activeCombat.lastSkillText}
                    </p>
                  )}
                </div>

                {/* Dual Health Bars */}
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] p-3">
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-[#145c42]">
                        {protagonistName} &amp; Squad HP
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                        {Math.max(0, activeCombat.playerHp)} / {activeCombat.playerMaxHp}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#c9e5d7]">
                      <div
                        className="h-full rounded-full bg-[#1b7a58] transition-all duration-200"
                        style={{
                          width: `${Math.max(
                            0,
                            (activeCombat.playerHp / activeCombat.playerMaxHp) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="rounded-lg border border-[#deb1b7] bg-[#fae9ec] p-3">
                    <div className="mb-1 flex justify-between text-xs">
                      <span className="font-semibold text-[#851c29]">
                        {combatEnemyName} HP
                      </span>
                      <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                        {Math.max(0, activeCombat.enemyHp)} / {activeCombat.enemyMaxHp}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#edd2d6]">
                      <div
                        className="h-full rounded-full bg-[#9e2433] transition-all duration-200"
                        style={{
                          width: `${Math.max(
                            0,
                            (activeCombat.enemyHp / activeCombat.enemyMaxHp) * 100
                          )}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>

                {/* Combat Log */}
                <div className="dao-scroll mt-3 max-h-24 space-y-1 overflow-y-auto rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-2.5 text-xs">
                  {activeCombat.battleLog.map((line, i) => (
                    <p
                      key={i}
                      className={
                        i === 0 ? "font-medium text-[#221d18]" : "text-[#5c5243]"
                      }
                    >
                      {line}
                    </p>
                  ))}
                </div>

                {activeCombat.outcome === "ongoing" && (
                  <div className="mt-3 space-y-2">
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                      <button
                        type="button"
                        onClick={() => onCombatAction("strike")}
                        className="flex min-h-[42px] flex-col items-center justify-center rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#156146]"
                      >
                        <span className="flex items-center gap-1">
                          <Swords className="h-3.5 w-3.5" />
                          <span>Qi Slash</span>
                        </span>
                        <span className="text-[10px] font-normal opacity-90">+25 Spirit</span>
                      </button>

                      <button
                        type="button"
                        disabled={spirit < 50 || palmCd > 0}
                        onClick={() => onCombatAction("palm")}
                        className="flex min-h-[42px] flex-col items-center justify-center rounded-lg border border-[#a46a10] bg-[#a46a10] px-2.5 py-1.5 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <span className="flex items-center gap-1">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Lotus Palm</span>
                        </span>
                        <span className="text-[10px] font-normal opacity-90">
                          {palmCd > 0 ? `CD ${palmCd}` : "50 Spirit · 1.75x"}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={spirit < 40 || guardCd > 0}
                        onClick={() => onCombatAction("guard")}
                        className="flex min-h-[42px] flex-col items-center justify-center rounded-lg border border-[#593b8b] bg-[#593b8b] px-2.5 py-1.5 text-xs font-semibold text-[#faf7ff] hover:bg-[#472e70] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <span className="flex items-center gap-1">
                          <Shield className="h-3.5 w-3.5" />
                          <span>Jade Guard</span>
                        </span>
                        <span className="text-[10px] font-normal opacity-90">
                          {guardCd > 0 ? `CD ${guardCd}` : "40 Spirit · Heal+Ward"}
                        </span>
                      </button>

                      <button
                        type="button"
                        disabled={!activeCombat.comboReady || partyMembers.length === 0}
                        onClick={() => onCombatAction("combo")}
                        className="flex min-h-[42px] flex-col items-center justify-center rounded-lg border border-[#9e2433] bg-[#9e2433] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#801c28] disabled:cursor-not-allowed disabled:opacity-45"
                      >
                        <span>Squad Combo</span>
                        <span className="text-[10px] font-normal opacity-90">
                          {partyMembers.length === 0
                            ? "Needs Ally"
                            : activeCombat.comboReady
                            ? "Ready!"
                            : "Recharging"}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onCombatAction("retreat")}
                        className="col-span-2 min-h-[42px] rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3 py-2 text-xs font-semibold text-[#221d18] hover:bg-[#e7dcc4] sm:col-span-1"
                      >
                        Withdraw
                      </button>
                    </div>

                    {/* Tactical Scroll & Pill Belt */}
                    <div className="flex flex-wrap items-center gap-1.5 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-2">
                      <span className="flex items-center gap-1 px-1 text-[11px] font-semibold text-[#5c5243]">
                        <ScrollText className="h-3.5 w-3.5 text-[#593b8b]" />
                        Scroll Belt:
                      </span>
                      <button
                        type="button"
                        disabled={(scrolls.shieldTalisman ?? 0) <= 0}
                        onClick={() => onUseCombatItem("shieldTalisman")}
                        className="rounded border border-[#9ecdb9] bg-[#e4f2eb] px-2.5 py-1 text-[11px] font-semibold text-[#145c42] hover:bg-[#d2e9dd] disabled:opacity-40"
                      >
                        Jade Shield ({scrolls.shieldTalisman ?? 0})
                      </button>
                      <button
                        type="button"
                        disabled={(scrolls.lightningScroll ?? 0) <= 0}
                        onClick={() => onUseCombatItem("lightningScroll")}
                        className="rounded border border-[#c8b5e3] bg-[#efe9f7] px-2.5 py-1 text-[11px] font-semibold text-[#492f75] hover:bg-[#e3d9f2] disabled:opacity-40"
                      >
                        Lightning Scroll ({scrolls.lightningScroll ?? 0})
                      </button>
                      <button
                        type="button"
                        disabled={(scrolls.bloodSeal ?? 0) <= 0}
                        onClick={() => onUseCombatItem("bloodSeal")}
                        className="rounded border border-[#deb1b7] bg-[#fae9ec] px-2.5 py-1 text-[11px] font-semibold text-[#851c29] hover:bg-[#f4d7dd] disabled:opacity-40"
                      >
                        Blood-Siphon ({scrolls.bloodSeal ?? 0})
                      </button>
                      <button
                        type="button"
                        disabled={qiPillCount <= 0}
                        onClick={() => onUseCombatItem("qiPill")}
                        className="rounded border border-[#d8c08a] bg-[#f9efdc] px-2.5 py-1 text-[11px] font-semibold text-[#8a570b] hover:bg-[#f1e1c0] disabled:opacity-40"
                      >
                        Qi Pill Heal ({qiPillCount})
                      </button>
                    </div>
                  </div>
                )}

              {activeCombat.outcome === "victory" && activeGrove && (
                <div className="mt-4 flex flex-col justify-between gap-3 border-t border-[#e4dac4] pt-3.5 sm:flex-row sm:items-center">
                  <div className="text-xs text-[#221d18]">
                    <span className="font-semibold text-[#1b7a58]">
                      Secret Grove Cleared!
                    </span>{" "}
                    Claim Spirit Stones, monster cores, ores, and a chance at forged Spirit Gear.
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={onResolveGroveVictory}
                      className="min-h-[42px] shrink-0 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-3.5 py-2 text-xs font-semibold text-[#221d18] hover:bg-[#e7dcc4]"
                    >
                      Claim &amp; Exit
                    </button>
                    {onHuntGroveAgain && (
                      <button
                        type="button"
                        onClick={() => onHuntGroveAgain(activeGrove.id)}
                        className="flex min-h-[42px] shrink-0 items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-xs font-semibold text-white hover:bg-[#156146]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Claim &amp; Hunt Again</span>
                      </button>
                    )}
                  </div>
                </div>
              )}

              {activeCombat.outcome === "victory" && activeTarget && (
                <div className="mt-4 space-y-2.5 border-t border-[#e4dac4] pt-3.5">
                  <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 text-xs leading-relaxed text-[#221d18]">
                    <span className="font-semibold text-[#a46a10]">
                      Realm Crossroads ({activeTarget.rulerName} · {activeTarget.rulerArchetype}):
                    </span>{" "}
                    {activeTarget.miniStory}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onResolveVictory("help")}
                      className="rounded-lg border border-[#9ecdb9] bg-[#e4f2eb] p-3 text-left transition-colors hover:bg-[#d7ebdf]"
                    >
                      <div className="text-xs font-semibold text-[#145c42]">
                        [Help &amp; Support] {activeTarget.outcomes.help.title}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#4a4033]">
                        {activeTarget.outcomes.help.summary}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium text-[#1b7a58]">
                        +{activeTarget.outcomes.help.stones} Stones · +{activeTarget.outcomes.help.fame} Renown · +{activeTarget.outcomes.help.righteous} Immortal
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onResolveVictory("takeover")}
                      className="rounded-lg border border-[#c8b5e3] bg-[#efe9f7] p-3 text-left transition-colors hover:bg-[#e5dbf3]"
                    >
                      <div className="text-xs font-semibold text-[#492f75]">
                        [Take Over &amp; Persuade] {activeTarget.outcomes.takeover.title}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#4a4033]">
                        {activeTarget.outcomes.takeover.summary}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium text-[#a46a10]">
                        {activeTarget.outcomes.takeover.persuadeNote} (+{activeTarget.outcomes.takeover.stones} Stones · +{activeTarget.outcomes.takeover.influence} Influence)
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => onResolveVictory("destroy")}
                      className="rounded-lg border border-[#deb1b7] bg-[#fae9ec] p-3 text-left transition-colors hover:bg-[#f5dce1]"
                    >
                      <div className="text-xs font-semibold text-[#851c29]">
                        [Destroy for Resources] {activeTarget.outcomes.destroy.title}
                      </div>
                      <p className="mt-1 text-[11px] leading-relaxed text-[#4a4033]">
                        {activeTarget.outcomes.destroy.summary}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium text-[#9e2433]">
                        +{activeTarget.outcomes.destroy.stones} Stones · +{activeTarget.outcomes.destroy.herbs} Herbs · +{activeTarget.outcomes.destroy.qiPct}% Qi · +{activeTarget.outcomes.destroy.dread} Dread
                      </p>
                    </button>
                  </div>
                </div>
              )}

              {activeCombat.outcome === "defeat" && (
                <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#e4dac4] pt-3">
                  <p className="text-xs font-medium text-[#851c29]">
                    Your party was forced back. Temper your meridians or equip forged gear.
                  </p>
                  <button
                    type="button"
                    onClick={() => onCombatAction("retreat")}
                    className="min-h-[40px] shrink-0 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-4 py-2 text-xs font-semibold text-[#221d18] hover:bg-[#e7dcc4]"
                  >
                    Return to Sect
                  </button>
                </div>
              )}
              </section>
            );
          })()}

          {subView === "raids" && !activeCombat && (
            <section className="overflow-hidden rounded-xl border border-[#d5c7ad] bg-[#faf5ea] shadow-sm">
              <div className="relative h-32 w-full sm:h-40">
                {!dragonImgError ? (
                  <img
                    src={EXPEDITION_DRAGON_IMAGE}
                    alt="Ink-wash Nine Provinces dragon frontier"
                    referrerPolicy="no-referrer"
                    onError={() => setDragonImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#e7dcc4] to-[#cfc0a3] text-xs text-[#5c5243]">
                    Nine Provinces Expedition Map
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1712]/90 via-[#1c1712]/40 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-end justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#e8d5b0]">
                      Ten Sovereigns · Three Verdicts per Realm
                    </p>
                    <h3
                      className="text-lg font-semibold text-[#faf5ea]"
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      Nine Provinces &amp; Celestial Realms
                    </h3>
                  </div>
                  {domainBonuses && domainBonuses.activeCount > 0 && (
                    <span className="font-mono text-xs font-medium tabular-nums text-[#dfc7ff]">
                      {domainBonuses.activeCount} Active Domains · +
                      {Math.round((domainBonuses.qiMult - 1) * 100)}% Qi · +
                      {domainBonuses.powerBonus} Power · +{domainBonuses.breakBonus}% Break
                    </span>
                  )}
                </div>
              </div>
            </section>
          )}

          {/* Realm Invasion Targets: open realms as full cards, locked ones folded away */}
          {subView === "raids" && (
          <section className="space-y-3">
            {REALM_TARGETS.filter((t) => grandGateLevel >= t.minGateLevel).map((target) => {
              const unlocked = grandGateLevel >= target.minGateLevel;
              const recruited = recruitedRulers.includes(target.id);
              const destroyed = destroyedRealms.includes(target.id);
              const conquered = conqueredRealms.includes(target.id);
              const rStatus =
                realmStatus[target.id] ??
                (destroyed ? "destroyed" : recruited ? "dominated" : conquered ? "allied" : undefined);
              const domainActive = rStatus === "allied" || rStatus === "dominated";
              const disabled = !unlocked || Boolean(activeCombat);
              const rulerComp = companions.find(
                (c) => c.id === target.linkedCompanionId
              );
              const localsLeft = companions.filter(
                (c) => c.homeRealmId === target.id && !c.staysInDomain && !c.recruited
              ).length;
              const nextBenefitAt = domainBenefitCooldowns[target.id] ?? 0;
              const cooldownSec = Math.max(0, Math.ceil((nextBenefitAt - now) / 1000));
              const questDef = MAIDEN_QUESTLINES.find(
                (q) => q.companionId === target.linkedCompanionId
              );
              const questStage = questDef ? maidenQuests[questDef.companionId] ?? 0 : 0;

              return (
                <article
                  key={target.id}
                  className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div className="flex min-w-0 gap-3">
                      {rulerComp && (
                        <img
                          src={rulerComp.portraitUrl}
                          alt={target.rulerName}
                          referrerPolicy="no-referrer"
                          className="h-14 w-14 shrink-0 rounded-xl border border-[#c9b99c] object-cover object-top"
                        />
                      )}
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-2">
                          <h4 className="text-sm font-semibold text-[#221d18]">
                            {target.name}
                          </h4>
                          <span className="text-xs text-[#5c5243]">
                            · {target.realmTier}
                          </span>
                          {rStatus === "dominated" && (
                            <span className="text-xs font-semibold text-[#593b8b]">
                              · Dominated Vassal (+{target.tributePerSec} Stones/s)
                            </span>
                          )}
                          {rStatus === "allied" && (
                            <span className="text-xs font-semibold text-[#1b7a58]">
                              · Allied Domain
                            </span>
                          )}
                          {rStatus === "destroyed" && (
                            <span className="text-xs font-semibold text-[#9e2433]">
                              · Pillaged Ruins
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-[#a46a10]">
                          Ruler: {target.rulerName} ({target.rulerArchetype}) · Antagonist: {target.enemyName}
                          {questDef && (
                            <span className="ml-1.5 text-[#593b8b]">
                              · {questStage >= 3 ? "Recruited via Questline" : `Questline (${questStage}/3)`}
                            </span>
                          )}
                        </p>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#5c5243]">
                          {target.miniStory}
                        </p>
                        <p className="mt-1.5 font-mono text-[11px] tabular-nums text-[#736654]">
                          Recommended Power: {target.recommendedPower.toLocaleString()}
                          {localsLeft > 0
                            ? ` · ${localsLeft} realm figures await recruitment`
                            : " · All local companions recruited"}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onStartCombat(target.id)}
                      className="min-h-[44px] shrink-0 whitespace-nowrap rounded-lg border border-[#9e2433] bg-[#9e2433] px-4 py-2 text-xs font-semibold text-[#fff5f7] transition-colors hover:bg-[#801c28] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {unlocked
                        ? conquered
                          ? "Enter Realm Again"
                          : "Enter Realm"
                        : `Requires Gate Lv.${target.minGateLevel}`}
                    </button>
                  </div>

                  {domainActive && rulerComp && (
                    <div className="mt-3 flex flex-col justify-between gap-2.5 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3 sm:flex-row sm:items-center">
                      <div className="min-w-0">
                        <div className="text-xs font-semibold text-[#a46a10]">
                          {rulerComp.name}&apos;s Domain Sanctuary ({rStatus === "dominated" ? "Dominated" : "Supported"})
                        </div>
                        <p className="mt-0.5 text-[11px] text-[#5c5243]">
                          {target.domainBenefitDesc ?? rulerComp.domainBenefitLabel}
                          {questDef && questStage < 3
                            ? ` · Visit Companions tab to advance "${questDef.title}" (${questStage}/3) and invite her.`
                            : ""}
                        </p>
                      </div>

                      <div className="flex shrink-0 flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => onVisitDomain(rulerComp.id)}
                          className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#c8b5e3] bg-[#efe9f7] px-3 py-1.5 text-xs font-semibold text-[#492f75] hover:bg-[#e5dbf3]"
                        >
                          <MessageSquare className="h-3.5 w-3.5" />
                          <span>
                            {questDef && questStage < 3
                              ? `Domain & Quest (${questStage}/3)`
                              : `Visit ${rulerComp.name.split(" ").pop()}`}
                          </span>
                        </button>
                        <button
                          type="button"
                          disabled={cooldownSec > 0}
                          onClick={() => onReapDomainBenefit(target.id)}
                          className="flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>
                            {cooldownSec > 0
                              ? `Cooldown ${cooldownSec}s`
                              : target.domainBenefitTitle ?? "Reap Domain Gift"}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              );
            })}
            {REALM_TARGETS.some((t) => grandGateLevel < t.minGateLevel) && (
              <details className="group rounded-xl border border-[#d5c7ad] bg-[#faf5ea]">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#221d18]">
                  <span>
                    Locked Realms (
                    {REALM_TARGETS.filter((t) => grandGateLevel < t.minGateLevel).length})
                  </span>
                  <span className="text-xs font-medium text-[#a46a10] group-open:hidden">
                    Show
                  </span>
                  <span className="hidden text-xs font-medium text-[#a46a10] group-open:inline">
                    Hide
                  </span>
                </summary>
                <div className="divide-y divide-[#e4dac4] border-t border-[#e4dac4]">
                  {REALM_TARGETS.filter((t) => grandGateLevel < t.minGateLevel).map((t) => (
                    <div key={t.id} className="flex items-center justify-between gap-3 px-4 py-2.5">
                      <div className="min-w-0">
                        <div className="truncate text-xs font-semibold text-[#221d18]">
                          {t.name}
                        </div>
                        <div className="truncate text-[11px] text-[#5c5243]">
                          {t.realmTier} · Rec. Power {t.recommendedPower.toLocaleString()}
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md border border-[#d5c7ad] bg-[#f1e9d7] px-2 py-1 font-mono text-[11px] text-[#5c5243]">
                        Gate Lv.{t.minGateLevel}
                      </span>
                    </div>
                  ))}
                </div>
              </details>
            )}
          </section>
          )}

          {/* Repeatable Secret Groves (Crafting Loot Dungeons) */}
          {subView === "groves" && (
          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex items-center gap-2">
              <Compass className="h-4 w-4 text-[#1b7a58]" />
              <h4
                className="text-sm font-semibold text-[#221d18]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Secret Monster Groves
              </h4>
            </div>
            <p className="mt-1 text-xs text-[#5c5243]">
              Repeatable hunts to train your party and farm forging ores, dragon scales, void essence and rare gear drops.
            </p>

            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {SECRET_GROVES.map((grove) => {
                const unlocked = grandGateLevel >= grove.minGateLevel;
                const disabled = !unlocked || Boolean(activeCombat);
                return (
                  <div
                    key={grove.id}
                    className="flex flex-col justify-between rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="text-xs font-semibold text-[#221d18]">
                            {grove.name}
                          </div>
                          <div className="text-[11px] font-medium text-[#a46a10]">
                            {grove.tierLabel} · Boss: {grove.enemyName}
                          </div>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] font-semibold text-[#1b7a58]">
                          Rec {grove.recommendedPower} Pwr
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[#5c5243]">{grove.desc}</p>
                      <div className="mt-2 flex flex-wrap gap-1 text-[10px]">
                        {grove.drops.map((d) => (
                          <span
                            key={d.key}
                            className="rounded border border-[#c9b99c] bg-[#faf5ea] px-1.5 py-0.5 text-[#221d18]"
                          >
                            {RESOURCES[d.key].name}
                          </span>
                        ))}
                        <span className="rounded border border-[#c8b5e3] bg-[#efe9f7] px-1.5 py-0.5 font-semibold text-[#492f75]">
                          {Math.round(grove.gearDropChance * 100)}% Gear Drop
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={disabled}
                      onClick={() => onStartGroveCombat(grove.id)}
                      className="mt-3 min-h-[38px] w-full rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {unlocked
                        ? "Hunt Secret Grove"
                        : `Requires Gate Lv.${grove.minGateLevel}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
          )}
        </>
      )}

      {subView === "training" && (
        <div className="space-y-4">
          {activeMissions.length > 0 && (
            <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
              <h3
                className="text-sm font-semibold text-[#a46a10]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Dispatched Expeditions
              </h3>
              <div className="mt-3 space-y-2.5">
                {activeMissions.map((m, idx) => {
                  const def = TRAINING_MISSIONS.find((d) => d.id === m.missionId);
                  if (!def) return null;
                  const remSec = Math.max(0, Math.ceil((m.endTime - now) / 1000));
                  const done = remSec <= 0;
                  const names = m.companionIds
                    .map((id) => companions.find((c) => c.id === id)?.name ?? id)
                    .join(", ");

                  return (
                    <div
                      key={`${m.missionId}_${idx}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#221d18]">
                          {def.name}
                        </div>
                        <p className="mt-0.5 text-xs text-[#5c5243]">
                          Assigned: {names}
                        </p>
                        {!done && (
                          <div className="mt-1.5 h-1.5 w-40 max-w-full overflow-hidden rounded-full bg-[#dfd5be]">
                            <div
                              className="h-full rounded-full bg-[#1b7a58] transition-[width] duration-500"
                              style={{
                                width: `${Math.min(
                                  100,
                                  100 -
                                    (remSec /
                                      Math.max(1, def.durationSec * (missionTimeMult ?? 1))) *
                                      100
                                )}%`,
                              }}
                            />
                          </div>
                        )}
                      </div>

                      {done ? (
                        <button
                          type="button"
                          onClick={() => onClaimMission(idx)}
                          className="flex min-h-[42px] items-center gap-1.5 rounded-lg border border-[#a46a10] bg-[#a46a10] px-4 py-2 text-xs font-semibold text-[#fffaf0] hover:bg-[#8a570b]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Collect Spoils</span>
                        </button>
                      ) : (
                        <span className="flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums text-[#1b7a58]">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{formatDuration(remSec * 1000)}</span>
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3
                className="text-base font-semibold text-[#a46a10]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Send Reserve Companions to Train
              </h3>
              <span className="text-xs text-[#5c5243]">
                {availableForTraining.length} reserve companions ready
              </span>
            </div>
            <p className="mt-1 text-xs text-[#5c5243]">
              <strong>Why use this:</strong> Reserve companions (not fighting alongside you in Realms) can patrol timed routes to bring back Spirit Stones and alchemy herbs automatically.
            </p>

            <div className="mt-3 space-y-2.5">
              {TRAINING_MISSIONS.map((mission) => {
                const dur = Math.round(mission.durationSec * missionTimeMult);
                const supplyLines = costLines(
                  {
                    stones: 0,
                    resources: {} as Record<ResourceKey, number>,
                    herbs: {} as Record<CropKey, number>,
                    pills: (pills ?? {}) as Record<PillKey, number>,
                    scrolls,
                  },
                  { pills: mission.supplies?.pills, scrolls: mission.supplies?.scrolls }
                );
                const suppliesOk = supplyLines.every((l) => l.ok);
                const canDispatch =
                  availableForTraining.length > 0 &&
                  playerPower >= mission.minPower &&
                  suppliesOk;

                return (
                  <div
                    key={mission.id}
                    className="flex flex-col justify-between gap-3 rounded-xl border border-[#dcd0b6] bg-[#f1e9d7] p-3.5 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-semibold text-[#221d18]">
                          {mission.name}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-[#5c5243]">
                          · {dur}s
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#5c5243]">
                        {mission.location} — {mission.desc}
                      </p>
                      <p className="mt-1 font-mono text-[11px] font-medium tabular-nums text-[#1b7a58]">
                        +{mission.rewardStones} Stones · +{mission.rewardGrass} Spirit Grass
                        {mission.rewardSpecialHerb
                          ? ` · +${mission.rewardSpecialHerb.count} Rare Herb`
                          : ""}
                      </p>
                      {supplyLines.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1">
                          <span className="text-[10.5px] font-semibold text-[#5c5243]">Supplies:</span>
                          <CostChips lines={supplyLines} />
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      disabled={!canDispatch}
                      onClick={() => onStartMission(mission.id)}
                      className="min-h-[42px] shrink-0 whitespace-nowrap rounded-lg border border-[#1b7a58] bg-[#1b7a58] px-4 py-2 text-xs font-semibold text-white hover:bg-[#156146] disabled:cursor-not-allowed disabled:opacity-45"
                    >
                      {playerPower < mission.minPower
                        ? `Need ${mission.minPower} Power`
                        : availableForTraining.length === 0
                        ? "All Busy / In Party"
                        : !suppliesOk
                        ? "Need Supplies"
                        : "Dispatch"}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {subView === "fame" && (
        <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
          <div className="flex items-center gap-2">
            <Crown className="h-4 w-4 text-[#a46a10]" />
            <h3
              className="text-base font-semibold text-[#a46a10]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Nine Provinces Reputation
            </h3>
          </div>

          <div className="mt-3 rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3.5">
            <p className="text-xs text-[#5c5243]">Current Public Title</p>
            <p
              className="mt-0.5 text-lg font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {publicTitle}
            </p>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3">
              <div className="text-xs font-semibold text-[#1b7a58]">
                Righteous Renown
              </div>
              <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#221d18]">
                {fame.renown}
              </div>
              <p className="mt-1 text-[11px] text-[#5c5243]">
                Heroic admiration among orthodox elders &amp; townsfolk.
              </p>
            </div>

            <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3">
              <div className="text-xs font-semibold text-[#9e2433]">
                Demonic Dread
              </div>
              <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#221d18]">
                {fame.dread}
              </div>
              <p className="mt-1 text-[11px] text-[#5c5243]">
                Fear whispered across rival sects after ruthless raids.
              </p>
            </div>

            <div className="rounded-lg border border-[#dcd0b6] bg-[#f1e9d7] p-3">
              <div className="text-xs font-semibold text-[#593b8b]">
                Court Influence
              </div>
              <div className="mt-1 font-mono text-xl font-semibold tabular-nums text-[#221d18]">
                {fame.influence}
              </div>
              <p className="mt-1 text-[11px] text-[#5c5243]">
                Hidden leverage from framing rivals and sect diplomacy.
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};
