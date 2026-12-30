// Dev-only test bed for the hunting scene: open /huntstage-lab.html on the dev server.
// Each stage runs a fake game clock (one tick a second, like the app). Query options:
//   ?only=<n>   show one stage   ?w=<px>   stage width (default 390)
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/spectral/400.css";
import "@fontsource/spectral/700.css";
import "@fontsource/yuji-syuku/400.css";
import "@fontsource/ma-shan-zheng/400.css";
import "../index.css";
import { HuntStage, type HuntStageProps } from "../components/world/HuntStage";
import { ZONES } from "../data/martial/zones";
const heroImg = "/src/assets/images/hero_jade_blade_1794906357124.webp"; // served as a file by server.ts
const linYue = "/src/assets/images/portrait_lin_yue_1794841691206.webp"; // served as a file by server.ts
const bai = "/src/assets/images/portrait_bai_ruoxi_1794841689504.webp"; // served as a file by server.ts
const shen = "/src/assets/images/portrait_shen_lian_1794841688556.webp"; // served as a file by server.ts
const dragon = "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp"; // served as a file by server.ts
const garden = "/src/assets/images/spirit_herb_garden_1794843101433.webp"; // served as a file by server.ts
const vista = "/src/assets/images/sect_village_vista_1794841687084.webp"; // served as a file by server.ts
// The game's own cut-out figures, as the hunt draws them (HuntPanel).
import { artFor } from "../data/artRegistry";
const fig = (group: "hero" | "companions", id: string) => artFor(`figures/${group}`, id, "tile") ?? artFor(`figures/${group}`, id);
const HERO_FIGURE = { ready: fig("hero", "ready")!, strike: fig("hero", "blade_strike"), walk: fig("hero", "walk"), hurt: fig("hero", "hurt") };

const Z0 = ZONES[0];
const byId = (id: string) => [...ZONES.flatMap((z) => [...z.monsters, z.elite, z.boss])].find((m) => m.id === id)!;

interface Case {
  label: string;
  props: Omit<HuntStageProps, "fightDone" | "progressMs" | "kills">;
  fightMs: number;
  /** Leave out the clock props (the old call). */
  oldCall?: boolean;
}

const CASES: Case[] = [
  {
    label: "Blade · art · companion strike · crit 30%",
    fightMs: 6000,
    props: { monster: byId("bamboo_hollows_withered_shade"), heroPortrait: heroImg, heroFigure: HERO_FIGURE, heroMs: 1400, foeMs: 2100, hit: 142, foeHit: 38, combatStyle: "blade", crit: 0.3, backdrop: dragon, respawnMs: 2500, companion: { name: "Lin Yue", portrait: linYue, figure: fig("companions", "linyue"), perks: ["strike"] } },
  },
  {
    label: "Flying sword · no art · companion weaken",
    fightMs: 5000,
    props: { monster: Z0.monsters[0], heroPortrait: heroImg, heroFigure: { ...HERO_FIGURE, strike: fig("hero", "flyingsword_cast") }, heroMs: 1200, foeMs: 1900, hit: 88, foeHit: 21, combatStyle: "flyingsword", crit: 0.15, backdrop: garden, respawnMs: 2500, companion: { name: "Bai Ruoxi", portrait: bai, figure: fig("companions", "ruoxi"), perks: ["weaken"] } },
  },
  {
    label: "Spellcraft · art · companion crit mark · ink mountains",
    fightMs: 7000,
    props: { monster: byId("bamboo_hollows_mistweaver_moth"), heroPortrait: heroImg, heroFigure: { ...HERO_FIGURE, strike: fig("hero", "spellcraft_cast") }, heroMs: 1600, foeMs: 2300, hit: 1230, foeHit: 240, combatStyle: "spellcraft", crit: 0.1, respawnMs: 2500, companion: { name: "Shen Lian", portrait: shen, figure: fig("companions", "shenlian"), perks: ["crit"] } },
  },
  {
    label: "Blade · guard companion · art",
    fightMs: 6000,
    props: { monster: byId("misty_thickets_shrine_lion"), heroPortrait: heroImg, heroFigure: HERO_FIGURE, heroMs: 1300, foeMs: 1500, hit: 610, foeHit: 95, combatStyle: "blade", crit: 0.2, backdrop: vista, respawnMs: 2500, companion: { name: "Lin Yue", portrait: linYue, figure: fig("companions", "linyue"), perks: ["guard"] } },
  },
  {
    label: "Spellcraft · mend companion · no art",
    fightMs: 5000,
    props: { monster: Z0.monsters[3], heroPortrait: heroImg, heroFigure: { ...HERO_FIGURE, strike: fig("hero", "spellcraft_cast") }, heroMs: 1500, foeMs: 2000, hit: 77, foeHit: 19, combatStyle: "spellcraft", crit: 0.2, backdrop: dragon, respawnMs: 2500, companion: { name: "Bai Ruoxi", portrait: bai, figure: fig("companions", "ruoxi"), perks: ["mend"] } },
  },
  {
    label: "Old call (no clock), blade, no companion, no portrait",
    fightMs: 5000,
    oldCall: true,
    props: { monster: byId("bamboo_hollows_ruin_scavenger"), heroMs: 1100, foeMs: 1700, hit: 55, foeHit: 12, combatStyle: "blade" },
  },
  {
    label: "No portrait · blade · glint companion",
    fightMs: 6000,
    props: { monster: byId("bamboo_hollows_ironclaw_fox"), heroFigure: HERO_FIGURE, heroMs: 1400, foeMs: 2000, hit: 300, foeHit: 50, combatStyle: "blade", crit: 0.25, backdrop: garden, respawnMs: 2500, companion: { name: "Ye Wan'er", figure: fig("companions", "waner"), perks: ["spoils"] } },
  },
];

const RESPAWN = 2500;

const Stage: React.FC<{ c: Case }> = ({ c }) => {
  const [progress, setProgress] = useState(() => Math.floor(Math.random() * 3) * 1000);
  const [kills, setKills] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setProgress((p) => {
        const n = p + 1000;
        if (n >= c.fightMs + RESPAWN) {
          setKills((k) => k + 1);
          return n - (c.fightMs + RESPAWN);
        }
        return n;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [c.fightMs]);
  const fightDone = Math.min(1, progress / c.fightMs);
  return (
    <div style={{ marginBottom: 18 }}>
      <div style={{ font: "12px sans-serif", color: "#555", marginBottom: 4 }}>
        {c.label} · {progress} ms · kills {kills}
      </div>
      {c.oldCall ? (
        <HuntStage {...c.props} fightDone={fightDone} />
      ) : (
        <HuntStage {...c.props} fightDone={fightDone} progressMs={progress} fightMs={c.fightMs} kills={kills} heroHp={{ value: 240 - fightDone * 90, max: 240, low: fightDone > 0.8 }} foeHp={1200} />
      )}
    </div>
  );
};

const Lab: React.FC = () => {
  const q = new URLSearchParams(location.search);
  const only = q.get("only");
  const w = Number(q.get("w") ?? 390);
  const cases = only != null ? [CASES[Number(only)]] : CASES;
  return (
    <div style={{ width: w, padding: 12, background: "var(--paper)", minHeight: "100vh" }}>
      {cases.map((c, i) => (
        <Stage key={i} c={c} />
      ))}
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<Lab />);
