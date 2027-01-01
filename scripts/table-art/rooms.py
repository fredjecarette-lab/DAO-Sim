"""The workshops behind the crafting scenes (src/art/rooms/<station>.webp): a quiet part of a painting the game already has,
set back in the dim, so you and the station lead (owner, 1 Jan 2027: “not so sure about the backgrounds”).
Baked, so the phone filters nothing while a scene moves. Plain Python: python3 scripts/table-art/rooms.py [station …]"""
import sys, numpy as np, scipy.ndimage as ND
from PIL import Image, ImageFilter
R = __file__.rsplit('/scripts/', 1)[0]; A = R + '/src/assets/images/'; W, H = 1096, 450
load = lambda p: Image.open(p).convert('RGB')
fit = lambda im: im.resize((W, H), Image.LANCZOS)

def cooking():
    # the porch's herbs, lanterns and shelves, above the heads of the cooks
    return load(A + 'bldg_kitchen_restored_1795075699101.webp').crop((636, 140, 1172, 360))
def alchemy():
    # the shelves left and right of the great cauldron, brought together without it
    im = np.asarray(load(A + 'alchemy_cauldron_hall_1794843100617.webp')).astype(float)[38:326]; a, b = im[:, :392], im[:, 838:1200]; n = 56; k = np.linspace(0, 1, n)[None, :, None]; k = k * k * (3 - 2 * k)
    return Image.fromarray(np.concatenate([a[:, :-n], a[:, -n:] * (1 - k) + b[:, :n] * k, b[:, n:]], 1).astype(np.uint8))
def forge():
    return load(R + '/src/art/gemini/refinery/bench.webp').crop((110, 14, 1780, 700))
def scribe():
    return load(A + 'bldg_talisman_restored.webp').crop((0, 60, 1040, 487))

#          light, colour kept, the highest a light may stand
SET = dict(cooking=(.58, .56, .54), alchemy=(1.12, .66, .56), forge=(.80, .60, .60), scribe=(.56, .54, .47))

def room(n):
    lit, sat, top = SET[n]; im = fit(globals()[n]()).filter(ImageFilter.UnsharpMask(2, 70, 2)); c = np.asarray(im).astype(float) / 255; g = (c @ [.3, .59, .11])[..., None]
    c = g + (c - g) * sat; c = c * lit; v = (c @ [.3, .59, .11])[..., None]
    # nothing in the room outshines the work: lights are held under `top`
    k = np.where(v > top * .6, (top * .6 + (top * .4) * np.tanh((v - top * .6) / (top * .4))) / np.maximum(v, 1e-4), 1); c = c * k
    y, x = np.mgrid[:H, :W] / np.array([H, W])[:, None, None]
    c = c * (1 - .80 * np.clip((y - .50) / .46, 0, 1) ** 1.25)[..., None]                      # the floor lies in shadow
    c = c * (1 - .46 * np.clip(np.hypot((x - .52) / .62, (y - .5) / .80) - .55, 0, 1) ** 1.2)[..., None]   # and the corners
    c = c + np.array([13, 12, 15]) / 255 * (1 - c)
    Image.fromarray((np.clip(c, 0, 1) * 255).astype(np.uint8)).save(f'{R}/src/art/rooms/{n}.webp', quality=84, method=6)

for n in sys.argv[1:] or SET: room(n)
