"""The ground every page lies on, and the stone every panel is cut from (owner, 1 Jan 2027: “very well and subtle so it does not overstimulate”).

`python grounds.py out=<dir>` paints, with numpy and Pillow alone (no Blender):
  ground_day.webp / ground_night.webp   one landscape in two lights: ranges standing in mist, ink on rice paper by day; by night the stars,
                                        with one moonlit range at the foot. Each range is a little heightfield seen from a low angle, so its slopes, gullies
                                        and crests are real; the mist lies in the valleys between them.
  marble_day.webp / marble_night.webp   seamless stone: white jade with breath-grey clouds; blue-black marble with a few hairs of gold.
"""
import sys, numpy as np
from PIL import Image

W, H = 1080, 2340

def lattice(rg, n, m): return rg.random((n, m))
def noise(x, y, tab):
    """smooth value noise that repeats with the table"""
    n, m = tab.shape; i = np.floor(x).astype(int); j = np.floor(y).astype(int); u = x - i; v = y - j
    u = u*u*u*(u*(u*6-15)+10); v = v*v*v*(v*(v*6-15)+10)
    a = tab[j % n, i % m]; b = tab[j % n, (i+1) % m]; c = tab[(j+1) % n, i % m]; d = tab[(j+1) % n, (i+1) % m]
    return (a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v
def fbm(x, y, rg, per=(64, 64), oct=6, gain=.5):
    """per: the periods in x and y of the first octave (whole numbers: it tiles)"""
    s = np.zeros(np.broadcast(x, y).shape); a = 1; t = 0
    for k in range(oct):
        f = 2**k; s += a*noise(x*f, y*f, lattice(rg, per[1]*f if per[1]*f < 2048 else 2048, per[0]*f if per[0]*f < 2048 else 2048)); t += a; a *= gain
    return s/t
def ss(a, b, x):
    t = np.clip((x-a)/(b-a), 0, 1); return t*t*(3-2*t)
def blur(a, r):
    if r <= 0: return a
    m = max(1, int(np.ceil(r*3))); k = np.exp(-np.arange(-m, m+1)**2/(2*r*r)); k /= k.sum(); a = a.astype(np.float32)
    for ax in (0, 1):
        q = np.pad(a, [(m, m) if i == ax else (0, 0) for i in (0, 1)], mode='edge'); o = np.zeros_like(a)
        for i, w in enumerate(k): o += w*(q[i:i+a.shape[0], :] if ax == 0 else q[:, i:i+a.shape[1]])
        a = o
    return a

# ------------------------------------------------------------------ the ranges
# each: seed, where its foot lies (share of the height), the peaks [x, height, width], how far off it is (0 near, 1 far)
RANGES = [
    (11, .232, [(.10, .075, .09), (.24, .105, .075), (.37, .06, .09), (.63, .05, .10), (.80, .09, .08), (.92, .115, .07), (1.04, .07, .08)], 1.0),
    (23, .300, [(-.02, .12, .10), (.13, .075, .07), (.50, .055, .11), (.70, .085, .08), (.98, .07, .11)], .80),
    (37, .520, [(.02, .07, .12), (.30, .115, .08), (.41, .15, .065), (.55, .085, .09), (.90, .06, .14)], .62),
    (41, .715, [(-.03, .15, .12), (.12, .09, .09), (.62, .06, .13), (.84, .135, .075), (.97, .18, .08)], .45),
    (59, .960, [(.06, .09, .15), (.33, .12, .10), (.47, .085, .09), (.74, .13, .09), (1.0, .10, .14)], .30),
]
def rng_field(seed, peaks, far):
    """a strip of land, x across and z going away from you"""
    rg = np.random.default_rng(seed); Z = 260; x = np.linspace(0, 1, W)[None, :]; z = np.linspace(0, 1, Z)[:, None]
    wx = x + (fbm(x*5+3, z*2.2, rg, oct=5)-.5)*.055; h = np.zeros((Z, W))
    for k, (px, ph, pw) in enumerate(peaks):
        cz = .45+.28*(rg.random()-.5)
        for q in range(3):   # a peak is a few leaning together
            ox = px+(q-1)*pw*.55*(.7+.6*rg.random()); oh = ph*(1 if q == 1 else .5+.3*rg.random()); ow = pw*(.62 if q == 1 else .5)
            lean = 1+.45*np.sign(wx-ox)*(rg.random()-.5)*2   # steeper on one side than the other
            d = np.sqrt(((wx-ox)/ow*lean)**2+((z-cz-.1*(q-1))/.34)**2); d = d*(1+.55*(fbm(x*22+k*3+q, z*6, rg, oct=4)-.5))
            crag, hill = 1/(1+(d*1.55)**3.4), np.exp(-d**1.5*1.2); t = .35+.5*rg.random(); h = np.maximum(h, oh*(crag*t+hill*(1-t)))
    rid = 1-np.abs(2*fbm(x*16+wx*3, z*5, rg, oct=5, gain=.55)-1); h = h*(.66+.50*rid)+h*(fbm(x*60, z*18, rg, oct=4)-.5)*.26
    return h*H, Z
def paint_range(seed, foot, peaks, far):
    """tone (0 lit .. 1 dark), height over the foot in px, and where it is"""
    h, Z = rng_field(seed, peaks, far); depth = .020*H; Y = np.arange(H)[:, None]; zbuf = np.full((H, W), -1, np.int32); base = foot*H
    for k in range(Z-1, -1, -1):
        top = base-h[k]-k/Z*depth; zbuf = np.where((Y >= top[None, :]) & (Y <= base+4), k, zbuf)
    hit = zbuf >= 0; k = np.clip(zbuf, 0, Z-1); cols = np.arange(W)[None, :]; gx = np.gradient(h, axis=1); gz = np.gradient(h, axis=0)*.9
    light = (-gx*.8+gz*.35); light = light/np.sqrt(1+gx**2+gz**2); lit = light[k, cols]
    crest = base-(h+np.arange(Z)[:, None]/Z*depth).max(0); up = np.clip((base-Y)/1., 0, None)*hit
    rg = np.random.default_rng(seed+1); cun = fbm(np.broadcast_to(cols/9., (H, W))+lit*1.5, np.broadcast_to(Y/46., (H, W)), rg, per=(200, 90), oct=4)
    below = np.clip(Y-crest[None, :], 0, None)
    return hit.astype(float), lit, cun, up, below, crest
def landscape(night):
    rg = np.random.default_rng(5); X, Yy = np.meshgrid(np.linspace(0, 1, W), np.linspace(0, 1, H))
    drift = fbm(X*2.2+1, Yy*9, rg, oct=6); fine = fbm(X*7, Yy*26, rg, oct=5)
    if night:
        top, mid, low = (np.array(c)/255 for c in ((8, 10, 17), (15, 19, 30), (9, 10, 15)))
        img = np.where(Yy[..., None] < .3, top+(mid-top)*ss(0, .3, Yy)[..., None], mid+(low-mid)*ss(.3, 1, Yy)[..., None])
        ink, haze = np.array((9, 11, 18))/255, np.array((36, 45, 64))/255
    else:
        top, mid, low = (np.array(c)/255 for c in ((226, 225, 221), (233, 232, 227), (227, 225, 219)))
        img = np.where(Yy[..., None] < .3, top+(mid-top)*ss(0, .3, Yy)[..., None], mid+(low-mid)*ss(.3, 1, Yy)[..., None])
        ink, haze = np.array((112, 118, 128))/255, np.array((240, 239, 235))/255
    img = img+((drift-.5)*(.030 if night else .050))[..., None]*(np.array((.8, .95, 1.25)) if night else 1)
    if night: img = stars(img, X, Yy)
    # the night is a sky first (owner, Dec 2026: “just the stars”): one range alone, low at the foot
    for seed, foot, peaks, far in (RANGES[-1:] if night else RANGES):
        a, lit, cun, up, below, crest = paint_range(seed, foot, peaks, far); near = 1-far
        # ink gathers at the crest and thins on the way down; what stands low stands in the mist
        tall = np.maximum((foot*H-crest)[None, :], 1); body = np.exp(-below/(tall*.55))*.75+.25
        tone = body*(.55+.45*near)*(.80+.5*(cun-.5)*2*(.5+near)-np.clip(lit, -1, 1)*.42)
        mist = ss(0, .085*H, up+(drift-.5)*.10*H)*ss(0, .02*H, up); cover = a*np.clip(mist, 0, 1)*ss(.018*H, .060*H, blur(np.broadcast_to((foot*H-crest)[None, :], (3, W)).copy(), 14)[1])[None, :]
        cover = blur(cover, 1.0+1.6*far); tone = blur(np.where(a > 0, tone, .5), .5+1.0*far); k = np.clip(tone, 0, 1.2)*(.34+.42*near)*cover
        if night:
            img = img*(1-(cover*.80)[..., None])+((ink+(haze-ink)*(.34+.36*far))*(cover*.80)[..., None]); img = img-(k*.030)[..., None]
            moon = np.clip(lit, 0, 1)*cover; rim = np.exp(-below/3.2)*cover*(a > 0)
            img += (blur(moon, .8)*.040)[..., None]*np.array((.75, .92, 1.25)); img += (blur(rim, .9)*(.05+.05*near)*ss(.35, .65, fine+.1))[..., None]*np.array((1.0, .80, .47))
        else: img = img*(1-k[..., None])+ink*k[..., None]
        # the mist that lies in front of it
        m = np.exp(-((Yy-foot-.005)/.035)**2)*ss(.30, .72, drift*.6+fine*.4)*(.85 if night else .8); m = blur(m, 9); img = img*(1-m[..., None])+haze*m[..., None] if not night else img*(1-.55*m[..., None])+haze*.55*m[..., None]
    g = np.random.default_rng(9).normal(0, 1, (H, W)); img += (blur(g, .7)*(.0035 if night else .006))[..., None]
    return np.clip(img, 0, 1)
def stars(img, X, Yy):
    """scattered as they really are: many faint, few bright, and a river of them leaning across"""
    rg = np.random.default_rng(77); d = (X-.5)*.62+(Yy-.36)*1.5; river = np.exp(-(d/.20)**2)*ss(.25, .7, fbm(X*4, Yy*9, rg, oct=6))
    img = img+(river*.030)[..., None]*np.array((.85, .95, 1.25)); s = np.zeros((H, W))
    for _ in range(2200):
        x, y = rg.random(), rg.random()**1.15
        if rg.random() > .35+.65*river[int(y*(H-1)), int(x*(W-1))]: continue
        b = .10+.75*rg.random()**5; r = .55+.95*b; cx, cy = x*W, y*H; i0, j0 = int(cx), int(cy)
        for j in range(max(0, j0-4), min(H, j0+5)):
            for i in range(max(0, i0-4), min(W, i0+5)): s[j, i] += b*np.exp(-((i-cx)**2+(j-cy)**2)/(2*r*r))
    return img+(np.clip(s, 0, 1)*.62*(1-.45*ss(.3, .7, Yy))*(1-ss(.80, .90, Yy)))[..., None]*np.array((1, .96, .86))

# ------------------------------------------------------------------ the stone
def marble(night, n=1024):
    u, v = np.meshgrid(np.arange(n)/n, np.arange(n)/n)
    def F(k, per=3, oct=6, gain=.5): return fbm(u*per, v*per, np.random.default_rng(k), per=(per, per), oct=oct, gain=gain)
    bend, bend2, grit, patch = F(1, 2, 5)-.5, F(2, 2, 5)-.5, F(3, 14, 5)-.5, F(4, 3, 4)
    def seam(a, b, off, warp, w, where, thin=1.):
        """a long fracture that crosses the whole stone, leaning (a, b whole: it meets itself at the edges)"""
        f = a*u+b*v+off+warp; d = np.abs(f-np.round(f))/np.hypot(a, b); w = w*(.22+1.9*ss(.42, .74, F(where, 5, 4))**1.6)*thin; return np.exp(-(d/w)**1.3), ss(.44, .62, F(where+50, 3, 3)), np.exp(-(d/.030)**1.2)
    S = [seam(1, 2, .10, bend*1.35+grit*.075, .0020, 21), seam(2, -1, .55, bend2*1.25+grit*.09, .0015, 22, .8), seam(3, 2, .3, bend*1.1+bend2*.8+grit*.10, .0010, 23, .7)]
    gold = np.clip(S[0][0]*(.25+.75*S[0][1])+S[1][0]*S[1][1]*.85+S[2][0]*S[2][1]*.6, 0, 1); glow = np.clip(S[0][2]*(.3+.7*S[0][1])+S[1][2]*S[1][1]*.7, 0, 1)
    drift = blur_tile(fbm(u*2+bend*1.5, v*2+bend2*1.5, np.random.default_rng(5), per=(2, 2), oct=6), 5); clouds = ss(.28, .72, drift)+.20*(F(6, 9, 5)-.5); bright = .5+.5*F(12, 6, 6)
    if night:
        a, b = np.array((26, 28, 36))/255, np.array((38, 41, 52))/255; img = a+(b-a)*clouds[..., None]-(glow*.012)[..., None]; g = np.array((205, 168, 98))/255; k = gold*.37*bright
    else:
        a, b = np.array((244, 243, 238))/255, np.array((253, 252, 248))/255; img = a+(b-a)*clouds[..., None]-(glow*.014)[..., None]*np.array((1, .8, .85)); g = np.array((186, 152, 92))/255; k = gold*.46*bright
    img = img*(1-k[..., None])+g*k[..., None]; img += np.random.default_rng(3).normal(0, .0022, (n, n))[..., None]; return np.clip(img, 0, 1)
def blur_tile(a, r):
    n = len(a); return blur(np.tile(a, (3, 3)), r)[n:2*n, n:2*n]

if __name__ == '__main__':
    A = dict(x.split('=', 1) for x in sys.argv[1:] if '=' in x); out = A.get('out', '.'); only = A.get('only', 'day,night,marble')
    def save(a, name, q):
        im = Image.fromarray((a*255+np.random.default_rng(1).random(a.shape)*.999).astype(np.uint8)); im.save(f'{out}/{name}.webp', quality=q, method=6); im.save(f'{out}/{name}.png') if 'png' in A else None
    if 'day' in only: save(landscape(False), 'ground_day', 92)
    if 'night' in only: save(landscape(True), 'ground_night', 94)
    if 'marble' in only: save(marble(False), 'marble_day', 95); save(marble(True), 'marble_night', 95)
