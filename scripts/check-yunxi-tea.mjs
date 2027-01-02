import assert from "node:assert/strict";
import { teaCue, poses } from "../src/components/tea/performance.ts";
import { TALKS } from "../src/data/companions/talksA.ts";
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
      for (const [i, choice] of [null, a, b, c].entries()) {
        if (choice)
          assert(
            choice.localReply.trim().length &&
              choice.localThought.trim().length,
          );
        for (let n = 0; n < 221; n++) {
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
