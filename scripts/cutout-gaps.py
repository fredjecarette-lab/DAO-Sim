"""Clears white gaps left inside cut-out pictures (under an arm, inside a rope loop, between legs).

A cut-out's background is removed from its edges, so white background enclosed by the drawing stayed
and showed as white patches in dark mode. This finds opaque, flat, near-pure-white patches ringed by
ink and makes them transparent, unmixing the soft edge from white so no halo is left. Pictures without
a transparent background are skipped; white parts that are painted (a robe, fan paper, a fish's belly)
are told apart by their shading and the absence of an ink ring, and the few that still look like gaps
are listed in EXCLUDE. Outside figures/, patches smaller than 0.04% of the picture are left alone
(they are usually highlights). Run it once on a fresh picture: a second run can mistake painted
white beside a cleared gap for another gap (art-intake runs it only on the pictures it just placed).

  python3 -I scripts/cutout-gaps.py [--dry] <picture.webp> ...   (art-intake runs it on new pictures)
"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage

# Enclosed holes: opaque, flat, near-pure-white components that the edge cut never reached.
def holes(a):
  rgb=a[...,:3].astype(int); al=a[...,3]
  mn=rgb.min(-1); mx=rgb.max(-1)
  light=(al>200)&(mn>=236)&(mx-mn<=14)
  lab,n=ndimage.label(light)
  if n==0: return None, []
  H,W=al.shape
  idx=np.arange(1,n+1)
  sizes=ndimage.sum(light,lab,idx)
  lum=rgb.mean(-1)
  mean=ndimage.mean(lum,lab,idx); std=ndimage.standard_deviation(lum,lab,idx)
  pure=ndimage.mean(mn>=250,lab,idx)
  thr=max(60, H*W*0.00015)
  cand=[i+1 for i in range(n) if sizes[i]>=thr and mean[i]>=250.5 and pure[i]>=0.55 and std[i]<=4]
  keep=[]
  for k in cand:
    ys,xs=np.nonzero(lab==k)
    y0,y1,x0,x1=max(0,ys.min()-5),ys.max()+6,max(0,xs.min()-5),xs.max()+6
    m=lab[y0:y1,x0:x1]==k
    ring=ndimage.binary_dilation(m,iterations=4)&~m
    # A gap is ringed by ink: only opaque ring pixels count as dark (the transparent outside does not).
    ra=al[y0:y1,x0:x1][ring]
    if ((lum[y0:y1,x0:x1][ring]<200)&(ra>=128)).mean()>=0.5: keep.append(k)
  return lab, keep

EXCLUDE = {"gear/slot/armor","gear/type/fan","items/resource/cloud_jelly","items/resource/silver_minnow",
  "roadgifts/lengshuang","roadgifts/xiuyin","gear/recipe/relic_crimson_lotus_gorge",
  "gear/recipe/relic_crimson_lotus_gorge_shattered","items/resource/spirit_crystal",
  "items/resource/snow_lotus","items/resource/blank_blossom","items/resource/cloud_fern"}
dry = "--dry" in sys.argv
files = [a for a in sys.argv[1:] if not a.startswith("--")]
for p in files:
  try:
    im = Image.open(p)
  except Exception:
    continue
  if im.mode not in ("RGBA", "LA", "PA") and "transparency" not in im.info:
    continue
  if (np.asarray(im.convert("RGBA"))[..., 3] < 20).mean() < 0.05:
    continue
  key = p.split("gemini/")[-1].rsplit(".",1)[0]
  if key in EXCLUDE: continue
  a = np.asarray(im.convert("RGBA")).copy()
  lab, keep = holes(a)
  H, W = a.shape[:2]
  if not key.startswith("figures/"):
    sizes = ndimage.sum(np.ones_like(lab), lab, keep) if keep else []
    keep = [k for k, s in zip(keep, sizes) if s >= H*W*0.0004]
  if not keep: continue
  m = np.isin(lab, keep)
  rgb = a[..., :3].astype(float); al = a[..., 3].astype(float)
  lum = rgb.mean(-1)
  # Soft fringe: the anti-aliased band between the ink and the white is unmixed from white.
  ring = ndimage.binary_dilation(m, iterations=3) & ~m & (al > 0)
  ink = ndimage.minimum_filter(lum, size=9)
  alpha = np.clip((255 - lum) / np.maximum(255 - ink, 1), 0, 1)
  alpha = np.where(ring & (lum > ink + 4), alpha, 1.0)
  f = ring & (alpha < 0.98)
  safe = np.maximum(alpha, 0.02)[..., None]
  un = np.clip((rgb - (1 - alpha)[..., None] * 255) / safe, 0, 255)
  rgb[f] = un[f]; al[f] = al[f] * alpha[f]
  al[m] = 0; rgb[m] = 0
  out = np.dstack([rgb, al]).round().astype(np.uint8)
  print(f"{key}: {len(keep)} gaps, {m.sum()} px")
  if not dry:
    Image.fromarray(out, "RGBA").save(p, "WEBP", quality=92, alpha_quality=100, method=6)
