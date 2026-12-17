# Gemini brief: the tale's key moments, the companions' stories, and the crafting poses (0 pictures)

Hello Gemini! Four parts this time. You already have all the game's art: wherever this brief names an earlier
picture, please look it up and match it (faces, clothes, colours, style). Send your work back as zips with the
folder layout under “What to deliver”; batches of any size are welcome.

> Generated from the game data by `scripts/scenes-brief.ts`. Pictures that already exist are not listed.

## Part A: CGs for the key moments of the tale (0)
Until now each chapter of the main story had one painting. Now the moments that matter most get their own CG:
**every scene that ends in a stance choice, and each chapter's finale.** The CG heads the story scroll while the
player reads that scene (full screen on a Pixel 10 Pro XL, the painting across the top, its top behind the status
bar and camera) and fills the screen again when the choice plays out.

- **1920 × 1080 px** (16:9), like your chapter paintings in `chapters/` (same hand-painted guofeng style).
- Keep faces and the key action in the **middle band**: the top 10% sits behind the status bar.
- **The moment itself, at its height:** the dilemma before the choice, the blow, the reveal; dramatic light, a clear
  focus. The Sovereign (Mo Xuanye, as in your hero paintings `hero/hero_*.webp`) is usually in it, often from
  behind or in profile so the scene leads. Companions present are listed with their portrait file.
- No text, no borders, no watermark.



## Part B: cut-out poses for the crafting scenes (0)
The crafting scenes (the kitchen, the alchemy cauldron, the forge, the talisman desk, body tempering) and the Herb
Terrace now show the Sovereign as a painted cut-out at work, swapping between two poses on every beat, exactly like
the gathering scenes. Please paint them **exactly like your gathering poses** (`figures/gather/mining_raise.webp`,
`figures/gather/logging_strike.webp` and the others): the same Sovereign in his jade novice robes, the same canvas
and scale (**1000 × 1250 px**, transparent background, feet on the line 60 px above the bottom, facing right, full
figure, a clear silhouette). The station itself (stove, cauldron, anvil, desk, herb bed) is drawn by the game: paint
only the figure and what is in his hands.

| File | Pose |
|---|---|


## Part C: each companion's tale (0)
Every companion has a personal tale of four chapters. When a chapter is done it plays as a full-screen scene, and
until now it showed two framed portraits on a stock background. Each chapter now gets **its own CG of that moment**.

- **1920 × 1080 px** (16:9), exactly like their bond scenes in `milestones/` (same style; keep the faces as there).
- Faces and the key action in the **middle band** (the top 10% sits behind the status bar).
- The companion leads; the Sovereign (as in `hero/hero_*.webp`) is often with them, from the side or behind.
  **Not intimate or revealing** (the tale is their story, not a night scene); the mood follows the text.



## Part D: each companion's turning-point talks (0)
Talks with a companion play in the dialogue screen over a painting that fills the phone: the text sits in a card at
the bottom, so the **top two thirds of the painting are what shows**. Three talks per companion (their first real
talk, the middle one and the last) now get their own painting instead of the usual portrait.

- **1080 × 1350 px** (portrait 4:5), the same style as the portraits; the companion large, in the scene the text
  describes (the Sovereign may be at the edge or implied, as if you sit across from them).
- Faces in the **upper-middle** of the picture, below the top 10% (the phone's bar) and above the bottom third
  (the dialogue card covers it).
- Not intimate or revealing: these are conversations; the mood follows the text.



## What to deliver
```
scenes-batch-N.zip
  story/<beat id>.webp          (Part A)
  tale/<id>_<1-4>.webp          (Part C)
  talks/<talk id>.webp          (Part D, portrait 4:5)
  figures/gather/<id>.webp      (Part B, transparent)
```
Use the file names above exactly.
