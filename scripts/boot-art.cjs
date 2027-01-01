// Renders the Android launch splash (android/.../splash.png): the same dark lacquer and gold glow as the start-up screen,
// without the mark (the picture is stretched to the screen, which would distort it). The mark that turns there is
// carved by scripts/table-art/wait.py (public/boot).
// Run: node scripts/boot-art.cjs   (Chromium + Playwright are needed; no network).
const path = require("node:path");
const fs = require("node:fs");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const LACQUER =
  "radial-gradient(70% 45% at 50% 42%, rgba(168,133,58,0.16) 0%, rgba(168,133,58,0) 70%), linear-gradient(#1d1e24, #121317)";

(async () => {
  const b = await chromium.launch();

  // The Android launch splashes, one per size the template ships.
  const res = path.join(ROOT, "android/app/src/main/res");
  const dirs = fs.readdirSync(res).filter((d) => d.startsWith("drawable") && fs.existsSync(path.join(res, d, "splash.png")));
  const { execFileSync } = require("node:child_process");
  for (const d of dirs) {
    const file = path.join(res, d, "splash.png");
    const [w, h] = execFileSync("python3", ["-c", `from PIL import Image; print(*Image.open(${JSON.stringify(file)}).size)`])
      .toString().trim().split(" ").map(Number);
    const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><html><body style="margin:0;width:${w}px;height:${h}px;background:${LACQUER}"></body></html>`);
    await page.screenshot({ path: file });
    await page.close();
    console.log("splash", d, w, h);
  }
  await b.close();
  console.log("Wrote", dirs.length, "splash pictures.");
})();
