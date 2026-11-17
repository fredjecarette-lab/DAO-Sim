import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { MinigameId, MinigameParams, MinigameProps, MinigameResult } from "./types";
import { QiMeterGame } from "./QiMeterGame";
import { CauldronGame } from "./CauldronGame";
import { GardenGame } from "./GardenGame";
import { BuildGame } from "./BuildGame";
import { TribulationGame } from "./TribulationGame";

/** Registry: add new minigames here and they can be launched from anywhere. */
export const MINIGAMES: Record<MinigameId, React.FC<MinigameProps>> = {
  cultivate: QiMeterGame,
  craft: CauldronGame,
  garden: GardenGame,
  build: BuildGame,
  tribulation: TribulationGame,
};

interface MinigameHostProps {
  id: MinigameId;
  title: string;
  /** What the player gets on success, e.g. "+50% speed on this brew". */
  bonusLabel: string;
  params?: MinigameParams;
  /** Called once when the player closes the result card (or cancels: success=false). */
  onFinish: (result: MinigameResult) => void;
  /** Close the result card automatically after this many ms (for quick repeat actions). */
  autoCloseMs?: number;
}

export const MinigameHost: React.FC<MinigameHostProps> = ({
  id,
  title,
  bonusLabel,
  params,
  onFinish,
  autoCloseMs,
}) => {
  const [result, setResult] = useState<MinigameResult | null>(null);
  const Game = MINIGAMES[id];

  useEffect(() => {
    if (!result || !autoCloseMs) return;
    const t = window.setTimeout(() => onFinish(result), autoCloseMs);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, autoCloseMs]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-3 backdrop-blur-sm"
    >
      <div className="relative flex max-h-[95dvh] w-full max-w-sm flex-col overflow-y-auto rounded-2xl border border-[#5c4b35] bg-[#1c1712] p-4 text-[#faf5ea] shadow-2xl">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[#e8b954]">
              Active Focus
            </p>
            <h3 className="text-base font-semibold" style={{ fontFamily: "var(--font-display)" }}>
              {title}
            </h3>
            <p className="text-[11px] text-[#cbbda2]">Win for {bonusLabel}</p>
          </div>
          {!result && (
            <button
              type="button"
              aria-label="Cancel minigame"
              onClick={() =>
                onFinish({ success: false, quality: 0, detail: "Cancelled" })
              }
              className="flex min-h-[36px] min-w-[36px] items-center justify-center rounded-lg text-[#cbbda2] hover:bg-[#26211c]"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!result ? (
          <Game params={params} onComplete={setResult} />
        ) : (
          <div className="flex flex-col items-center gap-3 py-6 text-center">
            <div className={`text-4xl ${result.success ? "" : "grayscale"}`}>
              {result.success ? "✦" : "✕"}
            </div>
            <p
              className={`text-lg font-semibold ${
                result.success ? "text-[#7ee3bc]" : "text-[#f0a3ad]"
              }`}
            >
              {result.success ? "Success!" : "No bonus this time"}
            </p>
            <p className="text-sm text-[#e8d5b0]">{result.detail}</p>
            {result.success && (
              <p className="rounded-lg border border-[#36a67d] bg-[#1b7a58]/30 px-3 py-1.5 text-xs font-semibold text-[#7ee3bc]">
                {bonusLabel}
              </p>
            )}
            <button
              type="button"
              onClick={() => onFinish(result)}
              className="mt-2 min-h-[44px] w-full rounded-lg border border-[#e8b954] bg-[#a46a10] px-4 py-2 text-sm font-semibold text-[#fffaf0]"
            >
              Continue
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
