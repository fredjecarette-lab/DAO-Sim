import React from "react";
import { DaoImg } from "../DaoImg";
import { InkIcon } from "../ui";

/** 77,235 · 1.24M · 3.1B — keeps the stones chip narrow on phones. */
export function formatStones(n: number): string {
  const v = Math.floor(n);
  if (v >= 1e9) return `${(v / 1e9).toFixed(v >= 1e10 ? 1 : 2)}B`;
  if (v >= 1e6) return `${(v / 1e6).toFixed(v >= 1e7 ? 1 : 2)}M`;
  return v.toLocaleString();
}

interface TopBarProps {
  name: string;
  portraitUrl: string;
  portraitFilter?: string;
  realmName: string;
  alignmentLabel: string;
  /** Animated display value. */
  stones: number;
  qi: number;
  maxQi: number;
  journalCount: number;
  onOpenCharacter: () => void;
  onOpenJournal: () => void;
  onOpenMenu: () => void;
}

/** Sticky lacquer top bar: identity, spirit stones, Journal + menu, Qi bar underneath. */
export const TopBar: React.FC<TopBarProps> = ({
  name,
  portraitUrl,
  portraitFilter,
  realmName,
  alignmentLabel,
  stones,
  qi,
  maxQi,
  journalCount,
  onOpenCharacter,
  onOpenJournal,
  onOpenMenu,
}) => {
  const qiPct = Math.max(0, Math.min(100, (qi / Math.max(1, maxQi)) * 100));
  return (
    <header
      data-app-topbar=""
      data-tutorial="status-bar"
      className="ui-lacquer sticky top-0 z-30 border-b-2 border-gold shadow-[0_4px_14px_-6px_rgba(10,10,16,0.6)]"
      style={{ paddingTop: "var(--safe-top)" }}
    >
      <div className="mx-auto flex h-[var(--topbar-h)] w-full max-w-3xl items-center gap-2 pl-3 pr-2">
        <button
          type="button"
          onClick={onOpenCharacter}
          aria-label={`${name}: open Character`}
          className="pressable flex min-h-[44px] min-w-0 flex-1 items-center gap-2.5 rounded-lg text-left"
        >
          <span className="relative block h-9 w-9 shrink-0 overflow-hidden rounded-full border-2 border-gold-2 bg-lacquer-2">
            <DaoImg
              src={portraitUrl}
              alt=""
              style={{ filter: portraitFilter }}
              className="h-full w-full scale-[1.35] object-cover object-[center_14%]"
              fallback={
                <span className="grid h-full w-full place-items-center font-heading text-sm font-bold text-gold-2">
                  {name.slice(0, 1)}
                </span>
              }
            />
          </span>
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[15px] font-bold tracking-[0.02em] text-[#f1eee6]">
              {name}
            </span>
            {/* Realm and path wrap as whole units (never cut off); the path is told apart by colour. */}
            <span className="flex flex-wrap gap-x-1.5 text-[11px] leading-snug">
              <span className="whitespace-nowrap text-gold-2">{realmName}</span>
              <span className="whitespace-nowrap text-[#c9c3b4]">{alignmentLabel}</span>
            </span>
          </span>
        </button>

        <span
          data-reward-target="stones"
          title="Spirit Stones"
          className="flex h-8 shrink-0 items-center gap-1 rounded-full border border-gold-2/50 bg-gold-2/15 px-2.5 text-[12px] font-bold tabular-nums text-[#f6dfa4]"
        >
          <InkIcon name="stones" size={14} />
          <span aria-label={`${Math.floor(stones).toLocaleString()} Spirit Stones`}>{formatStones(stones)}</span>
        </span>

        <button
          type="button"
          onClick={onOpenJournal}
          data-tutorial="journal-button"
          aria-label={journalCount > 0 ? `Dao Journal, ${journalCount} waiting` : "Dao Journal"}
          className="pressable relative grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-gold-2/45 text-[#f1eee6] hover:bg-white/5"
        >
          <InkIcon name="journal" size={21} />
          {journalCount > 0 && (
            <span className="absolute -right-1 -top-1 grid h-[18px] min-w-[18px] place-items-center rounded-full border-[1.5px] border-[#18191e] bg-vermilion px-1 text-[10px] font-bold leading-none text-white">
              {journalCount > 9 ? "9+" : journalCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Menu"
          className="pressable grid h-11 w-11 shrink-0 place-items-center rounded-[10px] border border-gold-2/45 text-[#f1eee6] hover:bg-white/5"
        >
          <InkIcon name="menu" size={21} />
        </button>
      </div>
      <div
        data-reward-target="qi"
        role="progressbar"
        aria-label={`Qi ${Math.floor(qi).toLocaleString()} of ${maxQi.toLocaleString()}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(qiPct)}
        className="relative h-[var(--qibar-h)] overflow-hidden bg-[#18191e]"
      >
        <div
          className="absolute inset-y-0 left-0 bg-[linear-gradient(90deg,var(--jade),var(--jade-2))] w-full transition-transform duration-300 ease-out"
          style={{ transform: `translateX(${qiPct - 100}%)` }}
        />
      </div>
    </header>
  );
};
