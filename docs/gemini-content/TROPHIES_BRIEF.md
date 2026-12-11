# Gemini brief: Collection Log keepsakes (0 pictures)

Hello Gemini! This is a standalone brief. Please send your work back as zips with the folder layout under “What to
deliver”; it can come in batches (a region or two at a time).

> Generated from the game data by `scripts/trophies-brief.ts`; ids are exact. Pictures that already exist are not listed.

## What they are for
Every creature in the game's fourteen hunting grounds now and then leaves a **keepsake**: a part of it (a plume, a
horn, a spirit pearl) or something it carried or guarded (a jade token, a bell). The player collects them in a
**Collection Log**, a cabinet of slots filled one by one, so each keepsake is shown as a **single cut-out object**, like
an inventory icon: in the log's grid (about 60 px), and large (about 120 px) on the card that announces a find, where it
rises out of a gold glow. Until a keepsake has its own picture the game shows the creature's portrait instead, so the
creature paintings in `creatures/<id>` are good references for colours and motifs.

## Style
- The same hand-painted Chinese ink-and-watercolour (guofeng) look as the game's item icons and gear: confident ink
  outlines, soft layered washes, a touch of gold. Not pixel art, not 3D, not flat vector shapes.
- **One object, on its own**, as if laid on a display cloth: no creature, no hand holding it, no scenery.
- A guardian's keepsake (marked ★) is grander: more gold, a faint glow of its own.
- **Transparent background** (PNG or WebP with alpha). No frame, no text, no seals.
- **Canvas:** 1024 × 1024 px, the object centred, filling about 75% of it.

## What to deliver
`trophies/<id>.webp` (or .png), one picture per id below. The id is the creature's.


_All done._
