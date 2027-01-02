const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const median = (list) => {
  const a = [...list].sort((a, b) => a - b);
  return (a[Math.floor(a.length / 2)] + a[Math.floor((a.length - 1) / 2)]) / 2;
};
const round = (x) => Number(x.toFixed(3));
const names = [
  "nose",
  "left eye",
  "right eye",
  "left ear",
  "right ear",
  "left shoulder",
  "right shoulder",
  "left elbow",
  "right elbow",
  "left wrist",
  "right wrist",
  "left hip",
  "right hip",
  "left knee",
  "right knee",
  "left ankle",
  "right ankle",
];
export const edges = [
  [5, 6],
  [5, 7],
  [7, 9],
  [6, 8],
  [8, 10],
  [5, 11],
  [6, 12],
  [11, 12],
  [11, 13],
  [13, 15],
  [12, 14],
  [14, 16],
];
export function analyse(views, legs = false) {
  const points = names.map((_, i) =>
    [0, 1, 2].map((j) => median(views.map((v) => v[i][j]))),
  );
  const flags = [],
    metrics = {};
  const torso = median(
    views.map((v) => (dist(v[5], v[11]) + dist(v[6], v[12])) / 2),
  );
  if (!(torso > 1)) throw Error("Missing torso scale. Hold this image.");
  const flag = (key, v, limit, high, msg) => {
    metrics[key] = round(v);
    if (v > limit)
      flags.push({ key, level: v > high ? "major" : "check", detail: msg });
  };
  for (let i = 5; i < (legs ? 17 : 13); i++) {
    const candidates = views.map((v) => v[i]);
    if (points[i][2] < 0.3)
      flags.push({
        key: names[i],
        level: "uncertain",
        detail: "Trace " + names[i] + " manually. Check overlaps and sleeves.",
      });
    const spread =
      Math.max(
        ...candidates.flatMap((p) => candidates.map((q) => dist(p, q))),
      ) / torso;
    flag(
      names[i] + " spread",
      spread,
      0.24,
      0.45,
      "Locate " +
        names[i] +
        " from both ends of the limb. Check contacts and hidden bends.",
    );
  }
  for (const [a, b, name, max] of [
    [5, 7, "upper arm", 0.83],
    [7, 9, "forearm", 0.8],
    ...(legs
      ? [
          [11, 13, "thigh", 1.25],
          [13, 15, "shin", 1.25],
        ]
      : []),
  ]) {
    const pair = [0, 1].map((s) =>
      median(views.map((v) => dist(v[a + s], v[b + s]))),
    );
    flag(
      name + " ratio",
      Math.max(...pair) / Math.max(1, Math.min(...pair)),
      1.35,
      1.65,
      "Compare both " +
        name +
        "s, allowing for perspective. Verify elbow or knee placement before redrawing.",
    );
    flag(
      name + " reach",
      Math.max(...pair) / torso,
      max,
      max + 0.18,
      "Inspect " + name + " length against the torso and support surface.",
    );
  }
  return { points, torso, metrics, flags };
}
