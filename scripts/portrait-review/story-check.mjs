import fs from "node:fs";
import { createHash } from "node:crypto";
import { TALKS } from "../../src/data/companions/talksA.ts";
import { LIFE_TALKS } from "../../src/data/companions/lifeD.ts";
import { scenes } from "../../src/components/tea/story.ts";
import {
  sequence,
  layouts,
} from "../../src/components/tea/portraits/openingLayout.js";
import path from "node:path";
const root = path.resolve(import.meta.dirname, "../..");
const baseline = path.join(import.meta.dirname, "yunxi-story.json");
const current = [...TALKS.yunxi, ...LIFE_TALKS.yunxi];
const hash = (bytes) => createHash("sha256").update(bytes).digest("hex");
const shots = {
  t01: [
    1,
    "The mist broom on the damaged terraces. Hold her gaze on the footprints.",
  ],
  t02: [
    1,
    "Tea ritual at the rebuilt pavilion. Save the dry steps for stage three.",
  ],
  t03: [1, "An icy letter. Start before she sets the fragments aside."],
  t04: [2, "Seated at the drained spring, hands quiet in her lap."],
  t05: [
    1,
    "Arriving with the basket of cuttings, pins gone, hair in a loose braid.",
  ],
  t06: [1, "Cold cup after practice. Keep the rim clear of her mouth."],
  t07: [
    1,
    "Gate lanterns after Lin Feng flees. Cold hands and a guarded stance.",
  ],
  t08: [
    1,
    "Shell roasted lotus seeds at the brazier. Preserve this motif for life08.",
  ],
  t09: [
    1,
    "The ward scroll is still sealed. Her hand rests on it in the Scripture Tower.",
  ],
  t10: [
    1,
    "At the threshold of the spring pavilion. A private moment before dawn.",
  ],
  life01: [1, "Startled by sunlight among the cushions. She overslept."],
  life02: [3, "Hold the rose steam jar up to the light and look through it."],
  life03: [
    1,
    "Feet in the spring. Gaze lowered. Untouched tea must stay on the ledge.",
  ],
  life04: [1, "Watch the student practising below from the terrace at dusk."],
  life05: [3, "Poised brush and reply letter. Gaze at the paper."],
  life06: [
    3,
    "Mei’er asleep in her lap, blankets and firelight. Protective posture.",
  ],
  life07: [2, "Frozen pools during the quarrel. Look away from the visitor."],
  life08: [
    1,
    "Another autumn by the brazier. Echo t08 before she lets down her hair.",
  ],
  life09: [2, "Look up at the stele before the nighttime inscription."],
  life10: [1, "Guardian white at the terraces under the crimson eclipse."],
};
const records = current.map((ep) => {
  const { id, title, stages } = ep,
    [stage, brief] = shots[id.slice(6)];
  const art = "src/art/gemini/talks/" + id + ".webp";
  return {
    id,
    title,
    stage,
    brief,
    opening: stages[stage - 1].narrative
      .split("*")
      .filter((s, i) => i % 2 === 1)
      .join(" "),
    art,
    artHash: hash(fs.readFileSync(path.join(root, art))),
    ...(sequence[id] && {
      beats: sequence[id].map((name) => ({
        name,
        rigHash: hash(JSON.stringify(layouts[name])),
        ...(name !== id && {
          artHash: hash(
            fs.readFileSync(
              path.join(root, "src/components/tea/portraits", name + ".webp"),
            ),
          ),
        }),
      })),
    }),
    scriptHash: hash(JSON.stringify([title, stages, scenes[id]])),
  };
});
if (process.argv.includes("--draft")) {
  process.stdout.write(JSON.stringify(records, null, 2) + "\n");
} else {
  const approved = JSON.parse(fs.readFileSync(baseline));
  const ids = new Set([...records, ...approved].map((r) => r.id));
  for (const id of ids) {
    const get = (rows) => JSON.stringify(rows.find((r) => r.id === id));
    if (get(records) !== get(approved)) {
      console.error("Recheck story and portrait together:", id);
      process.exitCode = 2;
    }
  }
  if (!process.exitCode)
    console.log(
      records.length,
      "episode/portrait pairs unchanged from review baseline",
    );
}
