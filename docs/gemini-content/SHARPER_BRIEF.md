# Gemini brief: sharper redraws (118 pictures saved too small)

Hello Gemini! A quality check of the game measured every picture against the phone it is played on (a Pixel 10 Pro XL,
about 1,340 pixels across). These pictures are lovely, but they were saved **small**, so the phone stretches them to two
or three times their size and they read soft beside their neighbours. Nothing is wrong with what they show.

> Generated from the files by `scripts/sharper-brief.ts`; names are exact. A picture that is already full size is not listed.

## What we ask
- **A repaint at full size, not an enlargement.** An enlarged copy of the small file stays soft (we measure the real
  detail, not the canvas). Please paint the same picture again on the large canvas, with the detail it allows: lashes,
  hair strands, lace, embroidery, brush texture.
- **The same picture.** Same woman, pose, outfit, colours, place and light as the reference in `references/`. This is
  not a new scene and not a new outfit.
- **Her main portrait decides her face** (`references/portraits/<id>.webp`): face, age, hair, eyes, marks. Adult
  proportions, two arms, two legs, five fingers.
- **The finish of the reference.** Keep its style (the ink-and-watercolour ones stay ink-and-watercolour, the glossy
  painted ones stay glossy). `references/finish/` holds one full-size picture of each kind to match for sharpness.
- **Boudoir pictures stay as revealing as the reference**: the same lace lingerie and skin, not covered up; not explicit.
- **No text, frame, seal or signature.** File names exactly as listed.

| Part | Pictures | Canvas | Now |
|---|---|---|---|
| 1. Boudoir portraits | 48 | **1200 × 1600** (3:4) | 560 × 750 or 600 × 800 |
| 2. Bond scenes and shared scenes | 68 | **1920 × 1080** (16:9) | 900 × 502 |
| 3. Creatures | 2 | **1024 × 1024**, transparent background | 320 × 320 |

If the batch is too large for one go, please do them in this order: part 1 first (these fill the whole screen), then
part 2, then part 3.

## Part 1: boudoir portraits (48)
Each is shown across the full width of the phone on her page and in the Gallery. Reference: `references/lingerie/<file>`.

| Woman | Files (`lingerie/…`) |
|---|---|
| **Demoness Chi Lian** (`chilian`) | `chilian_lingerie_alt4.webp`, `chilian_lingerie_v2.webp` |
| **Dugu Xue** (`duguxue`) | `duguxue_lingerie_alt4.webp`, `duguxue_lingerie_v2.webp` |
| **War-Queen Feng Ling** (`fengling`) | `fengling_lingerie_alt4_test.webp`, `fengling_lingerie_v2.webp` |
| **Princess Feng Zhi** (`fengzhi`) | `fengzhi_lingerie_alt4.webp`, `fengzhi_lingerie_v2.webp` |
| **Hua Qian** (`huaqian`) | `huaqian_lingerie_alt4.webp`, `huaqian_lingerie_v2.webp` |
| **Empress Hua Qing** (`huaqing`) | `huaqing_lingerie_alt4.webp` |
| **Queen Leng Shuang** (`lengshuang`) | `lengshuang_lingerie_alt4.webp`, `lengshuang_lingerie_v2.webp` |
| **Lin Yue** (`linyue`) | `linyue_lingerie_alt4.webp`, `linyue_lingerie_v2.webp` |
| **Liu Qing** (`liuqing`) | `liuqing_lingerie_alt4.webp`, `liuqing_lingerie_v2.webp` |
| **Mei Ying** (`meiying`) | `meiying_lingerie_alt4.webp`, `meiying_lingerie_v2.webp` |
| **Ming Yue** (`mingyue`) | `mingyue_lingerie_alt4.webp`, `mingyue_lingerie_v2.webp` |
| **Qing Mo** (`qingmo`) | `qingmo_lingerie_alt4.webp`, `qingmo_lingerie_v2.webp` |
| **Su Qingxue** (`qingxue`) | `qingxue_lingerie_alt4.webp`, `qingxue_lingerie_v2.webp` |
| **Qin Shuang** (`qinshuang`) | `qinshuang_lingerie_alt4.webp`, `qinshuang_lingerie_v2.webp` |
| **Shen Lian** (`shenlian`) | `shenlian_lingerie_alt4.webp`, `shenlian_lingerie_v2.webp` |
| **Shen Yi** (`shenyi`) | `shenyi_lingerie_alt4.webp`, `shenyi_lingerie_v2.webp` |
| **Shu Yao** (`shuyao`) | `shuyao_lingerie_alt4.webp`, `shuyao_lingerie_v2.webp` |
| **Ye Wan'er** (`waner`) | `waner_lingerie_alt4.webp`, `waner_lingerie_v2.webp` |
| **Saintess Xing Lan** (`xinglan`) | `xinglan_lingerie_alt4.webp`, `xinglan_lingerie_v2.webp` |
| **Xiu Yin** (`xiuyin`) | `xiuyin_lingerie_alt4.webp`, `xiuyin_lingerie_v2.webp` |
| **Matron Xuan Ji** (`xuanji`) | `xuanji_lingerie_alt4.webp` |
| **Yan Ming** (`yanming`) | `yanming_lingerie_alt4.webp`, `yanming_lingerie_v2.webp` |
| **Ying Xue** (`yingxue`) | `yingxue_lingerie_alt4.webp`, `yingxue_lingerie_v2.webp` |
| **Fairy Yun Xi** (`yunxi`) | `yunxi_lingerie_alt4.webp`, `yunxi_lingerie_v2.webp` |
| **Zhao Linyu** (`zhaolinyu`) | `zhaolinyu_lingerie_alt4.webp`, `zhaolinyu_lingerie_v2.webp` |

## Part 2: bond scenes and shared scenes (68)
Her five bond scenes (`milestones/<id>_m1` to `_m5`) and the scenes two women share (`joint/<scene id>`). Each is the
painting of a story moment: shown full width, and again full screen when tapped. Their siblings are 1920 × 1080; these
came at 900 × 502. Reference: `references/milestones/<file>` or `references/joint/<file>`.

| File | Who | Scene |
|---|---|---|
| `milestones/chilian_m1.webp` | Demoness Chi Lian | Bond scene 1: “Whoever Looks Away Pours” |
| `milestones/chilian_m2.webp` | Demoness Chi Lian | Bond scene 2: “Kneel, Boy” |
| `milestones/chilian_m3.webp` | Demoness Chi Lian | Bond scene 3: “Everyone in My Line Leaves” |
| `milestones/chilian_m4.webp` | Demoness Chi Lian | Bond scene 4: “Crimson Silk, Rising Steam” |
| `milestones/chiyue_m4.webp` | Matriarch Chi Yue | Bond scene 4: “Eclipse” |
| `milestones/chiyue_m5.webp` | Matriarch Chi Yue | Bond scene 5: “Partner at the Edge of Heaven” |
| `milestones/fengling_m4.webp` | War-Queen Feng Ling | Bond scene 4: “The Tiger-Pelt Divan” |
| `milestones/fengling_m5.webp` | War-Queen Feng Ling | Bond scene 5: “Thirteen Banners, One Oath” |
| `milestones/fengzhi_m1.webp` | Princess Feng Zhi | Bond scene 1: “Weiqi at Dusk” |
| `milestones/fengzhi_m2.webp` | Princess Feng Zhi | Bond scene 2: “The Seal Pressed Twice” |
| `milestones/fengzhi_m3.webp` | Princess Feng Zhi | Bond scene 3: “Unpinned” |
| `milestones/fengzhi_m4.webp` | Princess Feng Zhi | Bond scene 4: “The Observatory After Midnight” |
| `milestones/fengzhi_m5.webp` | Princess Feng Zhi | Bond scene 5: “The Shadow Empress” |
| `milestones/huaqing_m4.webp` | Empress Hua Qing | Bond scene 4: “Crown Off” |
| `milestones/huaqing_m5.webp` | Empress Hua Qing | Bond scene 5: “Two Thrones, One Gate” |
| `milestones/lengshuang_m4.webp` | Queen Leng Shuang | Bond scene 4: “The Hearth in the Ice Palace” |
| `milestones/lengshuang_m5.webp` | Queen Leng Shuang | Bond scene 5: “Two Thrones, One Winter” |
| `milestones/linyue_m1.webp` | Lin Yue | Bond scene 1: “The Bitterest Tea in Cloudpeak” |
| `milestones/linyue_m2.webp` | Lin Yue | Bond scene 2: “Rain on the Herb Terrace” |
| `milestones/linyue_m3.webp` | Lin Yue | Bond scene 3: “Night Watch in the Sickroom” |
| `milestones/linyue_m5.webp` | Lin Yue | Bond scene 5: “A Thread No Script Can Read” |
| `milestones/qingcheng_m1.webp` | Gu Qingcheng | Bond scene 1: “An Audit of the Sect” |
| `milestones/qingcheng_m2.webp` | Gu Qingcheng | Bond scene 2: “Terms of a Kiss” |
| `milestones/qingcheng_m3.webp` | Gu Qingcheng | Bond scene 3: “Closed for the Day” |
| `milestones/qingcheng_m4.webp` | Gu Qingcheng | Bond scene 4: “Clause Three” |
| `milestones/ruoxi_m1.webp` | Bai Ruoxi | Bond scene 1: “Forty-Seven Marks on the Wall” |
| `milestones/ruoxi_m2.webp` | Bai Ruoxi | Bond scene 2: “The Prize for One Point” |
| `milestones/ruoxi_m3.webp` | Bai Ruoxi | Bond scene 3: “Bandages” |
| `milestones/ruoxi_m4.webp` | Bai Ruoxi | Bond scene 4: “Winner Chooses” |
| `milestones/ruoxi_m5.webp` | Bai Ruoxi | Bond scene 5: “Right Flank” |
| `milestones/shenlian_m1.webp` | Shen Lian | Bond scene 1: “Office Hours, Reversed” |
| `milestones/shenlian_m2.webp` | Shen Lian | Bond scene 2: “Taste Test” |
| `milestones/shenlian_m3.webp` | Shen Lian | Bond scene 3: “The Page She Saved” |
| `milestones/shenlian_m4.webp` | Shen Lian | Bond scene 4: “Twin Cauldron, After Midnight” |
| `milestones/shenlian_m5.webp` | Shen Lian | Bond scene 5: “Consort of the Nine Tripods” |
| `milestones/sutang_m1.webp` | Su Tang | Bond scene 1: “Gossip Hour” |
| `milestones/sutang_m2.webp` | Su Tang | Bond scene 2: “The Secret She Doesn't Sell” |
| `milestones/sutang_m3.webp` | Su Tang | Bond scene 3: “What the Maid Remembers” |
| `milestones/sutang_m4.webp` | Su Tang | Bond scene 4: “The Kettle Can Wait” |
| `milestones/sutang_m5.webp` | Su Tang | Bond scene 5: “Lady of the Teacup Court” |
| `milestones/waner_m1.webp` | Ye Wan'er | Bond scene 1: “Commentary From the Balcony” |
| `milestones/waner_m2.webp` | Ye Wan'er | Bond scene 2: “A Kiss for the Critic” |
| `milestones/waner_m3.webp` | Ye Wan'er | Bond scene 3: “Without the Fan” |
| `milestones/waner_m5.webp` | Ye Wan'er | Bond scene 5: “The Devotee in Crimson” |
| `milestones/xinglan_m4.webp` | Saintess Xing Lan | Bond scene 4: “Unforeseen” |
| `milestones/xinglan_m5.webp` | Saintess Xing Lan | Bond scene 5: “A Story With Two Authors” |
| `milestones/xuanji_m4.webp` | Matron Xuan Ji | Bond scene 4: “Warm Spring, Late Hour” |
| `milestones/xuanji_m5.webp` | Matron Xuan Ji | Bond scene 5: “One Scandal, Allowed” |
| `milestones/yemo_m4.webp` | Empress Ye Mo | Bond scene 4: “The Empress Dismisses Her Court” |
| `milestones/yemo_m5.webp` | Empress Ye Mo | Bond scene 5: “Consort, Both Ways” |
| `milestones/yunxi_m1.webp` | Fairy Yun Xi | Bond scene 1: “The Mist Misbehaves” |
| `milestones/yunxi_m2.webp` | Fairy Yun Xi | Bond scene 2: “A Hundred Years Without a Kiss” |
| `milestones/yunxi_m3.webp` | Fairy Yun Xi | Bond scene 3: “The Orphans She Raised” |
| `milestones/yunxi_m4.webp` | Fairy Yun Xi | Bond scene 4: “The Mist Bath Pavilion” |
| `joint/first_snow_spar.webp` | Bai Ruoxi and Su Qingxue | Shared scene: “First Snow Spar” |
| `joint/leaves_and_ink.webp` | Yao Ling and Xiu Yin | Shared scene: “Leaves and Ink” |
| `joint/nine_masks_at_the_lantern_festival.webp` | Mei Ying and Ye Wan'er | Shared scene: “Nine Masks at the Lantern Festival” |
| `joint/peaches_and_old_wine.webp` | Matron Xuan Ji and Shen Lian | Shared scene: “Peaches and Old Wine” |
| `joint/sparks_off_the_anvil.webp` | Yan Ming and Dugu Xue | Shared scene: “Sparks off the Anvil” |
| `joint/the_contract_she_bought.webp` | Liu Qing and Ming Yue | Shared scene: “The Contract She Bought” |
| `joint/the_rematch.webp` | Qin Shuang and Ying Xue | Shared scene: “The Rematch” |
| `joint/the_saint_falls_on_purpose.webp` | Su Qingxue and Ye Wan'er | Shared scene: “The Saint Falls on Purpose” |
| `joint/the_unwritten_page.webp` | Qing Mo and Saintess Xing Lan | Shared scene: “The Unwritten Page” |
| `joint/the_veil_lifted.webp` | Shu Yao and Mei Ying | Shared scene: “The Veil Lifted” |
| `joint/tribute_on_the_tiger_pelt.webp` | War-Queen Feng Ling and Yan Ming | Shared scene: “Tribute on the Tiger Pelt” |
| `joint/two_fated_brides.webp` | Shen Yi and Su Qingxue | Shared scene: “Two Fated Brides” |
| `joint/two_furs_one_fire.webp` | Ying Xue and Qin Shuang | Shared scene: “Two Furs, One Fire” |
| `joint/two_who_walked_out.webp` | Princess Feng Zhi and Gu Qingcheng | Shared scene: “Two Who Walked Out” |

## Part 3: creatures (2)
The first hunting ground’s creatures every player meets. As the other creatures: one creature, whole body, **facing
left**, feet near the lower edge, transparent background. Reference: `references/creatures/<file>`.

| File | Creature |
|---|---|
| `creatures/bamboo_hollows_mistweaver_moth.webp` | Mist-Weaver Moth (The Bamboo Hollows) |
| `creatures/bamboo_hollows_ruin_scavenger.webp` | Cloudpeak Ruin-Scavenger (The Bamboo Hollows) |

## What to deliver
One zip, or one per part:
```
lingerie/<file name as listed>.webp      1200 × 1600
milestones/<id>_m<n>.webp                1920 × 1080
joint/<scene id>.webp                    1920 × 1080
creatures/<id>.webp                      1024 × 1024, transparent
```
Thank you!
