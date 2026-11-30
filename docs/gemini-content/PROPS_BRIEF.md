# Gemini brief: painted props for the gathering and crafting scenes (0 pictures)

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as zips
with the folder layout under “What to deliver”. They can come over several batches (suggested: the craft stations
and the first region's props first, then region by region).

> Generated from the game data by `scripts/props-brief.ts`; ids are exact. Pictures that already exist are not listed.

## What they are for
While you mine, chop, forage or craft, the game shows a small living scene: the region's ink-wash painting behind
(`references/regions/`), **the Sovereign** cut out on the left at work (`references/figures/`), and on the right
**what he works on**: the rock, the tree, the herb patch, the snare, or the cauldron, stove, anvil or desk. Today that
object is a simple drawing (`references/current/`) and it looks flat next to the paintings. Each picture here
replaces one of them. The game animates it itself (it shakes when struck, sways, cracks of light open in a rock,
picked buds glow, the fire and the brew pulse), so each picture is **one still object, cut out**.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the regions, the figures and the creature
  cut-outs in `references/figures/`: confident ink outlines, soft layered washes, texture strokes on stone and bark,
  a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **Rich but readable**: it is shown about 120–160 px tall on a phone beside a figure of the same height, so a clear
  silhouette and strong light-and-shade matter most; texture and detail inside.
- Light from the upper left, like the figures. A soft contact shadow under the object is welcome; nothing else.
- **Transparent background** (PNG or WebP with alpha). No ground plane, no scenery, no frame, no text, no seals, no people.
- Each material should look like itself and like its icon (`references/icons/`): copper glows orange in its seams,
  spirit crystal grows clear blue prisms, Fusang Sunwood wears a red-gold crown, and so on.

## The canvas
Each kind has its own canvas (see `references/canvas_<kind>.png`): the object sits **on the base line**, centred,
filling the box without being cut off.
- **Rocks (mining):** 1400 × 1000 px; base 40 px above the bottom; about 80% of the width, up to 75% of the height.
- **Trees (woodcutting):** 1200 × 1600 px; the trunk's foot centred, 80 px above the bottom; the crown may fill the top. The axe bites a little left of centre, low on the trunk, so keep the lower trunk visible.
- **Herb patches (foraging):** 1250 × 1000 px; base 25 px above the bottom; the blooms, buds or caps in the upper half (they glow when picked).
- **The snare (trapping):** 1100 × 900 px; base 20 px above the bottom.
- **Craft stations:** the canvas given with each; standing on the bottom edge.

## Part A: the craft stations
_All done._

## Part B: the snare
_Done._

## Part C: rocks (mining)
_All done._

## Part D: trees (woodcutting)
_All done._

## Part E: herb patches (foraging)
_All done._

## What to deliver
```
props-batch-N.zip
  props/craft/<station>.webp
  props/gather/<item id>.webp      (the file names above, exactly)
```

## Thank you
If a prop would sit happily in its region painting next to the Sovereign's figure, it's right.
