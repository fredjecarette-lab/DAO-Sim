import { skeleton } from "./skeleton.js";
export const portraits = [
  {
    id: "tea",
    title: "Tea for No Reason",
    alt: "Yun Xi rests her fingers against a cup of tea in the rebuilt lotus pavilion.",
    crop: [412, 191, 238],
    eyes: [
      [115, 171, 52, 30],
      [230, 205, 44, 28],
    ],
    drop: [390, 419, 25, 6],
    water: [674, 442, 267, 95],
  },
  {
    id: "bridge",
    title: "The Swallow Fan",
    alt: "In her celadon summer dress, Yun Xi holds a round silk fan beside the lotus pond.",
    crop: [424, 89, 148],
    eyes: [
      [111, 182, 46, 26],
      [211, 192, 37, 23],
    ],
    drop: [420, 233, 20, 4.7],
    water: [798, 324, 213, 122],
  },
  {
    id: "lotusnight",
    title: "Night Lotus",
    alt: "Yun Xi in black lotus lace by the light of a single lantern.",
    crop: [445, 153, 220],
    eyes: [
      [115, 169, 50, 27],
      [223, 196, 40, 25],
    ],
    drop: [436, 363, 23, 5.8],
    water: [785, 283, 137, 156],
  },
  {
    id: "window",
    title: "Wings at Dawn",
    alt: "Yun Xi watches two cranes in the morning sky, crane wings embroidered on her shoulders.",
    crop: [418, 126, 236],
    eyes: [
      [188, 170, 44, 24],
      [250, 164, 18, 18],
    ],
    drop: [460, 375, 21, 5.4],
    water: [784, 1008, 116, 170],
  },
  {
    id: "atsteps",
    title: "The dry spring",
    alt: "Yun Xi surveys the dry spring.",
    crop: [321, 274, 220],
    eyes: [[174, 143, 54, 30]],
    drop: [334, 498, 26, 6],
  },
];
const { sin, cos, PI } = Math;
function masked(src, i, p) {
  const tile = document.createElement("canvas");
  const width = (tile.width = tile.height = 320);
  const g = tile.getContext("2d");
  for (const [x, y, a, b] of p.eyes) {
    g.save();
    g.translate(x, y);
    g.scale(a, b);
    const grad = g.createRadialGradient(0, 0, 0.62, 0, 0, 1);
    grad.addColorStop(0, "black");
    grad.addColorStop(1, "transparent");
    g.fillStyle = grad;
    g.fillRect(-1, -1, 2, 2);
    g.restore();
  }
  g.globalCompositeOperation = "source-in";
  if (i === 4) {
    g.drawImage(src, 0, 0, width, width);
    return tile;
  }
  const s = src.naturalWidth / 2;
  g.drawImage(
    src,
    (i % 2) * s,
    Math.floor(i / 2) * s,
    s,
    s,
    0,
    0,
    width,
    width,
  );
  return tile;
}

// Each lock has a pinned root, a free tip and a hand-drawn sweep.
// Coordinates and brush radii are in half-resolution painting space.
// prettier-ignore
const hair = [
  [
    [-9,-3, .1, [[174,145,0],[159,191,1.9],[129,232,2.4],[91,253,1.1],[59,267,.57],[43,290,.3],[45,306,0]]],
    [5,-1, .6, [[185,236,0],[185,300,1.8],[203,351,2],[199,402,1.6],[169,453,.86],[163,482,.45],[178,503,0]]],
    [7,-2, 1, [[392,394,0],[418,413,2],[448,421,1.4],[473,440,.6],[477,465,.1]]],
  ],
  [
    [6,-13,0, [[257,121,0],[284,147,2.4],[317,157,2.9],[358,152,1.2],[392,158,.68],[405,177,.29],[401,188,0]]],
    [9,-15,.36, [[286,157,0],[325,183,3.8],[360,192,3.1],[405,185,1.9],[435,191,1],[453,209,.49],[451,229,.24],[440,235,0]]],
    [5,-13,.9, [[305,196,0],[344,217,3.6],[387,225,2.8],[418,245,1.5],[450,248,.92],[477,243,.46],[493,251,.23],[492,258,0]]],
    [9,-7,.42, [[347,228,0],[371,254,1.8],[399,263,1.4],[423,276,.81],[424,295,.35],[409,303,0]]],
    [4,-2,1.4, [[203,99,0],[187,127,1.15],[162,147,.67],[157,159,.35],[161,171,0]]],
  ],
  [
    [-9,-4,0, [[201,142,0],[172,185,1.8],[129,205,1.7],[95,236,1],[85,266,.55],[94,283,0]]],
    [-13,-5,.45, [[119,276,0],[93,303,2.7],[51,325,2.1],[30,353,1],[40,388,.55],[30,415,.18],[11,421,0]]],
    [-8,2,.75, [[78,378,0],[51,416,2.9],[23,429,1.4],[5,456,.87],[13,480,.44],[29,486,0]]],
  ],
  [
    [-10,-3,.5, [[172,140,0],[149,189,1.8],[108,226,2.1],[86,262,1.2],[93,294,.55],[109,302,0]]],
    [-13,-4,.25, [[129,241,0],[102,274,3.1],[75,318,2.1],[84,360,1.65],[69,386,1.05],[44,406,.51],[39,424,0]]],
    [-10,2,.9, [[110,405,0],[81,449,2.4],[63,476,1.7],[68,511,1.2],[92,550,.8],[88,584,.45],[63,597,0]]],
  ],
 [
 [-8,-5,.5,[[117,142,0],[89,177,1.3],[62,192,1.1],[38,208,.51],[33,227,0]]],
 [-5,-9,.25,[[135,223,0],[84,249,2.1],[50,246,1.4],[14,226,.69],[-12,232,0]]],
 [-6,-5,.75,[[135,315,0],[84,348,2.6],[38,353,1.76],[15,341,.82],[-12,346,0]]],
 ],
];
function sampleLock([ax, ay, delay, knots]) {
  const curve = [];
  let length = 0;
  for (let i = 0; i < knots.length - 1; i++) {
    const a = knots[i - 1] || knots[i],
      b = knots[i],
      c = knots[i + 1],
      d = knots[i + 2] || c;
    for (let k = 0; k < 10; k++) {
      const u = k / 10;
      const [x, y, w] = b.map(
        (v, j) =>
          v +
          0.5 *
            u *
            (c[j] -
              a[j] +
              u *
                (2 * a[j] -
                  5 * v +
                  4 * c[j] -
                  d[j] +
                  u * (3 * (v - c[j]) + d[j] - a[j]))),
      );
      const prev = curve[curve.length - 1];
      if (prev) length += Math.hypot(x - prev.x, y - prev.y);
      curve.push({ x, y, w: Math.max(0, w), s: length });
    }
  }
  for (const p of curve) p.s /= length;
  return { curve, ax, ay, delay, length };
}
const locks = hair.map((row) => row.map(sampleLock));

export function paint(canvas, active, fullImage, lids) {
  const overlay = document.createElement("canvas");
  overlay.width = 1024;
  overlay.height = 1536;
  const ctx = overlay.getContext("2d", {
    alpha: true,
    willReadFrequently: true,
  });
  const p = portraits[active];
  const half = active === 4 ? null : masked(lids[0], active, p);
  const shut = masked(lids.at(-1), active, p);
  let cue;
  const model = skeleton(canvas, fullImage, overlay, active);
  function tresses(t) {
    ctx.save();
    ctx.scale(2, 2);
    ctx.globalAlpha = 0.73;
    for (const { curve, ax, ay, delay, length } of locks[active]) {
      const gust = t * 1.27 + 0.32 * sin(t * 0.71) - delay;
      const points = curve.map(({ x, y, w, s }) => {
        const phase = gust - s * length * 0.014;
        const flutter =
          s * (0.76 * sin(phase) + 0.24 * sin(phase * 1.75 + 0.7));
        return { x: x + ax * flutter, y: y + ay * flutter, w, s };
      });
      for (const [i, p] of points.entries()) {
        const a = points[i - 1] || p,
          b = points[i + 1] || p;
        const inv = 1 / Math.hypot(b.x - a.x, b.y - a.y);
        p.nx = (a.y - b.y) * inv;
        p.ny = (b.x - a.x) * inv;
      }
      function stroke(offset, size, spread, color) {
        ctx.beginPath();
        for (const sign of [1, -1]) {
          for (let i = 0; i < points.length; i++) {
            const { x, y, w, s, nx, ny } =
              points[sign > 0 ? i : points.length - 1 - i];
            const distance =
              w * (offset + sign * size) +
              spread * sin(PI * s) * sin(s * 5 + gust * 0.67 + offset);
            ctx.lineTo(x + nx * distance, y + ny * distance);
          }
        }
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
      }
      stroke(0, 1, 0, "rgba(47,42,49,.74)");
      stroke(-0.63, 0.19, 0, "rgba(13,15,21,.55)");
      stroke(0.28, 0.29, 0.12, "rgba(110,106,112,.49)");
      stroke(0.13, 0.095, 0.15, "rgba(230,225,207,.47)");
      stroke(0.84, 0.15, 0.25, "rgba(22,21,28,.58)");
      stroke(1.37, 0.205, 3.2, "rgba(45,37,43,.58)");
      stroke(-1.32, 0.15, -5.7, "rgba(35,32,39,.63)");
      stroke(1.8, 0.11, 6.1, "rgba(104,92,96,.55)");
    }
    ctx.restore();
  }

  function blink(p, t) {
    const cycle = t % 22;
    const start =
      cue.blink && cue.age > 0.45 && cue.age < 0.73
        ? cycle - (cue.age - 0.45)
        : [
            [2.5, 8.1, 12.75, 19.65],
            [3.6, 9.3, 14, 18.75],
            [2.25, 8.5, 14.4, 19],
            [3, 7.85, 13, 20.2],
            [3.7, 9.5, 15, 20],
          ][active].find((v) => cycle >= v && cycle < v + 0.28);
    if (start == null) return;
    const time = cycle - start;
    const closed = Math.max(
      0,
      Math.min(1, time / 0.096, (0.28 - time) / 0.145),
    );
    const [x, y, d] = p.crop;
    if (active === 4) {
      ctx.globalAlpha = closed;
      ctx.drawImage(shut, x, y, d, d);
      ctx.globalAlpha = 1;
      return;
    }
    ctx.globalAlpha = Math.min(1, 2 * closed);
    ctx.drawImage(half, x, y, d, d);
    if (closed > 0.5) {
      ctx.globalAlpha = 2 * closed - 1;
      ctx.drawImage(shut, x, y, d, d);
    }
    ctx.globalAlpha = 1;
  }
  function light(x, y, r, alpha, color = "255,248,218") {
    const gr = ctx.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(" + color + "," + alpha + ")");
    gr.addColorStop(1, "rgba(" + color + ",0)");
    ctx.fillStyle = gr;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  // The lower jade drop hangs from a fixed ring. Only the drop turns.
  function pendant([x, y, h, r], t) {
    const theta =
      0.086 * sin(3.35 * t) * (0.52 + 0.48 * cos(0.86 * t)) +
      0.035 * sin(1.4 * t);
    const form = new Path2D();
    form.moveTo(0, -1);
    form.bezierCurveTo(-r * 0.45, 3, -r * 1.1, h * 0.63, -r, h * 0.74);
    form.bezierCurveTo(-r * 0.94, h * 1.12, r * 0.94, h * 1.12, r, h * 0.74);
    form.bezierCurveTo(r * 1.1, h * 0.63, r * 0.38, 3, 0, -1);
    form.closePath();
    ctx.save();
    ctx.translate(x, y);
    ctx.save();
    ctx.clip(form);
    const w = Math.ceil(r) + 1;
    for (const sign of [-1, 1]) {
      const offset = sign < 0 ? -w : 0;
      ctx.drawImage(
        fullImage,
        x + sign * (w + 1),
        y - 1,
        1,
        h + 3,
        offset,
        -1,
        w,
        h + 3,
      );
    }
    ctx.restore();
    ctx.rotate(theta);
    ctx.clip(form);
    ctx.drawImage(fullImage, x - w, y - 1, w * 2, h + 3, -w, -1, w * 2, h + 3);
    light(
      r * 0.23,
      h * 0.71,
      r * 0.88,
      0.35 + 0.27 * sin(t * 3.35),
      "255,255,255",
    );
    ctx.restore();
  }
  function ripples([x, y, w, h], t, strength) {
    ctx.save();
    for (let i = 0; i < 42; i++) {
      const depth = (i * 0.382) % 1,
        phase = t * (1.12 + depth) + i * 4.8;
      const cx = x + w * (0.5 + 0.4 * sin(81.93 * i)) + sin(phase) * 5;
      const cy = y + h * depth + 1.6 * cos(phase);
      const size = (5 + depth * 14) * (1 + 0.46 * cos(phase));
      ctx.fillStyle =
        "rgba(255,251,236," +
        strength * Math.pow((sin(phase) + 1) / 2, 3) +
        ")";
      ctx.beginPath();
      ctx.ellipse(cx, cy, size, 1.05 + depth * 0.64, 0, 0, 2 * PI);
      ctx.fill();
    }
    ctx.restore();
  }
  // Hot vapour leaves the cup in small eddies. It expands and dissolves as it cools.
  const puff = document.createElement("canvas");
  puff.width = puff.height = 96;
  const fog = puff.getContext("2d");
  const gradient = fog.createRadialGradient(48, 48, 1, 48, 48, 48);
  gradient.addColorStop(0, "rgba(255,253,248,.96)");
  gradient.addColorStop(0.47, "rgba(255,253,248,.47)");
  gradient.addColorStop(1, "rgba(255,253,248,0)");
  fog.fillStyle = gradient;
  fog.fillRect(0, 0, 96, 96);
  function steam(t) {
    for (let j = 0; j < 3; j++) {
      const wind = t * 1.7 + j * 1.82;
      for (let i = 0; i < 78; i++) {
        const h = i / 78;
        const a = wind - h * 6;
        const x =
          182 +
          (j - 1) * 11 +
          sin(a) * 2 +
          Math.pow(h, 1.3) * (21 * sin(a - 0.55) - 19 + 11 * cos(a * 1.44));
        const y = 1122 - h * 166;
        const r = 7 + 15 * h;
        ctx.globalAlpha = 0.111 * (1 - h) * (0.72 + 0.28 * sin(a * 1.5));
        ctx.drawImage(puff, x - r, y - r, 2 * r, 2 * r);
      }
    }
    ctx.globalAlpha = 1;
  }
  const sheets = [
    [
      [807, 419, 121, 15],
      [151, 554, 87, 20],
      [769, 526, 92, 19],
    ],
    [
      [174, 315, 120, 23],
      [120, 186, 96, 32],
      [854, 269, 124, 13],
    ],
    [
      [813, 246, 142, 18],
      [792, 335, 97, 11],
    ],
    [
      [763, 428, 118, 25],
      [819, 937, 75, 22],
      [696, 373, 80, 10],
    ],
  ];
  function haze(t) {
    for (const [x, y, w, h] of sheets[active] || [
      [706, 392, 241, 51],
      [779, 701, 194, 71],
    ]) {
      for (let i = 1; i <= 5; i++) {
        const angle = y + t * 0.29 + i * 1.34;
        const dx = 0.28 * w * sin(angle);
        ctx.globalAlpha = 0.076 + 0.039 * cos(0.51 * angle + i);
        ctx.drawImage(
          puff,
          x - w + dx,
          y - h + sin(i + angle) * h * 0.45,
          2 * w,
          2 * h,
        );
      }
    }
    ctx.globalAlpha = 1;
  }
  // Light on the loose silk and polished stones follows the illumination in each painting.
  function reflection(x, y, r, t, blue = false) {
    const power = Math.pow(0.5 + 0.5 * cos(1.23 * t + x * 0.17), 5);
    light(x, y, r, power * 0.46, blue ? "217,246,255" : "255,249,231");
    light(x, y, r * 0.2, power * 0.85, "255,255,255");
  }
  function lantern(t) {
    const glow =
      0.5 + 0.24 * sin(t * 2.35) + 0.14 * sin(t * 4.23) + 0.12 * sin(t * 6.8);
    light(41, 373, 116, 0.26 + 0.36 * glow, "255,201,110");
    light(42, 413, 58, 0.21 + 0.26 * glow, "255,247,205");
    light(287, 486, 154, 0.048 + 0.094 * glow, "255,198,120");
    light(381, 1081, 320, 0.055 * glow, "255,180,118");
  }
  // A curved, translucent petal on the near side of the focal plane.
  // Project each rib through its roll and pitch, with softer edges at close range.
  const petals = new Map();
  function petal(turn, phase, close) {
    const key = turn + "-" + phase + "-" + close;
    if (petals.has(key)) return petals.get(key);
    const sheet = document.createElement("canvas");
    sheet.width = sheet.height = 112;
    const g = sheet.getContext("2d");
    g.translate(56, 56);
    const a = (turn * PI) / 16,
      b = (phase * PI) / 16;
    function pt(v, u) {
      const w = Math.pow(Math.max(0, sin(v * PI)), 0.78),
        x = u * 19 * w,
        y = (v - 0.5) * 68,
        z = 10 * w * (0.64 * u * u - 1) + 6 * v;
      const rx = x * cos(a) - z * sin(a),
        rz = z * cos(a) + x * sin(a);
      return [rx, y * cos(b) - rz * sin(b)];
    }
    for (let k = 0; k < 8; k++) {
      const u = k / 4 - 1;
      g.beginPath();
      for (let l = 0; l <= 18; l++) g.lineTo(...pt(l / 18, u));
      for (let l = 18; l >= 0; l--) g.lineTo(...pt(l / 18, u + 0.25));
      g.closePath();
      const grad = g.createLinearGradient(0, -29, 0, 29);
      grad.addColorStop(0, "#e4b7a9");
      grad.addColorStop(0.48, k < 4 ? "#fff9ef" : "#f9eae1");
      grad.addColorStop(1, "#edddca");
      g.fillStyle = g.strokeStyle = grad;
      g.fill();
      g.stroke();
    }
    const soft = document.createElement("canvas");
    soft.width = soft.height = 112;
    const f = soft.getContext("2d");
    f.filter = close ? "blur(5px)" : "blur(1.2px)";
    f.drawImage(sheet, 0, 0);
    if (petals.size > 100) petals.clear();
    petals.set(key, soft);
    return soft;
  }
  function breeze(t, edge, delay, speed, near) {
    const age = (t + delay) % speed;
    const v = age / (near ? 10 : 17);
    if (v > 1) return;
    const depth = (near ? 1.9 : 3.8) + 0.22 * cos(age * 0.82);
    const fall = v * 1696 - 80;
    const x = edge + (sin(age * 1.24 + delay) * 76) / depth + v * 60;
    const phase = Math.round((0.8 + 0.35 * sin(age * 1.88)) * 5);
    const pet = petal(Math.round(age * 3) % 32, phase, near);
    const size = 140 / depth;
    ctx.save();
    ctx.translate(x, fall);
    ctx.rotate(0.73 + sin(age * 1.84) * 0.92);
    ctx.globalAlpha = near ? 0.68 : 0.84;
    ctx.drawImage(pet, -size / 2, -size / 2, size, size);
    ctx.restore();
  }
  function render(t) {
    ctx.clearRect(0, 0, 1024, 1536);
    const p = portraits[active];
    haze(t);
    if (p.water) ripples(p.water, t, active === 2 ? 0.86 : 0.6);
    tresses(t);
    blink(p, t);
    pendant(p.drop, t);
    if (active === 0) {
      steam(t);
      reflection(307, 711, 26, t);
      reflection(566, 104, 22, t, true);
      reflection(598, 1016, 20, t, true);
    } else if (active === 1) {
      breeze(t, 66, 2.1, 18, true);
      breeze(t, 864, 9, 24, false);
      reflection(508, 552, 22, t, true);
      reflection(405, 362, 13, t);
      // Curtain of spray under the falls.
      for (let j = 0; j < 6; j++) {
        ctx.globalAlpha = 0.32 * (0.5 + 0.5 * sin(j + 2 * t));
        ctx.drawImage(
          puff,
          172 + j * 15,
          139 + ((j * 13 + t * 34) % 58),
          14,
          95,
        );
      }
      ctx.globalAlpha = 1;
    } else if (active === 2) {
      lantern(t);
      reflection(423, 542, 18, t, true);
      reflection(581, 800, 18, t, true);
    } else {
      if (active === 4) {
        reflection(396, 186, 19, t, true);
        reflection(360, 783, 21, t);
        return;
      }
      light(855, 381, 159, 0.14 + 0.115 * sin(0.71 * t), "255,236,190");
      reflection(431, 519, 18, t, true);
      reflection(485, 1014, 21, t);
      breeze(t, 48, 5, 21, true);
    }
  }

  return {
    dispose: model.dispose,
    draw(t, beat) {
      cue = beat;
      render(t);
      model.draw(t, cue);
    },
  };
}
