import sharp from "sharp";
import { edges } from "./geometry.mjs";
export async function proof(image, anchor, report, output) {
  const { width: w, height: h } = await sharp(image).metadata();
  const { points: p, torso } = report;
  const width = 400,
    height = 600;
  const scale = Math.min(width / w, height / h);
  const pos = (i) => [
    (width - w * scale) / 2 + p[i][0] * scale,
    (height - h * scale) / 2 + p[i][1] * scale,
  ];
  const lines = edges
    .map(([a, b]) => {
      const [x, y] = pos(a),
        [X, Y] = pos(b);
      const uncertain = Math.min(p[a][2], p[b][2]) < 0.3;
      return (
        '<path d="M' +
        x +
        " " +
        y +
        " L" +
        X +
        " " +
        Y +
        '" stroke="' +
        (uncertain ? "#ffbf68" : "#47ffee") +
        '" stroke-width="3" ' +
        (uncertain ? 'stroke-dasharray="4 5"' : "") +
        "/>"
      );
    })
    .join("");
  const svg = Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="600">' +
      lines +
      p
        .slice(5)
        .map(
          (_, i) =>
            '<circle cx="' +
            pos(i + 5)[0] +
            '" cy="' +
            pos(i + 5)[1] +
            '" r="4" stroke="white" fill="#121a1e"/>',
        )
        .join("") +
      "</svg>",
  );
  const background = "#152227",
    tile = (buf) =>
      sharp(buf)
        .resize(width, height, { fit: "contain", background })
        .png()
        .toBuffer();
  const full = await tile(image);
  const tiles = [
    { input: await tile(anchor), left: 0, top: 0 },
    { input: full, left: 404, top: 0 },
    { input: full, left: 808, top: 0 },
    { input: svg, left: 808, top: 0 },
  ];
  for (const [i, index] of [0, 9, 10].entries()) {
    const [x, y] = p[index],
      size = Math.max(1, Math.min(w, h, Math.round(torso * (i ? 0.69 : 0.85))));
    const crop = {
      left: Math.min(w - size, Math.max(0, Math.round(x - size / 2))),
      top: Math.min(h - size, Math.max(0, Math.round(y - size / 2))),
      width: size,
      height: size,
    };
    tiles.push({
      input: await sharp(image).extract(crop).resize(400).png().toBuffer(),
      top: 604,
      left: i * 404,
    });
  }
  await sharp({
    create: { width: 1208, height: 1004, channels: 3, background },
  })
    .composite(tiles)
    .jpeg({ quality: 94 })
    .toFile(output);
}
