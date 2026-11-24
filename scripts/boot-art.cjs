// Renders the start-up art so every stage of opening the app looks the same:
//   public/boot-seal.png   the 道 seal (brush font Ma Shan Zheng), used by index.html's splash and the
//                          StartupScreen, so the seal never changes font or shape while the app starts;
//   android/.../splash.png the Android launch splash: the same dark lacquer and gold glow, no seal (the
//                          picture is stretched to the screen, which would distort a seal).
// Run: node scripts/boot-art.cjs   (Chromium + Playwright are needed; no network).
const path = require("node:path");
const fs = require("node:fs");
const { chromium } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const FONT_CSS = path.join(ROOT, "node_modules/@fontsource/ma-shan-zheng/chinese-simplified-400.css");
const LACQUER =
  "radial-gradient(70% 45% at 50% 42%, rgba(168,133,58,0.16) 0%, rgba(168,133,58,0) 70%), linear-gradient(#1d1e24, #121317)";

(async () => {
  const b = await chromium.launch();

  // The seal: 56 px on screen, rendered at 4x, with room for its shadow.
  const seal = await b.newPage({ viewport: { width: 96, height: 96 }, deviceScaleFactor: 4 });
  // A file page (not setContent) so the local font files may load.
  const tmp = fs.mkdtempSync(path.join(require("node:os").tmpdir(), "boot-art-"));
  const html = path.join(tmp, "seal.html");
  fs.writeFileSync(html, `<!doctype html><html><head>
    <link rel="stylesheet" href="file://${FONT_CSS}">
    <style>html,body{margin:0;background:transparent}
    .s{position:absolute;left:20px;top:20px;width:56px;height:56px;display:grid;place-items:center;border-radius:6px;
      background:#a8322a;color:#fbe9c9;font:34px/1 "Ma Shan Zheng",serif;
      box-shadow:0 0 0 1px rgba(255,230,190,.25) inset,0 6px 24px rgba(168,50,42,.35)}</style></head>
    <body><div class="s">道</div></body></html>`);
  await seal.goto(`file://${html}`);
  await seal.evaluate(() => document.fonts.load('34px "Ma Shan Zheng"', "道"));
  await seal.waitForTimeout(300);
  const ok = await seal.evaluate(() => document.fonts.check('34px "Ma Shan Zheng"', "道"));
  const loaded = await seal.evaluate(() => [...document.fonts].some((f) => f.family.includes("Ma Shan Zheng") && f.status === "loaded"));
  if (!ok || !loaded) throw new Error("Ma Shan Zheng did not load");
  await seal.screenshot({ path: path.join(ROOT, "public/boot-seal.png"), omitBackground: true });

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
  console.log("Wrote public/boot-seal.png and", dirs.length, "splash pictures.");
})();
