import React, { useEffect, useState } from "react";
import { Button, InkIcon, Seal } from "../ui";
import "./minigames.css";
import { TableFigure } from "../table/TableFigure";
import { personalize } from "../../game/playerName";
import { MinigameId, MinigameParams, MinigameProps, MinigameResult } from "./types";
import { artFor } from "../../data/artRegistry";
import inkMountains from "../../art/ink-mountains.webp";
import { QiMeterGame } from "./QiMeterGame";
import { CauldronGame } from "./CauldronGame";
import { GardenGame } from "./GardenGame";
import { BuildGame } from "./BuildGame";
import { SparGame } from "./SparGame";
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
  spar: SparGame,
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
  /** Someone beside you while you play (a companion's own pastime, game/pastimes.ts). */
  company?: Company;
  /** Close the result card automatically after this many ms (for quick repeat actions). */
  autoCloseMs?: number;
}

export interface Company {
  name: string;
  /** The pastime's own seal. */
  glyph?: string;
  url: string;
  cut?: string;
  /** Said as it begins, then now and then while it goes on. */
  start: string;
  mid: string[];
  /** What they say of how it went, and what it gave. */
  end: (r: MinigameResult) => { line: string; pays: string };
}
/** Between two things they say. */
const COMPANY_EVERY_MS = 8500;

/** Them at your shoulder, and what they say, between the title and the game. */
const CompanyBand: React.FC<{ company: Company; ended: string | null }> = ({ company: c, ended }) => {
  const [n, setN] = useState(-1);
  useEffect(() => {
    if (ended || n + 1 >= c.mid.length) return;
    const t = window.setTimeout(() => setN((x) => x + 1), COMPANY_EVERY_MS);
    return () => window.clearTimeout(t);
  }, [n, ended, c.mid.length]);
  const text = ended ?? (n < 0 ? c.start : c.mid[n]);
  return (
    <div data-done={ended ? "" : undefined} className="mg-company relative mt-1 flex shrink-0 items-end gap-2">
      <TableFigure url={c.url} cut={c.cut} alt={c.name} share={0.5} className="mg-company-figure relative w-[104px] shrink-0 self-stretch overflow-hidden" />
      <p key={text} data-long={text.length > 125 ? "" : undefined} className="mg-company-say min-w-0 flex-1" aria-live="polite">
        {personalize(text)
          .split("*")
          .map((part, i) => (i % 2 ? <i key={i} className="text-white/70">{part}</i> : part))}
      </p>
    </div>
  );
};

export const MinigameHost: React.FC<MinigameHostProps> = ({
  id,
  title,
  bonusLabel,
  params,
  onFinish,
  company,
  autoCloseMs,
}) => {
  const [result, setResult] = useState<MinigameResult | null>(null);
  const [ended, setEnded] = useState<{ line: string; pays: string } | null>(null);
  const done = (r: MinigameResult) => {
    if (company) setEnded(company.end(r));
    setResult(r);
  };
  const backdrop = id === "spar" ? artFor("halls", "martial_arena_3", "mid") : artFor("minigames", id);
  const Game = MINIGAMES[id];

  // Quick repeat actions (meditation, breathing) close their result by themselves, but never before it
  // can be read and tapped (playtest: it vanished before Continue could be pressed); the Continue
  // button shows the time running out.
  const closeMs = autoCloseMs ? Math.max(autoCloseMs, AUTO_CLOSE_MIN_MS) : 0;
  // Escape, and Android's back button (utils/nativeApp.ts sends Escape while a dialog is open), cancels the game or
  // takes the result, like the ✕ and Continue: back did nothing here.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      onFinish(result ?? { success: false, quality: 0, detail: "Cancelled" });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [result, onFinish]);
  useEffect(() => {
    if (!result || !closeMs) return;
    const t = window.setTimeout(() => onFinish(result), closeMs);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result, closeMs]);

  return (
    <div role="dialog" aria-modal="true" aria-label={title} className={`mg-root ${company ? "mg-with" : ""} fixed inset-0 z-[70] overflow-hidden bg-[#0d0d10]`}>
      {/* The painted scene fills the screen; the game's pieces sit on it. Without a painting: lacquer and ink mountains. */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-0">
        {backdrop ? (
          <span className="mg-painting absolute inset-0" style={{ background: `url(${backdrop}) center / cover no-repeat`, filter: id === "spar" ? "brightness(.42) saturate(.75)" : undefined }} />
        ) : (
          <span
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(90% 40% at 50% 0%, rgba(217,180,101,0.16) 0%, rgba(217,180,101,0) 70%), radial-gradient(80% 35% at 50% 100%, rgba(79,165,132,0.12) 0%, rgba(79,165,132,0) 70%), linear-gradient(180deg, #25262d 0%, #1a1b20 45%, #131418 100%)",
            }}
          >
            <span
              className="absolute inset-x-0 bottom-0 h-52 opacity-[0.08]"
              style={{ background: `url(${inkMountains}) center bottom / cover no-repeat`, filter: "invert(1)" }}
            />
          </span>
        )}
        <span className="mg-shade absolute inset-0" />
      </span>

      <div
        className="relative mx-auto flex h-full w-full max-w-md flex-col px-4"
        style={{ paddingTop: "calc(var(--safe-top) + 10px)", paddingBottom: "calc(var(--safe-bottom) + 16px)" }}
      >
        <header className="mg-body flex shrink-0 items-center gap-3">
          <Seal glyph={company?.glyph ?? GLYPH[id] ?? "功"} tone="vermilion" size={32} />
          <div className="min-w-0 flex-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
            <h3 className="mg-title line-clamp-2 font-heading text-[19px] leading-snug text-[#fbf6e8]">{title}</h3>
            <p className="mg-bonus truncate text-[11.5px] font-semibold text-[#e2c27a]">{company ? bonusLabel : `Done well: ${bonusLabel}`}</p>
          </div>
          {!result && (
            <button
              type="button"
              aria-label="Cancel minigame"
              onClick={() => onFinish({ success: false, quality: 0, detail: "Cancelled" })}
              className="mg-close pressable grid h-11 w-11 shrink-0 place-items-center rounded-full round-lacquer"
            >
              <InkIcon name="close" size={18} />
            </button>
          )}
        </header>
        {company && <CompanyBand company={company} ended={ended?.line ?? null} />}

        <div className="relative flex min-h-0 flex-1 flex-col [justify-content:safe_center] overflow-y-auto overflow-x-hidden py-4">
          {!result ? (
            <div className="mg-body">
              <Game params={params} onComplete={done} />
            </div>
          ) : (
            <div className="mg-result flex flex-col items-center gap-2.5 text-center">
              {/* The outcome's seal, stamped down as the card appears (the same stamp as story moments), over a soft
                  halo on success (playtest: the old seal with bursting rings and rays was too much). */}
              <div className={`mg-mark ${result.success ? "ok" : ""}`}>
                <span aria-hidden="true" className="mg-mark-halo" />
                <Seal
                  glyph={result.success ? "成" : company ? "粗" : "失"}
                  tone={result.success ? "vermilion" : "muted"}
                  size={64}
                  stamp="moment"
                  label={result.success ? "Success" : company ? "A rough one" : "No bonus"}
                />
              </div>
              <p
                className={`mt-2 font-heading text-[24px] drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)] ${
                  result.success ? "text-[#f3dc9c]" : "text-[#e9c3bd]"
                }`}
              >
                {result.success ? "Well done" : company ? "A rough one" : "Not this time"}
              </p>
              <p className="mg-prompt max-w-[280px]">{result.detail}</p>
              {(company ? Boolean(ended?.pays) : result.success) && (
                <p className="rounded-full bg-[#14151a]/70 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#9fdcc0] shadow-[inset_0_0_0_1px_rgba(111,196,160,0.5)]">
                  {company ? ended?.pays : bonusLabel}
                </p>
              )}
              <Button
                variant="gold"
                size="md"
                fx={result.success ? "shimmer" : undefined}
                className="relative mt-3 w-full max-w-[260px] overflow-hidden"
                onClick={() => onFinish(result)}
              >
                Continue
                {closeMs > 0 && (
                  <span
                    aria-hidden="true"
                    className="mg-countdown pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left bg-[#fff6dc]/70"
                    style={{ animationDuration: `${closeMs}ms` }}
                  />
                )}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/** A result that closes by itself stays up at least this long. */
const AUTO_CLOSE_MIN_MS = 3800;

const GLYPH: Partial<Record<MinigameId, string>> = {
  cultivate: "氣",
  craft: "丹",
  garden: "苗",
  build: "築",
  spar: "武",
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
