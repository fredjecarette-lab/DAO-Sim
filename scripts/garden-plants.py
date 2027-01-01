"""The Herb Terraces' plants, in the gathering scenes' own ink and wash: every crop as a sprout, a young plant in bud and the
ripe plant, made from the painted herbs of `props/gather` (and, where the crop was painted whole, its own picture), the flowers
put in the crop's colours. A painting of its own always wins: `src/art/gemini/props/farm/<crop>_<1|2|3>.webp`.
  python3 scripts/garden-plants.py [crops]     writes src/art/garden/<crop>_<1|2|3>.webp"""
import colorsys, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as ND

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
GATHER, CROP, OUT = (os.path.join(ROOT, p) for p in ('src/art/gemini/props/gather', 'src/art/gemini/items/crop', 'src/art/garden'))
H = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
GREEN = ('#1e3324', '#4c7350', '#a9c49a')
# crop: (picture, its flowers: a hue range in degrees or "white", the crop's own dark, mid and light, its leaves' tone or None, ripe height 0..1)
PLANTS = {
    'grass': ('dew_grass', 'all', ('#16483a', '#4fb58e', '#e6fff2'), None, .8),
    'lotus': ('snow_lotus', 'white', ('#4f8f78', '#bfe8d4', '#fbfffa'), None, .86),
    'orchid': ('blank_blossom', 'white', ('#4a0d1a', '#c03048', '#ffb9bd'), None, .9),
    'ginseng': ('spirit_ginseng', (330, 20), ('#6e4410', '#dca63c', '#fff0b4'), None, .9),
    'dewflower': ('moonflower', 'white', ('#5f74a8', '#c8d8f6', '#ffffff'), None, .9),
    'flameberry': ('dao_fruit', (22, 62), ('#5c0e08', '#dc3a20', '#ffc27a'), None, .88),
    'goldmillet': ('@goldmillet', None, None, None, .84),
    'frostplum': ('dao_fruit', (22, 62), ('#3f6690', '#a9cfe8', '#f6fdff'), ('#22343c', '#587884', '#b9d2d4'), .88),
    'ashpepper': ('ghost_lantern', (25, 65), ('#3c0c08', '#b8321c', '#ff9a5c'), ('#1f1d1c', '#56504a', '#a79c8c'), .92),
    'wyrmfruit': ('flame_lily', (335, 55), ('#5a0a2c', '#d02c62', '#ffb0a0'), None, .96),
    'nightlotus': ('frost_lotus', 'top', ('#2a1450', '#7a46b4', '#e6ccff'), ('#15161f', '#3b3f58', '#8a8fb0'), .88),
    'thundershoot': ('@thundershoot', None, None, None, 1.0),
    'cloudrice': ('@cloudrice', None, None, None, .94),
    'chrysanthemum': ('@chrysanthemum', None, None, None, .98),
    'pantao': ('dao_fruit', (22, 62), ('#a04a48', '#f4a79c', '#fff1de'), None, .9),
    'chaoslotus': ('heaven_dew_lily', 'white', ('#0a4a3c', '#2fa884', '#c4ffe2'), ('#12302c', '#2c6a5c', '#8fc8b0'), .9),
}

def load(name):
    im = Image.open(f'{CROP}/{name[1:]}.webp' if name[0] == '@' else f'{GATHER}/{name}.webp').convert('RGBA')
    a = np.asarray(im).astype(float)
    # Off with the drawn ground line, and the loose specks: what is the plant hangs together.
    al = a[..., 3]
    if name[0] != '@':
        # the line runs out past the roots: near the foot, keep to the breadth the plant has just above it
        ys = np.where((al > 40).any(1))[0]; foot = ys[-1]
        rows = (al > 40).sum(1); lines = [y for y in range(foot - 60, foot + 1) if rows[y] > rows[y - 24] * 1.3 and rows[y] > 700]
        if lines:
            body = np.where((al[lines[0] - 24:lines[0] - 8] > 40).any(0))[0]; al[lines[0] - 6:, :body[0]] = 0; al[lines[0] - 6:, body[-1]:] = 0; al[lines[0] - 1:] = 0
    lab, n = ND.label(al > 30, np.ones((3, 3)))
    if n > 1:
        size = ND.sum(np.ones_like(lab), lab, range(1, n + 1)); al[~np.isin(lab, [i + 1 for i, s in enumerate(size) if s > size.max() * .012]) & (al > 0)] = 0
    im = Image.fromarray(a.clip(0, 255).astype(np.uint8), 'RGBA')
    return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 24)).getbbox())

def planted(im, seed, spread=None):
    """set in the bed: the painted tussock goes under, and freshly turned earth is heaped round the stems, loose at its edge"""
    a = np.asarray(im).copy(); h, w = a.shape[:2]; al = a[..., 3] > 60; rg = np.random.default_rng(seed)
    # where it stands: the middle of what lies in its lowest tenth, and how wide the foot is a little above
    foot = np.where(al[int(h * .90):].any(0))[0]; stem = np.where(al[int(h * .80):int(h * .84)].any(0))[0]; cx = (foot.min() + foot.max()) / 2; fw = foot.max() - foot.min()
    W = min(w * 1.0, max(w * .34, fw * (spread or .92))); top = h * .875; mh = max(W * .20, h * .10); base = top + mh * .86; H2 = int(base + mh * .5) + 2; o = np.zeros((H2, w, 4)); o[:min(h, H2)] = a[:H2]; y, x = np.mgrid[:H2, :w].astype(float); u = (x - cx) / (W / 2)
    n = ND.gaussian_filter1d(rg.normal(0, 1, w), 5); n /= n.std(); m = ND.gaussian_filter1d(rg.normal(0, 1, w), 11); m /= m.std()
    crest = base - mh * np.sqrt(np.clip(1 - np.abs(u) ** 2.2, 0, 1)) + n[None] * h * .007; under = base + mh * .34 * np.sqrt(np.clip(1 - u ** 2, 0, 1)) + m[None] * h * .006
    inside = np.clip(y - crest + .5, 0, 1) * np.clip(under - y + .5, 0, 1) * (np.abs(u) < 1)
    o[..., 3] *= np.clip(crest + mh * .35 - y, 0, 1) * np.where(np.abs(u) < 1, 1, np.clip(base - mh * .55 - y, 0, 1))
    soil = Image.open(f'{OUT}/wet.webp').convert('RGBA'); sw, sh = soil.size; soil = soil.crop((int(sw * .25), int(sh * .42), int(sw * .75), int(sh * .62))); q = np.asarray(soil.resize((w, max(8, round(w * soil.height / soil.width))), Image.LANCZOS)).astype(float)[..., :3]; q = np.concatenate([q, q[::-1]]); e = np.tile(q, (H2 // len(q) + 1, 1, 1))[:H2]
    lit = np.clip(1.30 - (y - crest) / mh * .75 - u * .16, .55, 1.35)[..., None]; e = e * lit; line = (np.exp(-((y - crest - 1) / max(1.4, h * .004)) ** 2) * inside * np.clip(.62 + .3 * m[None], .2, 1))[..., None]; e = e * (1 - line) + np.array([24, 18, 14.]) * line
    k = inside[..., None]; A = o[..., 3:4] / 255; oa = k + A * (1 - k); rgb = (e * k + o[..., :3] * A * (1 - k)) / np.maximum(oa, 1e-4)
    # clods that rolled off it
    im = Image.fromarray(np.dstack([rgb, oa * 255]).clip(0, 255).astype(np.uint8), 'RGBA'); from PIL import ImageDraw; d = ImageDraw.Draw(im)
    for _ in range(9):
        r = rg.uniform(.006, .014) * h; s = rg.choice([-1, 1]); px = cx + s * W / 2 * rg.uniform(.86, 1.08); py = base + rg.uniform(-.1, .30) * mh; d.ellipse((px - r * 1.3, py - r, px + r * 1.3, py + r), fill=(64, 50, 42, 255), outline=(26, 20, 16, 255), width=max(1, int(h * .003)))
    return im.crop(im.getchannel('A').point(lambda v: 255 * (v > 24)).getbbox())

def rooted(im):
    """the millet was painted as a tied sheaf: above the cord it grows out of a tuft of moss"""
    w, h = im.size; cut = round(h * .70); base = load('dew_grass'); base = base.crop((0, round(base.height * .86), base.width, base.height)); base = base.resize((round(w * .46), round(w * .46 * base.height / base.width)), Image.LANCZOS)
    a = np.asarray(im).copy(); y = np.arange(h)[:, None]; a[..., 3] = (a[..., 3] * np.clip((cut - y) / (h * .03), 0, 1)).astype(np.uint8); top = Image.fromarray(a, 'RGBA'); lab, n = ND.label(a[..., 3] > 30)
    o = Image.new('RGBA', (w, cut + base.height // 2)); o.alpha_composite(top.crop((0, 0, w, cut))); x = np.where(a[cut - round(h * .05), :, 3] > 60)[0]; mid = int((x.min() + x.max()) / 2) if len(x) else w // 2; mid = w // 2 if abs(mid - w / 2) > w * .15 else mid
    o.alpha_composite(base, (mid - base.width // 2, cut - base.height // 2)); return o

def hsv(rgb):
    m, M = rgb.min(-1), rgb.max(-1); d = np.maximum(M - m, 1e-6); r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    h = np.where(M == r, (g - b) / d % 6, np.where(M == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    return h, (M - m) / np.maximum(M, 1e-6), M / 255

def wash(rgb, mask, tones, lo=None, hi=None):
    """the same brushwork in other ink: its light and dark kept, its colour led from dark to mid to light"""
    l = (rgb @ [.3, .59, .11]) / 255; inside = l[mask > .5]
    if not len(inside): return rgb
    a, b = np.percentile(inside, [3, 97]); t = np.clip((l - a) / max(b - a, .05), 0, 1)[..., None]
    d, m, h = map(H, tones); c = np.where(t < .5, d + (m - d) * t * 2, m + (h - m) * (t * 2 - 1))
    return rgb * (1 - mask[..., None]) + c * mask[..., None]

def flowers(rgb, al, rule):
    h, s, v = hsv(rgb); y = np.arange(len(rgb))[:, None] / len(rgb)
    if rule == 'all': m = y < .9
    elif rule == 'top': m = (v > .5) & (y < .46)
    elif rule == 'white': m = (s < .3) & (v > .6)
    else:
        a, b = rule; m = ((h >= a) & (h <= b) if a < b else (h >= a) | (h <= b)) & (s > .24) & (v > .34)
    m = m & (al > 30) & (y < .8)
    m = ND.binary_opening(m, iterations=2)
    # A flower's own veins and shadows belong to it.
    return ND.gaussian_filter(ND.binary_closing(m, iterations=7).astype(float), 1.6) * (al > 0)

def put(rgb, al): return Image.fromarray(np.dstack([rgb, al]).clip(0, 255).astype(np.uint8), 'RGBA')

def stages(crop):
    src, rule, tones, leaves, tall = PLANTS[crop]; im = rooted(load(src)) if crop == 'goldmillet' else load(src); a = np.asarray(im).astype(float); rgb, al = a[..., :3], a[..., 3]
    if rule:
        m = flowers(rgb, al, rule)
        if leaves:
            h, s, v = hsv(rgb); y = np.arange(len(rgb))[:, None] / len(rgb)
            f = ND.gaussian_filter((((h > 62) & (h < 200) & (s > .08)) & (y < .86)).astype(float), 1.2) * (1 - m); rgb = wash(rgb, f, leaves)
        ripe = put(wash(rgb, m, tones), al)
        bud = tuple('#%02x%02x%02x' % tuple(int(v) for v in H(g) * .78 + H(t) * .22) for g, t in zip(leaves or GREEN, tones)); young = put(wash(rgb, m, bud), al)
    else:
        ripe = im; h, s, v = hsv(rgb); lum = (rgb @ [.3, .59, .11])[..., None]; g = np.array([.62, .86, .6]); young = put(rgb * .25 + lum * g * .8, al)
    return ripe, young, tall

def sprout(crop):
    """two or three first leaves: the mint's top, in this crop's green"""
    im = load('mist_mint'); a = np.asarray(im).astype(float); rgb, al = a[..., :3], a[..., 3]
    tones = PLANTS[crop][3] or GREEN; tip = PLANTS[crop][2]; mid = H(tones[1]) * .8 + (H(tip[1]) if tip else H('#9fb066')) * .2
    y = np.arange(len(rgb))[:, None] / len(rgb); f = np.broadcast_to(np.clip((.84 - y) * 20, 0, 1), al.shape)
    return put(wash(rgb, f, (tones[0], '#%02x%02x%02x' % tuple(int(v) for v in mid), '#d6e6bc')), al)

def save(im, crop, n, h, W=300, Hh=300):
    k = min(h * Hh / im.height, W / im.width); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    o = Image.new('RGBA', (W, Hh)); o.alpha_composite(im, ((W - im.width) // 2, Hh - im.height)); os.makedirs(OUT, exist_ok=True); o.save(f'{OUT}/{crop}_{n}.webp', quality=88, method=6, alpha_quality=90)

def others():
    """for the minigame: a weed, a wilted plant; and the small cloud you call over the beds, in ink wash"""
    im = load('bloodvine'); a = np.asarray(im).astype(float); save(planted(put(wash(a[..., :3], np.ones(a.shape[:2]), ('#120c10', '#5e3d4c', '#d3a9a6')), a[..., 3]), 7), 'weed', 0, .84)
    im = load('mist_mint'); a = np.asarray(im).astype(float); w = put(wash(a[..., :3], np.ones(a.shape[:2]), ('#2a1f14', '#8a6c42', '#d9c08c')), a[..., 3]); W = Image.new('RGBA', (w.width * 2, w.height)); W.alpha_composite(w, (w.width // 2, 0)); w = W.transform(W.size, Image.AFFINE, (1, .55, -W.height * .55, 0, 1.3, -W.height * .3), Image.BICUBIC); w = w.crop(w.getbbox()); save(w, 'wilt', 0, .5)
    cloud(); wing(); wing('2', '#c8584e', '#fdeee2')

def wing(n='', hue='#2f7f8c', pale='#e9f6ea'):
    """half a butterfly, its body at the left edge: the other half is this one turned over"""
    N = 240; y, x = np.mgrid[:N, :N] / N; th = lambda cx, cy, a, b, r: ((x - cx) * np.cos(r) + (y - cy) * np.sin(r)) ** 2 / a ** 2 + (-(x - cx) * np.sin(r) + (y - cy) * np.cos(r)) ** 2 / b ** 2
    up = 1 - th(.45, .32, .47, .235, -.52); lo = 1 - th(.34, .68, .33, .20, .72); d = np.maximum(up, lo); al = np.clip(d * 26, 0, 1); r = np.hypot(x, y - .5); an = np.arctan2(y - .5, x + .02)
    c = H(hue) + (H(pale) - H(hue)) * np.clip(1.15 - r * 1.25, 0, 1)[..., None]; edge = np.clip(1 - d / .30, 0, 1) ** 1.4; vein = np.clip(1 - np.abs(np.sin(an * 7)) / .10, 0, 1) * np.clip(r * 3 - .3, 0, 1) * .55; k = np.clip(edge + vein, 0, 1)[..., None]; c = c * (1 - k) + H('#1a2026') * k
    for px, py in ((.72, .17), (.80, .28), (.52, .80)): s = np.clip(1 - np.hypot(x - px, y - py) / .05, 0, 1)[..., None] ** .5; c = c * (1 - s) + H('#f6e7b6') * s
    b = np.clip(1.6 - np.hypot(x / .045, (y - .5) / .24) * 1.6, 0, 1); c = c * (1 - b[..., None]) + H('#1d1a18') * b[..., None]; put(c, np.maximum(al, b) * 255).resize((60, 60), Image.LANCZOS).save(f'{OUT}/wing{n}.webp', quality=90, method=6)

def cloud():
    """an auspicious cloud: curled heads, each a wash of white with one brush line wound into it, over two streaming tails"""
    from PIL import ImageDraw
    K = 4; W, Hh = 360 * K, 180 * K; o = Image.new('RGBA', (W, Hh)); yy, xx = np.mgrid[:Hh, :W].astype(float); ink = (38, 46, 54)
    def stroke(pts, w0):
        m = Image.new('L', (W, Hh)); d = ImageDraw.Draw(m); n = len(pts)
        for i, (x, y) in enumerate(pts):
            t = i / (n - 1); r = w0 * K * (.25 + .75 * np.sin(np.pi * min(1, t * .92 + .08)) ** .7); d.ellipse((x - r, y - r, x + r, y + r), fill=255)
        return m
    def lay(mask, tone, a):
        im = np.dstack([tone, np.asarray(mask, float) * a]).clip(0, 255).astype(np.uint8); o.alpha_composite(Image.fromarray(im, 'RGBA'))
    def washed(cx, cy, r):
        t = np.clip(np.hypot(xx - cx * K, yy - cy * K) / (r * K), 0, 1)[..., None] ** 1.5; return H('#9fb4bd') + (H('#f7faf6') - H('#9fb4bd')) * t
    def tail(x0, x1, y, h, bend):
        u = np.linspace(0, 1, 160); x = (x0 + (x1 - x0) * u) * K; yc = (y + bend * np.sin(u * np.pi * 1.1)) * K; q = h * K * (1 - u) ** .8
        m = Image.new('L', (W, Hh)); ImageDraw.Draw(m).polygon(list(zip(x, yc - q)) + list(zip(x[::-1], (yc + q * .55)[::-1])), fill=255); lay(m, np.broadcast_to(H('#e3ebe9'), (Hh, W, 3)), .92); flat = np.broadcast_to(np.array(ink, float), (Hh, W, 3)); lay(stroke(list(zip(x, yc - q)), .8), flat, .8); lay(stroke(list(zip(x, yc + q * .55)), .8), flat, .8)
    tail(186, 8, 138, 17, 9); tail(172, 352, 134, 17, 11); tail(200, 54, 152, 10, 7); tail(160, 300, 153, 10, 6)
    for cx, cy, r, s, a0 in ((122, 92, 36, -1, .5), (236, 90, 37, 1, .4), (178, 68, 48, 1, .2), (84, 122, 27, -1, .6), (276, 120, 27, 1, .4), (146, 124, 31, -1, .3), (212, 124, 32, 1, .3)):
        m = Image.new('L', (W, Hh)); ImageDraw.Draw(m).ellipse([(v) * K for v in (cx - r, cy - r, cx + r, cy + r)], fill=255); lay(m, washed(cx, cy, r), .97)
        t = np.linspace(0, 1, 620); an = -np.pi / 2 - s * (.95 + a0) + s * t * 2 * np.pi * 1.72; rad = r * (1 - .98 * np.clip((t - .42) / .58, 0, 1) ** .82 * .86); pts = list(zip((cx + rad * np.cos(an)) * K, (cy + rad * np.sin(an)) * K)); lay(stroke(pts, 1.15), np.broadcast_to(np.array(ink, float), (Hh, W, 3)), .88)
    o.resize((360, 180), Image.LANCZOS).save(f'{OUT}/cloud.webp', quality=90, method=6, alpha_quality=92)

def grove():
    """the bamboo behind the terraces, lifted off the Walk's own painting as ink alone (its darkness is its thickness), a mask for the ground's own tone, dark on paper by day, pale on ink by night; it tiles"""
    im = Image.open(f'{ROOT}/src/art/gemini/walk/bamboo_hollows_mid.webp').convert('RGB').crop((690, 262, 1230, 452)); l = np.asarray(im).astype(float) @ [.3, .59, .11]
    paper = ND.gaussian_filter(ND.maximum_filter(l, 41), 24); al = np.clip((paper - l) / 105, 0, 1) ** .85; h, w = al.shape; y = np.linspace(0, 1, h)[:, None]; al *= np.clip(y / .12, 0, 1) * np.clip((1 - y) / .3, 0, 1)
    al = np.hstack([al, al[:, ::-1]]); q = 90; al[:, :q] = al[:, :q] * np.linspace(.5, 1, q); al[:, -q:] *= np.linspace(1, .5, q)
    Image.fromarray(np.dstack([np.broadcast_to(H('#2f4438'), al.shape + (3,)), al * 255]).astype(np.uint8), 'RGBA').resize((720, 126), Image.LANCZOS).save(f'{OUT}/grove.webp', quality=60, method=6, alpha_quality=70)

if __name__ == '__main__':
    if len(sys.argv) < 2: others(); grove()
    for c in sys.argv[1:] or PLANTS:
        ripe, young, tall = stages(c); i = list(PLANTS).index(c); save(planted(ripe, i), c, 3, tall); save(planted(young, i + 40), c, 2, tall * .76); save(planted(sprout(c), i + 80, 1.1), c, 1, .40); print(c, [os.path.getsize(f'{OUT}/{c}_{n}.webp') for n in (1, 2, 3)])
