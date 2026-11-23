import React, { memo, useId } from "react";
import { tapThen } from "../ui/tapThen";
import { BUILDINGS } from "../../data/gameData";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { BUILDING_SHORT_NAME, BUILDING_WORKS_UNBUILT } from "../../data/sectBuildings";
import { Companion, SectStyleId } from "../../types/game";
import { DaoImg } from "../DaoImg";
import { BuildingVectorIcon } from "../InteractiveSectMap";
import { InkIcon, cx } from "../ui";
import { MountainCalligraphy, MountainPainting, MAP_H, MAP_W, PAINT_THEMES } from "./mountainPainting";
import { BakedSvg } from "../ui/bakedSvg";
import { artFor } from "../../data/artRegistry";
import { MapAmbience } from "../ui/MapAmbience";

interface MountainSectMapProps {
  sectStyle: SectStyleId;
  buildings: Record<string, number>;
  companions: Companion[];
  arrivedVisitorsCount: number;
  /** Buildings whose next upgrade is affordable (jade 升 seal on the plaque). */
  upgradeReady: Record<string, boolean>;
  /** Building currently under construction (gold 工 seal on the plaque). */
  constructingId: string | null;
  /** Tapping a building opens its own screen. */
  onOpenBuilding: (buildingId: string) => void;
  /** Opens the Sect style picker (small button under the map). */
  onOpenStyle?: () => void;
}

/**
 * Fixed spots on the mountain (painting units, viewBox 1000 x 1460): the centre of each
 * building's medallion. Three columns (left slope, central stair spine, right slope) with
 * rows staggered so medallions + plaques never collide, even at 328px wide.
 */
export const MOUNTAIN_SPOTS: Record<string, { x: number; y: number }> = {
  scripture_tower: { x: 500, y: 262 },
  shadow_hall: { x: 178, y: 410 },
  jade_pavilion: { x: 826, y: 400 },
  alchemy_hall: { x: 484, y: 668 },
  talisman_pavilion: { x: 158, y: 720 },
  spirit_vein: { x: 848, y: 712 },
  herb_terrace: { x: 172, y: 1030 },
  artifact_forge: { x: 830, y: 1024 },
  martial_arena: { x: 190, y: 1338 },
  grand_gate: { x: 500, y: 1350 },
  spirit_kitchen: { x: 814, y: 1332 },
};

const SHORT_LABEL: Record<string, string> = {
  grand_gate: "Gate",
  martial_arena: "Training",
  spirit_kitchen: "Kitchen",
  herb_terrace: "Garden",
  alchemy_hall: "Alchemy",
  artifact_forge: "Forge",
  talisman_pavilion: "Talismans",
  spirit_vein: "Spirit Vein",
  shadow_hall: "Shadow Hall",
  jade_pavilion: "Pavilion",
  scripture_tower: "Archive",
};

/** Small stair landings where recruited companions stroll (decorative). */
const STROLL_SPOTS = [
  { x: 578, y: 958 },
  { x: 602, y: 1116 },
  { x: 454, y: 906 },
  { x: 566, y: 508 },
];

/** Base medallion size: follows the map width (cqw), clamped for phones and tablets. */
const MEDAL_BASE = "clamp(56px, 19cqw, 74px)";

type Tier = "ruins" | "dormant" | "restored" | "grand";

const SCOPED_CSS = `
.msm-root { container-type: inline-size; }
@keyframes msmTwinkle { 0%, 100% { opacity: .35; transform: scale(.75); } 50% { opacity: 1; transform: scale(1.1); } }
@keyframes msmPulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.14); } }
@keyframes msmHalo { 0%, 100% { opacity: .75; } 50% { opacity: 1; } }
.msm-twinkle { animation: msmTwinkle 3.4s ease-in-out infinite; transform-box: fill-box; transform-origin: center; }
.msm-pulse { animation: msmPulse 1.8s ease-in-out infinite; }
.msm-halo { animation: msmHalo 4.8s ease-in-out infinite; }
.msm-btn .msm-medal { transition: transform 180ms cubic-bezier(.2,.9,.3,1.2); }
@media (hover: hover) { .msm-btn:hover .msm-medal { transform: translateY(-2px); } }
.msm-btn:active .msm-medal { transform: scale(.96); }
.msm-btn[data-tapped] .msm-medal { transform: scale(.92); transition-duration: 70ms; }
.msm-btn[data-tapped] .msm-medal::after { content: ""; position: absolute; inset: -6%; border-radius: 9999px; box-shadow: 0 0 0 3px rgba(232,185,84,.85), 0 0 14px rgba(232,185,84,.6); }
@keyframes msmMistA { from { transform: translate3d(-12%, 0, 0); } to { transform: translate3d(12%, 0, 0); } }
@keyframes msmMistB { from { transform: translate3d(10%, 0, 0); } to { transform: translate3d(-10%, 0, 0); } }
.msm-mist { position: absolute; left: -25%; width: 150%; pointer-events: none; will-change: transform; }
.msm-mist-a { animation: msmMistA 46s ease-in-out infinite alternate; }
.msm-mist-b { animation: msmMistB 62s ease-in-out infinite alternate; }
@media (prefers-reduced-motion: reduce) {
  .msm-twinkle, .msm-pulse, .msm-halo, .msm-mist-a, .msm-mist-b { animation: none !important; }
  .msm-btn .msm-medal, .msm-btn:hover .msm-medal, .msm-btn:active .msm-medal { transition: none !important; transform: none !important; }
}
`;

/** Brushed ink-wash medallion masks, baked from the original turbulence filter (scripts/bake-art.mjs). */
const BAKED_MASKS = import.meta.glob("../../art/masks/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;

/** Soft, irregular medallion edge: the baked image, or a vector fallback for seeds that weren't baked. */
function brushMask(seed: number): string {
  const baked = BAKED_MASKS[`../../art/masks/medallion-${seed}.webp`];
  if (baked) return `url("${baked}")`;
  const pts: string[] = [];
  for (let i = 0; i < 16; i += 1) {
    const a = (i / 16) * Math.PI * 2;
    const wobble = Math.sin(a * 3 + seed) * 1.6 + Math.cos(a * 5 - seed * 0.7) * 1.1;
    const r = 42 + wobble;
    const x = (50 + Math.cos(a) * r).toFixed(1);
    const y = (50 + Math.sin(a) * r).toFixed(1);
    pts.push(`${i === 0 ? "M" : "L"}${x} ${y}`);
  }
  const d = `${pts.join(" ")} Z`;
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'>` +
    `<path d='${d}' fill='black'/></svg>`;
  return `url("data:image/svg+xml;utf8,${svg.replace(/</g, "%3C").replace(/>/g, "%3E").replace(/'/g, "%27")}")`;
}

const STATUS_SEAL =
  "font-seal grid h-[19px] w-[19px] place-items-center rounded-[3px] text-[12.5px] leading-none text-[#fffdf8] shadow-[0_0_0_1.5px_rgba(252,251,248,0.9),0_2px_4px_rgba(10,10,14,0.35)]";

/** Brush ring around the medallion: dashed for ruins, ensō for restored, gold for grand. */
const MedalRing: React.FC<{ tier: Tier; ink: string }> = ({ tier, ink }) => (
  <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
    {tier === "ruins" || tier === "dormant" ? (
      <circle
        cx="50"
        cy="50"
        r="45"
        fill="none"
        stroke={ink}
        strokeWidth="1.6"
        strokeDasharray="2.5 5"
        strokeLinecap="round"
        opacity={tier === "ruins" ? 0.45 : 0.6}
      />
    ) : (
      <>
        {/* ensō: one open brush circle, heavier where the brush lands */}
        <path d="M 73 10.2 A 46 46 0 1 1 58 4.7" fill="none" stroke={ink} strokeWidth="2.4" strokeLinecap="round" opacity="0.82" />
        <path d="M 73 10.2 A 46 46 0 0 1 95.3 42" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        <path d="M 12 74 A 46 46 0 0 0 34 93.2" fill="none" stroke={ink} strokeWidth="3.2" strokeLinecap="round" opacity="0.5" />
        {tier === "grand" && (
          <>
            <circle cx="50" cy="50" r="49.6" fill="none" style={{ stroke: "var(--gold-2, #d6bc7c)" }} strokeWidth="1.3" />
            <circle cx="50" cy="0.4" r="1.9" style={{ fill: "var(--gold, #a8853a)" }} />
            <circle cx="50" cy="99.6" r="1.9" style={{ fill: "var(--gold, #a8853a)" }} />
          </>
        )}
      </>
    )}
  </svg>
);

/**
 * Slow valley mist drifting between the terraces: soft gradient bands moved with transform only
 * (compositor work, nothing repainted), still under reduced motion.
 */
const MIST_BANDS = [
  { top: "30%", h: "9%", cls: "msm-mist-a", o: 0.55 },
  { top: "56%", h: "11%", cls: "msm-mist-b", o: 0.5 },
  { top: "80%", h: "10%", cls: "msm-mist-a", o: 0.45 },
];
const ValleyMist: React.FC<{ paper: string }> = memo(({ paper }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
    {MIST_BANDS.map((b, i) => (
      <div
        key={i}
        className={`msm-mist ${b.cls}`}
        style={{
          top: b.top,
          height: b.h,
          opacity: b.o,
          animationDelay: `${-i * 13}s`,
          background: `radial-gradient(ellipse 22% 50% at 20% 50%, ${paper}cc 0%, ${paper}00 100%), radial-gradient(ellipse 26% 45% at 58% 55%, ${paper}b0 0%, ${paper}00 100%), radial-gradient(ellipse 20% 50% at 88% 45%, ${paper}c0 0%, ${paper}00 100%)`,
        }}
      />
    ))}
  </div>
));

/** Gold stardust halo for Lv.8+ (very gentle twinkle, static under reduced motion). */
const StardustHalo: React.FC = () => {
  const stars = [
    { a: -128, r: 58, s: 1.1, d: 0 },
    { a: -52, r: 61, s: 0.8, d: 1.1 },
    { a: 8, r: 60, s: 0.95, d: 2.2 },
    { a: 154, r: 59, s: 0.75, d: 0.6 },
    { a: 196, r: 57, s: 0.9, d: 1.7 },
  ];
  return (
    <>
      <span
        aria-hidden="true"
        className="msm-halo pointer-events-none absolute -inset-[24%] rounded-full"
        style={{
          background:
            "radial-gradient(circle closest-side, rgba(214,188,124,0.55) 0%, rgba(214,188,124,0.28) 55%, rgba(214,188,124,0) 100%)",
        }}
      />
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" aria-hidden="true">
        {stars.map((st, i) => {
          const x = 50 + st.r * Math.cos((st.a * Math.PI) / 180);
          const y = 50 + st.r * Math.sin((st.a * Math.PI) / 180);
          const k = 4.2 * st.s;
          return (
            <path
              key={i}
              className="msm-twinkle"
              style={{ fill: "var(--gold, #a8853a)", animationDelay: `${st.d}s` }}
              d={`M ${x} ${y - k} Q ${x + k * 0.18} ${y - k * 0.18} ${x + k} ${y} Q ${x + k * 0.18} ${y + k * 0.18} ${x} ${
                y + k
              } Q ${x - k * 0.18} ${y + k * 0.18} ${x - k} ${y} Q ${x - k * 0.18} ${y - k * 0.18} ${x} ${y - k} Z`}
            />
          );
        })}
      </svg>
    </>
  );
};

/**
 * The map redraws only when something on it changes. The game ticks every second and the parent
 * builds a new upgradeReady object and new callbacks each time, which made the memo useless and the
 * map re-render every tick (playtest: the sect map felt slow and glitchy). Callbacks only open a
 * hall or the style sheet, so their identity is ignored.
 */
function sameSectMap(a: MountainSectMapProps, b: MountainSectMapProps): boolean {
  if (a.sectStyle !== b.sectStyle || a.buildings !== b.buildings) return false;
  if (a.arrivedVisitorsCount !== b.arrivedVisitorsCount || a.constructingId !== b.constructingId) return false;
  const strollKey = (cs: MountainSectMapProps["companions"]) =>
    cs.filter((c) => c.recruited && !c.staysInDomain).map((c) => `${c.id}:${c.portraitUrl}`).join("|");
  if (a.companions !== b.companions && strollKey(a.companions) !== strollKey(b.companions)) return false;
  const ra = a.upgradeReady ?? {};
  const rb = b.upgradeReady ?? {};
  const keys = new Set([...Object.keys(ra), ...Object.keys(rb)]);
  for (const k of keys) if (Boolean((ra as Record<string, unknown>)[k]) !== Boolean((rb as Record<string, unknown>)[k])) return false;
  return true;
}

export const MountainSectMap: React.FC<MountainSectMapProps> = memo(({
  sectStyle,
  buildings,
  companions,
  arrivedVisitorsCount,
  upgradeReady,
  constructingId,
  onOpenBuilding,
  onOpenStyle,
}) => {
  const theme = PAINT_THEMES[sectStyle] ?? PAINT_THEMES.inkwash;
  const paintedSect = artFor("maps", `sect_${sectStyle}`) ?? artFor("maps", "sect");
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const strolling = companions.filter((c) => c.recruited && !c.staysInDomain).slice(0, STROLL_SPOTS.length);

  // Lower halls are drawn last so their seals sit above anything behind them.
  const halls = BUILDINGS.filter((b) => MOUNTAIN_SPOTS[b.id]).sort(
    (a, b) => MOUNTAIN_SPOTS[a.id].y - MOUNTAIN_SPOTS[b.id].y
  );

  return (
    <div>
      <style>{SCOPED_CSS}</style>
      <div
        data-sect-map=""
        className="msm-root relative w-full select-none overflow-hidden"
        style={{ background: theme.paper }}
      >
        {/* The ink-wash painting is baked to an image once (its brush filters never run per frame). */}
        {/* A painted mountain dropped in at src/art/gemini/maps/sect_<style>.webp or sect.webp (same
            1000 × 1560 frame, see docs/art-guides/) replaces the generated one; halls stay on top. */}
        {paintedSect ? (
          <DaoImg src={paintedSect} alt="" aria-hidden="true" draggable={false} loading="eager" className="pointer-events-none block h-auto w-full" />
        ) : (
          <BakedSvg
            cacheKey={`sect:${sectStyle}:${["alchemy_hall", "artifact_forge", "spirit_vein"].map((b) => ((buildings[b] ?? 0) > 0 ? 1 : 0)).join("")}`}
            render={() => <MountainPainting theme={theme} uid="msm" buildings={buildings} />}
            className="pointer-events-none block h-auto w-full"
          />
        )}
        {/* Drifting clouds, stardust and rising motes over the painting (under the halls). */}
        <MapAmbience variant="sect" />
        <MountainCalligraphy theme={theme} />
        <ValleyMist paper={theme.paperHi} />

        {/* Recruited companions strolling the stairs */}
        {strolling.map((comp, idx) => {
          const pt = STROLL_SPOTS[idx];
          return (
            <div
              key={comp.id}
              aria-hidden="true"
              className="anim-stroll pointer-events-none absolute z-10"
              style={{ left: `${(pt.x / MAP_W) * 100}%`, top: `${(pt.y / MAP_H) * 100}%`, transform: "translate(-50%, -50%)" }}
            >
              <div
                className="h-[22px] w-[22px] overflow-hidden rounded-full sm:h-[26px] sm:w-[26px]"
                style={{
                  boxShadow: `0 0 0 1.5px ${theme.paperHi}, 0 0 0 2.5px var(--gold-2, #d6bc7c), 0 2px 4px rgba(10,10,14,0.3)`,
                }}
              >
                <DaoImg src={comp.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
              </div>
            </div>
          );
        })}

        {/* The eleven halls */}
        {halls.map((b, i) => {
          const spot = MOUNTAIN_SPOTS[b.id];
          const lvl = buildings[b.id] ?? 0;
          const usable = lvl > 0 || BUILDING_WORKS_UNBUILT.has(b.id);
          const tier: Tier = lvl <= 0 ? (usable ? "dormant" : "ruins") : lvl >= 4 ? "grand" : "restored";
          const constructing = constructingId === b.id;
          const affordable = Boolean(upgradeReady[b.id]) && !constructing;
          const maxed = lvl >= b.maxLevel;
          const stardust = lvl >= 8;
          const visitors = b.id === "grand_gate" ? arrivedVisitorsCount : 0;
          const name = SHORT_LABEL[b.id] ?? BUILDING_SHORT_NAME[b.id] ?? b.name;
          const art = getBuildingStageArt(b.id, lvl);
          const scale = tier === "ruins" ? 0.86 : tier === "dormant" ? 0.92 : tier === "grand" ? 1.1 : 1;
          const medal = `calc(${MEDAL_BASE} * ${scale})`;
          const imgFilter =
            [art.imageFilter, tier === "ruins" ? "grayscale(1) contrast(0.92) brightness(1.06)" : tier === "dormant" ? "grayscale(0.55) contrast(0.95)" : ""]
              .filter(Boolean)
              .join(" ") || undefined;
          const status = constructing ? ", restoring" : affordable ? ", upgrade available" : "";
          const visitorText = visitors > 0 ? `, ${visitors} visitor${visitors > 1 ? "s" : ""} waiting` : "";

          return (
            <button
              key={b.id}
              type="button"
              data-hall={b.id}
              onClick={(e) => tapThen(e.currentTarget, () => onOpenBuilding(b.id))}
              aria-label={`${b.name}, ${usable ? `level ${lvl}${maxed ? " (max)" : ""}` : "in ruins"}${status}${visitorText}`}
              className="msm-btn group absolute z-20 flex min-h-[48px] min-w-[48px] flex-col items-center rounded-[14px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold,#a8853a)] focus-visible:ring-offset-2"
              style={
                {
                  left: `${(spot.x / MAP_W) * 100}%`,
                  top: `${(spot.y / MAP_H) * 100}%`,
                  transform: `translate(-50%, calc(${medal} / -2))`,
                  touchAction: "manipulation",
                  WebkitTapHighlightColor: "transparent",
                  "--tw-ring-offset-color": theme.paper,
                } as React.CSSProperties
              }
            >
              <span className="msm-medal relative block shrink-0" style={{ width: medal, height: medal }}>
                {/* paper glow that lifts the vignette off the painting */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-[12%] rounded-full"
                  style={{
                    background: `radial-gradient(circle closest-side, ${theme.paperHi} 62%, ${theme.paperHi}00 100%)`,
                    opacity: tier === "ruins" ? 0.75 : 0.95,
                  }}
                />
                {stardust && <StardustHalo />}
                <span
                  aria-hidden="true"
                  className="absolute inset-0 block overflow-hidden rounded-full"
                  style={{
                    WebkitMaskImage: brushMask(3 + i * 7),
                    maskImage: brushMask(3 + i * 7),
                    WebkitMaskSize: "100% 100%",
                    maskSize: "100% 100%",
                    opacity: tier === "ruins" ? 0.82 : 1,
                  }}
                >
                  <DaoImg
                    src={art.imageUrl}
                    alt=""
                    draggable={false}
                    loading="eager"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: art.objectPosition ?? "center", filter: imgFilter }}
                    fallback={
                      <span className="grid h-full w-full place-items-center" style={{ background: theme.paperHi }}>
                        <BuildingVectorIcon
                          buildingId={b.id}
                          roofAccent={theme.accent}
                          dimmed={tier === "ruins"}
                          className={cx("h-[72%] w-[72%]", tier === "ruins" && "grayscale")}
                        />
                      </span>
                    }
                  />
                </span>
                <MedalRing tier={tier} ink={theme.ink} />

                {maxed && (
                  <span
                    role="img"
                    data-badge=""
                    aria-label="Max level"
                    className="font-seal absolute left-1/2 top-0 grid h-[18px] w-[18px] -translate-x-1/2 -translate-y-[28%] place-items-center rounded-[3px] text-[12px] leading-none text-[#fffdf8] shadow-[0_0_0_1.5px_rgba(252,251,248,0.95),0_0_8px_rgba(214,188,124,0.9)]"
                    style={{ background: "linear-gradient(160deg, var(--gold-2, #d6bc7c), var(--gold, #a8853a))" }}
                  >
                    極
                  </span>
                )}
                {(constructing || affordable) && (
                  <span className="absolute right-[-3px] top-[-1px]">
                    {constructing ? (
                      <span data-badge="" role="img" aria-label="Restoring" className={STATUS_SEAL} style={{ background: "var(--gold, #a8853a)" }}>
                        工
                      </span>
                    ) : (
                      <span
                        role="img"
                        data-badge=""
                        aria-label="Upgrade available"
                        className={cx(STATUS_SEAL, "msm-pulse")}
                        style={{ background: "var(--jade, #2f7d62)" }}
                      >
                        升
                      </span>
                    )}
                  </span>
                )}
                {visitors > 0 && (
                  <span
                    aria-hidden="true"
                    data-badge=""
                    className="absolute left-[-4px] top-[-1px] grid h-[19px] min-w-[19px] place-items-center rounded-full px-1 text-[10.5px] font-bold tabular-nums leading-none text-white shadow-[0_0_0_1.5px_rgba(252,251,248,0.95),0_2px_4px_rgba(10,10,14,0.35)]"
                    style={{ background: "var(--vermilion, #a8322a)" }}
                  >
                    {visitors > 99 ? "99+" : visitors}
                  </span>
                )}
              </span>

              {/* Brush plaque: black ink + gold hairline (restored), white paper (ruins) */}
              <span
                className="relative -mt-[5px] flex flex-col items-center whitespace-nowrap rounded-[4px] px-[7px] pb-[3px] pt-[3px] leading-none"
                style={
                  tier === "ruins"
                    ? {
                        background: theme.paperHi,
                        color: "var(--ink-2, #43434b)",
                        boxShadow: `0 0 0 1px rgba(21,21,26,0.28), 0 2px 5px -2px rgba(10,10,14,0.35)`,
                      }
                    : {
                        background: "var(--ink, #15151a)",
                        color: "var(--paper-4, #fcfbf8)",
                        boxShadow:
                          "0 0 0 1px var(--gold-2, #d6bc7c), inset 0 0 0 2px var(--ink, #15151a), inset 0 0 0 2.6px rgba(214,188,124,0.35), 0 3px 6px -2px rgba(10,10,14,0.5)",
                      }
                }
              >
                <span className="font-heading font-bold tracking-[0.02em]" style={{ fontSize: "clamp(10.5px, 3.2cqw, 12.5px)" }}>
                  {name}
                </span>
                <span
                  className="mt-[2px] flex items-center gap-[2px] font-bold tabular-nums"
                  style={{
                    fontSize: "clamp(9px, 2.8cqw, 10.5px)",
                    color: tier === "ruins" ? "var(--ink-3, #7b7a82)" : "var(--gold-2, #d6bc7c)",
                  }}
                >
                  {usable ? (
                    <>
                      {maxed ? "Lv.MAX" : `Lv.${lvl}`}
                    </>
                  ) : (
                    <>
                      <InkIcon name="lock" size={9} />
                      Ruins
                    </>
                  )}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Toolbar under the painting: style + hint (no zoom: the map is part of the page) */}
      <div className="flex items-center gap-2 px-2 py-0.5">
        {onOpenStyle && (
          <button
            type="button"
            onClick={onOpenStyle}
            aria-label="Sect style"
            className="pressable flex min-h-[44px] shrink-0 items-center rounded-full px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--gold,#a8853a)]"
          >
            <span className="flex h-8 items-center gap-1.5 rounded-full border border-ink/25 bg-paper-4/70 px-2.5 text-[12px] font-semibold text-ink-2">
              <span
                aria-hidden="true"
                className="h-3.5 w-3.5 rounded-full ring-1 ring-ink/25"
                style={{ background: `linear-gradient(135deg, ${theme.paper} 0 45%, ${theme.wash} 45% 72%, ${theme.accent} 72% 100%)` }}
              />
              Style
            </span>
          </button>
        )}
        <span className={cx("min-w-0 flex-1 truncate text-[11.5px] text-ink-3", onOpenStyle ? "text-right pr-1" : "text-center")}>
          Tap a hall to visit it
        </span>
      </div>
    </div>
  );
}, sameSectMap);

export default MountainSectMap;
