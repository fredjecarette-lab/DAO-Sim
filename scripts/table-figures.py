#!/usr/bin/env python3
"""The realm maidens seated at the game table (components/table/SeatedFigure.tsx), cut from Gemini's flat grey.

She leans on a block of the same grey; what hangs over its edge (a hand, a cuff, a lock of hair) is to hang over the game's
own table. So: the model's mask (BiRefNet, strand by strand), the grey taken out of the half-clear edge, the picture trimmed
to her, and where the table's edge and her face are (src/data/tableFigures.json).

  pip install "rembg[cpu]" "opencv-python-headless<5"
  python3 scripts/table-figures.py <folder with <id>_<seat>.webp, the seats in src/data/tableSeats.ts> <lbpcascade_animeface.xml> [folder to keep the masks in]

About 15 s a picture. The face finder is https://github.com/nagadomi/lbpcascade_animeface; one it misses goes in FACES.
`_pleased` and `_beaten` (how she takes a game's end) are laid over the picture they were painted from, which must be cut already:
its features say how large and how far across. Look at the result on a dark page. It prints the edge it found: about 0.76 of the original's height.
"""
import fcntl, glob, json, os, sys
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
    "chiyue_night1_beaten": [(880, 1553, 1110, 1800)],
    "huaqing_court": [(0, 1556, 300, 2048), (300, 1560, 324, 1650)],
    "huaqing_winter": [(500, 1553, 660, 1900), (930, 1632, 1040, 1900)],
    "xuanji_night4": [(0, 1557, 1536, 2048)],
}
# Grey showing between two things she holds: a point in it.
HOLE: dict[str, list[tuple[int, int]]] = {"chiyue_night4": [(650, 1535), (890, 1535)]}
# A sleeve cut off straight above the foot of the picture: from where it fades out, and to where.
FADE: dict[str, tuple[int, int]] = {"huaqing_court": (1740, 1850)}
# Something small in the air that is hers: a tossed coin, a petal.
SMALL = {"fengling_day3", "chiyue_spring2", "xinglan_spring"}

# Boxes where the grey itself says what is hers: a loop of beads and its tassel, rings.
KEYED: dict[str, list[tuple[int, int, int, int]]] = {
    "xuanji_day1": [(1080, 1600, 1300, 2048)],
    "fengling_day1": [(900, 1960, 1130, 2048)],
}
# The table's edge where her width does not show it (a fraction of the original's height).
EDGE: dict[str, float] = {"yunxi_day2": 0.74}
# How she takes a game's end, where the two pictures have too little in common: height and left side against the base.
LAID: dict[str, list[float]] = {}
# Mirrored: she sits at the left of the screen, and what is worth seeing would lie beyond it.
FLIP = {"chilian_day2", "chilian_night2", "chiyue_day1", "chiyue_night2", "fengling_day2", "lengshuang_night1", "xinglan_night2"}


def base_of(name: str) -> str:
    return name.rsplit("_", 1)[0] if name.endswith(("_pleased", "_beaten")) else ""


def on_grey(name: str) -> np.ndarray:
    im = Image.open(f"{OUT}/{name}.webp").convert("RGBA")
    page = Image.new("RGBA", im.size, (128, 128, 128, 255))
    return cv2.cvtColor(np.array(Image.alpha_composite(page, im).convert("RGB")), cv2.COLOR_RGB2GRAY)


def laid_over(name: str, edge: float) -> list[float]:
    """Her height against the base picture's, and where her left side begins in it, from what the two have in common."""
    if name in LAID:
        return LAID[name]
    a, b = on_grey(name), on_grey(base_of(name))
    sift = cv2.SIFT_create(6000)
    (ka, da), (kb, db) = sift.detectAndCompute(a, None), sift.detectAndCompute(b, None)
    pairs = [m for m, n in cv2.BFMatcher().knnMatch(da, db, k=2) if m.distance < 0.72 * n.distance]
    m, good = cv2.estimateAffinePartial2D(np.float32([ka[p.queryIdx].pt for p in pairs]), np.float32([kb[p.trainIdx].pt for p in pairs]), ransacReprojThreshold=8)
    size = float(np.hypot(m[0, 0], m[1, 0]))
    left = float(m[0, 1] * edge * a.shape[0] + m[0, 2])
    print("   laid over", base_of(name), "size", round(size, 3), "turn", round(float(np.degrees(np.arctan2(m[1, 0], m[0, 0]))), 2), "points", int(good.sum()), "of", len(pairs))
    return [round(size * a.shape[0] / b.shape[0], 4), round(left / b.shape[1], 4)]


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
    info = {}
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
        keep = np.isin(lab, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > big * (0.0002 if name in SMALL else 0.001)]).astype(np.uint8)
        a *= cv2.dilate(keep, np.ones((7, 7)))
        for hx, hy in HOLE.get(name, []):
            flat = (np.abs(c - grey).max(-1) < 7).astype(np.uint8)
            _, lab = cv2.connectedComponents(flat, connectivity=4)
            a[cv2.dilate((lab == lab[hy, hx]).astype(np.uint8), np.ones((5, 5))) > 0] = 0
        tidy(a, name)
        # What runs out of the picture at its foot fades into the wood.
        y0, y1 = FADE.get(name, (a.shape[0] - 110, a.shape[0] - 4))
        a[y0:] *= np.clip((y1 - np.arange(y0, a.shape[0])) / (y1 - y0), 0, 1)[:, None] ** 0.8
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
            else:
                print("   no face found:", name)
        if name in FLIP or base_of(name) in FLIP:
            a, rgb = a[:, ::-1], rgb[:, ::-1]
            x0, x1 = W - x1, W - x0
            face = face and [1 - face[0], face[1]]
        Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8)[y0:y1, x0:x1]).save(f"{OUT}/{name}.webp", quality=90, alpha_quality=95, method=6)
        w, h = x1 - x0, y1 - y0
        info[name] = [round(v, 4) for v in (w / h, (edge - y0) / h, ((face[0] if face else 0.5) * W - x0) / w, ((face[1] if face else 0.32) * H - y0) / h)]
        if base_of(name):
            info[name] += laid_over(name, info[name][1])
        print(name, (int(w), int(h)), "edge", round(edge / H, 3), "face", face and [round(float(v), 3) for v in face], os.path.getsize(f"{OUT}/{name}.webp") // 1024, "KB", flush=True)
    # Several may run at once, each on its own folder.
    with open(INFO, "a+") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0)
        info = json.loads(f.read() or "{}") | info
        f.truncate(0)
        f.write(json.dumps(dict(sorted(info.items())), separators=(",", ":")))


main()
