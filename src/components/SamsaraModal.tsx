import React, { useMemo, useState } from "react";
import { rarityKey } from "./character/gear";
import { gearArtKey } from "../game/gearArt";
import { SLOT_NAMES } from "../data/martial/slots";
import { Check, CheckCircle2, Lock, RefreshCw, RotateCcw, X } from "lucide-react";
import { Button, InkIcon, ItemIcon, ScrollHeader, Seal, SmoothCollapse, cx } from "./ui";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { REALMS } from "../data/gameData";
import {
  TOTAL_COMPENDIUM_TARGETS,
  compendiumCount,
  getEffectiveGearStats,
  getIdleSkillLevel,
} from "../data/craftingData";
import { GameState, GearInstance } from "../types/game";
import { MARKS_TUNING, computeMarks, marksBonuses } from "../game/daoMarks";
import { endingFlag } from "../game/consequences";

interface SamsaraModalProps {
  /** Shut, it plays its exit (App keeps it mounted a moment with useLinger). */
  open?: boolean;
  game: GameState;
  onConfirmRebirth: (heirloomUid?: string) => void;
  onClose: () => void;
}

const GEAR_SLOT_LABEL: Record<GearInstance["slot"], string> = SLOT_NAMES;

/**
 * Dedicated full-screen Samsara Reincarnation preview and confirmation screen.
 * Styled as a celestial Daoist temple scroll & Wheel of Six Paths sanctuary.
 */
export const SamsaraModal: React.FC<SamsaraModalProps> = ({
  game,
  onConfirmRebirth,
  onClose,
  open = true,
}) => {
  const canSamsara = game.realmIndex >= MARKS_TUNING.minRealm; // Soul Transformation or higher
  const currentCycle = (game.samsaraCount ?? 0) + 1;
  const nextCycle = currentCycle + 1;
  const currentMarks = game.daoMarks ?? 0;
  const breakdown = computeMarks(game);
  const marksEarned = breakdown.total;
  const ended = Boolean(endingFlag(game.storyFlags));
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
  // A late bag holds hundreds of pieces (audit: 308 rows): the worn ones and the strongest show, the rest on a tap.
  const [allGear, setAllGear] = useState(false);
  const HEIR_SHOWN = 12;
  const heirList = useMemo(() => {
    if (allGear || sortedGear.length <= HEIR_SHOWN + 2) return sortedGear;
    const top = sortedGear.slice(0, HEIR_SHOWN);
    const picked = sortedGear.find((g) => g.uid === selectedHeirloomUid);
    return picked && !top.includes(picked) ? [...top, picked] : top;
  }, [allGear, sortedGear, selectedHeirloomUid]);

  const selectedHeirloom =
    sortedGear.find((g) => g.uid === selectedHeirloomUid) ?? null;
  const selectedStats = selectedHeirloom
    ? getEffectiveGearStats(selectedHeirloom)
    : null;

  const currentRealm = REALMS[game.realmIndex] ?? REALMS[0];
  const unlockRealm = REALMS[7];

  const skillLevels = useMemo(() => {
    const sx = game.skillXp ?? {};
    const lv = Object.values(sx).map((x) => getIdleSkillLevel(x ?? 0));
    return { count: lv.filter((x) => x > 1).length, total: lv.reduce((a, b) => a + b, 0) };
  }, [game.skillXp]);

  const now = marksBonuses(currentMarks);
  const next = marksBonuses(projectedMarks);
  const marksRows = [
    { label: "Idle & active Qi", from: now.qiPct, to: next.qiPct },
    { label: "Party combat power", from: now.powerPct, to: next.powerPct },
    { label: "Gathering speed", from: now.gatherPct, to: next.gatherPct },
  ];
  const earnedParts = [
    `${breakdown.realm} for your realm`,
    breakdown.story ? `${breakdown.story} for the story you lived` : "",
    breakdown.ending ? `${breakdown.ending} for an ending reached for the first time` : "",
  ].filter(Boolean);

  return (
    <ParchmentDialog
      open={open}
      onClose={onClose}
      width="lg"
      // A system window (CLAUDE.md, windows vs scenes): under the top bar like Settings and the Guide, not a scene.
      title="Samsara Wheel"
      subtitle={`Cycle ${currentCycle} → Cycle ${nextCycle}`}
      closeLabel="Close Samsara screen"
      leading={<Seal glyph="輪" tone="vermilion" size={30} />}
      footer={
        !canSamsara ? (
          <Button variant="ghost" size="md" block disabled icon={<Lock className="h-4 w-4" />}>
            Unlocks at {unlockRealm?.name ?? "Soul Transformation"}
          </Button>
        ) : (
          // The confirmation folds open in place of the button, and shut again on Cancel (SmoothCollapse).
          <>
          <SmoothCollapse open={!confirming}>
          <Button variant="gold" size="lg" block fx="shimmer" onClick={() => setConfirming(true)} icon={<InkIcon name="wheel" size={20} />}>
            Prepare Rebirth · +{marksEarned} Mark{marksEarned > 1 ? "s" : ""}
          </Button>
          </SmoothCollapse>
          <SmoothCollapse open={confirming}>
          <div>
            <p className="mb-2 text-[12.5px] leading-snug text-ink-2">
              {!ended && (
                <span className="mb-1.5 block rounded-md bg-vermilion/10 px-2 py-1.5 text-[12px] text-vermilion">
                  No ending yet · finishing the story adds {MARKS_TUNING.newEnding} Marks and its epilogue
                </span>
              )}
              <b className="text-vermilion">Commit to Cycle {nextCycle}?</b> You restart as a mortal with{" "}
              <b>{projectedMarks} Dao Marks</b>, <b>{startingInsight} Insight</b>
              {selectedHeirloom ? (
                <>
                  {" "}and <b>{selectedHeirloom.name}</b>
                </>
              ) : null}
              .
            </p>
            <div className="grid grid-cols-2 gap-2.5">
              <Button variant="ghost" size="md" onClick={() => setConfirming(false)}>
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                fx="ascend"
                onClick={() => onConfirmRebirth(selectedHeirloomUid || undefined)}
                icon={<RefreshCw className="anim-wheel h-4 w-4" />}
              >
                Confirm Rebirth
              </Button>
            </div>
          </div>
          </SmoothCollapse>
          </>
        )
      }
    >
      {/* Wheel emblem */}
      <div className="flex flex-col items-center pb-1 pt-1 text-center">
        <div
          className="grid h-20 w-20 place-items-center rounded-full bg-lacquer shadow-[0_0_0_1px_var(--thread),0_0_24px_rgba(176,131,43,0.35)]"
          aria-hidden="true"
        >
          <svg viewBox="0 0 80 80" className="anim-wheel h-16 w-16">
            <circle cx="40" cy="40" r="34" fill="none" stroke="#d9b465" strokeWidth="1.4" strokeDasharray="5 4" />
            <path
              d="M40 8 L40 22 M40 58 L40 72 M12.3 24 L24.4 31 M55.6 49 L67.7 56 M67.7 24 L55.6 31 M24.4 49 L12.3 56"
              stroke="#d9b465"
              strokeWidth="1.5"
              strokeLinecap="round"
              opacity="0.75"
            />
            <circle cx="40" cy="40" r="19" fill="none" stroke="#4fa584" strokeWidth="1.4" opacity="0.85" />
            <path
              d="M40 24 C45 31, 45 35, 40 40 C35 35, 35 31, 40 24 Z M54 40 C47 45, 43 45, 40 40 C43 35, 47 35, 54 40 Z M40 56 C35 49, 35 45, 40 40 C45 45, 45 49, 40 56 Z M26 40 C33 35, 37 35, 40 40 C37 45, 33 45, 26 40 Z"
              fill="#d9b465"
              opacity="0.75"
            />
            <circle cx="40" cy="40" r="4.8" fill="#f8f7f3" stroke="#d9b465" strokeWidth="1.5" />
          </svg>
        </div>
        <p className="mt-2.5 max-w-[34ch] text-[12.5px] leading-relaxed text-ink-2">
          {canSamsara
            ? `Reborn now: +${marksEarned} Dao Mark${marksEarned > 1 ? "s" : ""} and one heirloom`
            : `Reborn from ${unlockRealm?.name ?? "Soul Transformation"} · higher realms, story and a new ending give more Marks`}
        </p>
      </div>

      <section className="mt-3">
        <ScrollHeader title="Dao Marks" level={4} meta={`${currentMarks} → ${projectedMarks}`} />
        <ul className="divide-y divide-[color:var(--hairline)] text-[13px]">
          {marksRows.map((r) => (
            <li key={r.label} className="flex min-h-[36px] items-center justify-between gap-2 py-1">
              <span className="text-ink-2">{r.label}</span>
              <span className="tabular-nums">
                <span className="text-ink-3">+{r.from}%</span>
                <span className="mx-1.5 text-gold">→</span>
                <span className="font-bold text-jade">+{r.to}%</span>
              </span>
            </li>
          ))}
          <li className="flex min-h-[36px] items-center justify-between gap-2 py-1">
            <span className="text-ink-2">Insight at cycle start</span>
            <span className="font-bold tabular-nums text-[#593b8b]">+{startingInsight}</span>
          </li>
        </ul>
        <p className="mt-1 text-[11.5px] text-ink-3">
          {canSamsara ? `This life: ${earnedParts.join(", ")}. ` : ""}Marks past the first {MARKS_TUNING.fullUntil} give a little less each.
        </p>
      </section>

      <section className="mt-4">
        <ScrollHeader title="Heirloom" level={4} meta={sortedGear.length > 0 ? "carry one" : undefined} />
        {sortedGear.length === 0 ? (
          <p className="text-[12.5px] text-ink-3">
            No gear yet · forge one to carry into Cycle {nextCycle}
          </p>
        ) : (
          <ul role="radiogroup" aria-label="Heirloom" className="divide-y divide-[color:var(--hairline)]">
            {[...heirList, null].map((item) => {
              const uid = item?.uid ?? "";
              const selected = selectedHeirloomUid === uid;
              const stats = item ? getEffectiveGearStats(item) : null;
              return (
                <li key={uid || "none"}>
                  <button
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => {
                      setSelectedHeirloomUid(uid);
                      setConfirming(false);
                    }}
                    className="pressable flex min-h-[52px] w-full items-center gap-3 py-2 text-left"
                  >
                    {item ? (
                      <ItemIcon
                        kind="gear"
                        itemKey={item.slot}
                        artKey={gearArtKey(item)}
                        size={40}
                        rarity={item.rarity}
                      />
                    ) : (
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-md border-[1.5px] border-dashed border-ink/25 text-ink-3">
                        <X className="h-4 w-4" />
                      </span>
                    )}
                    <span className="min-w-0 flex-1">
                      {item && stats ? (
                        <>
                          <span className="block truncate text-[13px] font-bold text-ink">
                            {item.name}
                            {item.temperLevel > 0 ? ` +${item.temperLevel}` : ""}
                            {equippedUids.has(item.uid) && (
                              <span className="ml-1.5 text-[11px] font-semibold text-jade">equipped</span>
                            )}
                          </span>
                          <span className="block truncate text-[11.5px] tabular-nums text-ink-3">
                            <span className="rarity-text" data-rarity={rarityKey(item.rarity)}>{item.rarity}</span> · T{item.tier}{" "}
                            {GEAR_SLOT_LABEL[item.slot]} · +{stats.power} Pwr · +{stats.qiPerSecBonus} Qi/s
                          </span>
                        </>
                      ) : (
                        <span className="block text-[13px] font-semibold text-ink-2">Enter empty-handed</span>
                      )}
                    </span>
                    <span
                      aria-hidden="true"
                      className={cx(
                        "grid h-5 w-5 shrink-0 place-items-center rounded-full border-[1.5px]",
                        selected ? "border-vermilion bg-vermilion text-white" : "border-ink/30"
                      )}
                    >
                      {selected && <Check className="h-3 w-3" strokeWidth={3} />}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        )}
        {!allGear && heirList.length < sortedGear.length && (
          <Button variant="quiet" size="sm" className="mt-1" onClick={() => setAllGear(true)}>
            Show all ({sortedGear.length})
          </Button>
        )}
      </section>

      <section className="mt-4">
        <ScrollHeader title="Kept forever" level={4} />
        <ul className="space-y-1 text-[12.5px] text-ink-2">
          <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /><span><b>{projectedMarks} Dao Marks</b> and <b>{startingInsight} Insight</b></span></li>
          <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /><span>Heirloom: <b>{selectedHeirloom ? selectedHeirloom.name : "none"}</b></span></li>
          <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /><span>Life skill levels ({skillLevels.count} trained, {skillLevels.total} in all)</span></li>
          <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /><span>Compendium ({compendiumCount(game.discoveredIds)}/{TOTAL_COMPENDIUM_TARGETS}), wardrobe looks, tamed pets, guardian cubs and builder crews</span></li>
          <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /><span>Spirit roots, Comprehension, half your Dao Heart and attuned spots</span></li>
          <li className="flex gap-2"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-jade" /><span>This life’s memory: its ending and who stood by you echo on</span></li>
        </ul>
      </section>

      <section className="mt-4">
        <ScrollHeader title="Reset" level={4} />
        <ul className="space-y-1 text-[12.5px] text-ink-2">
          {[
            "Realm returns to Mortal Body (0 Qi)",
            "Sect buildings, garden plots and stewards",
            "Stones, herbs, pills, materials and scrolls",
            "All gear except the heirloom",
            "Companions, conquered realms, story and skill ranks",
          ].map((t) => (
            <li key={t} className="flex gap-2">
              <RotateCcw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-vermilion" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>
    </ParchmentDialog>
  );
};
