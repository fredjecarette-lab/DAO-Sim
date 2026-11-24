// Dev-only test bed for the crafting scene: open /craftstage-lab.html on the dev server.
// Each station runs a fake batch job (4 units over ?ms, default 12 s), restarting when done.
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/spectral/400.css";
import "@fontsource/spectral/700.css";
import "../index.css";
import { CraftStage } from "../components/skills/CraftStage";
import { RewardFlyOverlay } from "../components/RewardFlyOverlay";
import { PILLS } from "../data/gameData";
import { FORGE_RECIPES, SCROLL_RECIPES } from "../data/craftingData";
import { DISHES } from "../data/skills/recipes";
import type { TimedJob } from "../data/timedActions";
import type { GameState } from "../types/game";

const hero = "/src/assets/images/hero_jade_blade_1794906357124.webp"; // served as a file by server.ts
const TARGET: Record<string, string> = { cooking: DISHES[0].id, alchemy: PILLS[0].key, forge: FORGE_RECIPES[0].id, scribe: SCROLL_RECIPES[0].key };
const game = { buildings: { alchemy_hall: 5, artifact_forge: 5, talisman_pavilion: 5, spirit_kitchen: 5 } } as unknown as GameState;

const Stage: React.FC<{ station: TimedJob["station"]; ms: number }> = ({ station, ms }) => {
  const make = (): TimedJob => {
    const now = Date.now();
    return { id: String(now), station, targetId: TARGET[station], label: station, startedAt: now, durationMs: ms, endsAt: now + ms, count: 4 };
  };
  const [job, setJob] = useState<TimedJob>(make);
  useEffect(() => {
    const id = window.setInterval(() => setJob((j) => (Date.now() > j.endsAt + 1500 ? make() : j)), 500);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ font: "12px sans-serif", color: "#555", marginBottom: 4 }}>{station}</div>
      <CraftStage game={game} job={job} heroPortrait={hero} />
    </div>
  );
};

const Lab: React.FC = () => {
  const q = new URLSearchParams(location.search);
  const ms = Number(q.get("ms") ?? 12000);
  const only = q.get("only");
  const list = (["cooking", "alchemy", "forge", "scribe"] as const).filter((s, i) => only == null || String(i) === only);
  return (
    <div style={{ width: 390, padding: 12, background: "var(--paper)", minHeight: "100vh" }}>
      {list.map((s) => (
        <Stage key={s} station={s} ms={ms} />
      ))}
      <RewardFlyOverlay />
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<Lab />);
