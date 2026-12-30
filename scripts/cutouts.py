#!/usr/bin/env python3
"""Cut-outs for the game table (components/table/TableFigure.tsx) that cost a few KB each.

A companion sits across the board as a cut-out of a portrait the game already ships: this script writes only the *mask*
(src/art/cutouts/<file>.webp, 300 px wide, alpha alone), laid over the portrait with CSS, and where the face is
(src/data/cutouts.json), so every portrait is framed alike.

  pip install "rembg[cpu]" "opencv-python-headless<5"
  python3 scripts/cutouts.py <list of pictures, one path per line> <lbpcascade_animeface.xml> [part/of]

The face finder is https://github.com/nagadomi/lbpcascade_animeface. Faces it misses are printed; give those by hand in
FACES below (centre x, centre y, height, as fractions of the picture).
"""
import json, os, sys
import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove

W = 300
# A face the finder misses or mistakes.
FACES: dict[str, list[float]] = {"chilian_spring": [0.505, 0.2, 0.085], "fengling_flirty_alt2": [0.672, 0.29, 0.13]}
OUT = os.environ.get("OUT", "src/art/cutouts")


def solid(m: np.ndarray, face) -> np.ndarray:
    """A crisper mask: faint paper dropped, the figure filled, crumbs away from it dropped, the face always whole.
    `m` is the stronger of two models' masks (one alone lost a chest or a cheek; an oval drawn over the face to mend that
    showed as a pale halo behind the head, Dec 2026)."""
    a = np.clip((m.astype(np.float32) / 255 - 0.3) / 0.4, 0, 1)
    h, w = a.shape
    n, lab, stats, _ = cv2.connectedComponentsWithStats((a > 0.35).astype(np.uint8), 8)
    if n > 1:
        big = stats[1:, cv2.CC_STAT_AREA].max()
        keep = np.isin(lab, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > big * 0.04])
        a *= cv2.GaussianBlur(cv2.dilate(keep.astype(np.uint8), np.ones((5, 5))).astype(np.float32), (0, 0), 1.5)
    if face:
        el = np.zeros((h, w), np.float32)
        cv2.ellipse(el, (int(face[0] * w), int(face[1] * h)), (int(face[2] * h * 0.27), int(face[2] * h * 0.36)), 0, 0, 360, 1, -1)
        a = np.maximum(a, cv2.GaussianBlur(el, (0, 0), 1.5))
    # Small holes inside the figure (a pale throat read as paper) are filled; big ones (an arm's loop) stay.
    n, lab, stats, _ = cv2.connectedComponentsWithStats((a < 0.6).astype(np.uint8), 4)
    for i in range(1, n):
        x, y, bw, bh, area = stats[i]
        if x > 0 and y > 0 and x + bw < w and y + bh < h and area < w * h * 0.006:
            a[lab == i] = 1
    return (a * 255).astype(np.uint8)


def trim_paper(a: np.ndarray, picture: np.ndarray, face) -> np.ndarray:
    """The oval that keeps a face whole reaches past the cheek: white paper joined to the outside is dropped from it again.
    Look at white fur beside a face afterwards (it can be taken for paper)."""
    if not face:
        return a
    H, W = picture.shape[:2]
    big = cv2.resize(a, (W, H), interpolation=cv2.INTER_LINEAR).astype(np.float32) / 255
    lo, hi = picture.min(-1).astype(int), picture.max(-1).astype(int)
    paper = ((lo > 222) & (hi - lo < 26)).astype(np.uint8)
    _, lab = cv2.connectedComponents(paper, connectivity=4)
    outside = np.setdiff1d(np.unique(lab[(big < 0.25) & (paper > 0)]), [0])
    yy, xx = np.mgrid[0:H, 0:W]
    r = ((xx - face[0] * W) / (face[2] * H * 0.42 + 14)) ** 2 + ((yy - face[1] * H) / (face[2] * H * 0.52 + 14)) ** 2
    cut = (np.isin(lab, outside) & (r < 1) & (r > 0.25) & (big > 0.1)).astype(np.uint8)
    cut = cv2.morphologyEx(cut, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    if cut.sum() < 0.004 * (face[2] * H) ** 2:
        return a
    near = cv2.dilate(cut, np.ones((45, 45), np.uint8)) > 0
    big *= 1 - cv2.GaussianBlur((cv2.dilate(cut, np.ones((5, 5), np.uint8)) * (lo > 190)).astype(np.float32), (0, 0), 1)
    big[near & (big < 0.55) & (lo > 150)] = 0
    return (cv2.resize(big, (a.shape[1], a.shape[0]), interpolation=cv2.INTER_AREA) * 255).astype(np.uint8)


def main() -> None:
    files = [f for f in open(sys.argv[1]).read().split("\n") if f]
    part, of = (int(x) for x in (sys.argv[3] if len(sys.argv) > 3 else "0/1").split("/"))
    finder = cv2.CascadeClassifier(sys.argv[2])
    gens = [new_session("isnet-general-use"), new_session("isnet-anime")]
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
        m = np.max([np.array(remove(small, session=g, only_mask=True).resize((W, round(W * h / w)), Image.LANCZOS)) for g in gens], axis=0)
        a = trim_paper(solid(m, face), np.array(small), face)
        mid = float(((m > 60) & (m < 200)).sum() / max(1, (m > 60).sum()))
        img = Image.new("RGBA", (a.shape[1], a.shape[0]), (0, 0, 0, 0))
        img.putalpha(Image.fromarray(a))
        img.save(f"{OUT}/{name}.webp", quality=1, alpha_quality=50, method=6)
        out[name] = {"face": face, "mid": round(mid, 2), "cover": round(float((a > 128).mean()), 2), "f": f, "ratio": round(h / w, 3)}
        print(name, face, round(mid, 2), out[name]["cover"], flush=True)
    json.dump(out, open(f"/tmp/cutouts-{part}.json", "w"))


main()
