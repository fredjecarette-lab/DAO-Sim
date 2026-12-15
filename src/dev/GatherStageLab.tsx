// Dev-only test bed for the gathering scene: open /gatherstage-lab.html on the dev server.
// Each craft runs a fake action clock; every completed action reports a yield like the engine does.
//   ?only=<n>   show one craft   ?ms=<action length>   ?w=<px>
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/spectral/400.css";
import "@fontsource/spectral/700.css";
import "../index.css";
import { GatherStage } from "../components/skills/GatherStage";
import { RewardFlyOverlay } from "../components/RewardFlyOverlay";
import { nodesForSkill } from "../data/skills/nodes";
import { artFor } from "../data/artRegistry";
import { ZONES } from "../data/martial/zones";
import { regionIndexOf } from "../data/regions";
import type { GameState, GatheringSkillId } from "../types/game";
import { SPIRIT_PETS } from "../data/skills/milestones";

const hero = "/src/assets/images/hero_jade_blade_1794906357124.webp"; // served as a file by server.ts
const SKILLS: GatheringSkillId[] = ["mining", "logging", "foraging", "fishing", "hunting"];

const Stage: React.FC<{ skill: GatheringSkillId; ms: number; tier: number }> = ({ skill, ms, tier }) => {
  const nodes = nodesForSkill(skill);
  const node = nodes[Math.min(tier, nodes.length - 1)];
  const [elapsed, setElapsed] = useState(0);
  const [last, setLast] = useState<GameState["lifeSkills"]["lastGather"]>();
  useEffect(() => {
    let e = 0;
    const id = window.setInterval(() => {
      e += 1000;
      if (e >= ms) {
        e -= ms;
        setLast({ at: Date.now(), nodeId: node.id, actions: 1, resources: { [node.primaryDrop.key]: 2 }, herbs: {}, seeds: {}, stones: 0 });
      }
      setElapsed(e);
    }, 1000);
    return () => window.clearInterval(id);
  }, [ms, node]);
  const game = { lifeSkills: { lastGather: last, pets: SPIRIT_PETS.map((x) => x.id) } } as unknown as GameState;
  return (
    <div style={{ marginBottom: 16 }}>
      <div style={{ font: "12px sans-serif", color: "#555", marginBottom: 4 }}>
        {skill} · {node.name} · {elapsed} ms
      </div>
      <GatherStage game={game} node={node} actionMs={ms} elapsedMs={elapsed} heroPortrait={hero} backdrop={artFor("zones", ZONES[regionIndexOf(node)]?.id ?? "")} region={ZONES[regionIndexOf(node)]?.id} />
    </div>
  );
};

const Lab: React.FC = () => {
  const q = new URLSearchParams(location.search);
  const only = q.get("only");
  const ms = Number(q.get("ms") ?? 4000);
  const tier = Number(q.get("tier") ?? 0);
  const w = Number(q.get("w") ?? 390);
  const list = only != null ? [SKILLS[Number(only)]] : SKILLS;
  // ?all=<skill>: every spot of one craft (to look over the drawings).
  const all = q.get("all") as GatheringSkillId | null;
  if (all) {
    return (
      <div style={{ width: w, padding: 12, background: "var(--paper)", minHeight: "100vh" }}>
        {nodesForSkill(all).map((_, i) => (
          <Stage key={i} skill={all} ms={ms} tier={i} />
        ))}
        <RewardFlyOverlay />
      </div>
    );
  }
  return (
    <div style={{ width: w, padding: 12, background: "var(--paper)", minHeight: "100vh" }}>
      {list.map((s) => (
        <Stage key={s} skill={s} ms={ms} tier={tier} />
      ))}
      <RewardFlyOverlay />
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<Lab />);
