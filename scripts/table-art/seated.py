"""The Sovereign in meditation (src/art/play/seated.webp): cut out of the snow robe's portrait, its clouds fading out. Run from the repo's root."""
import glob
import numpy as np
from PIL import Image
from rembg import new_session, remove
im = Image.open(glob.glob('src/assets/images/hero_snow_ascend*')[0]).convert('RGB')
m = np.asarray(remove(im, session=new_session('isnet-anime'), only_mask=True)).astype(float) / 255
H, W = m.shape
y, x = np.mgrid[0:H, 0:W] / np.array([H, W]).reshape(2, 1, 1)
fade = np.clip((.90 - y) / .10, 0, 1) * np.clip(np.minimum(x, 1 - x) / .07, 0, 1)
fade *= np.where(y > .66, np.clip((1 - np.hypot((x - .5) / .52, (y - .66) / .25)) / .30, 0, 1), 1)
# above the lap only the figure itself counts: drifting mist goes
mist = np.where((y < .60) & (np.abs(x - .5) > .20 + .30 * np.clip((y - .3) / .3, 0, 1)), 0, 1)
im.putalpha(Image.fromarray((m * fade * mist * 255).astype(np.uint8)))
im = im.crop((0, int(.075 * H), W, int(.90 * H)))
im.resize((400, round(400 * im.height / im.width)), Image.LANCZOS).save('src/art/play/seated.webp', quality=84, method=6)
