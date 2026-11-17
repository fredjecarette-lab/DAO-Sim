import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  Lock,
  RefreshCw,
  RotateCcw,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { REALMS } from "../data/gameData";
import {
  RARITY_STYLE,
  TOTAL_COMPENDIUM_TARGETS,
  getEffectiveGearStats,
  getIdleSkillLevel,
} from "../data/craftingData";
import { GameState, GearInstance } from "../types/game";

interface SamsaraModalProps {
  game: GameState;
  onConfirmRebirth: (heirloomUid?: string) => void;
  onClose: () => void;
}

const GEAR_SLOT_LABEL: Record<GearInstance["slot"], string> = {
  weapon: "Weapon",
  armor: "Armor",
  treasure: "Treasure",
};

/**
 * Dedicated full-screen Samsara Reincarnation preview and confirmation screen.
 * Styled as a celestial Daoist temple scroll & Wheel of Six Paths sanctuary.
 */
export const SamsaraModal: React.FC<SamsaraModalProps> = ({
  game,
  onConfirmRebirth,
  onClose,
}) => {
  const canSamsara = game.realmIndex >= 7; // Soul Transformation (Realm 8) or higher
  const currentCycle = (game.samsaraCount ?? 0) + 1;
  const nextCycle = currentCycle + 1;
  const currentMarks = game.daoMarks ?? 0;
  const marksEarned = canSamsara ? Math.max(1, game.realmIndex - 6) : 1;
  const projectedMarks = currentMarks + marksEarned;
  const startingInsight = 3 + marksEarned;

  const equippedUids = useMemo(
    () =>
      new Set(
        Object.values(game.protagonistGear ?? {}).filter(Boolean) as string[]
      ),
    [game.protagonistGear]
  );

  const sortedGear = useMemo(() => {
    return [...(game.inventoryGear ?? [])].sort((a, b) => {
      const aEq = equippedUids.has(a.uid) ? 1 : 0;
      const bEq = equippedUids.has(b.uid) ? 1 : 0;
      if (aEq !== bEq) return bEq - aEq;
      return getEffectiveGearStats(b).power - getEffectiveGearStats(a).power;
    });
  }, [game.inventoryGear, equippedUids]);

  const [selectedHeirloomUid, setSelectedHeirloomUid] = useState<string>(
    () => sortedGear[0]?.uid ?? ""
  );
  const [confirming, setConfirming] = useState(false);

  const selectedHeirloom =
    sortedGear.find((g) => g.uid === selectedHeirloomUid) ?? null;
  const selectedStats = selectedHeirloom
    ? getEffectiveGearStats(selectedHeirloom)
    : null;

  const currentRealm = REALMS[game.realmIndex] ?? REALMS[0];
  const unlockRealm = REALMS[7];

  const skillSummary = useMemo(() => {
    const sx = game.skillXp ?? {};
    return [
      { label: "Mining", lv: getIdleSkillLevel(sx.mining ?? 0) },
      { label: "Logging", lv: getIdleSkillLevel(sx.logging ?? 0) },
      { label: "Hunting", lv: getIdleSkillLevel(sx.hunting ?? 0) },
      { label: "Forging", lv: getIdleSkillLevel(sx.forging ?? 0) },
      { label: "Scribing", lv: getIdleSkillLevel(sx.scribing ?? 0) },
    ];
  }, [game.skillXp]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Samsara Cycle Reincarnation"
      className="dao-lacquer-backdrop fixed inset-0 z-[75] flex flex-col text-[#faf5ea]"
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      {/* Subtle Celestial Bagua Starfield Watermark */}
      <svg
        viewBox="0 0 400 400"
        aria-hidden="true"
        className="anim-bagua-spin pointer-events-none fixed left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
      >
        <circle cx="200" cy="200" r="185" fill="none" stroke="#e8b954" strokeWidth="1.2" strokeDasharray="6 6" />
        <polygon
          points="200,26 323,77 374,200 323,323 200,374 77,323 26,200 77,77"
          fill="none"
          stroke="#e8b954"
          strokeWidth="1.2"
        />
        <circle cx="200" cy="200" r="118" fill="none" stroke="#7ee3bc" strokeWidth="1" strokeDasharray="3 5" />
      </svg>

      <div className="dao-scroll-dark anim-scroll-unroll relative z-10 mx-auto flex w-full max-w-xl flex-1 flex-col overflow-y-auto px-4 py-4">
        {/* Top Seal Bar */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="rounded border border-[#c23b4a] bg-[#9e2433]/85 px-2 py-0.5 text-[11px] font-bold tracking-widest text-[#fff5f7]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              輪迴
            </span>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e8b954]">
              Samsara Reincarnation
            </p>
          </div>
          <button
            type="button"
            aria-label="Close Samsara screen"
            onClick={onClose}
            className="flex min-h-[42px] min-w-[42px] items-center justify-center rounded-lg border border-[#d8ad4c]/25 bg-[#1b1429]/80 text-[#e8d5b0] hover:border-[#e8b954]/60 hover:text-[#faf5ea]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Hero Wheel Emblem & Cycle Banner */}
        <section className="dao-lacquer-card relative mt-2.5 flex flex-col items-center overflow-hidden rounded-2xl px-4 py-5 text-center">
          {/* Carved corner brackets */}
          <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3.5 w-3.5 border-l-2 border-t-2 border-[#e8b954]/55" />
          <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3.5 w-3.5 border-r-2 border-t-2 border-[#e8b954]/55" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3.5 w-3.5 border-b-2 border-l-2 border-[#e8b954]/55" />
          <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3.5 w-3.5 border-b-2 border-r-2 border-[#e8b954]/55" />

          <div
            className="relative flex h-20 w-20 items-center justify-center rounded-full border border-[#e8b954]/55 bg-[#1a1228] shadow-[0_0_28px_rgba(232,185,84,0.28)]"
            aria-hidden="true"
          >
            <svg viewBox="0 0 80 80" className="anim-wheel h-16 w-16">
              {/* Outer Eight-Trigram Octagon Ring */}
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#e8b954"
                strokeWidth="1.4"
                strokeDasharray="5 4"
              />
              {/* Six Paths Spokes */}
              <path
                d="M40 8 L40 22 M40 58 L40 72 M12.3 24 L24.4 31 M55.6 49 L67.7 56 M67.7 24 L55.6 31 M24.4 49 L12.3 56"
                stroke="#e8b954"
                strokeWidth="1.5"
                strokeLinecap="round"
                opacity="0.75"
              />
              <circle
                cx="40"
                cy="40"
                r="19"
                fill="none"
                stroke="#7ee3bc"
                strokeWidth="1.4"
                opacity="0.85"
              />
              {/* Inner Lotus Petals */}
              <path
                d="M40 24 C45 31, 45 35, 40 40 C35 35, 35 31, 40 24 Z M54 40 C47 45, 43 45, 40 40 C43 35, 47 35, 54 40 Z M40 56 C35 49, 35 45, 40 40 C45 45, 45 49, 40 56 Z M26 40 C33 35, 37 35, 40 40 C37 45, 33 45, 26 40 Z"
                fill="#e8b954"
                opacity="0.7"
              />
              <circle cx="40" cy="40" r="4.8" fill="#faf5ea" stroke="#e8b954" strokeWidth="1.5" />
            </svg>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2 text-xs font-semibold">
            <span className="rounded border border-[#d8ad4c]/30 bg-[#140f20] px-2.5 py-0.5 text-[#d9ccb2]">
              Cycle {currentCycle}
            </span>
            <ArrowRight className="h-3.5 w-3.5 text-[#e8b954]" />
            <span className="rounded border border-[#e8b954]/65 bg-[#e8b954]/15 px-2.5 py-0.5 text-[#f4d17a]">
              Cycle {nextCycle}
            </span>
          </div>

          <h2
            className="mt-2 text-2xl font-semibold tracking-wide text-[#faf5ea]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Wheel of Six Paths
          </h2>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-[#d9ccb2]">
            {canSamsara
              ? `At ${currentRealm.name}, you may shed your mortal courtyard to forge +${marksEarned} Dao Mark${marksEarned > 1 ? "s" : ""} and carry one heirloom artifact into Cycle ${nextCycle}.`
              : `Preview your future rebirth. Reach ${unlockRealm?.name ?? "Soul Transformation"} (Realm 8) to unlock reincarnation—higher realms award even more Dao Marks.`}
          </p>
        </section>

        {/* Dao Marks & Permanent Bonuses Preview */}
        <section className="dao-lacquer-card mt-3.5 rounded-xl p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              className="text-xs font-semibold uppercase tracking-wider text-[#e8b954]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Dao Marks &amp; Cycle Multipliers
            </h3>
            <span className="font-mono text-xs font-semibold tabular-nums text-[#7ee3bc]">
              {currentMarks} → {projectedMarks} Marks (+{marksEarned}
              {!canSamsara ? " at Realm 8" : ""})
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
            <div className="dao-lacquer-inset rounded-lg px-3 py-2">
              <div className="text-[11px] text-[#cbbda2]">Idle &amp; Active Qi</div>
              <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
                <span className="text-[#cbbda2]">+{currentMarks * 20}%</span>
                <span className="mx-1.5 text-[#e8b954]">→</span>
                <span className="text-[#7ee3bc]">+{projectedMarks * 20}%</span>
              </div>
            </div>

            <div className="dao-lacquer-inset rounded-lg px-3 py-2">
              <div className="text-[11px] text-[#cbbda2]">Party Combat Power</div>
              <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
                <span className="text-[#cbbda2]">+{currentMarks * 15}%</span>
                <span className="mx-1.5 text-[#e8b954]">→</span>
                <span className="text-[#7ee3bc]">+{projectedMarks * 15}%</span>
              </div>
            </div>

            <div className="dao-lacquer-inset rounded-lg px-3 py-2">
              <div className="text-[11px] text-[#cbbda2]">Gathering Speed</div>
              <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums">
                <span className="text-[#cbbda2]">+{currentMarks * 12}%</span>
                <span className="mx-1.5 text-[#e8b954]">→</span>
                <span className="text-[#7ee3bc]">+{projectedMarks * 12}%</span>
              </div>
            </div>

            <div className="dao-lacquer-inset rounded-lg px-3 py-2">
              <div className="text-[11px] text-[#cbbda2]">Cycle Start Insight</div>
              <div className="mt-0.5 font-mono text-sm font-semibold tabular-nums text-[#d8c4ff]">
                +{startingInsight} Points
              </div>
            </div>
          </div>

          <p className="mt-2.5 text-[11px] text-[#c2b499]">
            Dao Marks earned = 1 at Realm 8 (Soul Transformation), +1 extra for each realm ascended beyond it.
          </p>
        </section>

        {/* Heirloom Artifact Selector */}
        <section className="dao-lacquer-card mt-3.5 rounded-xl p-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3
              className="text-xs font-semibold uppercase tracking-wider text-[#e8b954]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Heirloom Artifact (Carry Over 1)
            </h3>
            <span className="text-[11px] text-[#cbbda2]">
              {sortedGear.length} in Armory Vault
            </span>
          </div>

          {sortedGear.length === 0 ? (
            <div className="dao-lacquer-inset mt-2.5 rounded-lg px-3 py-3 text-xs text-[#cbbda2]">
              Your Armory Vault is empty. Forge weapons, armor, or treasures at the Sect Forge before reincarnating if you wish to bring an heirloom into Cycle {nextCycle}.
            </div>
          ) : (
            <div className="mt-2.5 space-y-2">
              <div className="dao-scroll-dark max-h-48 space-y-1.5 overflow-y-auto pr-1">
                {sortedGear.map((item) => {
                  const selected = selectedHeirloomUid === item.uid;
                  const stats = getEffectiveGearStats(item);
                  const rStyle = RARITY_STYLE[item.rarity];
                  const isEquipped = equippedUids.has(item.uid);

                  return (
                    <button
                      key={item.uid}
                      type="button"
                      onClick={() => {
                        setSelectedHeirloomUid(item.uid);
                        setConfirming(false);
                      }}
                      className={`flex w-full items-start justify-between gap-2 rounded-lg border px-3 py-2.5 text-left transition-colors ${
                        selected
                          ? "border-[#e8b954] bg-[#e8b954]/15 shadow-[0_0_14px_rgba(232,185,84,0.18)]"
                          : "border-[#d8ad4c]/20 bg-[#120e1c]/70 hover:border-[#e8b954]/45"
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs font-semibold text-[#faf5ea]">
                            {item.name}
                            {item.temperLevel > 0 ? ` +${item.temperLevel}` : ""}
                          </span>
                          <span
                            className={`rounded border px-1.5 py-px text-[10px] font-semibold ${rStyle.badge}`}
                          >
                            {item.rarity}
                          </span>
                          {isEquipped && (
                            <span className="rounded border border-[#7ee3bc]/45 bg-[#1b7a58]/30 px-1.5 py-px text-[10px] font-semibold text-[#7ee3bc]">
                              Equipped
                            </span>
                          )}
                        </div>
                        <div className="mt-1 font-mono text-[11px] text-[#cbbda2]">
                          T{item.tier} {GEAR_SLOT_LABEL[item.slot]} · +{stats.power} Pwr · +{stats.qiPerSecBonus} Qi/s
                          {stats.breakBonus > 0 ? ` · +${stats.breakBonus}% Brk` : ""}
                          {stats.spoilsPct > 0 ? ` · +${stats.spoilsPct}% Spoils` : ""}
                        </div>
                      </div>

                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                          selected
                            ? "border-[#e8b954] bg-[#e8b954] text-[#1a1426]"
                            : "border-[#d8ad4c]/35 bg-transparent"
                        }`}
                      >
                        {selected && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => {
                    setSelectedHeirloomUid("");
                    setConfirming(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-xs transition-colors ${
                    selectedHeirloomUid === ""
                      ? "border-[#e8b954] bg-[#e8b954]/15 text-[#faf5ea]"
                      : "border-[#d8ad4c]/20 bg-[#120e1c]/70 text-[#cbbda2] hover:border-[#e8b954]/45"
                  }`}
                >
                  <span>Enter Empty-Handed (carry no heirloom)</span>
                  {selectedHeirloomUid === "" && (
                    <Check className="h-4 w-4 text-[#e8b954]" />
                  )}
                </button>
              </div>

              <div className="rounded-lg border border-[#e8b954]/35 bg-[#e8b954]/[0.09] px-3 py-2 text-[11px] text-[#f3e5c3]">
                {selectedHeirloom && selectedStats ? (
                  <>
                    <strong className="text-[#f4d17a]">Carrying over:</strong> {selectedHeirloom.name}
                    {selectedHeirloom.temperLevel > 0
                      ? ` +${selectedHeirloom.temperLevel}`
                      : ""}{" "}
                    ({selectedHeirloom.rarity}) — starts Cycle {nextCycle} automatically equipped in your{" "}
                    <span className="capitalize">{selectedHeirloom.slot}</span> slot (+
                    {selectedStats.power} Power, +{selectedStats.qiPerSecBonus} Qi/s).
                  </>
                ) : (
                  <>No heirloom selected — you will begin Cycle {nextCycle} empty-handed.</>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Preserved vs. Reset Ledger */}
        <section className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-[#36a67d]/40 bg-[#11241d]/75 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#7ee3bc]">
              <Shield className="h-3.5 w-3.5" />
              <span>Carried Over Permanently</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[11.5px] text-[#e5efe9]">
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ee3bc]" />
                <span>
                  <strong>{projectedMarks} Dao Marks</strong> (+{marksEarned} new) &amp;{" "}
                  <strong>{startingInsight} Dao Insight</strong>
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ee3bc]" />
                <span>
                  Heirloom:{" "}
                  <strong>
                    {selectedHeirloom ? selectedHeirloom.name : "None selected"}
                  </strong>
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ee3bc]" />
                <span>
                  All Skill XP ({skillSummary.map((s) => `${s.label} ${s.lv}`).join(", ")})
                </span>
              </li>
              <li className="flex items-start gap-1.5">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#7ee3bc]" />
                <span>
                  Dao Compendium ({game.discoveredIds.length}/{TOTAL_COMPENDIUM_TARGETS} entries) &amp; Protagonist Wardrobe
                </span>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#c23b4a]/40 bg-[#2a131b]/75 p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#f3a8b2]">
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset for New Cycle</span>
            </div>
            <ul className="mt-2 space-y-1.5 text-[11.5px] text-[#f2dfe2]">
              <li>• Cultivation Realm returns to Qi Condensation (0 Qi)</li>
              <li>• Sect Buildings, Garden Plots &amp; Stewards</li>
              <li>• Spirit Stones, Herbs, Pills, Materials &amp; Scrolls</li>
              <li>• All non-heirloom Armory gear</li>
              <li>• Companions, Conquered Realms, Story &amp; Skill Ranks</li>
            </ul>
          </div>
        </section>

        {/* Commit / Confirmation Footer */}
        <div className="mt-4 space-y-2 pb-2">
          {!canSamsara ? (
            <button
              type="button"
              disabled
              className="flex min-h-[46px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#d8ad4c]/25 bg-[#1b1429]/80 px-4 py-2.5 text-xs font-semibold text-[#cbbda2]"
            >
              <Lock className="h-4 w-4 text-[#e8b954]" />
              <span>
                Unlocks at {unlockRealm?.name ?? "Soul Transformation"} (Currently{" "}
                {currentRealm.name})
              </span>
            </button>
          ) : !confirming ? (
            <button
              type="button"
              onClick={() => setConfirming(true)}
              className="btn-cosmic-gold flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold"
            >
              <Sparkles className="h-4 w-4" />
              <span>
                Prepare Samsara Rebirth · Cycle {nextCycle} (+{marksEarned} Dao Mark
                {marksEarned > 1 ? "s" : ""})
              </span>
            </button>
          ) : (
            <div className="anim-panel-enter rounded-xl border border-[#c23b4a]/70 bg-[#32121d] p-3.5">
              <div className="flex items-start gap-2 text-xs text-[#fde8eb]">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#f3a8b2]" />
                <div>
                  <p className="font-semibold">
                    Commit to Cycle {nextCycle} Reincarnation?
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#f2ced4]">
                    You will reset to Qi Condensation and carry over{" "}
                    <strong>{projectedMarks} Dao Marks</strong>,{" "}
                    <strong>{startingInsight} Dao Insight</strong>
                    {selectedHeirloom ? (
                      <>
                        , and <strong>{selectedHeirloom.name}</strong>
                      </>
                    ) : (
                      ""
                    )}
                    .
                  </p>
                </div>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setConfirming(false)}
                  className="min-h-[42px] rounded-lg border border-[#d8ad4c]/30 bg-[#1c1528] px-3 py-2 text-xs font-semibold text-[#faf5ea] hover:border-[#e8b954]/60"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => onConfirmRebirth(selectedHeirloomUid || undefined)}
                  className="btn-cosmic-gold flex min-h-[42px] items-center justify-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold"
                >
                  <RefreshCw className="anim-wheel h-3.5 w-3.5" />
                  <span>Confirm Rebirth</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
