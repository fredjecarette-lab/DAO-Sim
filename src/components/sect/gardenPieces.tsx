// What the Herb Terraces are made of, for the garden itself (GardenField.tsx) and its minigame: the carved beds (the curb by the
// soil's level, dry or watered: scripts/table-art/garden.py), the painted plants at their three ages and the small cloud you call
// over them (scripts/garden-plants.py). All in one ink and wash with the gathering scenes' herbs.
import React from "react";
import type { CropKey } from "../../types/game";
import type { GrowthStage } from "../../data/garden";
import { artFor } from "../../data/artRegistry";
import { resolveItemArt } from "../ui/ItemIcon";
import { cx } from "../ui";
import veil from "../../art/gates/veil.webp";

const ART = import.meta.glob("../../art/garden/*.webp", { eager: true, query: "?url", import: "default" }) as Record<string, string>;
const BY_ID = new Map(Object.entries(ART).map(([p, url]) => [p.split("/").pop()!.replace(".webp", ""), url]));
export const gardenArt = (id: string): string | undefined => BY_ID.get(id);

const AGE: Record<GrowthStage, 0 | 1 | 2 | 3> = { Empty: 0, Seed: 0, Sprout: 1, Growing: 2, Mature: 3 };
/** A crop's picture at its age: a painting of its own first, else the garden's. */
export const plantArt = (crop: CropKey, age: 1 | 2 | 3) => artFor("props/farm", `${crop}_${age}`, true) ?? gardenArt(`${crop}_${age}`);

const Img: React.FC<{ src?: string; className?: string; style?: React.CSSProperties }> = ({ src, className, style }) => (
  <img src={src} alt="" aria-hidden="true" draggable={false} decoding="async" className={cx("pointer-events-none max-w-none select-none", className)} style={style} />
);

/** What a terrace stands on: bamboo in the mist behind it, the laid stones below. */
export const Terrace: React.FC<{ shift?: number }> = ({ shift = 0 }) => {
  const grove = `url(${gardenArt("grove")})`;
  return (
    <>
      <span aria-hidden="true" className="gf-grove" style={{ WebkitMaskImage: grove, maskImage: grove, WebkitMaskPosition: `${shift}% 0`, maskPosition: `${shift}% 0` }} />
      <span aria-hidden="true" className="gf-veil" style={{ backgroundImage: `url(${veil})`, animationDelay: `${-shift * 0.4 - 6}s` }} />
      <span aria-hidden="true" className="gf-wall" style={{ backgroundImage: `url(${gardenArt("wall")})`, backgroundPositionX: `${shift}%` }} />
    </>
  );
};

/** An empty bed. `soil` 0 to 3: field stones, cut stone, bronze-bound, jade. */
export const Bed: React.FC<{ soil?: number; wet?: boolean; className?: string }> = ({ soil = 0, wet, className }) => (
  <span className={cx("gf-bed", className)}>
    <i className="gf-bed-shade" />
    <Img src={gardenArt("dry")} className="gf-bed-pic" />
    <Img src={gardenArt("wet")} className={cx("gf-bed-pic gf-wet", wet && "gf-wet-on")} />
    <Img src={gardenArt(`bed${Math.max(0, Math.min(3, Math.floor(soil)))}`)} className="gf-bed-pic" />
  </span>
);

/** The bed's near curb, laid over what grows in it. */
export const BedFront: React.FC<{ soil?: number }> = ({ soil = 0 }) => (
  <span className="gf-bed"><Img src={gardenArt(`bed${Math.max(0, Math.min(3, Math.floor(soil)))}_front`)} className="gf-bed-pic" /></span>
);

/** When the wind reaches a bed: it comes in from the left and goes up the terraces. */
const gust = (index: number, lag = 0): React.CSSProperties => ({ animationDelay: `${(index % 3) * 0.42 - Math.floor(index / 3) * 0.3 + lag - 9}s` });

/** What grows in it, planted in the furrows: seeds, then sprouts in threes, then one plant before two younger ones. */
export const Plant: React.FC<{ crop: CropKey; stage: GrowthStage; index?: number; fresh?: boolean }> = ({ crop, stage, index = 0, fresh }) => {
  const age = AGE[stage];
  if (stage === "Empty") return null;
  if (age === 0) {
    const seed = resolveItemArt("seed", crop, undefined, true).src;
    return (
      <span className={cx("gf-plant", fresh && "gf-grow")}>
        {[-33, -12, 10, 31].map((x, i) => <Img key={x} src={seed} className="gf-seed" style={{ left: `calc(50% + ${x}px)`, bottom: i % 2 ? "12%" : "19%" }} />)}
      </span>
    );
  }
  const src = plantArt(crop, age);
  const flip = index % 2 === 1;
  const young = age === 3 ? plantArt(crop, 2) : src;
  return (
    <span className={cx("gf-plant", fresh && "gf-grow")}>
      {age === 3 && <i className="gf-glow" />}
      <span className={cx("gf-sway gf-behind", age === 1 && "gf-small")} style={gust(index, 0.16)}>
        <Img src={young} className="gf-pic gf-left" />
        <Img src={young} className="gf-pic gf-right" />
      </span>
      <span className={cx("gf-sway", age === 1 && "gf-small")} style={gust(index)}>
        <Img src={src} className="gf-pic" style={flip ? { transform: "scaleX(-1)" } : undefined} />
      </span>
      {age === 3 && <i className="gf-glint" style={{ animationDelay: `${(index % 4) * 0.9}s` }} />}
    </span>
  );
};

/** What lives among the beds: two butterflies by day, fireflies by night. */
export const GardenLife: React.FC = () => (
  <span aria-hidden="true" className="gf-life">
    {[0, 1].map((i) => (
      <span key={i} className={`gf-fly gf-fly-${i}`}>
        <span className="gf-wings">
          <Img src={gardenArt(i ? "wing2" : "wing")} className="gf-wing" />
          <Img src={gardenArt(i ? "wing2" : "wing")} className="gf-wing gf-wing-l" />
        </span>
      </span>
    ))}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
      <i key={i} className="gf-firefly" style={{ left: `${(i * 37 + 8) % 92}%`, top: `${26 + ((i * 29) % 66)}%`, animationDelay: `${-i * 1.7}s`, animationDuration: `${7 + (i % 3) * 1.6}s` }} />
    ))}
  </span>
);

/** The cloud, and its rain while it has any. */
export const RainCloud = React.forwardRef<HTMLSpanElement, { raining?: boolean; className?: string; style?: React.CSSProperties }>(({ raining, className, style }, ref) => (
  <span ref={ref} aria-hidden="true" className={cx("gf-cloud", raining && "gf-raining", className)} style={style}>
    <i className="gf-rain" />
    <Img src={gardenArt("cloud")} className="w-full" />
  </span>
));
RainCloud.displayName = "RainCloud";
