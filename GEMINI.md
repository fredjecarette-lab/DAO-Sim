# Instructions for Gemini (and any other agent working in this repo)

## Adding lingerie portraits (up to 3 per woman)

The game rotates a woman's lingerie portraits in intimate moments, and only after her first night
(her milestone 4), so they never appear in early or ordinary conversations. For that to work, new
lingerie portraits must go in **one specific place**.

### 1. Save the files
- Folder: `src/assets/images/`
- Name: `<id>_lingerie_<n>.webp`, where `<id>` is her companion id and `<n>` is 1, 2 or 3.
  Examples: `linyue_lingerie_1.webp`, `linyue_lingerie_2.webp`, `qingxue_lingerie_1.webp`.
  (PNG or JPG is fine too: run `npm run optimize-images` afterwards and it converts them to WebP and updates the paths.)
- Shape: 3:4 portrait, like her other portraits. Same face, hair, painted ink style and canon age as her
  base portrait (`docs/ILLUSTRATION_PLAN.md`, Track A2, has the prompt and the content limits:
  non-explicit, adult, women only).
- Companion ids: `linyue sutang waner qingxue shenlian ruoxi mingyue qingcheng chilian yunxi huaqian
  zhaolinyu liuqing fengzhi yaoling xiuyin xuanji qinshuang yingxue lengshuang duguxue yanming fengling
  meiying shuyao yemo shenyi qingmo huaqing xinglan chiyue`.

- Each must be a **new** picture. Her existing lingerie portrait (`<id>_lingerie_alt4.webp`, pose 4) is
  already in the rotation; a copy of it under another name is refused by `npm test`.
- Keep files small: WebP, at most 1200 px tall (about 150–300 KB). Large JPGs can exceed AI Studio's snapshot
  limit; `npm run optimize-images` converts and shrinks anything in `src/assets/images/`.
- The images must reach the GitHub repo (in `src/assets/images/`) for the game to use them; files that exist
  only in an AI Studio workspace are not part of the game.

### 2. Register them in `COMPANION_LINGERIE` (and nowhere else)
Open `src/data/companionIllustrations.ts` and add her entry to `COMPANION_LINGERIE`:

```ts
export const COMPANION_LINGERIE: Partial<Record<string, string[]>> = {
  linyue: [
    "/src/assets/images/linyue_lingerie_1.webp",
    "/src/assets/images/linyue_lingerie_2.webp",
    "/src/assets/images/linyue_lingerie_3.webp",
  ],
  // one entry per woman, at most 3 paths each
};
```

**Do not add lingerie images to `COMPANION_ART_SETS`, and do not reorder it.** That list is a fixed
ladder: 0 Courtyard, 1 Pavilion, 2 Sect Craft, 3 Evening Glow, 4 Candlelit Silk (her original lingerie
portrait), and for the ten domain sovereigns 5 Domain Sovereign. Anything added there counts as an
everyday pose and would show in ordinary talks. To upgrade her original lingerie portrait, replace the
image file at pose 4 in place (same file name) instead.

### 3. What the game then does (no other code needed)
- Rotates her lingerie portraits (pose 4 plus your extras) in fade-to-black and sultry moments she has
  chosen, in shared nights with another woman, and in her milestone-4 scene.
- Shows none of them before her milestone 4 (the evening pose stands in), in ordinary conversations, in
  bond-quest steps, or at the milestone-5 ceremony.
- The Lore Archive's art gallery fills up by itself: a picture appears there once the player has seen it
  in the game (lingerie also needs milestone 4, and shows as "Candlelit Silk I, II, III"). New images
  need no gallery code; they are counted automatically.

### 4. Check before you commit
```
npm install            # only if node_modules is missing; do not commit package-lock.json
npm run lint
npm test               # two tests check that every path exists, that pose 4 is lingerie,
                       # and that lingerie never shows before milestone 4 or in ordinary talks
bash scripts/narrative/check-all.sh    # must print the all-clear
```

## Git rules (please follow them: they protect everyone's work)
- Work on a **new branch** (for example `gemini/lingerie-portraits`), commit there, and open a pull request.
- **Never push to `main` directly, never force-push (`--force`), and never rewrite history** (no rebase or
  reset of commits that are already pushed). If a push is rejected, fetch and merge; don't overwrite.
- Only change the files your task needs (for lingerie: the images and `COMPANION_LINGERIE`).
- Story text conventions (if you ever touch text): British spelling, “curly quotes” for speech,
  *asterisks* for actions, and the Sovereign's name as `{name}`, `{fullName}` or `{surname}`
  (`docs/STORY_BIBLE.md` §2).
