import React from "react";
import { formatNum } from "../utils/formatNum";
import { realmStageLabel } from "../data/cultivation/names";
import { Shirt, Hammer } from "lucide-react";
import { getProtagonistPortraitUrl } from "../data/gameData";
import { AlignmentInfo, CostumeDef, OriginDef, ProtagonistPoseId, Realm } from "../types/game";
import { useAnimatedNumber } from "./RewardFlyOverlay";
import { DaoImg } from "./DaoImg";

interface StatusPanelProps {
  realm: Realm;
  realmIndex: number;
  totalRealms: number;
  qi: number;
  stones: number;
  day: number;
  righteous: number;
  demon: number;
  alignment: AlignmentInfo;
  qiPerSec: number;
  stonesPerSec: number;
  playerPower: number;
  publicTitle: string;
  protagonistName: string;
  origin: OriginDef;
  costume: CostumeDef;
  poseId?: ProtagonistPoseId;
  insightPoints?: number;
  activeDomainsCount?: number;
  equippedGearSummary?: string;
  activeTaskLabel?: string | null;
  compact?: boolean;
  /** Extra content shown inside the compact bar (e.g. the Next-actions row). */
  children?: React.ReactNode;
  onOpenCreator: () => void;
  onOpenForge?: () => void;
}

export const StatusPanel: React.FC<StatusPanelProps> = ({
  realm,
  realmIndex,
  totalRealms,
  qi,
  stones,
  day,
  righteous,
  demon,
  alignment,
  qiPerSec,
  stonesPerSec,
  playerPower,
  publicTitle,
  protagonistName,
  origin,
  costume,
  poseId,
  insightPoints = 0,
  activeDomainsCount = 0,
  equippedGearSummary,
  activeTaskLabel,
  compact = false,
  children,
  onOpenCreator,
  onOpenForge,
}) => {
  const portraitUrl = getProtagonistPortraitUrl(costume.id, poseId);
  const displayQi = useAnimatedNumber(Math.floor(qi), 420, "qi");
  const displayStones = useAnimatedNumber(Math.floor(stones), 460, "stones");
  const qiPct = Math.min(100, (qi / realm.maxQi) * 100);
  const maxMorality = Math.max(50, righteous + demon);
  const rightPct = Math.min(100, (righteous / maxMorality) * 100);
  const demonPct = Math.min(100, (demon / maxMorality) * 100);

  const alignmentColor =
    alignment.type === "right"
      ? "text-[#1b7a58]"
      : alignment.type === "demon"
      ? "text-[#9e2433]"
      : alignment.type === "villain"
      ? "text-[#593b8b]"
      : "text-[#a46a10]";

  if (compact) {
    return (
      <section data-tutorial="status-bar" className="dao-scroll-panel rounded-xl px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenCreator}
            title="Customize Protagonist & Wardrobe"
            className="relative block h-11 w-9 shrink-0 overflow-hidden rounded-lg border-2 bg-[#efe7d3] shadow-xs"
            style={{ borderColor: costume.accentColor || "#a46a10" }}
          >
            <DaoImg
              src={portraitUrl}
              alt={protagonistName}
              className="h-full w-full object-cover object-top"
              fallback={
                <span
                  className="flex h-full w-full items-center justify-center bg-[#26211c] text-[11px] font-bold text-[#e8b954]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {protagonistName.slice(0, 1)}
                </span>
              }
            />
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3 text-xs">
              <span className="min-w-0 truncate">
                <span className="font-semibold text-[#221d18]">{protagonistName}</span>
                <span className="font-medium text-[#a46a10]"> · {realm.name}</span>
                <span className={`text-[11px] font-medium ${alignmentColor}`}> · {alignment.label}</span>
              </span>
              <span className="shrink-0 text-[11px] text-[#5c5243]">
                Power{" "}
                <span className="font-mono font-semibold tabular-nums text-[#221d18]">
                  {formatNum(playerPower)}
                </span>
              </span>
            </div>
            <div data-reward-target="qi" className="mt-2 flex items-center gap-2.5 rounded-md">
              <div className="dao-progress-track h-2 flex-1 overflow-hidden rounded-full">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] via-[#2ea077] to-[#6ad2a6] w-full transition-transform duration-150 ease-out"
                  style={{ transform: `translateX(${qiPct - 100}%)` }}
                />
              </div>
              <span className="shrink-0 font-mono text-[10.5px] tabular-nums text-[#5c5243]">
                {formatNum(displayQi)}/{formatNum(realm.maxQi)} Qi (+
                {qiPerSec.toFixed(1)}/s)
              </span>
            </div>
          </div>
        </div>
        {children}
      </section>
    );
  }

  return (
    <section className="dao-scroll-panel rounded-xl p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <button
            type="button"
            onClick={onOpenCreator}
            title="Customize Protagonist & Wardrobe"
            className="group relative block h-16 w-12 shrink-0 overflow-hidden rounded-lg border-2 bg-[#f1e9d7] transition-transform hover:scale-[1.03]"
            style={{ borderColor: costume.accentColor || "#a46a10" }}
          >
            <DaoImg
              src={portraitUrl}
              alt={protagonistName}
              className="h-full w-full object-cover object-top transition-transform duration-150 group-hover:scale-105"
              fallback={
                <span
                  className="flex h-full w-full items-center justify-center bg-[#26211c] text-base font-bold text-[#e8b954]"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {protagonistName.slice(0, 1)}
                </span>
              }
            />
          </button>

          <div className="min-w-0">
            <p className="truncate text-xs text-[#5c5243]">
              {protagonistName} · {origin.name}
            </p>
            <h2
              className="mt-1 truncate text-lg font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {realm.name}
            </h2>
            <p className="mt-0.5 truncate text-xs text-[#5c5243]">
              {realmStageLabel(realmIndex)} · Day{" "}
              <span className="font-mono font-medium tabular-nums text-[#221d18]">
                {day}
              </span>{" "}
              · {publicTitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-right">
          <div>
            <p className="text-[11px] text-[#5c5243]">Combat Power</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-[#221d18]">
              {formatNum(playerPower)}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#5c5243]">Spirit Stones</p>
            <p className="font-mono text-base font-semibold tabular-nums text-[#a46a10]">
              {formatNum(displayStones)}
              {stonesPerSec > 0 && (
                <span className="ml-1 text-[11px] font-normal text-[#1b7a58]">
                  +{stonesPerSec.toFixed(1)}/s
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {onOpenForge && (
              <button
                type="button"
                onClick={onOpenForge}
                className="dao-paper-btn flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#221d18]"
              >
                <Hammer className="h-3.5 w-3.5 text-[#a46a10]" />
                <span>Armory</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenCreator}
              className="dao-paper-btn flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-[#221d18]"
            >
              <Shirt className="h-3.5 w-3.5" />
              <span>Wardrobe</span>
            </button>
          </div>
        </div>
      </div>

      {/* Spirit Qi Meter */}
      <div data-reward-target="qi" className="mt-5 rounded-lg">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-[#5c5243]">
            Spirit Qi{" "}
            <span className="font-mono text-[11px] font-medium tabular-nums text-[#1b7a58]">
              +{qiPerSec.toFixed(1)}/s
            </span>
          </span>
          <span className="font-mono font-medium tabular-nums text-[#221d18]">
            {formatNum(displayQi)} / {formatNum(realm.maxQi)}
          </span>
        </div>
        <div className="dao-progress-track h-2.5 w-full overflow-hidden rounded-full">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] via-[#2fa379] to-[#74d6af] w-full transition-transform duration-150 ease-out"
            style={{ transform: `translateX(${qiPct - 100}%)` }}
          />
        </div>
      </div>

      {/* Immortal vs Heavenly Demon Duality */}
      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-[#5c5243]">Immortal</span>
            <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
              {righteous}
            </span>
          </div>
          <div className="dao-progress-track h-2 w-full overflow-hidden rounded-full">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#b57a1c] w-full transition-transform duration-150 ease-out"
              style={{ transform: `translateX(${rightPct - 100}%)` }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1.5 flex items-center justify-between text-xs">
            <span className="text-[#5c5243]">Heavenly Demon</span>
            <span className="font-mono font-semibold tabular-nums text-[#9e2433]">
              {demon}
            </span>
          </div>
          <div className="dao-progress-track h-2 w-full overflow-hidden rounded-full">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#593b8b] to-[#9e2433] w-full transition-transform duration-150 ease-out"
              style={{ transform: `translateX(${demonPct - 100}%)` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-[#9b8056]/25 pt-3 text-xs text-[#5c5243]">
        <span>
          Path: <span className={`font-semibold ${alignmentColor}`}>{alignment.label}</span>
        </span>
        <span data-reward-target="insight" className="rounded px-1 text-[11px] text-[#5c5243]">
          Insight:{" "}
          <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
            {insightPoints}
          </span>
          {activeDomainsCount > 0 ? ` · Domains: ${activeDomainsCount}` : ""}
          {equippedGearSummary ? ` · Gear: ${equippedGearSummary}` : ""}
          {activeTaskLabel ? ` · Gathering: ${activeTaskLabel}` : ""}
        </span>
      </div>
    </section>
  );
};
