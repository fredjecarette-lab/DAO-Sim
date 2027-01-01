// Dev-only: every crop at every age in the Herb Terraces' beds (/gardenart-lab.html on the dev server; ?field: the garden itself).
import React from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { Bed, BedFront, Plant } from "../components/sect/gardenPieces";
import { CROPS } from "../data/gameData";
import { artFor } from "../data/artRegistry";
import { GardenField } from "../components/sect/GardenField";
import type { CropKey, PlotState } from "../types/game";
import type { GrowthStage } from "../data/garden";
import "../components/skills/gatherStage.css";
import "../components/sect/gardenStage.css";

if (location.search.includes("dark")) document.documentElement.dataset.theme = "dark";
const STAGES: GrowthStage[] = ["Empty", "Seed", "Sprout", "Growing", "Mature"];

/** The garden as the page shows it, on beds of our own: ?field (add &dark). */
const Field: React.FC = () => {
  const t0 = React.useRef(Date.now()).current;
  const [now, setNow] = React.useState(t0);
  const [herbs, setHerbs] = React.useState<Partial<Record<CropKey, number>>>({});
  const age = [1, 1, 0.5, 0.25, 0, 0.1, 1, 0.6, 1];
  const [plots, setPlots] = React.useState(() =>
    (["flameberry", "nightlotus", "orchid", "ginseng", null, "frostplum", "pantao", "goldmillet", "chaoslotus"] as (CropKey | null)[]).map((crop, i) => {
      const total = crop ? CROPS[crop].time : 1;
      return { crop, startTime: t0 - total * age[i], endTime: t0 + total * (1 - age[i]) + (age[i] === 1 ? -1 : 0), watered: i % 3 !== 2, level: i % 4 } as PlotState;
    })
  );
  React.useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const tap = (i: number) => {
    const p = plots[i];
    if (p.crop && p.endTime <= Date.now()) {
      setHerbs((h) => ({ ...h, [p.crop!]: (h[p.crop!] ?? 0) + 3 }));
      setPlots((a) => a.map((x, k) => (k === i ? { ...x, crop: null, watered: false } : x)));
    } else if (p.crop) setPlots((a) => a.map((x, k) => (k === i ? { ...x, watered: true } : x)));
    else setPlots((a) => a.map((x, k) => (k === i ? { ...x, crop: "lotus", endTime: Date.now() + CROPS.lotus.time } : x)));
  };
  const level = new URLSearchParams(location.search).has("ruins") ? 3 : 9;
  return (
    <div style={{ width: 329, margin: 16 }}>
      <GardenField plots={level === 3 ? plots.map((p, i) => (i > 6 ? { ...p, crop: null } : p)) : plots} herbs={herbs} terraceLevel={level} growTimeMult={1} now={now} seedName="Jade Lotus" onTapPlot={tap} figure={artFor("figures/gather", "farming_tend", "tile")} mateFigure={artFor("figures/work", "sutang_1", "tile")} />
    </div>
  );
};

const Lab: React.FC = () => (
  <div className="gf-field" style={{ padding: 10, width: 660, borderRadius: 0 }}>
    {(Object.keys(CROPS) as CropKey[]).map((k, i) => (
      <div key={k} style={{ display: "grid", gridTemplateColumns: "70px repeat(5, 114px)", gap: 4 }}>
        <div style={{ font: "11px sans-serif", alignSelf: "center" }}>{CROPS[k].name}</div>
        {STAGES.map((s, j) => (
          <div key={s} className="gf-cell" style={{ height: 112 }}>
            <Bed soil={i % 4} wet={j % 2 === 1} />
            <Plant crop={k} stage={s} index={i} />
            <BedFront soil={i % 4} />
          </div>
        ))}
      </div>
    ))}
  </div>
);

createRoot(document.getElementById("root")!).render(new URLSearchParams(location.search).has("field") ? <Field /> : <Lab />);
