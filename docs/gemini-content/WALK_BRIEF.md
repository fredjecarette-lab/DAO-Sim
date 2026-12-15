# Gemini brief: the Spirit Walk's roads (0 pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”.

> Generated from the game data by `scripts/walk-brief.ts`. Pictures that already exist are not listed.

## What they are for
On the Spirit Walk the Sovereign walks, with a companion at their side, along a road to one of the world's fourteen
regions. The walk is a side-scrolling ink landscape; on the way they pass two waypoints and find old steles, and
the longer a companion walks with you, the more you share: at 100, 300 and 1,000 li together there is a scene, and
at 1,000 li they give you a keepsake to mark the road. Every picture here belongs to that road.

Five kinds, in order of importance:

1. **Region strips** (0): the walk scene's layers repainted for each region, so the player sees the land change as they travel. **Sky, far and mid matter most**; near and fore are welcome but optional (without them the common ones stay).
2. **Together paintings** (0): the companion and the Sovereign on the road.
3. **Keepsakes** (0): the gift at 1,000 li, as an icon.
4. **Waypoints** (0): the two landmarks on each road.
5. **Steles** (0): the carved stones found on each road.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the region paintings in `references/regions/`
  and the walk strip in `references/walk/`. Confident ink, soft washes, a touch of gold.
- Companions must look **exactly** like their references (face, hair, colours, outfit).
- No text, no frame, no seals or signatures in any picture. Stele inscriptions are **not** written out: the game
  prints the words beside the painting; carve suggestive, illegible characters.

---

## 1. Region strips: `walk/<region>_<layer>.webp`

The walk scene is `280 px` tall on the phone and drawn at 2×. Each layer is a strip that **repeats left to right**:
its right edge must continue seamlessly into its left edge. The layers slide past at different speeds (far slowest,
fore fastest). Paint each region's strips with **the same shapes and heights as the common strip** in
`references/walk/` (`walk_*_reference.png` show what each layer holds, at 2× size), but filled with that region's
land, colours, plants and weather, as in its painting (`references/regions/<region>.webp`).

| Layer | Size (px) | Background | Holds |
|---|---|---|---|
| `sky` | 2400 × 560 | opaque | the region's sky and weather, the farthest haze (does not move) |
| `far` | 1920 × 560 | transparent above and below the shapes | the region's distant skyline: peaks, mesas, towers, isles |
| `mid` | 1600 × 560 | transparent above | the region's middle distance: its trees, cliffs, water, ruins |
| `near` | 1200 × 560 | transparent above the ground | the ground the hero walks on, with the path on the red line |
| `fore` | 1680 × 560 | transparent except the bottom ~15% | the region's low foreground: grass, reeds, stones, ice, ash |

- **The near layer's path must follow the red line** in `references/walk/walk_near_path_guide.png`: the hero's feet are
  placed on that curve, in every region (a bamboo track, a frozen trail, a causeway of black glass… but on that line).
  The line only marks the place: never paint it red, and never copy the guide's sketched trees.
- No dark bars or borders at the left and right ends; nothing solid below the far shapes; fore has no pale or dark
  blocks, only low growth along its bottom strip.
- Keep the upper half of the near and fore layers empty (the hero, the companion and the sky show there).
- Soft ink, not busy: the game adds its own drifting mist and stardust on top.
- Exact sizes, please: the game tiles them.



---

## 2. Together paintings: `together/<companion>.webp` (4:5, 1200 × 1500 px)

A full-screen painting of **the companion and the Sovereign walking a road together**, shown at their 100, 300 and
1,000 li scenes. A story CG, not a pose: the two of them in the middle of the journey, the companion doing something
true to them (the scenes below say what), the road and the land around them, light and weather. The Sovereign
(`references/hero.webp`) may be seen from behind or half turned; the companion leads. Warm and intimate, not posed for the
viewer. Keep faces in the upper-middle part (the text sits on the lower fifth).



---

## 3. Keepsakes: `roadgifts/<companion>.webp` (1024 × 1024, transparent)

The gift a companion gives at 1,000 li together. An **object icon**, cut out on transparency, like the game's item
icons: one object, centred, lit softly from the upper left, readable when drawn at 64 px. No hands, no background.

| File | Companion | The keepsake |
|---|---|---|


---

## 4. Waypoints: `roads/<region>_<1|2>.webp` (16:9, 1600 × 900 px)

The landmarks a third and two thirds of the way along each road. A landscape painting of the place as the text
describes it, seen by a traveller on the road (no companion needed; a tiny far figure is fine). Each its own angle and
light. Reference: the region painting the road leads to.



---

## 5. Steles: `steles/<region>_<0|1>.webp` (16:9, 1600 × 900 px)

An old carved stone by the road, and its setting: the stone is the subject, near the centre, with the land behind it.
Each stone should look like its story (a teacher's marker, a grave, a boundary post, a lover's vow…). The game shows the
inscription's words beside it, so carve **illegible** characters only.



---

## What to deliver
```
walk-batch-N.zip
  walk/<region>_<sky|far|mid|near|fore>.webp
  together/<companion>.webp
  roadgifts/<companion>.webp
  roads/<region>_<1|2>.webp
  steles/<region>_<0|1>.webp
```
File names exactly as above. Any number per batch; the region strips first, please.

## Thank you
If a region's strip makes the player feel they have truly left the mountain and arrived somewhere else, it's right.
