# Finds paintings that were saved small and stretched up (soft on the phone, owner Dec 2026: "the image was blurry")
# and writes src/data/softArt.ts. artFor treats a listed picture as not painted, so its place falls back to the next
# picture (a walk moment's shared boudoir painting) and the art briefs list it as missing until Gemini redraws it.
# A picture's true size: the largest shrink that loses almost nothing (under 0.6 grey levels on average).
#   python3 scripts/soft-art.py            (walk paintings)
#   python3 scripts/soft-art.py talks ...  (other categories too)
import glob, os, sys
import numpy as np
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), "..", "src", "art", "gemini")
CATS = sys.argv[1:] or ["walkintimate"]
MIN_SIDE = 600
# Share of the picture's detail in its finest half of frequencies, measured at 1300 px or less. An upscale that was
# sharpened afterwards passes the shrink test above but has almost none (soft ones under 0.001, sharp ones 0.005
# and up, walk paintings Dec 2026).
MIN_FINE = 0.002


def fine_detail(path):
    im = Image.open(path).convert("L")
    if im.width > 1300:
        im = im.resize((im.width // 2, im.height // 2), Image.LANCZOS)
    a = np.asarray(im, dtype=np.float32)
    h, w = a.shape
    f = np.abs(np.fft.fftshift(np.fft.fft2(a - a.mean()))) ** 2
    yy, xx = np.ogrid[:h, :w]
    r = np.sqrt(((yy - h // 2) / (h / 2)) ** 2 + ((xx - w // 2) / (w / 2)) ** 2)
    return float(f[r > 0.5].sum() / f.sum())

def true_side(path):
    im = Image.open(path).convert("L")
    w, h = im.size
    a = np.asarray(im, dtype=np.float32)
    best = 1.0
    for f in (1.5, 2, 2.5, 3, 4, 5, 6):
        s = im.resize((int(w / f), int(h / f)), Image.LANCZOS).resize((w, h), Image.BICUBIC)
        if np.abs(a - np.asarray(s, dtype=np.float32)).mean() < 0.6:
            best = f
    return int(min(w, h) / best)

out_path = os.path.join(os.path.dirname(__file__), "..", "src", "data", "softArt.ts")
keep = set()
if os.path.exists(out_path):
    for line in open(out_path):
        line = line.strip()
        if line.startswith('"') and not any(line.startswith(f'"{c}/') for c in CATS):
            keep.add(line.strip('",'))
soft = set(keep)
for cat in CATS:
    for p in sorted(glob.glob(os.path.join(ROOT, cat, "*.webp"))):
        if true_side(p) < MIN_SIDE or fine_detail(p) < MIN_FINE:
            soft.add(f"{cat}/{os.path.splitext(os.path.basename(p))[0]}")
lines = "\n".join(f'  "{k}",' for k in sorted(soft))
open(out_path, "w").write(
    "// Written by scripts/soft-art.py: paintings saved small and stretched up, shown as not painted until redrawn\n"
    "// (artFor). Re-run after a redraw lands.\n"
    f"export const SOFT_ART: ReadonlySet<string> = new Set([\n{lines}\n]);\n"
)
print(f"{len(soft)} soft pictures -> src/data/softArt.ts")
