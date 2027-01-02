import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { makeDetector } from "./detect.mjs";
import { analyse } from "./geometry.mjs";
import { proof } from "./proof.mjs";
import { execFileSync } from "node:child_process";
const [, , manifest, ...args] = process.argv;
const worker = args.includes("--worker")
  ? path.resolve(args[args.indexOf("--worker") + 1])
  : null;
const dir = path.dirname(path.resolve(manifest));
const read = (name) => fs.readFileSync(path.resolve(dir, name));
const batch = JSON.parse(read(path.basename(manifest)));
const cap = batch.maxAttempts ?? 3;
if (!Number.isInteger(cap) || cap < 1 || cap > 5)
  throw Error("Use 1–5 attempts");
const detect = await makeDetector();
const out = path.join(dir, "review");
fs.mkdirSync(out, { recursive: true });
const save = (name, obj) =>
  fs.writeFileSync(
    path.join(out, name + ".json"),
    JSON.stringify(obj, null, 2),
  );
const hash = (...inputs) => {
  const h = createHash("sha256");
  for (const input of inputs) h.update(input);
  return h.digest("hex");
};
const records = [],
  queue = [],
  ready = [],
  ids = new Set();
const checks = [
  "identity",
  "support",
  "anatomy",
  "hands",
  "wardrobe",
  "style",
  "story",
  "motion",
];
const reviews = fs.existsSync(path.join(dir, "decisions.json"))
  ? JSON.parse(read("decisions.json"))
  : {};
function ask(job) {
  if (!worker) {
    queue.push(job);
    return null;
  }
  const reply = JSON.parse(
    execFileSync(worker, [], {
      input: JSON.stringify(job),
      cwd: dir,
      timeout: 600000,
      encoding: "utf8",
    }),
  );
  return reply;
}
for (const scene of batch.scenes) {
  const {
    id,
    character,
    pose,
    wardrobe,
    setting,
    legs = false,
    attempts = [],
  } = scene;
  if (!/^[a-z0-9_-]+$/i.test(id) || ids.has(id))
    throw Error("Use unique scene IDs");
  ids.add(id);
  const person = batch.cast[character];
  const anchor = read(person.anchor);
  const refs = [
    person.anchor,
    ...(scene.poseRef ? [scene.poseRef] : []),
    batch.styleRef,
  ];
  const context = {
    id,
    character,
    person,
    style: batch.style,
    pose,
    wardrobe,
    setting,
    legs,
    refs,
    motion: batch.motion,
  };
  if (
    ![
      person.identity,
      pose,
      wardrobe,
      setting,
      batch.style,
      batch.motion,
    ].every((x) => typeof x === "string" && x.trim())
  )
    throw Error("Incomplete brief " + id);
  const briefHash = hash(JSON.stringify(context), ...refs.map(read));
  let corrections = [],
    seen = new Set();
  for (let n = 0; n < cap; n++) {
    let file = attempts[n];
    if (!file) {
      const task = { type: "paint", attempt: n + 1, ...context, corrections };
      const r = ask(task);
      if (!r) break;
      file = r.file;
    }
    const bytes = read(file),
      digest = hash(bytes),
      key = hash(briefHash, digest);
    if (seen.has(digest)) throw Error("Repeated candidate for " + id);
    seen.add(digest);
    const views = [];
    for (const fit of ["contain", "fill"])
      for (const flip of [false, true])
        views.push(await detect(bytes, flip, fit));
    const report = analyse(views, legs);
    const sheet = "review/" + id + "-" + (n + 1) + ".jpg";
    await proof(bytes, anchor, report, path.join(dir, sheet));
    const { metrics, flags } = report;
    const task = {
      type: "critique",
      ...context,
      file,
      sheet,
      key,
      metrics,
      flags,
      checks,
    };
    const decision = reviews[key] || ask(task);
    const rec = {
      id,
      file,
      digest,
      key,
      sheet,
      metrics,
      flags,
      status: "hold",
      decision,
    };
    records.push(rec);
    save(id + "-" + (n + 1), { ...report, views, key, digest });
    if (!decision) break;
    if (
      decision.verdict === "pass" &&
      checks.every(
        (k) =>
          typeof decision[k] === "string" && decision[k].trim().length >= 10,
      ) &&
      flags.every((f) => decision.resolve?.[f.key]?.trim().length >= 10)
    ) {
      rec.status = "cleared";
      ready.push({ bytes, name: id + path.extname(file).toLowerCase() });
      break;
    }
    if (decision.verdict !== "retry" || !decision.fix?.trim()) {
      rec.status = "incomplete";
      break;
    }
    rec.status = n + 1 === cap ? "quarantine" : "retry";
    corrections = [decision.fix, ...new Set(flags.map((f) => f.detail))];
  }
}
save("summary", records);
save("queue", queue);
for (const r of records)
  console.log(
    r.id,
    r.status,
    r.flags.map((f) => f.key).join(", ") || "no flags",
  );
if (ready.length !== ids.size || !ids.size) {
  console.log("Batch held. Pending jobs:", queue.length);
  process.exitCode = 2;
} else if (args.includes("--release")) {
  const dest = fs.mkdtempSync(path.join(out, "cleared-"));
  for (const { bytes, name } of ready)
    fs.writeFileSync(path.join(dest, name), bytes, { flag: "wx" });
  console.log("Isolated export:", dest);
}
