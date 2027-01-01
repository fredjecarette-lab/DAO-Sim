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
    "chiyue_autumn": [0.594, 0.32], "chiyue_day1": [0.5, 0.372], "chiyue_festival": [0.49, 0.351], "fengling_court": [0.588, 0.419],
    "fengling_day3": [0.532, 0.367], "fengling_night4": [0.428, 0.372], "fengzhi_autumn": [0.599, 0.313], "fengzhi_court": [0.476, 0.354],
    "huaqing_autumn": [0.552, 0.403], "huaqing_day3": [0.614, 0.303], "huaqing_day4": [0.471, 0.37], "huaqing_night3": [0.586, 0.304],
    "huaqing_spring": [0.612, 0.286], "huaqing_summer": [0.551, 0.378], "lengshuang_court": [0.559, 0.39], "lengshuang_day4": [0.593, 0.32],
    "lengshuang_night4": [0.558, 0.33], "lengshuang_summer": [0.453, 0.351], "chilian_court": [0.551, 0.37],
    "yunxi_day3": [0.553, 0.315], "yunxi_spring": [0.525, 0.352],
    "yemo_autumn": [0.547, 0.449], "yemo_day3": [0.559, 0.376], "yemo_day4": [0.531, 0.382], "yemo_festival": [0.523, 0.379],
    "yemo_night3": [0.567, 0.355], "yemo_spring": [0.544, 0.368], "yemo_summer": [0.541, 0.456], "yemo_winter": [0.542, 0.371],
    "xuanji_autumn": [0.551, 0.356], "xuanji_day3": [0.586, 0.335], "xuanji_day4": [0.603, 0.356], "xuanji_festival": [0.491, 0.406],
    "xuanji_night3": [0.611, 0.278], "xuanji_night4": [0.541, 0.391],
}

# Boxes to clear (x0, y0, x1, y1 in the original): a lock of hair cut off straight, sparks, a waist cut lower on one side.
CLEAR: dict[str, list[tuple[int, int, int, int]]] = {
    "fengling_night1": [(380, 1546, 640, 1960), (60, 860, 180, 1020)],
    "fengling_night1_beaten": [(0, 850, 305, 1110), (1380, 1500, 1536, 1545)],
    "fengling_night2": [(320, 1551, 1536, 2048)],
    "chiyue_night1_beaten": [(950, 1553, 1110, 1775)],
    "huaqing_court": [(0, 1556, 300, 2048), (300, 1560, 324, 1650)],
    "huaqing_summer": [(300, 1700, 372, 1960)],
    "huaqing_winter": [(500, 1553, 660, 1900)],
    "xuanji_night4": [(0, 1557, 1536, 2048)],
}
# The same along a hem: the corners of what goes.
BELOW: dict[str, list[tuple[int, int]]] = {
    "huaqing_winter": [(890, 1622), (960, 1630), (1024, 1658), (1109, 1674), (1200, 1695), (1300, 1738), (1400, 1752), (1400, 2000), (890, 2000)],
}
# Grey showing between two things she holds: a point in it.
HOLE: dict[str, list[tuple[int, int]]] = {"chiyue_night4": [(650, 1535), (890, 1535)]}
# Something she holds below the table's edge that the model passed by.
LOW = {"xinglan_summer"}
# Shaded fur, hair or gauze that came back as flat background grey inside her.
# Where its grain is taken from is found close by, or told: so far across, so far down.
MEND: dict[str, tuple[int, int] | None] = {
    "yunxi_spring": None, "yunxi_night3": None, "yunxi_festival": None, "lengshuang_festival": None, "lengshuang_night1_pleased": None, "xinglan_day3": None,
    "lengshuang_autumn": (-450, 10),
}
# A pale rim painted round something in the air: the box, and how many pixels of it go.
RIMS: dict[str, tuple[int, int, int, int, int]] = {"xuanji_autumn": (1040, 630, 1320, 900, 9)}
# A sleeve cut off straight above another's end: from where it fades out, and to where.
FADE: dict[str, tuple[int, int]] = {"huaqing_court": (1740, 1850), "huaqing_summer": (1760, 1880)}


# Boxes where the grey itself says what is hers: a loop of beads and its tassel, rings.
KEYED: dict[str, list[tuple[int, int, int, int]]] = {
    "xuanji_day1": [(1080, 1600, 1300, 2048)],
    "fengling_day1": [(900, 1960, 1130, 2048)],
}
# The table's edge where her width does not show it (a fraction of the original's height).
EDGE: dict[str, float] = {"yunxi_day2": 0.74, "lengshuang_court": 0.729}
# Her own clothes are this grey: what Gemini's cut left of them stays.
GREY_CLOTHES = ("lengshuang_", "xinglan_day3", "yunxi_")
# Mirrored: she sits at the left of the screen, and what is worth seeing would lie beyond it.
FLIP = {"chilian_day2", "chilian_night2", "chiyue_day1", "chiyue_night2", "fengling_day2", "lengshuang_night1", "xinglan_night2",
        "chiyue_summer", "huaqing_court", "lengshuang_autumn", "xinglan_summer", "xuanji_day3"}


def base_of(name: str) -> str:
    return name.rsplit("_", 1)[0] if name.endswith(("_pleased", "_beaten")) else ""


def on_grey(name: str) -> np.ndarray:
    im = Image.open(f"{OUT}/{name}.webp").convert("RGBA")
    page = Image.new("RGBA", im.size, (128, 128, 128, 255))
    return cv2.cvtColor(np.array(Image.alpha_composite(page, im).convert("RGB")), cv2.COLOR_RGB2GRAY)


def laid_over(name: str, base_edge: float) -> list[float]:
    """Where the base's table edge lies in her, her height against the base's, and where her left side begins in it."""
    a, b = on_grey(name), on_grey(base_of(name))
    sift = cv2.SIFT_create(6000)
    (ka, da), (kb, db) = sift.detectAndCompute(a, None), sift.detectAndCompute(b, None)
    pairs = [m for m, n in cv2.BFMatcher().knnMatch(da, db, k=2) if m.distance < 0.72 * n.distance]
    m, good = cv2.estimateAffinePartial2D(np.float32([ka[p.queryIdx].pt for p in pairs]), np.float32([kb[p.trainIdx].pt for p in pairs]), ransacReprojThreshold=8)
    size = float(np.hypot(m[0, 0], m[1, 0]))
    edge = (base_edge * b.shape[0] - float(m[1, 2])) / size / a.shape[0]
    left = float(m[0, 1] * edge * a.shape[0] + m[0, 2])
    print("   laid over", base_of(name), "size", round(size, 3), "turn", round(float(np.degrees(np.arctan2(m[1, 0], m[0, 0]))), 2), "points", int(good.sum()), "of", len(pairs))
    return [round(min(edge, 1), 4), round(size * a.shape[0] / b.shape[0], 4), round(left / b.shape[1], 4)]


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
    if name in BELOW:
        gone = cv2.fillPoly(np.zeros(a.shape, np.uint8), [np.array(BELOW[name], np.int32)], 1)
        a *= 1 - cv2.GaussianBlur(gone.astype(np.float32), (0, 0), 1.2)


def mend(c: np.ndarray, a: np.ndarray, grey: np.ndarray, like: tuple[int, int] | None) -> np.ndarray:
    """Shaded fur or silk that went out with the background lies flat grey inside her: its colour comes back from its edges, its grain from the cloth beside it."""
    flat = ((np.abs(c - grey).max(-1) <= 4) & (a > 0.5)).astype(np.uint8)
    n, lab, stats, _ = cv2.connectedComponentsWithStats(flat)
    flat = np.isin(lab, [i for i in range(1, n) if stats[i, 4] > 60]).astype(np.uint8)
    hole = cv2.dilate(flat, np.ones((5, 5), np.uint8))
    # The page beyond her must not run in with it.
    near = np.where((a > 0.5)[..., None], c, 0).astype(np.float32)
    solid = ((a > 0.5) & (hole == 0)).astype(np.float32)
    blur = lambda x, r: cv2.GaussianBlur(x, (0, 0), r)
    soft = np.zeros_like(c)
    left = np.ones(a.shape, bool)
    for r in (3, 6, 12, 24, 48):
        w = blur(solid, r)
        here = left & (w > 0.12)
        soft[here] = (blur(near * solid[..., None], r) / np.maximum(w, 1e-4)[..., None])[here]
        left &= ~here
    soft[left] = (near * solid[..., None]).sum((0, 1)) / solid.sum()
    soft = blur(soft, 2)
    grain = (c - blur(near * solid[..., None], 7) / np.maximum(blur(solid, 7), 1e-4)[..., None]) * solid[..., None]
    # Strands, and never a jewel or a seam.
    bold = blur((np.abs(grain).max(-1) > 42).astype(np.float32), 3) > 0.12
    grain = np.where(bold[..., None], 0, grain)
    out = c.copy()
    n, lab, stats, _ = cv2.connectedComponentsWithStats(hole)
    for i in range(1, n):
        x, y, w, h = (int(v) for v in stats[i, :4])
        on = lab[y : y + h, x : x + w] == i
        best, at = -1.0, (0, 0)
        big = like and stats[i, 4] > 3000
        for dy in [like[1]] if big else range(-120, 121, 12):
            for dx in [like[0]] if big else range(-120, 121, 12):
                if 0 <= y + dy and y + dy + h <= a.shape[0] and 0 <= x + dx and x + dx + w <= a.shape[1]:
                    there = (solid * ~bold)[y + dy : y + dy + h, x + dx : x + dx + w][on].mean() - np.hypot(dx, dy) / 1500
                    if there > best:
                        best, at = there, (dx, dy)
        dx, dy = at
        out[y : y + h, x : x + w][on] = (soft[y : y + h, x : x + w] + 0.8 * grain[y + dy : y + dy + h, x + dx : x + dx + w])[on]
    return np.clip(out, 0, 255)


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
        for x0, y0, x1, y1 in KEYED.get(name) or KEYED.get(base_of(name), []):
            far = np.abs(c[y0:y1, x0:x1] - grey).max(-1)
            a[y0:y1, x0:x1] = np.clip((far - 8) / 30, 0, 1)
        n, lab, stats, _ = cv2.connectedComponentsWithStats((a > 0.3).astype(np.uint8), 8)
        big = stats[1:, cv2.CC_STAT_AREA].max()
        keep = np.isin(lab, [i for i in range(1, n) if stats[i, cv2.CC_STAT_AREA] > big * 0.001]).astype(np.uint8)
        a *= cv2.dilate(keep, np.ones((7, 7)))
        far = np.abs(c - grey).max(-1)
        # A tassel on its beads, a tossed coin: nothing of the grey, and the model passed it by.
        lost = ((far > 30) & (a < 0.2)).astype(np.uint8)
        if name not in LOW:
            lost[int(a.shape[0] * 0.73) :] = 0
        n, lab, stats, _ = cv2.connectedComponentsWithStats(cv2.dilate(lost, np.ones((9, 9))), 8)
        deep = cv2.distanceTransform(lost, cv2.DIST_L2, 3)
        for i in range(1, n):
            x, y, w, h = stats[i, :4]
            on = lab[y : y + h, x : x + w] == i
            if (on & (lost[y : y + h, x : x + w] > 0)).sum() > 250 and deep[y : y + h, x : x + w][on].max() > 3.5:
                print("   brought back at", (int(x), int(y), int(w), int(h)))
                part = a[y : y + h, x : x + w]
                part[on] = np.maximum(part, np.clip((far[y : y + h, x : x + w] - 8) / 30, 0, 1))[on]
        # The page itself, where the model took it for hers.
        if not name.startswith(GREY_CLOTHES):
            n, lab, stats, _ = cv2.connectedComponentsWithStats((far < 5).astype(np.uint8), connectivity=4)
            page = np.isin(lab, [i for i in range(1, n) if stats[i, 4] >= 500])
            a[cv2.dilate(page.astype(np.uint8), np.ones((3, 3))) > 0] = 0
        for hx, hy in HOLE.get(name, []):
            flat = (far < 20).astype(np.uint8)
            assert flat[hy, hx], f"{name}: no grey at {hx}, {hy}"
            _, lab = cv2.connectedComponents(flat, connectivity=4)
            a[cv2.dilate((lab == lab[hy, hx]).astype(np.uint8), np.ones((5, 5))) > 0] = 0
        tidy(a, name)
        if name in RIMS:
            x0, y0, x1, y1, rim = RIMS[name]
            part = a[y0:y1, x0:x1]
            part *= np.clip(cv2.distanceTransform((part > 0.5).astype(np.uint8), cv2.DIST_L2, 5) - rim, 0, 1)
        # What was cut off in a straight line at the foot fades into the wood.
        foot = int(np.where((a > 0.5).any(1))[0].max())
        if name in FADE or (a[foot - 4] > 0.5).sum() > 50:
            y0, y1 = FADE.get(name, (foot - 120, foot - 2))
            a[y0:] *= np.clip((y1 - np.arange(y0, a.shape[0])) / (y1 - y0), 0, 1)[:, None] ** 0.8
        if name in MEND:
            c = mend(c, a, grey, MEND[name])
        rgb = np.clip((c - grey * (1 - a[..., None])) / np.maximum(a[..., None], 0.08), 0, 255)
        edge = round(EDGE[name] * a.shape[0]) if name in EDGE else edge_of(a)
        ys, xs = np.where(a > 0.02)
        x0, x1, y0, y1 = xs.min(), xs.max() + 1, ys.min(), ys.max() + 1
        H, W = a.shape
        face = FACES.get(name) or FACES.get(base_of(name))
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
            known = info if base_of(name) in info else json.load(open(INFO))
            e, tall, left = laid_over(name, known[base_of(name)][1])
            info[name] = [info[name][0], e, *info[name][2:4], tall, left]
        print(name, (int(w), int(h)), "edge", round(edge / H, 3), "face", face and [round(float(v), 3) for v in face], os.path.getsize(f"{OUT}/{name}.webp") // 1024, "KB", flush=True)
    # Several may run at once, each on its own folder.
    with open(INFO, "a+") as f:
        fcntl.flock(f, fcntl.LOCK_EX)
        f.seek(0)
        info = json.loads(f.read() or "{}") | info
        info = {k: v for k, v in info.items() if os.path.exists(f"{OUT}/{k}.webp")}
        f.truncate(0)
        f.write(json.dumps(dict(sorted(info.items())), separators=(",", ":")))


main()
