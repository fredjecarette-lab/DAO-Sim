# Gemini brief: the seasons (2 pictures)

Hello Gemini! A standalone brief. You already hold every companion's reference art: match each one's face, hair,
build and colours exactly. Send the pictures back as zips with the folder layout below (several zips are fine).

> Generated from the game data by `scripts/seasons-brief.ts`; file names are exact. Pictures that already exist are
> not listed.

The game now has **seasons**: winter, spring, summer and autumn, one real week each. Every companion wears two
outfits a season, takes the Sovereign to the weekly **Lantern Festival** in turn (and gives him a keepsake), and
each woman has **two boudoir sets a season** for her night seeing the season in with him.

**Style for everything:** the game's painted xianxia look, the same hand as the companions' existing art. No text,
no frames, no watermarks.

## 5. Season boudoir sets (2), `boudoir/<id>_<season>_<1|2>.webp`

**Portrait 3:4, 1200 × 1600 or larger.** Intimate portraits of each woman, two sets a season, shown after her
first night with the Sovereign and during her night seeing the season in.

- **Style: paint these exactly like the boudoir paintings you made for the realm maidens' nights** (`realmnights/`,
  e.g. `yunxi_robe_front`, `chilian_silk_back`; the zip's `references/style/` has some): the same soft, painterly
  finish, candle and lantern light, rich colour, intimate framing, her face and expression the heart of it.
- **Lace lingerie, always showing.** Every set is a lace lingerie set, clearly visible: that is the heart of each
  picture. A previous batch covered the women up: please don't.
- **The season frames it, never hides it.** One seasonal layer worn open, slipping off or sheer: an open fur coat in
  winter, a sheer blossom gauze robe in spring, the lightest silk by the water in summer, an open brocade robe or a
  shawl at the elbows in autumn. The place, weather and light show the season (snow at the window, blossom and rain,
  moonlit water and fireflies, falling leaves and a harvest moon).
- Paint each set as written below: revealing and sensual, tasteful, never explicit. All eight sets of a woman must
  differ (colour, lace, cut, setting), in her own colours.
- Set 1 and set 2 of a season belong to the same night: the same mood, a change of clothing or place between them.
- She alone in the frame (the Sovereign at most as a hand or shoulder at the edge).
- **Yao Ling and Su Tang are grown women** (about 21 and 20). Their twin buns and small build led earlier batches to draw them girlish, and those paintings were taken out of the game. Paint each with an adult's face (defined cheekbones and jaw, eyes no larger than the other women's), a woman's proportions, and an adult's height beside Mo Xuanye (her head at his chin); never a round doll's face. A painting that draws either one childlike is not placed.

### Su Tang (`sutang`)

- `boudoir/sutang_winter_1.webp` (Winter I): An apricot lace bralette and high-cut briefs under a quilted jacket lined with rabbit fur, hanging open and shoved to her elbows, kneeling bare-legged by a glowing brazier in a little room hung with ribbons, snow on the sill.
- `boudoir/sutang_summer_1.webp` (Summer I): A mint-green lace halter dudou tied with ribbons at the neck and loose peach lace drawers rolled high, bare legs on a cool bamboo mat under a mosquito net, a cold teacup at her throat.

## What to deliver
```
seasons/<season>.webp
lantern/<companion id>.webp
keepsakes/lantern_<companion id>.webp
looks/<companion id>_<slot>.webp
boudoir/<companion id>_<season>_<1|2>.webp
```
