import React from "react";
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
  onOpenCreator,
  onOpenForge,
}) => {
  const portraitUrl = getProtagonistPortraitUrl(costume.id, poseId);
  const displayQi = useAnimatedNumber(Math.floor(qi), 420);
  const displayStones = useAnimatedNumber(Math.floor(stones), 460);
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
      <section className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#d5c7ad] bg-[#faf5ea] px-3.5 py-2 shadow-sm">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenCreator}
            title="Customize Protagonist & Wardrobe"
            className="relative block h-10 w-8 shrink-0 overflow-hidden rounded-lg border-2 bg-[#f1e9d7]"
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
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-2 text-xs">
              <span className="font-semibold text-[#221d18]">{protagonistName}</span>
              <span className="font-medium text-[#a46a10]">· {realm.name}</span>
              <span className={`text-[11px] font-medium ${alignmentColor}`}>
                · {alignment.label}
              </span>
            </div>
            <div data-reward-target="qi" className="mt-1 flex items-center gap-2 rounded-md px-0.5">
              <div className="h-1.5 w-28 overflow-hidden rounded-full bg-[#dfd5be] sm:w-36">
                <div
                  className="h-full rounded-full bg-[#1b7a58] transition-all duration-200"
                  style={{ width: `${qiPct}%` }}
                />
              </div>
              <span className="font-mono text-[10px] tabular-nums text-[#5c5243]">
                {displayQi.toLocaleString()}/{realm.maxQi.toLocaleString()} Qi (+
                {qiPerSec.toFixed(1)}/s)
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4 text-xs">
          <div>
            <span className="text-[#5c5243]">Power </span>
            <span className="font-mono font-semibold tabular-nums text-[#221d18]">
              {playerPower.toLocaleString()}
            </span>
          </div>
          <div data-reward-target="insight" className="rounded-md px-1 py-0.5">
            <span className="text-[#5c5243]">Insight </span>
            <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
              {insightPoints}
            </span>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="rounded-xl border border-[#d5c7ad] bg-[#faf5ea] p-4 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3.5">
          <button
            type="button"
            onClick={onOpenCreator}
            title="Customize Protagonist & Wardrobe"
            className="group relative block h-16 w-12 shrink-0 overflow-hidden rounded-xl border-2 bg-[#f1e9d7] transition-transform hover:scale-[1.03]"
            style={{ borderColor: costume.accentColor || "#a46a10" }}
          >
            <DaoImg
              src={portraitUrl}
              alt={protagonistName}
              className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-105"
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
              className="mt-0.5 truncate text-lg font-semibold text-[#221d18]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {realm.name}
            </h2>
            <p className="truncate text-xs text-[#5c5243]">
              Realm {realmIndex + 1}/{totalRealms} · Day{" "}
              <span className="font-mono font-medium tabular-nums text-[#221d18]">
                {day}
              </span>{" "}
              · {publicTitle}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-right">
          <div>
            <p className="text-[11px] text-[#5c5243]">Combat Power</p>
            <p className="font-mono text-sm font-semibold tabular-nums text-[#221d18]">
              {playerPower.toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#5c5243]">Spirit Stones</p>
            <p className="font-mono text-base font-semibold tabular-nums text-[#a46a10]">
              {displayStones.toLocaleString()}
              {stonesPerSec > 0 && (
                <span className="ml-1 text-[11px] font-normal text-[#1b7a58]">
                  +{stonesPerSec.toFixed(1)}/s
                </span>
              )}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            {onOpenForge && (
              <button
                type="button"
                onClick={onOpenForge}
                className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-2.5 py-1.5 text-xs font-semibold text-[#221d18] transition-colors hover:border-[#a46a10] hover:bg-[#e7dcc4]"
              >
                <Hammer className="h-3.5 w-3.5 text-[#a46a10]" />
                <span>Armory</span>
              </button>
            )}
            <button
              type="button"
              onClick={onOpenCreator}
              className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#c9b99c] bg-[#f1e9d7] px-2.5 py-1.5 text-xs font-semibold text-[#221d18] transition-colors hover:border-[#a46a10] hover:bg-[#e7dcc4]"
            >
              <Shirt className="h-3.5 w-3.5" />
              <span>Wardrobe</span>
            </button>
          </div>
        </div>
      </div>

      {/* Spirit Qi Meter */}
      <div data-reward-target="qi" className="mt-3.5 rounded-lg">
        <div className="mb-1 flex items-center justify-between text-xs">
          <span className="text-[#5c5243]">
            Spirit Qi{" "}
            <span className="font-mono text-[11px] font-medium tabular-nums text-[#1b7a58]">
              +{qiPerSec.toFixed(1)}/s
            </span>
          </span>
          <span className="font-mono font-medium tabular-nums text-[#221d18]">
            {displayQi.toLocaleString()} / {realm.maxQi.toLocaleString()}
          </span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full border border-[#d5c7ad] bg-[#dfd5be]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#36a67d] transition-all duration-200"
            style={{ width: `${qiPct}%` }}
          />
        </div>
      </div>

      {/* Immortal vs Heavenly Demon Duality */}
      <div className="mt-3 grid grid-cols-2 gap-3">
        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-[#5c5243]">Immortal</span>
            <span className="font-mono font-semibold tabular-nums text-[#1b7a58]">
              {righteous}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#1b7a58] to-[#a46a10] transition-all duration-200"
              style={{ width: `${rightPct}%` }}
            />
          </div>
        </div>

        <div>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-[#5c5243]">Heavenly Demon</span>
            <span className="font-mono font-semibold tabular-nums text-[#9e2433]">
              {demon}
            </span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#dfd5be]">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#593b8b] to-[#9e2433] transition-all duration-200"
              style={{ width: `${demonPct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#e4dac4] pt-2 text-xs text-[#5c5243]">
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
