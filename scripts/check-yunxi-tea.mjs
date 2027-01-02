import assert from "node:assert/strict";
import { teaCue, poses } from "../src/components/tea/performance.ts";
import { TALKS } from "../src/data/companions/talksA.ts";
import {
  direction,
  filteredPose,
  vertex,
} from "../src/components/tea/portraits/skeleton.js";
const story = TALKS.yunxi.find((q) => q.id === "yunxi_t02");
const opt = story.stages.map((q) => q.options);
assert.equal(opt.length, 3);
assert.equal(opt[1][0].req.flag, "yunxi_called_by_name");
let paths = 0;
const seen = new Set(),
  faces = new Set();
for (const a of opt[0])
  for (const b of opt[1])
    for (const c of opt[2]) {
      const sample = filteredPose();
      for (const [i, choice] of [null, a, b, c].entries()) {
        if (choice)
          assert(
            choice.localReply.trim().length &&
              choice.localThought.trim().length,
          );
        for (let n = 0; n < 221; n++) {
          const movement = sample(i >= 2 ? 4 : 0, i * 10 + n / 24, {
            age: n / 24,
            gesture: direction(i, choice?.tone, choice?.id),
          });
          assert(movement.every(Number.isFinite));
          assert(Math.abs(movement[0]) < (2.5 * Math.PI) / 180);
          assert(Math.abs(movement[1]) < (2 * Math.PI) / 180);
          let cue = teaCue(i, choice?.tone, n / 24);
          assert.equal(cue.face, teaCue(i, choice?.tone, 0).face);
          assert(Math.abs(cue.angle) < 2);
          if (i === 2) assert.notEqual(cue.pose, "rest");
          assert(poses.includes(cue.pose));
          seen.add(cue.pose);
          faces.add(cue.face);
          assert(cue.raise >= 0 && cue.raise <= 1);
          assert(cue.pour >= 0 && cue.pour <= 1);
          if (cue.pour) assert.equal(cue.pose, "pour");
          if (cue.raise) assert.equal(cue.pose, "cup");
          if (n === 220) assert.equal(cue.pose, i < 2 ? "rest" : "steps");
        }
      }
      paths++;
    }
assert.equal(paths, 27);
assert(teaCue(2, "noble", 2.9).raise < 0.5);
assert.equal(teaCue(2, "charm", 2.9).raise, 1);
assert.equal(teaCue(2, "villain", 2.9).pour, 1);
console.log(paths, "routes", seen.size, "poses", faces.size, "expressions");

import { LIFE_TALKS } from "../src/data/companions/lifeD.ts";
import { scenes, storyCue, reaction } from "../src/components/tea/story.ts";
const all = [...TALKS.yunxi, ...LIFE_TALKS.yunxi];
assert.deepEqual(Object.keys(scenes).sort(), all.map((t) => t.id).sort());
let replies = 0;
for (const episode of all) {
  const id = episode.id;
  const scene = scenes[id];
  assert.equal(scene.replies.length, episode.stages.length);
  episode.stages.forEach((stage, i) => {
    assert.equal(scene.replies[i].length, stage.options.length, id);
    assert.match(scene.replies[i], /^[WSCRDY]+$/);
    for (const [j, option] of stage.options.entries()) {
      assert.equal(option.id, id + "_" + (i + 1) + String.fromCharCode(97 + j));
      const face = reaction(id, option.id);
      for (const time of [0, 0.5, 1.5, 4, 8, 100]) {
        const cue = storyCue(id, i + 1, option.tone, time, option.id);
        assert.equal(cue.face, face, option.id);
        assert.ok(poses.includes(cue.pose));
        assert.ok(Math.abs(cue.angle) <= 2);
        if (id !== "yunxi_t02") assert.equal(cue.pour, 0);
      }
      replies++;
    }
  });
}
assert.equal(storyCue("yunxi_life06", 2, null, 0).pose, "steps");
assert.equal(storyCue("yunxi_life06", 1, null, 0).pose, "rest");
assert.equal(reaction("yunxi_t03", "yunxi_t02_1a"), "cold");
console.log(all.length, "episodes,", replies, "individual replies");

// Pinned wrist, cup, knee, fan, seat and window contact points.
for (const [scene, x, y] of [
  [0, 64, 520],
  [0, 88, 576],
  [0, 204, 630],
  [1, 137, 374],
  [1, 399, 321],
  [2, 62, 587],
  [2, 355, 548],
  [3, 468, 257],
  [3, 126, 595],
]) {
  assert(
    vertex(scene, x, y)
      .slice(3)
      .every((w) => w === 0),
    [scene, x, y].join(","),
  );
}

import {
  layouts,
  sequence,
} from "../src/components/tea/portraits/openingLayout.js";
// Rig coordinates of wrists, paper, porcelain, clasp and seal.
assert.deepEqual(
  new Set(Object.keys(sequence)),
  new Set(all.map(({ id }) => id).filter((id) => id !== "yunxi_t02")),
);
assert.deepEqual(sequence.yunxi_life06, [
  "yunxi_life06a",
  "yunxi_life06b",
  "yunxi_life06",
]);
for (const [id, beats] of Object.entries(sequence))
  assert.equal(beats.length, 3, id);
const contacts = {
  ...Object.fromEntries(
    Object.entries(layouts)
      .filter(([, l]) => l.pins)
      .map(([id, l]) => [id, l.pins.map(([x, y]) => [x, y])]),
  ),
  yunxi_t03b: [
    [224, 516],
    [272, 548],
    [98, 563],
  ],
  yunxi_t07b: [
    [336, 534],
    [376, 555],
  ],
  yunxi_t07c: [
    [132, 598],
    [62, 628],
  ],
  yunxi_t09b: [
    [202, 568],
    [450, 548],
    [203, 623],
  ],
  yunxi_t03: [
    [156, 425],
    [276, 443],
    [183, 400],
  ],
  yunxi_t06: [
    [294, 600],
    [392, 503],
    [443, 515],
  ],
  yunxi_t07: [
    [216, 460],
    [225, 475],
  ],
  yunxi_t09: [
    [195, 565],
    [455, 557],
    [186, 597],
  ],
};
assert.deepEqual(
  new Set(Object.values(sequence).flat()),
  new Set(Object.keys(contacts)),
);
assert.deepEqual(sequence.yunxi_t07, ["yunxi_t07", "yunxi_t07b", "yunxi_t07c"]);
assert.deepEqual(sequence.yunxi_t09, ["yunxi_t09", "yunxi_t09b", "yunxi_t09"]);
for (const [id, points] of Object.entries(contacts)) {
  const layout = layouts[id];
  for (const eye of layout.eyes)
    assert(
      eye
        .slice(0, 4)
        .every(
          (v, i) => Number.isFinite(v) && v > 0 && v < (i % 2 ? 1448 : 1086),
        ),
      id,
    );
  for (const [x, y] of points)
    assert(
      vertex(layout, x, y)
        .slice(3)
        .every((w) => w === 0),
      [id, x, y].join(","),
    );
  const pose = filteredPose();
  for (let frame = 0; frame < 720; frame++) {
    const t = frame / 30;
    const [roll, bow] = pose(layout, t, { age: t, gesture: layout.gesture });
    assert(
      Math.abs(roll) < (2 * Math.PI) / 180 &&
        Math.abs(bow) < (2 * Math.PI) / 180,
      id,
    );
  }
}
for (const step of [0, 1, 2, 3])
  assert.equal(storyCue("yunxi_t06", step, null, 1.9).raise, 0);
console.log(
  Object.keys(contacts).length,
  "paintings, fixed hand contacts and restrained motion verified",
);
