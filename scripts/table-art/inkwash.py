"""From a carving to a painting: one ink and wash for everything that stands in a scene (the garden's beds, the stations, the halls'
pieces, the games' props), so it sits with the painted herbs, rocks and figures. No Blender: it takes a render and gives back the
picture at its size. Crisp on purpose (owner, 1 Jan 2027: “don’t lose too much sharpness”): flat washes within sharp edges, the
material's own grain kept, and dark lines drawn where the form turns, pressed and lifted like a brush.
  python3 inkwash.py <in.png|webp> <out.webp> <width>      one picture, to look at"""
import os, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as ND
G = ND.gaussian_filter

def guided(p, r, e):
    """smooths within edges, never across them"""
    b = lambda v: ND.uniform_filter(v, 2 * r + 1); m = b(p); v = b(p * p) - m * m; a = v / (v + e); return b(a) * p + b(m * (1 - a))

def wash(im, seed=1, line=1.0, outline=1.0, grain=1.0, calm=.74, matte=0, paper=(1.0, .99, .955)):
    """im: RGBA at twice its final width"""
    a = np.asarray(im.convert('RGBA')).astype(float); al = a[..., 3] / 255; h, w = al.shape; rg = np.random.default_rng(seed)
    # colour runs on under the edge, so no halo of black is drawn there by mistake
    wt = G(al, 3) + 1e-4; fill = np.dstack([G(a[..., i] * al, 3) / wt for i in range(3)]); c = a[..., :3] * al[..., None] + fill * (1 - al[..., None]); L = c @ [.3, .59, .11] / 255
    if matte:
        # paint does not glint: a highlight sinks back into the colour round it
        k = int(w * matte) | 1; wide = al > .5; m = np.dstack([ND.median_filter(c[::2, ::2, i], k // 2 | 1) for i in range(3)]); m = np.dstack([ND.zoom(m[..., i], (h / m.shape[0], w / m.shape[1]), order=1)[:h, :w] for i in range(3)])
        lm = m @ [.3, .59, .11] / 255; over = np.clip((L - lm * 1.16 - .03) / .14, 0, 1); over = G(over * (lm > L * .4), 1.5)[..., None] * .86; c = c * (1 - over) + m * 1.12 * over; L = np.clip(c, 0, 255) @ [.3, .59, .11] / 255
    base = guided(L, max(5, w // 110), .0035); detail = L - base
    steps = np.array([.03, .10, .19, .31, .46, .64, .84]); mid = (steps[1:] + steps[:-1]) / 2; flat = steps[0] + sum((steps[i + 1] - steps[i]) / (1 + np.exp(-(base - mid[i]) * 85)) for i in range(6))
    # the lights sit together as one tone of paper, the darks as one of ink; between them the brush shows, run dry along the form
    dry = G(rg.normal(0, 1, (h, w)), (1.1, 9)) * 3.4; flat = flat + .030 * np.clip(dry, -2, 2) * np.clip(flat * 3, 0, 1)
    tone = .80 * flat + .20 * base + np.clip(detail, -.16, .11) * .95 * grain; tone = np.where(tone > .66, .66 + (tone - .66) * .45, tone); tone = tone * 1.06 + .012
    # held back, but a live ember keeps its fire
    mx, mn = c.max(-1), c.min(-1); hot = np.clip((mx - mn) / np.maximum(mx, 1) * 1.6 - .9, 0, 1) * np.clip((c[..., 0] - 150) / 60, 0, 1); hot = G(hot, 1.5)
    hue = c / np.maximum(c @ [.3, .59, .11], 6)[..., None]; hue = 1 + (hue - 1) * (calm + max(0, 1.05 - calm) * hot)[..., None]; tone = tone * (1 - hot) + L * hot
    tooth = G(rg.normal(0, 1, (h, w)), 1.0); tooth /= tooth.std(); o = np.clip(tone, 0, 1)[..., None] * hue * np.array(paper) * (1 + .022 * tooth)[..., None]
    # the brush: dark where the form falls away on one side (a difference of two blurs), its pressure wandering
    press = G(rg.normal(0, 1, (h, w)), w / 30); press = np.clip(.72 + .30 * press / press.std(), .3, 1.1)
    s = np.maximum(base + detail * .12, 0) ** .6; dog = G(s, 1.7) - G(s, 3.6); ink = np.clip((-dog - .0080) / .024, 0, 1); ink = np.clip(G(ink, .7) * 1.3, 0, 1) * np.clip((G(al, 2) - .6) / .3, 0, 1)
    ink = (ink * press * .88 * line * (1 - hot * .7))[..., None]; o = o * (1 - ink) + np.array([26, 21, 19]) / 255 * ink
    # and once round the whole, outside and a little in
    d = ND.distance_transform_edt(al > .5) - ND.distance_transform_edt(al <= .5); width = (1.6 + 3.0 * press ** 1.5) * outline; rim = np.clip((width - np.abs(d - .3)) / 1.1 + .5, 0, 1) * (outline > 0) * np.clip(ND.maximum_filter(al, 9) * 1.3 - .3, 0, 1); rim = rim * .94
    A = np.maximum(al, rim); o = o * (1 - rim[..., None]) + np.array([24, 19, 17]) / 255 * rim[..., None]
    return Image.fromarray(np.dstack([o * 255, A * 255]).clip(0, 255).astype(np.uint8), 'RGBA')

def paint(src, dst, size, q=90, crop=False, sharp=70, **k):
    im = src if isinstance(src, Image.Image) else Image.open(src); im = im.convert('RGBA')
    if crop: im = im.crop(im.getbbox())
    H = round(im.height * size / im.width); im = wash(im.resize((size * 2, H * 2), Image.LANCZOS), **k).resize((size, H), Image.LANCZOS)
    r, g, b, A = im.split(); im = Image.merge('RGBA', (*Image.merge('RGB', (r, g, b)).filter(ImageFilter.UnsharpMask(.9, sharp, 1)).split(), A))
    if dst: os.makedirs(os.path.dirname(dst) or '.', exist_ok=True); im.save(dst, quality=q, method=6, alpha_quality=92)
    return im

def halves(whole, front, back):
    """a bath or ring is saved far side and near side: painted in one piece, so no brush line runs along the cut"""
    a = np.asarray(whole).copy(); f = np.asarray(Image.open(front).convert('RGBA').resize(whole.size, Image.LANCZOS))[..., 3] / 255; cut = (ND.maximum_filter(f, 5) > .5); y = np.arange(a.shape[0])[:, None]
    top = np.where(f.max(0) > .5, np.argmax(f > .5, 0), a.shape[0]); keep = np.clip(y - top[None] + .5, 0, 1); n = a.copy(); n[..., 3] = (a[..., 3] * keep).astype(np.uint8)
    Image.fromarray(n, 'RGBA').save(front, quality=90, method=6, alpha_quality=92); whole.save(back, quality=90, method=6, alpha_quality=92)

if __name__ == '__main__': paint(sys.argv[1], sys.argv[2], int(sys.argv[3]))
