#!/usr/bin/env python3
"""The realm maidens seated at the game table (components/table/SeatedFigure.tsx), cut from Gemini's flat grey.

She leans on a block of the same grey; what hangs over its edge (a hand, a cuff, a lock of hair) is to hang over the game's
own table. So: the model's mask (BiRefNet, strand by strand), the grey taken out of the half-clear edge, the picture trimmed
to her, and where the table's edge and her face are (src/data/tableFigures.json).

  pip install "rembg[cpu]" "opencv-python-headless<5"
  python3 scripts/table-figures.py <folder with <id>_<day1|day2|night1|night2>.webp> <lbpcascade_animeface.xml> [folder to keep the masks in]

About 15 s a picture. The face finder is https://github.com/nagadomi/lbpcascade_animeface; one it misses goes in FACES.
Look at the result on a dark page. It prints the edge it found: about 0.76 of the original's height.
"""
import glob, json, os, sys
import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove

OUT = "src/art/gemini/tablefigures"
INFO = "src/data/tableFigures.json"
# Centre x and y, as fractions of the original.
FACES: dict[str, list[float]] = {
    "chiyue_day2": [0.496, 0.403], "chiyue_night1": [0.605, 0.305], "chiyue_night2": [0.538, 0.368],
    "fengling_day2": [0.644, 0.347], "huaqing_day2": [0.566, 0.273], "huaqing_night2": [0.448, 0.326],
    "lengshuang_night2": [0.48, 0.252], "xuanji_day1": [0.58, 0.263], "xuanji_day2": [0.43, 0.27],
    "xuanji_night1": [0.53, 0.273], "xuanji_night2": [0.42, 0.315], "yemo_night1": [0.518, 0.315], "yunxi_night1": [0.448, 0.39],
}

# Boxes to clear (x0, y0, x1, y1 in the original): a lock of hair cut off straight, sparks, a waist cut lower on one side.
CLEAR: dict[str, list[tuple[int, int, int, int]]] = {
    "fengling_night1": [(380, 1546, 640, 1960), (60, 860, 180, 1020)],
    "fengling_night2": [(320, 1551, 1536, 2048)],
}

# Boxes where the grey itself says what is hers: a loop of beads and its tassel, rings.
KEYED: dict[str, list[tuple[int, int, int, int]]] = {
    "xuanji_day1": [(1080, 1600, 1300, 2048)],
    "fengling_day1": [(900, 1960, 1130, 2048)],
}
# The table's edge where her width does not show it (a fraction of the original's height).
EDGE: dict[str, float] = {"yunxi_day2": 0.74}
# Mirrored: she sits at the left of the screen, and what is worth seeing would lie beyond it.
FLIP = {"chilian_day2", "chilian_night2", "chiyue_day1", "chiyue_night2", "fengling_day2", "lengshuang_night1", "xinglan_night2"}


def edge_of(a: np.ndarray) -> int:
    """The row where she ends in a straight line: the sharpest drop in her width, near three quarters down."""
    h = a.shape[0]
    wide = (a > 0.5).sum(1).astype(int)
    lo, hi = int(h * 0.7), int(h * 0.82)
    return max(range(lo, hi), key=lambda y: wide[y - 5] - wide[y + 5])


def tidy(a: np.ndarray, name: str) -> None:
    """What was drawn for the table rather than for her: the thin line of its edge, and a base cut at two heights."""
    h, w = a.shape
    e = edge_of(a)
    for x in range(w):
        col = a[e - 24 : e + 25, x] > 0.04
        d = np.flatnonzero(np.diff(np.concatenate([[0], col, [0]]).astype(np.int8)))
        for y0, y1 in zip(d[::2], d[1::2]):
            # A line crosses the column in a few pixels, with nothing of her above or below it.
            if y1 - y0 <= 9 and y0 > 0 and y1 < col.size:
                a[e - 24 + y0 : e - 24 + y1, x] = 0
    for x0, y0, x1, y1 in CLEAR.get(name, []):
        a[y0:y1, x0:x1] = 0


def main() -> None:
    model = None
    finder = cv2.CascadeClassifier(sys.argv[2])
    info = json.load(open(INFO)) if os.path.exists(INFO) else {}
    os.makedirs(OUT, exist_ok=True)
    for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.*"))):
        name = os.path.basename(f).rsplit(".", 1)[0]
        im = Image.open(f).convert("RGB")
        c = np.array(im).astype(np.float32)
        kept = os.path.join(sys.argv[3], name + ".png") if len(sys.argv) > 3 else ""
        if kept and os.path.exists(kept):
            mask = Image.open(kept).convert("L")
        else:
            model = model or new_session("birefnet-general-lite")
            mask = remove(im, session=model, only_mask=True)
            if kept:
                mask.save(kept)
        m = np.array(mask).astype(np.float32) / 255
        grey = np.median(c[m < 0.02], axis=0)
        a = np.clip((m - 0.06) / 0.88, 0, 1)
        for x0, y0, x1, y1 in KEYED.get(name, []):
            far = np.abs(c[y0:y1, x0:x1] - grey).max(-1)
            a[y0:y1, x0:x1] = np.clip((far - 8) / 30, 0, 1)
        n, lab, stats, _ = cv2.connectedComponentsWithStats((a > 0.3).astype(np.uint8), 8)
        big = stats[1:, cv2.CC_STAT_AREA].max()
        keep = np.isin(lab, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > big * 0.001]).astype(np.uint8)
        a *= cv2.dilate(keep, np.ones((7, 7)))
        tidy(a, name)
        rgb = np.clip((c - grey * (1 - a[..., None])) / np.maximum(a[..., None], 0.08), 0, 255)
        edge = round(EDGE[name] * a.shape[0]) if name in EDGE else edge_of(a)
        ys, xs = np.where(a > 0.02)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        H, W = a.shape
        face = FACES.get(name)
        if not face:
            small = cv2.resize(np.array(im), (900, round(900 * H / W)))
            found = finder.detectMultiScale(cv2.equalizeHist(cv2.cvtColor(small, cv2.COLOR_RGB2GRAY)), 1.05, 4, minSize=(90, 90))
            if len(found):
                x, y, fw, fh = max(found, key=lambda r: r[2])
                face = [(x + fw / 2) / 900, (y + fh / 2) / small.shape[0]]
        if name in FLIP:
            a, rgb = a[:, ::-1], rgb[:, ::-1]
            x0, x1 = W - x1, W - x0
            face = face and [1 - face[0], face[1]]
        Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8)[y0:y1, x0:x1]).save(f"{OUT}/{name}.webp", quality=90, alpha_quality=95, method=6)
        w, h = x1 - x0, y1 - y0
        info[name] = [round(v, 4) for v in (w / h, (edge - y0) / h, ((face[0] if face else 0.5) * W - x0) / w, ((face[1] if face else 0.32) * H - y0) / h)]
        print(name, (int(w), int(h)), "edge", round(edge / H, 3), "face", face and [round(float(v), 3) for v in face], os.path.getsize(f"{OUT}/{name}.webp") // 1024, "KB", flush=True)
    json.dump(dict(sorted(info.items())), open(INFO, "w"), separators=(",", ":"))


main()
