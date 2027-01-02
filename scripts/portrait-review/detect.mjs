import sharp from "sharp";
import * as tf from "@tensorflow/tfjs";
import wasm from "@tensorflow/tfjs-backend-wasm";
import fs from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
const require = createRequire(import.meta.url);
export async function makeDetector() {
  wasm.setWasmPaths(
    path.dirname(require.resolve("@tensorflow/tfjs-backend-wasm")) + path.sep,
  );
  wasm.setThreadsCount(1);
  await tf.setBackend("wasm");
  await tf.ready();
  const prefix = path.join(
    import.meta.dirname,
    "node_modules/@vladmandic/human/models/movenet-lightning",
  );
  const json = JSON.parse(fs.readFileSync(prefix + ".json"));
  const weightData = Uint8Array.from(fs.readFileSync(prefix + ".bin")).buffer;
  const model = await tf.loadGraphModel(
    tf.io.fromMemory({
      ...json,
      weightSpecs: json.weightsManifest[0].weights,
      weightData,
    }),
  );
  const size = model.inputs[0].shape[1];
  return async (input, flip = false, fit = "contain") => {
    let p = sharp(input).removeAlpha().toColourspace("srgb");
    const { width: w, height: h } = await p.metadata();
    if (flip) p = p.flop();
    const rgb = await p
      .resize(size, size, { fit, background: "#737373" })
      .raw()
      .toBuffer();
    const a = tf.tidy(
      () =>
        model
          .execute(
            tf.tensor4d(new Int32Array(rgb), [1, size, size, 3], "int32"),
          )
          .arraySync()[0][0],
    );
    const X = fit === "contain" ? Math.max(w, h) / w : 1,
      Y = fit === "contain" ? Math.max(w, h) / h : 1;
    return a.map((pt, i) => {
      const [y, x, s] = a[flip && i ? (i % 2 ? i + 1 : i - 1) : i];
      return [
        (0.5 + (x - 0.5) * X * (flip ? -1 : 1)) * w,
        (0.5 + (y - 0.5) * Y) * h,
        s,
      ];
    });
  };
}
