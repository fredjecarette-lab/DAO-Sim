"""Paper left in the walk strips (src/art/gemini/walk): the white between a tree's branches, under its crown and in the
grass, which shows against the sky behind (the Spirit Walk, the paper crane's flight). In the near strips everything that
stands above the ground itself has its paper unmixed; in the mid strips only small white pockets close to the sky go (mist and
waterfalls are painted white and stay). python3 scripts/walk-paper.py [out folder: a dry run] ; run once per strip."""
import sys, glob, os
import numpy as np
from PIL import Image
from scipy import ndimage as ND
OUT = sys.argv[1] if len(sys.argv) > 1 else None
SKIP = {"frostveil_steppe_near", "unwritten_edge_mid", "relic_ruins_mid"}  # painted snow, a painted moon disc, painted cliffs

def unmix(rgb, a, where, lo=196., hi=236.):
    """Paper out of the marked pixels: the paler, the clearer; what stays gets its own colour back."""
    m = rgb.min(-1); sat = rgb.max(-1) - m
    t = np.clip((m - lo) / (hi - lo), 0, 1) * np.clip((44 - sat) / 24, 0, 1) * where
    t = t * t * (3 - 2 * t)
    keep = 1 - t
    paper = 244.
    back = np.clip((rgb - paper * t[..., None]) / np.maximum(keep, .2)[..., None], 0, 255)
    return np.where(where[..., None] > 0, back * where[..., None] + rgb * (1 - where[..., None]), rgb), a * keep

done = 0
for f in sorted(glob.glob("src/art/gemini/walk/*_near.webp") + glob.glob("src/art/gemini/walk/*_mid.webp")):
    name = os.path.basename(f)[:-5]
    if name in SKIP: continue
    im = np.asarray(Image.open(f).convert("RGBA")).astype(float)
    rgb, a = im[..., :3], im[..., 3] / 255
    solid = a > .5
    pad = 260
    tile = lambda x: np.pad(x, ((0, 0), (pad, pad)), mode="wrap")
    cut = lambda x: x[:, pad:-pad]
    sky = ND.distance_transform_edt(tile(~(a > .35)) == 0); sky = cut(sky)
    white = (rgb.min(-1) > 222) & (rgb.max(-1) - rgb.min(-1) < 30) & solid
    if name.endswith("near"):
        # The ground: what is left of the shape when nothing narrower than 230 px stands on it.
        t = tile(solid); t = ND.binary_opening(t, np.ones((1, 230))); t = cut(ND.binary_opening(t, np.ones((9, 1))))
        rows = np.arange(a.shape[0])[:, None]
        top = np.where(t.any(0), t.argmax(0), a.shape[0])
        # A crown wide enough to pass for ground is found by the paper under it: ground is never that near to white.
        top = ND.grey_dilation(np.pad(top, 60, mode="wrap"), 61)[60:-60] if name == "ashen_wastes_near" else top
        where = np.clip((top[None] - rows) / 6., 0, 1)
        lab, n = ND.label(white); 
        if n:
            ys = ND.find_objects(lab)
            for i, s in enumerate(ys):
                k = lab[s] == i + 1; area = k.sum()
                if 10 < area < 9000 and sky[s][k].min() < 26 and s[0].stop - s[0].start < 130 and s[0].start < np.median(top) - 6: where[s] = np.maximum(where[s], k)
        where = np.maximum(ND.gaussian_filter(where, .6), where)
        if name == "bamboo_hollows_near": where[372:, np.r_[0:270, 1120:1200]] = 0  # the clouds at the seam are painted
        rgb2, a2 = unmix(rgb, a, where)
    else:
        lab, n = ND.label(white); where = np.zeros_like(a)
        for i, s in enumerate(ND.find_objects(lab)):
            k = lab[s] == i + 1; area = k.sum(); hh = s[0].stop - s[0].start; ww = s[1].stop - s[1].start
            if 8 < area < 600 and hh < 44 and ww < 110 and sky[s][k].min() < 34: where[s] = np.maximum(where[s], k)
        where = ND.binary_dilation(where > 0, iterations=2) * 1.
        rgb2, a2 = unmix(rgb, a, where, 204., 238.)
    ch = np.abs(a2 - a) > .1
    if ch.sum() < 60: continue
    out = np.dstack([rgb2, a2 * 255]).clip(0, 255).round().astype(np.uint8)
    p = f if not OUT else os.path.join(OUT, name + ".webp")
    Image.fromarray(out).save(p, quality=92, method=6, exact=False); done += 1
    print(name, int(ch.sum()), "px cleared")
print(done, "strips")
