# Backlog (ideas to pick up later)

## The Sovereign's Wardrobe (next Gemini brief: outfits & stances)

**Goal:** a cosy long-term collection to work towards: about **20 outfits × 5 stances** (100 portraits),
unlocked through play, so there is always a next look to earn.

### Today
- 5 outfits (`COSTUMES` in `src/data/gameData.ts`): Cloudpeak Jade, Crimson War-Marshal, Snow-Jade Immortal,
  Fated Sovereign Obsidian, Nine-Heavens Imperial. Each has a small bonus (Power, Qi, tap Qi, breakthrough).
- 3 stances (`ProtagonistPoseId` in `src/types/game.ts`): `sovereign`, `blade`, `ascend`; art at
  `src/assets/images/hero_<outfit>_<stance>_<timestamp>.webp`.
- Unlocks are hard-coded checks in `isCostumeEligible` (realm, alignment, renown, influence, domains).

### For the Gemini brief (content + art)
- **15 new outfits**: name, one-line subtitle, colour accent, the occasion/story behind it, and a proposed
  unlock that matches something the player already does. Ideas: a realm reached, a Bond Ladder rung with a
  specific companion (her gift to you), a Secret-Realm Expedition completed N times, a guardian beaten,
  Sect Bounties completed, a skill reaching Lv 60/99, a hall reaching Grand, a festival/season, Samsara.
- **2 new stances** (5 in all), e.g. a seated meditation/tea stance and a relaxed/off-duty stance, so the cosy
  outfits have cosy poses. Names + a one-line pose description each.
- **Art**: 20 × 5 portraits, same face and canon as the current hero art, 3:4, full resolution (PNG or WebP;
  we convert to WebP Q90 without shrinking), named `hero_<outfit>_<stance>.webp`. Locked silhouettes come from the art itself (CSS).
- Bonuses stay small and mostly cosmetic (collection, not power creep); maybe a set bonus for owning N outfits.

### Code work (Claude), roughly one batch
- Make outfits data-driven: an `unlock` condition per outfit instead of `isCostumeEligible` branches.
- Extend `ProtagonistPoseId` to 5 stances (old saves keep their stance).
- A Wardrobe screen: grid of outfits with locked silhouettes + "how to unlock", stance picker, a "new outfit"
  toast when one unlocks, and the collection count (n/20) in the Archive/Chronicle.
