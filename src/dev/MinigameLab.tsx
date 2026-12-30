// Every minigame on its own page (minigame-lab.html?id=mine), to look over its drawings without a save. Dev only.
import React from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { MinigameHost } from "../components/minigames/MinigameHost";
import type { CraftIngredient, MinigameId } from "../components/minigames/types";

const q = new URLSearchParams(location.search);
const ing = (id: string, name: string): CraftIngredient => ({ id, name, icon: name[0], art: { kind: "resource", key: id } });
const Lab: React.FC = () => {
  const [n, setN] = React.useState(0);
  return (
    <MinigameHost
      key={n}
      id={(q.get("id") ?? "mine") as MinigameId}
      title={q.get("id") ?? "mine"}
      bonusLabel="+50%"
      params={{ difficulty: 0.4, bolts: 6, sequence: [ing("spirit_herb", "Spirit Herb"), ing("cinnabar_ore", "Cinnabar"), ing("dew_grass", "Dew Grass")], decoys: [ing("copper_ore", "Copper")] }}
      onFinish={() => setN(n + 1)}
    />
  );
};
createRoot(document.getElementById("root")!).render(<Lab />);
