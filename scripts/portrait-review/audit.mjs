// Sweep complete galleries before release. Never treats detector confidence as approval.
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
import { makeDetector } from "./detect.mjs";
import { analyse } from "./geometry.mjs";
const [dest, ...paths] = process.argv.slice(2);
if (!dest || !paths.length)
  throw Error(
    "Usage: node audit.mjs output-directory portrait-or-directory ...",
  );
const files = paths.flatMap((p) =>
  fs.statSync(p).isDirectory()
    ? fs
        .readdirSync(p, { recursive: true })
        .sort()
        .filter((f) => /\.(webp|png|jpe?g)$/i.test(f))
        .map((f) => path.join(p, f))
    : [p],
);
if (!files.length) throw Error("No art supplied");
fs.mkdirSync(dest, { recursive: true });
const detect = await makeDetector();
const out = [],
  groups = new Map();
function face(points) {
  const [nose, e1, e2] = points;
  const [l, r] = [e1, e2].sort((a, b) => a[0] - b[0]);
  const d = Math.hypot(r[1] - l[1], r[0] - l[0]);
  if (d < 6 || Math.min(nose[2], e1[2], e2[2]) < 0.32) return null;
  const theta = Math.atan2(r[1] - l[1], r[0] - l[0]);
  const offset =
    ((nose[0] - l[0]) * Math.cos(theta) + (nose[1] - l[1]) * Math.sin(theta)) /
      d -
    0.5;
  const tilt = Math.round((theta * 180) / Math.PI);
  return {
    tilt,
    offset: +offset.toFixed(2),
    group:
      (offset < -0.19 ? "left" : offset > 0.19 ? "right" : "centre") +
      " / " +
      (tilt < -8 ? "ccw" : tilt > 8 ? "cw" : "level"),
  };
}
let sheet = [];
for (const [i, file] of files.entries()) {
  const bytes = fs.readFileSync(file),
    sha256 = createHash("sha256").update(bytes).digest("hex");
  const id = i + 1;
  const record = { id, file, sha256, status: "needs visual review" };
  const image = sharp(bytes).flatten({ background: "#a7aeb3" });
  const rgb = await image
    .clone()
    .resize({
      width: 1550,
      height: 1550,
      fit: "inside",
      withoutEnlargement: true,
    })
    .png()
    .toBuffer();
  const views = [];
  for (const fit of ["contain", "fill"])
    for (const flip of [false, true]) views.push(await detect(rgb, flip, fit));
  try {
    const legs = views.every((v) => v.slice(13).every((p) => p[2] > 0.35));
    const { points, flags, metrics } = analyse(views, legs);
    const head = face(points);
    Object.assign(record, { head, legs, flags, metrics });
    if (head) {
      const group = path.dirname(file) + " / " + head.group;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(id);
    }
  } catch (e) {
    record.error = e.message;
  }
  out.push(record);
  const x = (i % 5) * 224,
    y = Math.floor((i % 20) / 5) * 320;
  const pic = await image
    .clone()
    .resize(220, 288, { fit: "contain", background: "#222d32" })
    .jpeg({ quality: 91 })
    .toBuffer();
  const label = (
    id +
    " " +
    path
      .basename(file)
      .replace(/^yunxi_/, "")
      .replace(/\.\w+$/, "")
  )
    .slice(0, 23)
    .replace(/[^a-z0-9 _-]/gi, "");
  const title = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="220" height="28"><text x="5" y="19" font-size="15" font-family="sans-serif" fill="#f3eddf">' +
      label +
      "</text></svg>",
  );
  sheet.push(
    { input: pic, left: x, top: y },
    { input: title, left: x, top: y + 288 },
  );
  if (id % 20 === 0 || id === files.length) {
    await sharp({
      create: {
        width: 1120,
        height: Math.ceil(((i % 20) + 1) / 5) * 320,
        channels: 3,
        background: "#182126",
      },
    })
      .composite(sheet)
      .jpeg({ quality: 93 })
      .toFile(path.join(dest, "gallery-" + Math.ceil(id / 20) + ".jpg"));
    sheet = [];
    console.log("Read", id, "of", files.length);
  }
}
const repeats = Object.fromEntries(
  [...groups.entries()].filter(([, ids]) => ids.length >= 3),
);
fs.writeFileSync(
  path.join(dest, "audit.json"),
  JSON.stringify({ out, repeats }, null, 2),
);
console.log(
  "Major flags:",
  out
    .filter((r) => r.error || r.flags.some((f) => f.level === "major"))
    .map((r) => r.id),
);
