// Dev-only: every crop at every growth stage in its bed (open /gardenart-lab.html on the dev server).
import React from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { BedArt, CropPlant } from "../components/sect/gardenArt";
import { CROPS } from "../data/gameData";
import type { CropKey } from "../types/game";
import type { GrowthStage } from "../data/garden";
import "../components/sect/gardenStage.css";
import "../components/skills/gatherStage.css";
import "../components/skills/craftStage.css";

const STAGES: GrowthStage[] = ["Seed", "Sprout", "Growing", "Mature"];

const Cell: React.FC<{ crop: CropKey; stage: GrowthStage; i: number }> = ({ crop, stage, i }) => (
  <div style={{ position: "relative", width: 86, height: 78 }}>
    <BedArt seed={`bed${i}`} open wet={stage === "Growing"} planted />
    <div className={stage === "Mature" ? "gd-ripe" : "gd-plant"} style={{ position: "absolute", left: 0, right: 0, bottom: "22%", height: "92%" }}>
      {stage === "Mature" && <span className="gd-glow" style={{ background: `radial-gradient(closest-side, ${CROPS[crop].color}88, transparent)` }} />}
      <svg viewBox="0 0 60 60" style={{ position: "relative", width: "100%", height: "100%", overflow: "visible" }} preserveAspectRatio="xMidYMax meet">
        <CropPlant crop={crop} colour={CROPS[crop].color} stage={stage} seed={`bed${i}`} />
      </svg>
    </div>
  </div>
);

const Lab: React.FC = () => (
  <div style={{ padding: 10, background: "#d9d1bf", display: "grid", gridTemplateColumns: "repeat(5, 90px)", gap: 6, width: 480 }}>
    {(Object.keys(CROPS) as CropKey[]).map((k, i) => (
      <React.Fragment key={k}>
        <div style={{ font: "10px sans-serif", alignSelf: "center" }}>{CROPS[k].name}</div>
        {STAGES.map((s) => (
          <Cell key={s} crop={k} stage={s} i={i} />
        ))}
      </React.Fragment>
    ))}
    <div style={{ font: "10px sans-serif" }}>ruins</div>
    <div style={{ position: "relative", width: 86, height: 78 }}>
      <BedArt seed="bed9" open={false} wet={false} planted={false} />
    </div>
    <div style={{ position: "relative", width: 86, height: 78 }}>
      <BedArt seed="bed10" open wet={false} planted={false} />
    </div>
  </div>
);

createRoot(document.getElementById("root")!).render(<Lab />);
