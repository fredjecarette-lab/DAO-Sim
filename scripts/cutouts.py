#!/usr/bin/env python3
"""Cut-outs for the game table (components/table/TableFigure.tsx) that cost a few KB each.

A companion sits across the board as a cut-out of a portrait the game already ships: this script writes only the *mask*
(src/art/cutouts/<file>.webp, 480 px wide, alpha alone), laid over the portrait with CSS, and where the face is
(src/data/cutouts.json), so every portrait is framed alike.

  pip install "rembg[cpu]" "opencv-python-headless<5"
  python3 scripts/cutouts.py <list of pictures, one path per line> <lbpcascade_animeface.xml> [part/of]

The face finder is https://github.com/nagadomi/lbpcascade_animeface. Faces it misses are printed; give those by hand in
FACES below (centre x, centre y, height, as fractions of the picture).

Look at the result on a dark page. Seven were mended by hand from the older masks, where the model dropped a crown, a balcony
or a lantern: lengshuang_court, xinglan_flirty_alt2, fengzhi_festival, huaqing_festival, yemo_bashful, yemo_flirty_alt2,
chiyue_sovereign_alt5 (it kept the painted moon behind her). Cut those again only with that in mind.
"""
import json, os, sys
import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove

W = 480
# A face the finder misses or mistakes.
FACES: dict[str, list[float]] = {"chilian_spring": [0.505, 0.2, 0.085], "fengling_flirty_alt2": [0.672, 0.29, 0.13]}
OUT = os.environ.get("OUT", "src/art/cutouts")


def clean(m: np.ndarray) -> np.ndarray:
    """The model's mask, a touch tighter (an edge half paper shows as a pale line on the dark table), crumbs away from the
    figure dropped. Holes are never filled: they are the paper between locks of hair and under an arm, and showed as
    white bits (Dec 2026)."""
    a = np.clip((m.astype(np.float32) / 255 - 0.22) / 0.7, 0, 1)
    n, lab, stats, _ = cv2.connectedComponentsWithStats((a > 0.35).astype(np.uint8), 8)
    if n > 1:
        big = stats[1:, cv2.CC_STAT_AREA].max()
        keep = np.isin(lab, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > big * 0.02])
        a *= cv2.GaussianBlur(cv2.dilate(keep.astype(np.uint8), np.ones((5, 5))).astype(np.float32), (0, 0), 1.5)
    return (a * 255).astype(np.uint8)


def main() -> None:
    files = [f for f in open(sys.argv[1]).read().split("\n") if f]
    part, of = (int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else "0/1").split("/"))
    finder = cv2.CascadeClassifier(sys.argv[2])
    # BiRefNet follows single strands of hair (isnet left the paper between them). About 7 s a picture, 11 GB of memory: run it alone.
    model = new_session("birefnet-general-lite")
    os.makedirs(OUT, exist_ok=True)
    out = {}
    for f in files[part::of]:
        im = Image.open(f).convert("RGB")
        w, h = 900, round(900 * im.height / im.width)
        small = im.resize((w, h), Image.LANCZOS)
        name = os.path.basename(f).rsplit(".", 1)[0]
        grey = cv2.equalizeHist(cv2.cvtColor(np.array(small), cv2.COLOR_RGB2GRAY))
        found = [r for r in finder.detectMultiScale(grey, 1.05, 4, minSize=(48, 48)) if r[1] + r[3] / 2 < h * 0.62]
        face = FACES.get(name)
        if not face and len(found):
            x, y, fw, fh = max(found, key=lambda r: r[2])
            face = [round((x + fw / 2) / w, 3), round((y + fh / 2) / h, 3), round(fh / h, 3)]
        m = np.array(remove(small, session=model, only_mask=True).resize((W, round(W * h / w)), Image.LANCZOS))
        a = clean(m)
        mid = float(((m > 60) & (m < 200)).sum() / max(1, (m > 60).sum()))
        img = Image.new("RGBA", (a.shape[1], a.shape[0]), (0, 0, 0, 0))
        img.putalpha(Image.fromarray(a))
        img.save(f"{OUT}/{name}.webp", quality=1, alpha_quality=70, method=6)
        out[name] = {"face": face, "mid": round(mid, 2), "cover": round(float((a > 128).mean()), 2), "f": f, "ratio": round(h / w, 3)}
        print(name, face, round(mid, 2), out[name]["cover"], flush=True)
    json.dump(out, open(f"/tmp/cutouts-{part}.json", "w"))


main()
