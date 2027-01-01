"""The fine frame round the minigames and the game tables: an old-gold wire, a hairline within it, and a small key (回) in each
corner. No Blender: brush widths and a soft light from the upper left.  python3 slimframe.py <repo>   writes src/art/table/frame_slim.webp"""
import sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ND
N, K, S = 330, 4, 3.0          # the picture, how much finer it is drawn, picture px to one on the screen
m = Image.new('L', (N * K, N * K)); d = ImageDraw.Draw(m); u = S * K; L = N / S
def line(pts, w): 
    for (a, b), (c, e) in zip(pts, pts[1:]): d.rectangle([(min(a, c) - w / 2) * u, (min(b, e) - w / 2) * u, (max(a, c) + w / 2) * u, (max(b, e) + w / 2) * u], fill=255)
line([(1.1, 1.1), (L - 1.1, 1.1), (L - 1.1, L - 1.1), (1.1, L - 1.1), (1.1, 1.1)], 1.3)
q = 4.3                        # the hairline stops for the key and turns into it
KEY = [(27, q), (15.5, q), (15.5, 12.2), (7.9, 12.2), (7.9, 7.9), (12, 7.9)]
for fx in (0, 1):
    for fy in (0, 1):
        P = lambda p: [((L - x) if fx else x, (L - y) if fy else y) for x, y in p]
        line(P([(q, 27), (q, 15.5), (12.2, 15.5), (15.5, 15.5)]), .68); line(P([(27, q), (q, q), (q, 15.5)]), .68); line(P([(15.5, q), (15.5, 15.5)]), .68)
        line(P([(7.6, 12.2), (7.6, 7.6), (12.2, 7.6), (12.2, 12.2), (9.9, 12.2), (9.9, 9.9)]), .68)
line([(27, q), (L - 27, q)], .68); line([(27, L - q), (L - 27, L - q)], .68); line([(q, 27), (q, L - 27)], .68); line([(L - q, 27), (L - q, L - 27)], .68)
a = np.asarray(m, float) / 255; h = ND.gaussian_filter(a, 2.2); gy, gx = np.gradient(h); lit = np.clip(.5 - (gx + gy) * 6.5, 0, 1)
y, x = np.mgrid[:N * K, :N * K] / (N * K); wear = ND.gaussian_filter(np.random.default_rng(4).normal(0, 1, a.shape), 22); wear /= wear.std()
t = np.clip(lit * .75 + .12 + .09 * wear + .12 * (1 - y), 0, 1)[..., None]; H = lambda c: np.array([int(c[i:i + 2], 16) for i in (1, 3, 5)], float)
c = np.where(t < .5, H('#5a3d18') + (H('#b98f4c') - H('#5a3d18')) * t * 2, H('#b98f4c') + (H('#f0d9a0') - H('#b98f4c')) * (t * 2 - 1))
sh = ND.gaussian_filter(ND.grey_dilation(a, size=(5, 5)), 3.5) * .8; al = a + (1 - a) * sh; rgb = (c * a[..., None] + H('#0d0907') * ((1 - a) * sh)[..., None]) / np.maximum(al, 1e-4)[..., None]
Image.fromarray(np.dstack([rgb, al * 255]).clip(0, 255).astype(np.uint8), 'RGBA').resize((N, N), Image.LANCZOS).save(sys.argv[1] + '/src/art/table/frame_slim.webp', quality=92, method=6, alpha_quality=95)
