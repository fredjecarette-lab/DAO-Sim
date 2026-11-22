import React, { useEffect, useState } from "react";
import { Button, EASE_INK, InkIcon, Seal, motion } from "../ui";
import { MinigameId, MinigameParams, MinigameProps, MinigameResult } from "./types";
import { artFor } from "../../data/artRegistry";
import inkMountains from "../../art/ink-mountains.webp";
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
  const backdrop = artFor("minigames", id);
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
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0b0b0e]/85 p-3"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.24, ease: EASE_INK }}
        className="relative isolate flex max-h-[95dvh] w-full max-w-sm flex-col overflow-y-auto overflow-x-hidden rounded-xl bg-[#16171c] px-4 pb-6 pt-4 text-[#f1eee6] shadow-2xl"
        style={{
          // Same lacquer-and-gold family as the Breakthrough screen.
          background:
            "radial-gradient(90% 40% at 50% 0%, rgba(217,180,101,0.16) 0%, rgba(217,180,101,0) 70%), radial-gradient(80% 35% at 50% 100%, rgba(79,165,132,0.12) 0%, rgba(79,165,132,0) 70%), linear-gradient(180deg, #25262d 0%, #1a1b20 45%, #131418 100%)",
        }}
      >
        {/* Faint ink mountains and a slowly turning array behind the game (clipped to the card). */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-[1] overflow-hidden rounded-xl">
          {/* A painted scene for this minigame, dropped in at src/art/gemini/minigames/<id>.webp
              (portrait 3:4, dark and quiet so the game's pieces read on top). */}
          {backdrop && (
            <span
              className="absolute inset-0 opacity-[0.42]"
              style={{ background: `url(${backdrop}) center / cover no-repeat` }}
            />
          )}
          <span
            className="absolute inset-x-0 bottom-0 h-40 opacity-[0.07]"
            style={{ background: `url(${inkMountains}) center bottom / cover no-repeat`, filter: "invert(1)" }}
          />
          <svg viewBox="0 0 200 200" className="anim-bagua-spin absolute left-1/2 top-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]">
            <circle cx="100" cy="100" r="92" fill="none" stroke="#d9b465" strokeWidth="1" strokeDasharray="6 5" />
            <polygon points="100,14 184,148 16,148" fill="none" stroke="#d9b465" strokeWidth="1" />
            <polygon points="100,186 184,52 16,52" fill="none" stroke="#4fa584" strokeWidth="0.8" />
          </svg>
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute inset-1 rounded-[9px] border border-gold/45" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-[7px] rounded-[7px] border border-gold/15" />
        <div className="relative mb-4 flex items-center gap-3">
          <Seal glyph={GLYPH[id] ?? "功"} tone="vermilion" size={30} />
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 font-heading text-[17px] font-bold leading-snug">{title}</h3>
            <p className="truncate text-[11.5px] text-gold-2">Win for {bonusLabel}</p>
          </div>
          {!result && (
            <button
              type="button"
              aria-label="Cancel minigame"
              onClick={() => onFinish({ success: false, quality: 0, detail: "Cancelled" })}
              className="pressable -mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-[#b6b3aa] hover:bg-white/5"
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
              <div className="relative grid place-items-center">
                {result.success && (
                  <>
                    <span aria-hidden="true" className="mg-burst absolute h-[120px] w-[120px] rounded-full border-2 border-gold/70" />
                    <span aria-hidden="true" className="mg-burst b absolute h-[120px] w-[120px] rounded-full border border-gold/50" />
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                      <span
                        key={deg}
                        aria-hidden="true"
                        className="mg-ray absolute h-[3px] w-[16px] rounded-full bg-gold"
                        style={{ ["--r" as string]: `${deg}deg` }}
                      />
                    ))}
                  </>
                )}
                <Seal
                  glyph={result.success ? "成" : "失"}
                  tone={result.success ? "vermilion" : "muted"}
                  size={56}
                  stamp
                  label={result.success ? "Success" : "No bonus"}
                />
              </div>
              <style>{RESULT_CSS}</style>
              <p
                className={`mt-1 font-heading text-[20px] font-bold ${
                  result.success ? "text-[#8fd6b4]" : "text-[#f0a3a0]"
                }`}
              >
                {result.success ? "Success!" : "No bonus this time"}
              </p>
              <p className="text-[13px] text-[#e3dfd4]">{result.detail}</p>
              {result.success && (
                <p className="rounded-full border border-jade-2/60 bg-jade/25 px-3 py-1 text-[12px] font-semibold text-[#8fd6b4]">
                  {bonusLabel}
                </p>
              )}
              <Button variant="gold" size="md" block fx={result.success ? "shimmer" : undefined} className="mt-2" onClick={() => onFinish(result)}>
                Continue
              </Button>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
};

/** The win burst: gold rings and rays around the stamp (transform/opacity only). */
const RESULT_CSS = `
.mg-burst { animation: mgBurst 900ms cubic-bezier(.16,1,.3,1) both; }
.mg-burst.b { animation-delay: 140ms; }
@keyframes mgBurst { 0% { opacity: .9; transform: scale(.35) } 100% { opacity: 0; transform: scale(1.35) } }
.mg-ray { animation: mgRay 760ms cubic-bezier(.16,1,.3,1) 80ms both; }
@keyframes mgRay { 0% { opacity: 0; transform: rotate(var(--r)) translateX(18px) scaleX(.4) } 35% { opacity: 1 } 100% { opacity: 0; transform: rotate(var(--r)) translateX(62px) scaleX(1) } }
@media (prefers-reduced-motion: reduce) { .mg-burst, .mg-ray { animation: none; opacity: 0; } }
`;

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
