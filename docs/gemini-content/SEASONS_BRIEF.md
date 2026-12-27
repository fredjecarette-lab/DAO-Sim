# Gemini brief: the seasons (15 pictures)

Hello Gemini! A standalone brief. You already hold every companion's reference art: match each one's face, hair,
build and colours exactly. Send the pictures back as zips with the folder layout below (several zips are fine).

> Generated from the game data by `scripts/seasons-brief.ts`; file names are exact. Pictures that already exist are
> not listed.

The game now has **seasons**: winter, spring, summer and autumn, one real week each. Every companion wears two
outfits a season, takes the Sovereign to the weekly **Lantern Festival** in turn (and gives him a keepsake), and
each woman has **two boudoir sets a season** for her night seeing the season in with him.

**Style for everything:** the game's painted xianxia look, the same hand as the companions' existing art. No text,
no frames, no watermarks.

## 5. Season boudoir sets (15), `boudoir/<id>_<season>_<1|2>.webp`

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
- `boudoir/sutang_winter_2.webp` (Winter II): A peach lace dudou patterned with plum blossom, tied in a bow at the small of her back, matching lace briefs and thick cream woollen stockings to the thigh, at a frost-flowered window by lamplight, snow falling beyond.
- `boudoir/sutang_spring_1.webp` (Spring I): A sheer blush-pink gauze robe embroidered with peach blossom, hanging open over a mint-green lace bandeau and ribbon-tied lace briefs, kneeling over a tea tray on a petal-strewn veranda in soft spring rain.
- `boudoir/sutang_spring_2.webp` (Spring II): A short white lace shift, rain-soaked and clinging over peach lace briefs, an oiled rain cape slipping from her shoulders, wringing out her braids in a doorway with an armful of wet ribbons and blown petals.
- `boudoir/sutang_summer_1.webp` (Summer I): A mint-green lace halter dudou tied with ribbons at the neck and loose peach lace drawers rolled high, bare legs on a cool bamboo mat under a mosquito net, a cold teacup at her throat.
- `boudoir/sutang_summer_2.webp` (Summer II): A peach lace bralette and high-cut briefs, a long peach chiffon sash wound loose about her hips, braids undone, knee-deep in a moonlit mountain stream with fireflies drifting over the water.
- `boudoir/sutang_autumn_1.webp` (Autumn I): An amber velvet robe embroidered with osmanthus sprigs, open and slipping off both shoulders over a cream lace balconette, garter belt and sheer stockings, kneeling by a brazier with a basket of ledger pages.
- `boudoir/sutang_autumn_2.webp` (Autumn II): A russet lace corset laced up the front with ribbons and gold lace high-cut briefs, a maple-red shawl round her elbows, dancing barefoot in a moonlit courtyard among swirling red maple leaves.

### Yao Ling (`yaoling`)

- `boudoir/yaoling_winter_1.webp` (Winter I): Curled sleepily by a crackling fire in a paper-walled herb house among dormant pots, in a cream lace bralette and high-cut briefs, a thick white fur throw slipping open off one bare shoulder, frost ferns on the screens.
- `boudoir/yaoling_winter_2.webp` (Winter II): Sitting in a steaming wooden tub of herbal water by a snowy window, in a short emerald lace slip patterned with leaves, soaked and clinging, her toes resting on the rim, the first snow falling beyond.
- `boudoir/yaoling_spring_1.webp` (Spring I): Lying among blossoming herbs on the terrace at dawn in a pale-green lace teddy under an open gauze robe embroidered with peony buds, dew beading her skin, tiny vines curling round her ankles.
- `boudoir/yaoling_spring_2.webp` (Spring II): Laughing in the spring rain in a bamboo grove, soaked through, in a spring-green lace dudou patterned with lingzhi and high-cut lace briefs, a sheer wrap skirt open at one side, hair full of wet petals.
- `boudoir/yaoling_summer_2.webp` (Summer II): Sitting beneath a thin waterfall in a hidden fern pool, in a white lace camisole edged with green and short lace drawers, soaked transparent, droplets on her bare shoulders, sunlight through ferns.
- `boudoir/yaoling_autumn_1.webp` (Autumn I): Sitting on a moonlit bed of moss among golden ginkgo leaves, an amber velvet robe sliding down her back over a gold lace bralette and briefs, golden spore dust glittering on her bare shoulders.
- `boudoir/yaoling_autumn_2.webp` (Autumn II): Curled in a hammock strung between bamboos under an autumn moon, a russet lace bralette and high-cut briefs under an open sheer olive-green robe, gold dust in her hair, red leaves falling round her.

## What to deliver
```
seasons/<season>.webp
lantern/<companion id>.webp
keepsakes/lantern_<companion id>.webp
looks/<companion id>_<slot>.webp
boudoir/<companion id>_<season>_<1|2>.webp
```
