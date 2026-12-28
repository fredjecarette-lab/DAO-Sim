// The combat scene check (owner, Dec 2026: “can we be sure no more such bugs creep in any combat scenario”).
// The hunting scene animates on its own timers beside the game's clock; twice it fell out of step (a creature at 0 while
// the fight went on). This plays the real hunt engine through the real scene (combatcheck-lab.html, src/dev/
// CombatCheckLab.tsx) under a fast-forwarded clock, for hours of play in each case: a ground's creature, an elite, a
// guardian, two groves, one you outclass, one you must eat through. It opens the scene mid-walk and mid-fight, leaves
// and comes back, and lets the phone sleep and wake. Every quarter second it checks what the player would see:
//   1. no creature stands at 0 while the fight goes on (over 3 s),
//   2. no fight is shown while the game is walking to the next creature (over 3.5 s), nor a walk while it fights,
//   3. every kill shows its death,
//   4. your health never shows 0 while the hunt runs.
// Run: npm run combat-check (starts the dev server if it isn't up). Run it after any change to the hunting scene,
// the hunt engine or the Hunt panel. Duels need no such check: their bars are the game's own numbers (CombatArenaStage).
import { spawn, type ChildProcess } from "node:child_process";
import { createRequire } from "node:module";

// Playwright is preinstalled on the machine (not a project dependency), so it is required at run time.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const { chromium } = createRequire(import.meta.url)("playwright") as { chromium: any };
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type Page = any;

const URL = "http://localhost:3000/combatcheck-lab.html";
const MIN = 60_000;
const STEP = 250;

type Action = ["run", number] | ["mount", boolean] | ["sleep", number] | ["untilWalking"] | ["untilFighting"];
interface Scenario {
  name: string;
  caseId: string;
  level: "strong" | "mid" | "godly";
  warmMs?: number;
  plan: Action[];
}

const SCENARIOS: Scenario[] = [
  { name: "ground creature, watched throughout", caseId: "ground", level: "strong", plan: [["mount", true], ["run", 20 * MIN]] },
  { name: "elite, opened mid-hunt", caseId: "elite", level: "strong", warmMs: 7 * MIN, plan: [["mount", true], ["run", 20 * MIN]] },
  { name: "guardian, left and reopened", caseId: "guardian", level: "strong", plan: [["mount", true], ["run", 8 * MIN], ["mount", false], ["run", 3 * MIN], ["mount", true], ["run", 12 * MIN]] },
  { name: "grove alpha, opened mid-walk (the frost golem bug)", caseId: "grove", level: "strong", plan: [["untilWalking"], ["run", 40_000], ["mount", true], ["run", 60 * MIN]] },
  { name: "grove alpha, opened mid-fight, reopened again and again", caseId: "grove", level: "strong", plan: [["untilFighting"], ["mount", true], ["run", 7 * MIN], ["mount", false], ["run", 5 * MIN], ["mount", true], ["run", 9 * MIN], ["mount", false], ["run", 2 * MIN], ["mount", true], ["run", 20 * MIN]] },
  { name: "grove alpha, phone sleeps mid-fight and mid-walk", caseId: "grove", level: "strong", plan: [["untilFighting"], ["mount", true], ["run", 30_000], ["sleep", 3 * MIN], ["run", 6 * MIN], ["untilWalking"], ["sleep", 2 * MIN], ["run", 30 * MIN]] },
  { name: "weaker grove alpha, eating through it", caseId: "grove_mist", level: "mid", plan: [["mount", true], ["run", 60 * MIN]] },
  { name: "outclassed creature, kills every tick", caseId: "outclassed", level: "godly", plan: [["mount", true], ["run", 5 * MIN]] },
  { name: "ground creature, phone sleeps an hour", caseId: "ground", level: "strong", plan: [["mount", true], ["run", 2 * MIN], ["sleep", 60 * MIN], ["run", 10 * MIN]] },
];

interface Seen {
  phase: string;
  foe: number;
  deaths: number;
  eng: { kills: number; walking: boolean; progress: number; hunting: boolean; heroHp: number; fightMs: number; respawn: number } | null;
}

async function look(page: Page): Promise<Seen> {
  return page.evaluate(() => {
    const st = document.querySelector(".hs-stage");
    const w = st?.querySelector("[data-foe]");
    return {
      phase: st?.getAttribute("data-phase") ?? "none",
      foe: w ? Number(w.getAttribute("data-foe")) : 1,
      deaths: Number(st?.getAttribute("data-deaths") ?? 0),
      eng: window.__cc.read(),
    };
  });
}

async function runScenario(page: Page, sc: Scenario): Promise<string[]> {
  const problems: string[] = [];
  // The dev server is slow to serve the page while other checks load it.
  await page.goto(URL, { timeout: 120_000 });
  await page.waitForFunction(() => Boolean(window.__cc), undefined, { timeout: 120_000 });
  const ok = await page.evaluate(([c, l, w]: [string, "strong" | "mid" | "godly", number]) => window.__cc.start(c, l, w), [sc.caseId, sc.level, sc.warmMs ?? 0]);
  if (!ok) return [`${sc.name}: the hunt did not start`];
  let t = 0;
  let mounted = false;
  let mountedAt = 0;
  let zeroSince = -1;
  let fightWhileWalk = -1;
  let walkWhileFight = -1;
  let prev: Seen | null = null;
  const pendingKills: number[] = [];
  let lastDeathAt = -1e9;
  let base: { deaths: number; kills: number } | null = null;
  let doubled = false;
  const note = (msg: string) => {
    if (problems.length < 8) problems.push(`${sc.name} @ ${(t / MIN).toFixed(2)} min: ${msg}`);
  };
  const step = async (ms: number) => {
    await page.clock.runFor(ms);
    t += ms;
    const s = await look(page);
    const e = s.eng;
    const watching = mounted && t - mountedAt > 2500 && e?.hunting;
    if (watching && e) {
      // 1. At 0 while the fight goes on.
      if (s.phase === "fight" && s.foe <= 0.001) {
        if (zeroSince < 0) zeroSince = t;
        else if (t - zeroSince > 3000) {
          note(`the creature has stood at 0 for ${((t - zeroSince) / 1000).toFixed(1)} s while the fight goes on`);
          zeroSince = Infinity;
        }
      } else zeroSince = -1;
      // 2. Fighting while the game walks on, or walking while it fights.
      if (s.phase === "fight" && e.walking) {
        if (fightWhileWalk < 0) fightWhileWalk = t;
        else if (t - fightWhileWalk > 3500) {
          note("the scene fights while the game is walking to the next creature");
          fightWhileWalk = Infinity;
        }
      } else fightWhileWalk = -1;
      if ((s.phase === "walk" || s.phase === "enter") && !e.walking && e.progress > 0) {
        if (walkWhileFight < 0) walkWhileFight = t;
        else if (t - walkWhileFight > 4500) {
          note(`the scene walks while the game is fighting (${Math.round(e.progress / 1000)} s into a ${Math.round(e.fightMs / 1000)} s fight)`);
          walkWhileFight = Infinity;
        }
      } else walkWhileFight = -1;
      // 3. Every kill shows its death (one death may stand for several kills in one tick). The scene foresees the
      // killing blow, so its death may come up to a tick before the game counts the kill.
      if (prev && s.deaths > prev.deaths) {
        lastDeathAt = t;
        pendingKills.length = 0;
      }
      // (A fight shorter than the creature's entrance may end before the scene, just opened, has shown it.)
      const settled = t - mountedAt > 2500 + e.fightMs;
      if (settled && prev?.eng && e.kills > prev.eng.kills && e.fightMs + e.respawn >= 4000 && t - lastDeathAt > 2000) pendingKills.push(t);
      if (process.env.DEBUG && prev && (s.deaths !== prev.deaths || e.kills !== prev.eng?.kills || s.phase !== prev.phase))
        console.log(`    ${(t / 1000).toFixed(2)}s phase=${s.phase} deaths=${s.deaths} kills=${e.kills} prog=${e.progress} walking=${e.walking}`);
      if (pendingKills.length && t - pendingKills[0] > 3500) {
        note(`a kill was counted but the scene showed no death (scene: ${s.phase}, fight ${Math.round(e.fightMs)} ms, walk ${Math.round(e.respawn)} ms)`);
        pendingKills.length = 0;
      }
      // 4. No death without a kill (one foreseen blow ahead at most): a creature never falls twice.
      if (base && base.kills != null && e) {
        const extra = s.deaths - base.deaths - (e.kills - base.kills);
        if (extra > 1 && !doubled) {
          note(`the scene showed ${extra} more deaths than the game counted kills`);
          doubled = true;
        }
      } else if (e) base = { deaths: s.deaths, kills: e.kills };
      // 5. Your health.
      if (e.heroHp <= 0) note("your health shows 0 while the hunt runs");
    }
    prev = s;
  };
  for (const a of sc.plan) {
    if (a[0] === "mount") {
      await page.evaluate((on: boolean) => window.__cc.mount(on), a[1]);
      mounted = a[1];
      mountedAt = t;
      zeroSince = fightWhileWalk = walkWhileFight = -1;
      pendingKills.length = 0;
      prev = null;
      base = null;
    } else if (a[0] === "run") {
      for (let left = a[1]; left > 0; left -= STEP) await step(Math.min(STEP, left));
    } else if (a[0] === "sleep") {
      // The phone sleeps: time jumps, every timer due fires once on waking (as a WebView resumes).
      await page.clock.fastForward(a[1]);
      t += a[1];
      mountedAt = t; // the scene gets a moment to catch up, as a player waking the phone would see it
      prev = null;
      pendingKills.length = 0;
    } else {
      const want = a[0] === "untilWalking";
      for (let i = 0; i < 4 * 60 * 60; i++) {
        const e = (await look(page)).eng;
        if (!e?.hunting || e.walking === want) break;
        await step(1000);
      }
    }
  }
  const end = await look(page);
  if (!end.eng) problems.push(`${sc.name}: the hunt vanished`);
  console.log(`  ${problems.length ? "✗" : "✓"} ${sc.name} · ${(t / MIN).toFixed(0)} min · ${end.eng?.kills ?? 0} kills · ${end.deaths} deaths shown${end.eng?.hunting ? "" : " · fell back"}`);
  return problems;
}

async function serverUp(): Promise<boolean> {
  try {
    return (await fetch("http://localhost:3000/combatcheck-lab.html")).ok;
  } catch {
    return false;
  }
}

async function main() {
  let server: ChildProcess | null = null;
  if (!(await serverUp())) {
    server = spawn("npx", ["tsx", "server.ts"], { stdio: "ignore", detached: true });
    for (let i = 0; i < 120 && !(await serverUp()); i++) await new Promise((r) => setTimeout(r, 1000));
  }
  const browser = await chromium.launch();
  const problems: string[] = [];
  try {
    // ONLY=<words> runs the scenarios whose name holds them.
    for (const sc of SCENARIOS.filter((x) => !process.env.ONLY || x.name.includes(process.env.ONLY))) {
      const page = await browser.newPage({ viewport: { width: 420, height: 400 } });
      // The dev server's live-reload socket does not open under the stopped clock: not the scene's doing.
      page.on("pageerror", (e: Error) => {
        if (!/WebSocket/.test(e.message)) problems.push(`${sc.name}: page error ${e.message}`);
      });
      await page.clock.install({ time: new Date("2026-12-15T09:00:00Z") });
      problems.push(...(await runScenario(page, sc)));
      await page.close();
    }
  } finally {
    await browser.close();
    if (server?.pid) process.kill(-server.pid);
  }
  if (problems.length) {
    console.log(`\n${problems.length} problem(s):\n${problems.map((p) => `  · ${p}`).join("\n")}`);
    process.exit(1);
  }
  console.log("\nCombat scenes keep step with the game.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
