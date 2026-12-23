# Gemini brief: cut-out figures for the hunting, gathering and crafting scenes

Hello Gemini! This is a standalone brief: everything you need is in this zip. Please send your work back as
zips with the folder layout under “What to deliver”. There are **1 pictures**; they can come over several
batches (suggested order: Part A, then Part B for the first ten companions, then the rest).

> Generated from the game data by `scripts/figures-brief.ts`; ids and names are exact. Pictures that already exist are not listed.

## What they are for
The game shows a small scene while you hunt or gather, like a living diorama: the region's ink-wash painting
behind, **the Sovereign** on the left facing right, a **companion** a step behind, and the creature (or the ore
vein, tree, herb patch…) on the right. The game animates the figures itself (lunges, recoils, swings, walking),
switching between your poses at the right moment, with its own effects (slashes, sparks, splashes). So each
picture is **one still pose of one full figure, cut out on a transparent background**.

## Style (all parts)
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the creature cut-outs in `references/creatures/`:
  confident ink lines, soft washes, a little gold. Not pixel art, not 3D, not anime cel-shading.
- **Full figure, side view (three-quarter at most), facing right** (towards the creature), whole body in frame.
- **Transparent background** (PNG or WebP with alpha). No ground, no shadow, no frame, no text, no seals.
- The figures are shown small (about 110 px tall on a phone), so: **a clear silhouette**, bold shapes, the pose
  readable at a glance; fine detail matters less than the outline.

## The canvas (the same for every figure)
- **1000 × 1250 px** (4:5), transparent. See `references/canvas_guide.png`.
- **Feet on the line 60 px above the bottom edge**; an adult stands about **1000 px tall** (head 190 px from the top).
  Same scale for everyone, so the Sovereign and companions stand together correctly.
- The figure's centre on the canvas's centre line; leave room in front for a weapon swing (the canvas is the
  limit: nothing cut off).
- Smaller objects (the flying sword) sit on the same canvas at their real size next to a person.

## Part A: the Sovereign (the player)
Mo Xuanye in his starting **jade novice robes** (see `references/hero/`: same face, hair, robes and colours in
every pose). Young, composed, a quiet menace; a jian (straight sword).

_All done._

## Part B: the companions (one figure each)
One full figure per companion, **standing ready to fight beside the Sovereign**, facing right, in their usual
outfit (use their portrait in `references/companions/` for the face, hair, clothes and colours). The pose should
say who they are and how they fight (their role and signature skill are listed; Vanguards hold a weapon ready,
Tacticians a fan, instrument, seal or bow, Supports a healing or warding gesture). A little simpler than their
portraits is fine; the silhouette and colours must make them recognisable at a small size.

| File | Companion | Role · signature skill (hunting effects) | Reference |
|---|---|---|---|
| `figures/companions/ruoxi.webp` | Bai Ruoxi | Vanguard · Shattered Glacier Thrust (Fights beside you, Quickens you) | `references/companions/char_ruoxi_base_1794906494014.webp` |

## Part C: the Sovereign gathering
Same Sovereign, same robes (sleeves can be tied back), each tool in hand. Two poses per craft; the game swaps
them on every action.

_All done._

## What to deliver
```
figures-batch-N.zip
  figures/hero/<pose>.webp          (Part A)
  figures/companions/<id>.webp      (Part B)
  figures/gather/<pose>.webp        (Part C)
```
File names must be exactly the ids above (lowercase, no spaces). Transparent background, 1000 × 1250.

## Thank you
If a figure would look at home standing in front of `references/scene_backdrop.webp` next to a creature from
`references/creatures/`, it's right.
