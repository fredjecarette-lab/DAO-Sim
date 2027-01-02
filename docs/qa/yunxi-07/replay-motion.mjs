// From this candidate's repository root run node docs/qa/yunxi-07/replay-motion.mjs
// Test pose values and contact weights without a GPU. Visual inspection is still required.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const dir = resolve("src/components/tea/portraits");
const { layouts } = await import(pathToFileURL(resolve(dir, "openingLayout.js")));
const { filteredPose, vertex } = await import(pathToFileURL(resolve(dir, "skeleton.js")));
const expected = JSON.parse(readFileSync(new URL("./tilt.json", import.meta.url), "utf8"));
assert.deepEqual(Object.keys(layouts).sort(), Object.keys(expected).sort());

// Responses in PaintedScene.tsx for smile, sad, cold, surprise, wry, watch.
const replies = [
  [0.9, -0.35, 0, 0.48], [-0.45, 1.62, 0, 0.33], [-0.54, -0.71, 0, 0.68],
  [0.27, -1.23, 0, 0.21], [-1.14, 0.4, 0, 0.68], [0.14, 0.5, 0, 0.78],
];
for (const [id, layout] of Object.entries(layouts)) {
  const ref = expected[id];
  const pins = layout.pins ?? [];
  assert.equal(pins.length, ref.staticRegions, id);
  for (const [x, y, w, h] of pins) {
    for (const dx of [-0.5, 0, 0.5]) {
      for (const dy of [-0.5, 0, 0.5]) {
        const weights = vertex(layout, x + dx * w, y + dy * h).slice(3);
        assert.ok(weights.length && weights.every(n => n === 0), id + " contact moved");
      }
    }
  }

  let maxRollAfter = 0, maxPitch = 0, peakRollDegPerSec = 0;
  for (const gesture of [layout.gesture, ...replies]) {
    const pose = filteredPose();
    let previous = 0;
    for (let frame = 0; frame < 48 * 30; frame++) {
      const t = frame / 30;
      const [roll, pitch] = pose(layout, t, {age: t % 8, gesture});
      const degrees = roll * 180 / Math.PI;
      maxRollAfter = Math.max(maxRollAfter, Math.abs(degrees));
      maxPitch = Math.max(maxPitch, Math.abs(pitch * 180 / Math.PI));
      if (frame) peakRollDegPerSec = Math.max(peakRollDegPerSec, Math.abs(degrees - previous) * 30);
      previous = degrees;
    }
  }
  assert.ok(maxRollAfter < 2 && maxPitch < 2 && peakRollDegPerSec < 3, id + " gesture exceeds bounds");
  if (id === "yunxi_life06") assert.ok(Math.abs(maxRollAfter - ref.maxRollBefore) < 1e-6);
  for (const [name, value] of Object.entries({maxRollAfter, maxPitch, peakRollDegPerSec})) {
    assert.ok(Math.abs(value - ref[name]) < 1e-6, id + " changed " + name);
  }
}
console.log(Object.keys(layouts).length, "paintings checked across seven cues each. Contact weights and tilt ranges match.");
