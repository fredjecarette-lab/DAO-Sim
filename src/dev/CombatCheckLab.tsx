// Dev-only: the combat scene check (scripts/combat-scene-check.ts) opens /combatcheck-lab.html on the dev server.
// It runs the real hunt engine (stepLifeSkills, one tick a second like the app) and draws the real scene from it
// through the same view the Hunt panel uses (game/huntView.ts). The check drives it with window.__cc and reads the
// scene's own marks (data-phase, data-deaths, data-foe) under a fast-forwarded clock.
import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import "../index.css";
import { HuntStage } from "../components/world/HuntStage";
import { defaultState, normalizeState } from "../data/gameData";
import { ZONES } from "../data/martial/zones";
import { DISHES } from "../data/skills/recipes";
import { getMartial, huntProfile, startGroveHunt, startHunt } from "../game/martialEngine";
import { activeHuntView } from "../game/huntView";
import { stepLifeSkills } from "../game/skillsEngine";
import type { GameState } from "../types/game";

/** The fights the check runs: a ground's creature, its guardian, a grove's alpha, one you outclass, one you must eat through. */
const CASES: Record<string, (s: GameState) => GameState | null> = {
  ground: (s) => startHunt(s, ZONES[0].id, ZONES[0].monsters[2].id),
  elite: (s) => startHunt(s, ZONES[0].id, ZONES[0].elite.id),
  guardian: (s) => startHunt(s, ZONES[0].id, ZONES[0].boss.id),
  outclassed: (s) => startHunt(s, ZONES[0].id, ZONES[0].monsters[0].id),
  grove: (s) => startGroveHunt(s, "grove_cold_cavern"),
  grove_mist: (s) => startGroveHunt(s, "grove_mist_den"),
};

function fighter(level: "strong" | "mid" | "godly"): GameState {
  const base = normalizeState(JSON.parse(JSON.stringify(defaultState())));
  const xp = level === "godly" ? 13_000_000 : level === "strong" ? 200_000 : 2500;
  const dish = DISHES.filter((d) => d.heal > 0).sort((a, b) => b.heal - a.heal)[0];
  return {
    ...base,
    buildings: { ...base.buildings, grand_gate: 60 },
    skillXp: { ...base.skillXp, blade: xp, ironbody: xp, might: xp, vitality: xp },
    lifeSkills: { ...base.lifeSkills, dishes: { [dish.id]: level === "mid" ? 40 : 2000 } },
    // The first ground's creatures and elite well hunted, so its elite and guardian are open.
    martial: { ...getMartial(base), autoEat: true, eatAt: 0.5, kills: Object.fromEntries([...ZONES[0].monsters, ZONES[0].elite].map((m) => [m.id, 1000])) },
  } as GameState;
}

interface Probe {
  game: GameState | null;
  mounted: boolean;
}
const probe: Probe = { game: null, mounted: false };
let render: () => void = () => {};
let tickId = 0;
let lastTick = 0;

/** One game tick: the time since the last (a phone that slept catches it all up at once, as the app does). */
function tick() {
  const now = Date.now();
  const gap = now - lastTick;
  lastTick = now;
  if (!probe.game) return;
  probe.game = stepLifeSkills(probe.game, gap, now);
  render();
}

declare global {
  interface Window {
    __cc: {
      start: (caseId: string, level: "strong" | "mid" | "godly", warmMs?: number) => boolean;
      mount: (on: boolean) => void;
      read: () => { kills: number; walking: boolean; progress: number; hunting: boolean; heroHp: number; fightMs: number; respawn: number } | null;
    };
  }
}

window.__cc = {
  start(caseId, level, warmMs = 0) {
    const s = CASES[caseId]?.(fighter(level));
    if (!s) return false;
    // Warm up out of sight (like a hunt that has run a while), then the clock ticks once a second.
    probe.game = warmMs > 0 ? stepLifeSkills(s, warmMs, Date.now()) : s;
    lastTick = Date.now();
    window.clearInterval(tickId);
    tickId = window.setInterval(tick, 1000);
    render();
    return true;
  },
  mount(on) {
    probe.mounted = on;
    render();
  },
  read() {
    const g = probe.game;
    if (!g) return null;
    const v = activeHuntView(g, huntProfile(g));
    if (!v) return { kills: 0, walking: false, progress: 0, hunting: false, heroHp: 0, fightMs: 0, respawn: 0 };
    return { kills: v.kills, walking: v.walking, progress: v.hunt.progressMs, hunting: true, heroHp: v.shownHp, fightMs: v.fp.fightMs, respawn: v.respawn };
  },
};

const Lab: React.FC = () => {
  const [, setN] = useState(0);
  useEffect(() => {
    render = () => setN((n) => n + 1);
  }, []);
  const g = probe.game;
  const prof = g ? huntProfile(g) : null;
  const v = g && prof ? activeHuntView(g, prof) : null;
  if (!probe.mounted || !v || !prof) return <div id="cc-empty" />;
  return (
    <div style={{ width: 390, padding: 12 }}>
      <HuntStage
        monster={v.target.monster}
        heroMs={prof.attackMs}
        foeMs={v.foeMs}
        fightDone={v.fightDone}
        hit={v.fp.hit}
        foeHit={v.foeHit}
        combatStyle={prof.style}
        progressMs={v.cyclePos}
        fightMs={v.fp.fightMs}
        respawnMs={v.respawn}
        kills={v.kills}
        crit={prof.crit}
        heroHp={{ value: v.shownHp, max: prof.maxHp, low: v.hpShare < 0.5 }}
        foeHp={v.ms.hp}
      />
    </div>
  );
};

createRoot(document.getElementById("root")!).render(<Lab />);
