"""Paints the summer sun's burst of rays (SeasonWeather.tsx) as one soft transparent picture:
   python3 scripts/sunrays.py
Baked so the phone only turns and fades a finished picture: no masks or conic gradients to repaint."""
import os
import numpy as np
from PIL import Image

N = 560
rng = np.random.default_rng(23)
y, x = np.mgrid[0:N, 0:N]
x = (x - (N - 1) / 2) / (N / 2)
y = (y - (N - 1) / 2) / (N / 2)
r = np.hypot(x, y)
th = np.arctan2(y, x)

beams = np.zeros((N, N))
count = 26
for i in range(count):
    at = 2 * np.pi * (i + rng.uniform(-0.38, 0.38)) / count
    half = rng.uniform(0.022, 0.085)  # half width in radians: a few broad shafts among finer ones
    reach = rng.uniform(0.6, 1.0)
    d = np.angle(np.exp(1j * (th - at)))
    beams += rng.uniform(0.35, 1.0) * np.exp(-((d / half) ** 2)) * np.clip(1 - r / reach, 0, 1) ** 1.15
# Near the centre the beams melt into the sun's own glow (drawn apart), so no star of hard spokes shows.
a = np.clip(beams, 0, 1.1) * np.clip(r / 0.09, 0, 1) ** 0.8 * 0.8
a += 0.10 * np.clip(1 - r, 0, 1) ** 2
a = np.clip(a, 0, 1)
# A little noise under the soft gradients so they don't band.
a = np.clip(a + rng.normal(0, 0.004, a.shape) * (a > 0.01), 0, 1)
t = np.clip(r / 0.8, 0, 1)[..., None]
rgb = np.array([255, 243, 200]) * (1 - t) + np.array([255, 200, 104]) * t
out = np.dstack([rgb, a * 255]).round().astype("uint8")
dst = os.path.join(os.path.dirname(__file__), "../src/components/seasons/sunrays.webp")
Image.fromarray(out, "RGBA").save(dst, quality=82, alpha_quality=88, method=6)
print(os.path.getsize(dst))
