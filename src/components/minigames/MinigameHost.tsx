import React, { useEffect, useState } from "react";
import { Button, EASE_INK, InkIcon, Seal, motion } from "../ui";
import { MinigameId, MinigameParams, MinigameProps, MinigameResult } from "./types";
import { QiMeterGame } from "./QiMeterGame";
import { CauldronGame } from "./CauldronGame";
import { GardenGame } from "./GardenGame";
import { BuildGame } from "./BuildGame";
import { TribulationGame } from "./TribulationGame";
import { MiningGame } from "./MiningGame";
import { WoodcuttingGame } from "./WoodcuttingGame";
import { ForagingGame } from "./ForagingGame";
import { FishingGame } from "./FishingGame";
import { HuntingGame } from "./HuntingGame";
import { BreathGame } from "./BreathGame";
import { ComprehendGame } from "./ComprehendGame";
import { TribFireGame } from "./TribFireGame";
import { TribWindGame } from "./TribWindGame";

/** Registry: add new minigames here and they can be launched from anywhere. */
export const MINIGAMES: Record<MinigameId, React.FC<MinigameProps>> = {
  cultivate: QiMeterGame,
  craft: CauldronGame,
  garden: GardenGame,
  build: BuildGame,
  tribulation: TribulationGame,
  mine: MiningGame,
  chop: WoodcuttingGame,
  forage: ForagingGame,
  fish: FishingGame,
  hunt: HuntingGame,
  breath: BreathGame,
  comprehend: ComprehendGame,
  tribFire: TribFireGame,
  tribWind: TribWindGame,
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0e0a07]/85 p-3"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: EASE_INK }}
        className="relative flex max-h-[95dvh] w-full max-w-sm flex-col overflow-y-auto rounded-xl bg-[#1c1712] p-4 text-[#f3e6c8] shadow-2xl"
        style={{ backgroundImage: "linear-gradient(#2c2018, #1c1712)" }}
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-1 rounded-[9px] border border-gold/45" />
        <div className="relative mb-3 flex items-center gap-2.5">
          <Seal glyph={GLYPH[id] ?? "功"} tone="vermilion" size={30} />
          <div className="min-w-0 flex-1">
            <h3 className="truncate font-heading text-[17px] font-bold leading-tight">{title}</h3>
            <p className="truncate text-[11.5px] text-gold-2">Win for {bonusLabel}</p>
          </div>
          {!result && (
            <button
              type="button"
              aria-label="Cancel minigame"
              onClick={() => onFinish({ success: false, quality: 0, detail: "Cancelled" })}
              className="pressable -mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-[#bfae8e] hover:bg-white/5"
            >
              <InkIcon name="close" size={18} />
            </button>
          )}
        </div>

        <div className="relative">
          {!result ? (
            <Game params={params} onComplete={setResult} />
          ) : (
            <div className="flex flex-col items-center gap-2.5 py-5 text-center">
              <Seal
                glyph={result.success ? "成" : "失"}
                tone={result.success ? "vermilion" : "muted"}
                size={56}
                stamp
                label={result.success ? "Success" : "No bonus"}
              />
              <p
                className={`mt-1 font-heading text-[20px] font-bold ${
                  result.success ? "text-[#8fd6b4]" : "text-[#f0a3a0]"
                }`}
              >
                {result.success ? "Success!" : "No bonus this time"}
              </p>
              <p className="text-[13px] text-[#e8d5b0]">{result.detail}</p>
              {result.success && (
                <p className="rounded-full border border-jade-2/60 bg-jade/25 px-3 py-1 text-[12px] font-semibold text-[#8fd6b4]">
                  {bonusLabel}
                </p>
              )}
              <Button variant="gold" size="md" block className="mt-2" onClick={() => onFinish(result)}>
                Continue
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

const GLYPH: Partial<Record<MinigameId, string>> = {
  cultivate: "氣",
  craft: "丹",
  garden: "苗",
  build: "築",
  tribulation: "雷",
  mine: "礦",
  chop: "伐",
  forage: "採",
  fish: "漁",
  hunt: "獵",
  breath: "息",
  comprehend: "悟",
  tribFire: "火",
  tribWind: "風",
};
