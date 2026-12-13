// Deeper Cultivation (Phase 8) balance simulation — uses the game's real data and engine.
//   npx tsx scripts/cultivationSim.ts            timelines
//   npx tsx scripts/cultivationSim.ts --calibrate   suggests realmQi totals for the target hours
//
// A "typical player" profile is built for each realm (Sect buildings, best technique, mastery,
// Meditation level and spot, opened acupoints, one Common root), then the game's own
// calculateEconomyRates / stepCultivation drive Qi, layers and seclusion.

import { SKILL_TUNING } from "../src/data/skills/tuning";
import { REALMS, TECHNIQUES, calculateEconomyRates, defaultState } from "../src/data/gameData";
import { CULTIVATION_TUNING as T } from "../src/data/cultivation/tuning";
import { MEDITATION_SPOTS } from "../src/data/skills/inner";
import { XP_TABLE } from "../src/data/skills/xp";
import { nextFreeAcupoints } from "../src/data/cultivation/meridians";
import { layerOf } from "../src/data/cultivation/layers";
import { startSeclusion, stepCultivation, qiFromPct } from "../src/game/cultivationEngine";
import { getTechniqueMasteryThreshold } from "../src/data/gameData";
import type { GameState } from "../src/types/game";
import { profile } from "./simProfiles";

const fmt = (sec: number) =>
  sec < 120 ? `${Math.round(sec)}s` : sec < 3600 * 2 ? `${(sec / 60).toFixed(1)}m` : sec < 86400 * 2 ? `${(sec / 3600).toFixed(1)}h` : `${(sec / 86400).toFixed(1)}d`;

/** Effective idle hours each realm should take for a typical player (no taps, no seclusion). */
// Story realms (Nascent Soul → True Immortal) shortened Nov 2026 so the story ends in ~4–5 months idle;
// the final realm's nine layers stay the long endgame.
// Early realms smoothed Nov 2026 (each realm about ×2–3 the last).
const TARGET_HOURS = [0.04, 0.2, 0.48, 1.46, 5, 13.9, 30, 85, 160, 250, 375, 540, 740, 2000];


function midRate(r: number): number {
  const g = profile(r);
  g.qi = REALMS[r].maxQi * 0.45; // ≈ layer 5
  return calculateEconomyRates(g).qiPerSec;
}

if (process.argv.includes("--calibrate")) {
  console.log("=== Calibration: realmQi = target hours × typical idle Qi/s at layer 5 ===");
  const out = REALMS.map((_, r) => {
    const q = TARGET_HOURS[r] * 3600 * midRate(r);
    const mag = Math.pow(10, Math.floor(Math.log10(q)) - 1);
    return Math.round(q / mag) * mag;
  });
  out.forEach((q, r) => console.log(`${REALMS[r].name.padEnd(26)} ${midRate(r).toFixed(1).padStart(10)} Qi/s → ${q.toLocaleString()}`));
  console.log(`\nrealmQi: [${out.join(", ")}]`);
  process.exit(0);
}

// --- Timeline: realms and layers in real time --------------------------------------------
type Style = "idle" | "active";
/**
 * idle: plays twice a day; offline is capped at SKILL_TUNING.offlineCapHours, so up to 2 × the cap per real day.
 * active: 2h online per day meditating, then 8h seclusion (live game every 8s, ~70% wins), seclusion 8h every
 * night, ~6h ordinary offline — ~16h of real progress plus the seclusion multiplier.
 */
function timeline(style: Style, maxDays = 400) {
  let g = profile(0);
  let now = Date.UTC(2026, 0, 1);
  let realSec = 0;
  const realmAt: number[] = [0];
  const layerGaps: number[][] = REALMS.map(() => []);
  let lastLayerAt = 0;
  let lastLayer = 1;
  const HOUR = 3600;
  while (g.realmIndex < REALMS.length - 1 && realSec < maxDays * 86400) {
    const hourOfDay = Math.floor((realSec % 86400) / HOUR);
    // idle: two visits a day, each worth at most the offline cap.
    const progressing = style === "active" ? true : hourOfDay < Math.min(24, 2 * SKILL_TUNING.offlineCapHours);
    const online = style === "active" && hourOfDay < 2;
    if (style === "active" && hourOfDay === 2 && g.realmIndex >= 1 && !g.cultivation.seclusion) {
      g = startSeclusion(g, 8, undefined, [], now) ?? g;
    }
    const step = online || g.realmIndex <= 4 ? 30 : 600;
    if (progressing) {
      g = stepCultivation(g, step * 1000, now + step * 1000);
      if (online) {
        const rates = calculateEconomyRates(g);
        // ~7 meditations a minute, 70% won (+50%), plus breath variant now and then.
        const taps = 7 * (step / 60);
        const qi = rates.tapQi * taps * (1 + 0.7 * 0.5);
        g = { ...g, qi: Math.min(REALMS[g.realmIndex].maxQi, g.qi + qi) };
      }
    }
    now += step * 1000;
    realSec += step;
    const layer = layerOf(g.realmIndex, g.qi);
    if (layer !== lastLayer) {
      layerGaps[g.realmIndex].push(realSec - lastLayerAt);
      lastLayer = layer;
      lastLayerAt = realSec;
    }
    if (g.qi >= REALMS[g.realmIndex].maxQi) {
      // Breakthrough (items and chance assumed handled); keep the profile for the new realm.
      const r = g.realmIndex + 1;
      const keep = g.cultivation;
      g = { ...profile(r), cultivation: { ...profile(r).cultivation, seclusion: keep.seclusion, toxicity: keep.toxicity } };
      realmAt.push(realSec);
      lastLayer = 1;
      lastLayerAt = realSec;
    }
  }
  return { realmAt, layerGaps };
}

console.log("=== Before Phase 8: idle time to fill each realm's old Qi total (same rates) ===");
console.log(REALMS.map((r, i) => `${r.name.replace("Qi Condensation", "QC")} ${fmt(T.legacyRealmQi[i] / midRate(i))}`).join(" · "));
console.log("\n=== Typical idle Qi/s by realm (profile at layer 5) ===");
{
  const noLife = (r: number) => {
    const g = profile(r, { lifeSkills: false });
    g.lifeSkills = { ...g.lifeSkills, meditationSpot: "quiet_cave" };
    g.qi = REALMS[r].maxQi * 0.45;
    return calculateEconomyRates(g).qiPerSec;
  };
  console.log(
    "Phase 7 share (Meditation level + spot density): " +
      [1, 4, 7, 10, 13].map((r) => `${REALMS[r].name.replace("Qi Condensation", "QC")} +${Math.round((midRate(r) / noLife(r) - 1) * 100)}%`).join(" · ")
  );
}
console.log(REALMS.map((r, i) => `${r.name.replace("Qi Condensation", "QC")} ${midRate(i).toFixed(1)}`).join(" · "));

for (const style of ["idle", "active"] as Style[]) {
  const { realmAt, layerGaps } = timeline(style);
  console.log(`\n=== ${style === "idle" ? "Idle player (2 check-ins a day)" : "Active player (2h live a day + 8h seclusion nightly)"} ===`);
  realmAt.forEach((t, i) => {
    if (i === 0) return;
    const gaps = layerGaps[i - 1];
    const avg = gaps.length ? gaps.reduce((s, v) => s + v, 0) / gaps.length : 0;
    console.log(
      `${REALMS[i].name.padEnd(26)} reached at ${fmt(t).padStart(6)}  (realm took ${fmt(t - realmAt[i - 1])}, layer-up every ~${fmt(avg)})`
    );
  });
}

// --- Seclusion value ------------------------------------------------------------------
{
  const g = profile(5);
  const rate = calculateEconomyRates(g).qiPerSec;
  console.log(
    `\n=== Seclusion (Golden Core) ===\n8h normal offline: ${Math.round(rate * 8 * 3600).toLocaleString()} Qi · 8h seclusion: ×${(T.seclusionMultBase + T.seclusionMultPerHour * 7).toFixed(2)} = ${Math.round(rate * 8 * 3600 * (T.seclusionMultBase + T.seclusionMultPerHour * 7)).toLocaleString()} Qi`
  );
}

// --- Pills & toxicity --------------------------------------------------------------------
{
  console.log("\n=== Pills vs toxicity (Spirit Qi Pill, 45%) ===");
  for (const r of [1, 4, 7, 10]) {
    const g = profile(r);
    const rate = calculateEconomyRates(g).qiPerSec;
    const qi = qiFromPct(g, 0.45);
    console.log(
      `${REALMS[r].name.padEnd(26)} one pill = ${qi.toLocaleString()} Qi ≈ ${fmt(qi / rate)} of idle cultivation (${((qi / REALMS[r].maxQi) * 100).toFixed(1)}% of the realm)`
    );
  }
  const eff = (tox: number) => Math.max(T.toxicityEffectFloor, 1 - tox * T.toxicityEffectPerPoint);
  const seq: string[] = [];
  let tox = 0;
  for (let i = 1; i <= 8; i++) {
    seq.push(`${i}: ${Math.round(eff(tox) * 100)}%`);
    tox += T.pillToxicity.qiPill;
  }
  console.log(`Eating Qi Pills back to back: ${seq.join(" · ")} — toxicity fades ${T.toxicityDecayPerHour}/h`);
}
