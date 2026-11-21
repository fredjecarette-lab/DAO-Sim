// Readable dump of the world around the companions, for sampled reading (Session 5).
// Usage: npx tsx scripts/narrative/dumpworld.ts <outDir> [group…]
// Groups: pairs, court, joint, gather, echoes, domains, maiden, dispatch, lore, world, walk, tutorial, chapters
// Each group becomes <outDir>/w_<group>.txt: every object printed as indented "key: value" lines,
// with long strings in full. Gates (minChapter, minAffection, req, flag…) print beside the text.
import { mkdirSync, writeFileSync } from "fs";

const GROUPS: Record<string, () => Promise<Record<string, unknown>>> = {
  pairs: async () => ({ ...(await import("../../src/data/companions/pairArcsA")), ...(await import("../../src/data/companions/pairArcsB")) }),
  court: async () => import("../../src/data/companions/courtScenes"),
  joint: async () => import("../../src/data/companions/jointScenes"),
  gather: async () => import("../../src/data/companions/gatheringLines"),
  echoes: async () => {
    const m = await import("../../src/data/companions/echoes");
    return { ECHO_ARRIVALS: m.ECHO_ARRIVALS, CHAPTER_ECHOES: m.CHAPTER_ECHOES };
  },
  domains: async () => ({ ...(await import("../../src/data/domains/courtsA")), ...(await import("../../src/data/domains/courtsB")) }),
  maiden: async () => import("../../src/data/skillsAndQuests"),
  dispatch: async () => import("../../src/data/storyQuests"),
  lore: async () => import("../../src/data/loreArchive"),
  world: async () => import("../../src/data/worldData"),
  walk: async () => import("../../src/data/spiritWalkData"),
  tutorial: async () => import("../../src/data/tutorialSteps"),
  chapters: async () => import("../../src/data/mainStory"),
};

function print(v: unknown, ind: string, out: string[], key = ""): void {
  const k = key ? `${key}: ` : "";
  if (v === null || v === undefined) return;
  if (typeof v === "function") return;
  if (typeof v !== "object") {
    out.push(`${ind}${k}${String(v).replace(/\n/g, "\n" + ind + "  ")}`);
    return;
  }
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x !== "object") && v.join(", ").length < 100) { out.push(`${ind}${k}[${v.join(", ")}]`); return; }
    out.push(`${ind}${k}`);
    v.forEach((x, i) => print(x, ind + "  ", out, `#${i + 1}`));
    return;
  }
  const o = v as Record<string, unknown>;
  // small objects (gates, deltas) on one line
  const flat = Object.values(o).every((x) => typeof x !== "object" || x === null);
  const one = JSON.stringify(o);
  if (flat && one.length < 140) { out.push(`${ind}${k}${one}`); return; }
  out.push(`${ind}${k}${o.id ? `[${o.id}]` : ""}`);
  for (const [kk, vv] of Object.entries(o)) if (kk !== "id") print(vv, ind + "  ", out, kk);
}

async function main() {
  const [dir, ...want] = process.argv.slice(2);
  if (!dir) throw new Error("Usage: dumpworld.ts <outDir> [group…]");
  mkdirSync(dir, { recursive: true });
  for (const g of want.length ? want : Object.keys(GROUPS)) {
    const mod = await GROUPS[g]();
    const out: string[] = [];
    for (const [name, val] of Object.entries(mod)) {
      if (typeof val === "function") continue;
      out.push(`################ ${name}`);
      print(val, "", out);
    }
    writeFileSync(`${dir}/w_${g}.txt`, out.join("\n"));
    console.log(`${g}: ${out.length} lines`);
  }
}
main();
