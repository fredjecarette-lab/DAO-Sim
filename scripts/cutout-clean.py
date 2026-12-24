"""Cleans cut-out pictures with a background-removal model (isnet, through rembg) as a second opinion.

The cutters before it (cutout-icons.mjs: a flood fill from the edges through paper-coloured pixels;
cutout-gaps.py: flat pure-white gaps ringed by ink) judge by colour alone, so they missed cream paper
left inside a loop (between a pendant's strands, inside a belt) and, the other way, ate painted white
that touched the paper (the bamboo panda's white face showed the page through it). This asks the model
which pixels are the subject and only acts where colour and model agree:

  * paper left behind: opaque, paper-coloured, smooth patches that the model calls background are
    cleared, their soft edge unmixed from the paper colour (no light halo on a dark page);
  * scraps of the page left at the border, detached from the subject, are cleared;
  * subject eaten (only with --restore, after looking): transparent pixels the model calls subject get
    their alpha back (the colour is still stored under a transparent pixel).

Painted white (robes, snow, fur, clouds, pearls, highlights) is kept: the model calls it subject, and
a patch it is unsure of is left alone. Pictures without a transparent background are skipped. Patches
that still look like paper but are painted go in EXCLUDE. Saved as WebP q90 with alpha, same size.
Running it twice changes nothing new.

  pip install "rembg[cpu]"   (the isnet-general-use model, 170 MB, downloads on first use)
  python3 -I scripts/cutout-clean.py [--dry] [--restore [--hull]] <picture.webp> ...
  (--hull, with --restore, for a round vignette: fills all inside its outline from the git original)
  (art-intake runs it on new pictures after cutout-gaps.py)
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

# Paper-filled smoke or cloud that is the picture's subject (clearing it left holes): skip the picture.
EXCLUDE = {"skills/rites", "items/scroll/cloudIncense", "techniques/poison_peony", "roots/thunder"}

_session = None
def model_mask(rgb):
  """The model's subject mask (0..1) for the picture's stored colours, alpha ignored."""
  global _session
  if _session is None:
    import onnxruntime as ort
    from rembg import new_session
    so = ort.SessionOptions(); so.intra_op_num_threads = 3; so.inter_op_num_threads = 1
    _session = new_session("isnet-general-use", sess_opts=so)
  m = _session.predict(Image.fromarray(rgb))[0].convert("L")
  return np.asarray(m).astype(np.float32) / 255

def local_std(lum, size=5):
  m = ndimage.uniform_filter(lum, size); m2 = ndimage.uniform_filter(lum * lum, size)
  return np.sqrt(np.maximum(m2 - m * m, 0))

def paper_patches(a, M):
  """Opaque paper-coloured patches the model calls background. Returns (mask, paper colour) or (None, None)."""
  rgb = a[..., :3].astype(np.float32); al = a[..., 3].astype(np.float32) / 255
  H, W = al.shape
  mn = rgb.min(-1); mx = rgb.max(-1); lum = rgb.mean(-1)
  sure_bg = ndimage.binary_erosion(M < 0.5, iterations=4) & (M < 0.08)
  seed = sure_bg & (al > 0.9) & (mn >= 200) & (mx - mn <= 34)
  if seed.sum() < max(150, H * W * 0.0005): return None, None
  paper = np.median(rgb[seed], axis=0)
  dist = np.sqrt(((rgb - paper) ** 2).sum(-1))
  near = (dist <= 30) | ((mn >= 236) & (mx - mn <= 16))
  stdv = local_std(lum)
  cand = (al > 0.5) & near & (stdv <= 9)
  cand = ndimage.binary_closing(cand, iterations=1) & (al > 0.5) & (dist <= 45)
  lab, n = ndimage.label(cand, structure=np.ones((3, 3)))
  if n == 0: return None, None
  idx = np.arange(1, n + 1)
  size = ndimage.sum(cand, lab, idx)
  mean_m = ndimage.mean(M, lab, idx)
  hi_m = ndimage.mean(M > 0.5, lab, idx)
  frac_bg = ndimage.mean(sure_bg, lab, idx)
  thr = max(60, H * W * 0.00008)
  pre = idx[(size >= thr) & (mean_m < 0.1) & (hi_m < 0.05) & (frac_bg > 0.5)]
  keep = []
  for k in pre:
    ys, xs = np.nonzero(lab == k)
    y0, y1, x0, x1 = max(0, ys.min() - 10), ys.max() + 11, max(0, xs.min() - 10), xs.max() + 11
    c = lab[y0:y1, x0:x1] == k
    sal = al[y0:y1, x0:x1]; sd = dist[y0:y1, x0:x1]; sM = M[y0:y1, x0:x1]
    # Left behind by a cut from the edges: it never touches the transparent outside...
    ring = ndimage.binary_dilation(c, iterations=3) & ~c
    if (sal[ring] < 0.1).mean() > 0.05: continue
    # ...it is flat paper...
    if sd[c].mean() > 12 or stdv[y0:y1, x0:x1][c].mean() > 3: continue
    # ...and the drawing rings it: contrasting colour the model calls subject (not soft smoke or mist).
    r2 = ndimage.binary_dilation(c, iterations=7) & ~ndimage.binary_dilation(c, iterations=2) & (sal > 0.5)
    if not r2.any() or (sd[r2] > 60).mean() < 0.6 or sM[r2].mean() < 0.45: continue
    keep.append(k)
  if len(keep) == 0: return None, None
  m = np.isin(lab, keep)
  # Specks of grain inside a cleared patch go with it (small, and the model calls them background).
  holes = ndimage.binary_fill_holes(m) & ~m
  hl, hn = ndimage.label(holes)
  if hn:
    hs = ndimage.sum(holes, hl, np.arange(1, hn + 1)); hm = ndimage.mean(M, hl, np.arange(1, hn + 1))
    small = np.arange(1, hn + 1)[(hs <= max(40, H * W * 0.00004)) & (hm < 0.2)]
    m |= np.isin(hl, small)
  return m, paper

def clear(a, m, paper):
  """Makes patch m transparent and unmixes the soft band around it from the paper colour."""
  rgb = a[..., :3].astype(np.float32); al = a[..., 3].astype(np.float32)
  band = ndimage.binary_dilation(m, iterations=4) & ~m & (al > 0)
  dist = np.sqrt(((rgb - paper) ** 2).sum(-1))
  # The colour each band pixel would have without paper: that of the nearest solid painted pixel.
  solid = (al > 230) & (dist > 70) & ~m
  if solid.any():
    _, (iy, ix) = ndimage.distance_transform_edt(~solid, return_indices=True)
    F = rgb[iy, ix]
  else:
    F = np.zeros_like(rgb)
  d = F - paper
  alpha = np.clip(((rgb - paper) * d).sum(-1) / np.maximum((d * d).sum(-1), 1), 0, 1)
  # The 1-2 px between the patch and the ink outline (paper or ink mixed with paper, lighter than the ink
  # beside it) is unmixed against that ink, so no light thread is left along the edge on a dark page.
  lum = rgb.mean(-1); plum = float(paper.mean())
  ink = ndimage.minimum_filter(lum, size=7)
  near = ndimage.binary_dilation(m, iterations=2) & ~m & (al > 0)
  sliver = near & (lum > ink + 8) & (ink < plum - 80)
  a2 = np.clip((plum - lum) / np.maximum(plum - ink, 1), 0, 1)
  alpha = np.where(sliver, np.minimum(alpha, a2), alpha)
  inkc = np.stack([ndimage.minimum_filter(rgb[..., i], size=7) for i in range(3)], -1)
  F = np.where(sliver[..., None], inkc, F)
  f = band & (alpha < 0.98)
  safe = np.maximum(alpha, 0.05)[..., None]
  un = np.clip(paper + (rgb - paper) / safe, 0, 255)
  un = np.where(sliver[..., None], F, un)
  rgb[f] = un[f]; al[f] = al[f] * alpha[f]
  al[m] = 0
  return np.dstack([rgb, al]).round().astype(np.uint8)

def border_islands(a, M):
  """Scraps of the page left at the picture's border (aged-paper stains): detached from the subject,
  touching the border, and background to the model."""
  al = a[..., 3]; H, W = al.shape
  vis = al > 25
  lab, n = ndimage.label(vis, structure=np.ones((3, 3)))
  if n < 2: return None
  sizes = ndimage.sum(vis, lab, np.arange(1, n + 1)); big = int(np.argmax(sizes)) + 1
  edge = np.zeros_like(vis); edge[:3] = edge[-3:] = 1; edge[:, :3] = edge[:, -3:] = 1
  keep = [k for k in set(np.unique(lab[edge & vis])) - {0, big}
          if sizes[k - 1] >= H * W * 0.0003 and M[lab == k].mean() < 0.15]
  if not keep: return None
  m = np.isin(lab, keep)
  # The stain's loose specks around it go too (small, detached, background to the model).
  zone = ndimage.binary_dilation(m, iterations=30)
  faint = al > 5
  fl, fn = ndimage.label(faint, structure=np.ones((3, 3)))
  if fn:
    idx = np.arange(1, fn + 1)
    fs = ndimage.sum(faint, fl, idx); fz = ndimage.mean(zone, fl, idx); fm = ndimage.mean(M, fl, idx)
    big_f = set(np.unique(fl[lab == big])) - {0}
    specks = [k for k in idx if fz[k - 1] >= 0.999 and fs[k - 1] < H * W * 0.0003 and fm[k - 1] < 0.3 and k not in big_f]
    m |= np.isin(fl, specks)
  return ndimage.binary_dilation(m, iterations=2) & (m | ~vis)

def eaten(a, M):
  """Transparent pixels the model firmly calls subject, in sizeable patches whose colour was kept."""
  al = a[..., 3].astype(np.float32) / 255; mx = a[..., :3].max(-1)
  core = ndimage.binary_erosion(M > 0.5, iterations=3)
  e = core & (M > 0.7) & (al < 0.5) & (mx > 8)
  lab, n = ndimage.label(e)
  if n == 0: return None
  idx = np.arange(1, n + 1); s = ndimage.sum(e, lab, idx)
  subj = max((al > 0.5).sum(), 1)
  keep = idx[s >= max(200, subj * 0.003)]
  return np.isin(lab, keep) if len(keep) else None

def git_original(p, shape):
  """The picture's last version in git without transparency (its paper-background original), if any."""
  import subprocess, io
  try:
    revs = subprocess.run(["git", "log", "--format=%H", "--", p], capture_output=True, text=True, check=True).stdout.split()
    top = subprocess.run(["git", "rev-parse", "--show-toplevel"], capture_output=True, text=True, check=True).stdout.strip()
    rel = subprocess.run(["git", "ls-files", "--full-name", p], capture_output=True, text=True).stdout.strip() or p
    for r in revs:
      for rev in (r, r + "^"):
        blob = subprocess.run(["git", "-C", top, "show", f"{rev}:{rel}"], capture_output=True)
        if blob.returncode: continue
        im = Image.open(io.BytesIO(blob.stdout))
        if im.mode in ("RGBA", "LA", "PA") or "transparency" in im.info: continue
        o = np.asarray(im.convert("RGB"))
        if o.shape[:2] == shape: return o
  except Exception:
    pass
  return None

def restore(a, M, e, orig=None):
  al = a[..., 3].astype(np.float32)
  zone = ndimage.binary_dilation(e, iterations=6) & (M > 0.15)
  new = np.maximum(al, np.clip((M - 0.15) / 0.55, 0, 1) * 255)
  out = a.copy()
  # A colour stored under a transparent pixel was compressed blind (blocky): take the original's.
  if orig is not None:
    gain = zone & (new > al + 8)
    out[..., :3][gain] = orig[gain]
  al[zone] = new[zone]
  out[..., 3] = al.round().astype(np.uint8)
  return out

def hull_fill(a, orig, radius=30, inset=10):
  """For a round or framed vignette: holes and bites inside its outline (closed over radius px; a rim of
  inset px keeps the brushed edge as painted) are made opaque again, in the original's colours."""
  al = a[..., 3]
  yy, xx = np.mgrid[-radius:radius + 1, -radius:radius + 1]
  disk = xx * xx + yy * yy <= radius * radius
  body = np.pad(al > 128, radius + 1)
  body = ndimage.binary_fill_holes(ndimage.binary_closing(body, structure=disk))[radius + 1:-radius - 1, radius + 1:-radius - 1]
  inside = ndimage.binary_erosion(body, iterations=inset)
  soft = ndimage.gaussian_filter(inside.astype(np.float32), 1.5) * 255
  gain = soft > al
  out = a.copy()
  out[..., :3][gain] = orig[gain]
  out[..., 3] = np.maximum(al, soft).round().astype(np.uint8)
  return out, int((gain & (al < 128)).sum())

def main():
  dry = "--dry" in sys.argv; do_restore = "--restore" in sys.argv; do_hull = "--hull" in sys.argv
  files = [x for x in sys.argv[1:] if not x.startswith("--")]
  for p in files:
    try:
      im = Image.open(p)
    except Exception:
      continue
    if im.mode not in ("RGBA", "LA", "PA") and "transparency" not in im.info: continue
    a = np.asarray(im.convert("RGBA")).copy()
    if (a[..., 3] < 20).mean() < 0.05: continue
    key = p.replace("\\", "/").split("gemini/")[-1].rsplit(".", 1)[0]
    if key in EXCLUDE or key.startswith("walk/"): continue
    M = model_mask(a[..., :3])
    notes = []
    if do_restore:
      orig = git_original(p, a.shape[:2])
      # The model reads the original's clean colours when there is one (blind-compressed ones are blocky).
      Mr = model_mask(orig) if orig is not None else M
      e = eaten(a, Mr)
      if e is not None:
        a = restore(a, Mr, e, orig); notes.append(f"{int(e.sum())} px restored" + (" (colours from git)" if orig is not None else ""))
      if do_hull and orig is not None:
        a, n = hull_fill(a, orig); notes.append(f"{n} px inside the outline filled")
    b = border_islands(a, M)
    if b is not None:
      a = a.copy(); a[..., 3][b] = 0; notes.append(f"{int(b.sum())} px of page scraps at the border cleared")
    m, paper = paper_patches(a, M)
    if m is not None:
      a = clear(a, m, paper); notes.append(f"{int(m.sum())} px of paper cleared")
    if not notes: continue
    print(f"{key}: {', '.join(notes)}")
    if not dry:
      Image.fromarray(a, "RGBA").save(p, "WEBP", quality=90, alpha_quality=100, method=6)

if __name__ == "__main__":
  main()
