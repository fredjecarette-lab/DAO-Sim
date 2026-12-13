# Gemini brief: the Throne Audience (1 pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by `scripts/throne-brief.ts`. Pictures that already exist are not listed.

## What they are for
The Sovereign rules Cloudpeak from the Hall of the Sovereign. He gives his companions offices (Chancellor,
Minister of Justice, Grand Physician, Spymaster, Envoy, Marshal of Hosts, Master of Works, Court Astrologer), each
with a carved seal; once a day an audience convenes: a villager, merchant or envoy kneels before the throne with a
case, the ministers argue, his Empress speaks from the seat at his left, and he rules. Grave cases (the Righteous
Alliance's warrants, the Conclave) get a painting of their own.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the companions in `references/companions/`.
  Confident ink, soft washes, a touch of gold.
- **Paintings (throne/):** 1600 × 900 px (16:9), landscape, a full scene with depth and light. Keep the key subject
  in the middle 70%: the hall's sheet shows it whole, the sect map crops it to a small round medallion.
- **Seals (seals/):** 1024 × 1024 px, square, **cut out on a transparent background**, the seal alone, three-quarter
  view so the handle and the carved face both show. The glyph on the face may be the one given; no other text.
  Drawn very small (about 40 px), so: strong silhouette, clear material.
- **Grave cases (audience/):** 1600 × 900 px (16:9), landscape, the case's moment as a full scene. The Sovereign
  and his companions need not appear (if they do, from behind or far off); the petitioners and the place are the
  subject. Shown inside the audience scene, so keep the subject in the middle 70%.
- **Petitioners (petitioners/):** 1000 × 1250 px (4:5), **cut out on a transparent background**, one full figure,
  head to feet, feet on the bottom edge, three-quarter view facing left (towards the throne). Strangers, not
  companions; nobody from the references.
- Tasteful and atmospheric; no text, no frame, no signature.

## The hall (1)
### `throne/conclave.webp`
- **Paint:** The same hall as throne/hall, filled by the Righteous Alliance: dozens of white and pale-blue sect banners on tall poles crowd the length of the hall between the ministers' seats, each with a different sect's emblem (sword, crane, lotus, mountain), their bearers' shadows long on the jade floor. The throne at the top of the nine steps is still empty; the hall feels besieged and very quiet. Cold morning light, incense smoke torn by a draught from the open doors.

## References
- `references/companions/`: the companions who may hold the offices (Ye Wan'er, Princess Feng Zhi, Zhao Linyu, Liu Qing, Queen Leng Shuang, Empress Ye Mo, Shen Yi, Dugu Xue, Lin Yue, Shen Lian, Yao Ling, Matron Xuan Ji, Gu Qingcheng, Su Tang, Hua Qian, Demoness Chi Lian, Empress Hua Qing, Su Qingxue, Ming Yue, War-Queen Feng Ling, Matriarch Chi Yue, Qin Shuang, Bai Ruoxi, Xiu Yin, Yan Ming, Fairy Yun Xi, Saintess Xing Lan, Qing Mo, Shu Yao),
  for the style only; none of them is in these pictures.
- `references/hall_style.webp`: an existing painting of Cloudpeak's grand halls, for the architecture and palette.
- `references/throne/`: the Hall of the Sovereign as already painted; “the same hall as throne/hall” means this one.
- `references/regions/`: the painting of each region a case happens in, to match the place.
- `references/finished_cases/`: case paintings already in the game; please keep the same hand and format.

## What to deliver
```
throne-batch-N.zip
  throne/hall.webp
  throne/hall_empress.webp
  throne/hall_realms.webp
  throne/seal_rite.webp
  audience/<petition id>.webp
  seals/<office>.webp        (transparent)
  petitioners/<figure>.webp  (transparent)
```

## Thank you
If the hall looks like a place where a villain could rule well, it's right.
