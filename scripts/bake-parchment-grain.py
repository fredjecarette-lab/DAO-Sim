# Bakes src/art/parchment-grain.webp: warm mottled parchment with fibres, a seamless 320px tile
# used by panels, wells and parchment buttons (see "Parchment & lacquer" in src/index.css).
#   python3 scripts/bake-parchment-grain.py
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

rng = np.random.default_rng(7)
N = 320


def periodic_noise(scale):
    """Band-limited noise that tiles seamlessly (filtered in the frequency domain)."""
    f = np.fft.fft2(rng.standard_normal((N, N)))
    ky = np.fft.fftfreq(N)[:, None]
    kx = np.fft.fftfreq(N)[None, :]
    n = np.real(np.fft.ifft2(f * np.exp(-((np.sqrt(kx**2 + ky**2) * scale) ** 2))))
    return (n - n.mean()) / n.std()


m = 0.4 * periodic_noise(26) + 0.4 * periodic_noise(10) + 0.2 * periodic_noise(3)
m = (m - m.min()) / (m.max() - m.min())
alpha = np.clip((m - 0.3) / 0.7, 0, 1) ** 1.4 * 24
alpha += np.clip(periodic_noise(1.2), 0, None) * 4
img = np.zeros((N, N, 4), np.float32)
img[..., 0], img[..., 1], img[..., 2] = 118, 88, 44
img[..., 3] = alpha
tile = Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), "RGBA")

# Fibres: short curved strokes, drawn on a 3x3 canvas and folded back so they wrap at the edges.
fib = Image.new("RGBA", (N * 3, N * 3), (0, 0, 0, 0))
d = ImageDraw.Draw(fib)
for _ in range(80):
    x, y = rng.uniform(N, 2 * N, 2)
    a = rng.uniform(0, np.pi)
    length = rng.uniform(5, 16)
    pts = [(x + np.cos(a) * length * t + np.sin(t * 3) * 1.5, y + np.sin(a) * length * t) for t in np.linspace(0, 1, 6)]
    dark = rng.random() < 0.7
    col = (96, 72, 36, int(rng.uniform(6, 13))) if dark else (255, 250, 236, int(rng.uniform(20, 40)))
    d.line(pts, fill=col, width=1)
fib = fib.filter(ImageFilter.GaussianBlur(0.35))
for oy in range(3):
    for ox in range(3):
        tile.alpha_composite(fib.crop((ox * N, oy * N, ox * N + N, oy * N + N)))
tile.save("src/art/parchment-grain.webp", quality=82, method=6)
print("wrote src/art/parchment-grain.webp")
