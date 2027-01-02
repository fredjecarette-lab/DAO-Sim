import { analyse } from "./geometry.mjs";
import assert from "node:assert/strict";
import fs from "node:fs";
import { spawnSync } from "node:child_process";
import os from "node:os";
import path from "node:path";
const root = path.resolve(process.argv[2] || "example");
const json = (name) =>
  JSON.parse(fs.readFileSync(path.join(root, name + ".json")));
assert(
  analyse(json("review/gate-1").views).flags.some(
    (f) => f.key === "upper arm ratio" && f.level === "major",
  ),
);
assert(
  analyse(json("review/bath-1").views).flags.some(
    (f) => f.key === "left wrist spread" && f.level === "major",
  ),
);
assert.equal(analyse(json("review/bath-3").views).flags.length, 0);
const dir = fs.mkdtempSync(path.join(os.tmpdir(), "dao-tests-"));
try {
  const batch = json("batch");
  const bath = batch.scenes.find((s) => s.id === "bath");
  batch.scenes = [bath];
  const store = (name, v) =>
    fs.writeFileSync(path.join(dir, name + ".json"), JSON.stringify(v));
  for (const f of [
    batch.styleRef,
    batch.cast.yunxi.anchor,
    bath.poseRef,
    ...bath.attempts,
  ]) {
    const target = path.resolve(dir, f);
    assert(target.startsWith(dir + path.sep));
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.copyFileSync(path.resolve(root, f), target);
  }
  const run = (expected, ...args) => {
    store("batch", batch);
    const r = spawnSync(
      process.execPath,
      [
        path.join(import.meta.dirname, "review.mjs"),
        "batch.json",
        "--release",
        ...args,
      ],
      { cwd: dir, encoding: "utf8" },
    );
    assert.equal(r.status, expected, r.stdout + r.stderr);
    if (expected === 2)
      assert(
        !fs
          .readdirSync(path.join(dir, "review"))
          .some((k) => k.startsWith("cleared-")),
      );
  };
  run(2);
  store("decisions", json("decisions"));
  const final = bath.attempts.pop();
  batch.maxAttempts = 2;
  run(2);
  assert.equal(
    JSON.parse(fs.readFileSync(path.join(dir, "review/summary.json"))).at(-1)
      .status,
    "quarantine",
  );
  batch.maxAttempts = 3;
  const original = fs.readFileSync(path.join(dir, final));
  fs.writeFileSync(
    path.join(dir, final),
    Buffer.concat([original, Buffer.from("altered")]),
  );
  bath.attempts.push(final);
  run(2);
  fs.writeFileSync(path.join(dir, final), original);
  bath.attempts.pop();
  // Replay an already reviewed correction to check the worker interface without external services.
  const worker = path.join(dir, "mock.mjs");
  fs.writeFileSync(
    worker,
    '#!/usr/bin/env node\nimport fs from "node:fs";const j=JSON.parse(fs.readFileSync(0));if(j.type!=="paint"||j.attempt!==3||!j.corrections.length)process.exit(1);console.log(JSON.stringify({file:"scent2.png"}))',
    { mode: 0o700 },
  );
  run(0, "--worker", worker);
  console.log(
    "Passed regressions, missing review, quarantine, changed art and retry replay.",
  );
} finally {
  fs.rmSync(dir, { recursive: true, force: true });
}
