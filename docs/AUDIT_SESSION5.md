# Narrative audit, Session 5: the world around the companions

This session read the text around the companions (pair arcs, court and joint scenes, gatherings,
echoes, domain courts, maiden questlines, dispatches, the tutorial, lore, the world and Spirit Walk),
re-read the main-story beats changed since Session 1, and cleared the Session 4 leftovers.
It was sampled and script-led:
- one new sweep (`world.ts`) ran the Session 4 checks over all 718 pieces of world text;
- two new scripts found and fixed patterns that no earlier check covered (straight quotes, and speech
  in single quotes in the main story);
- reading went to the most-seen pieces first: early chapters, early pairs, the first dispatches, the
  tutorial, and each sovereign's court opening.

Who read what:
- **Main session:** the leftovers, the main story, dispatches, the tutorial, chapter echoes, gathering
  lines, joint scenes, lore, the world and Spirit Walk, and every engine change.
- **Helper A:** the ten domain courts and maiden questlines (court openings against the chapter climax,
  Xing Lan's and Chi Yue's courts in full), then the realm campaign texts.
- **Helper B:** pair arcs and court scenes (eight arcs and all 22 court scenes of chapters 2–4 in full,
  plus spot reads of later ones), then three worn pet phrases.

Neither helper edited `src`. Each wrote exact patches to its own file. I dry-ran every file against the
live tree, reviewed samples of every kind of change, and applied them with
`scripts/narrative/apply-patches.ts`, which refuses any `old` string that doesn't occur exactly once.
My own edits went through the same tool, or through a script that does the same (the quote fixes).

`check-all.sh` (lint, `audit:text`, `audit:dialogue`, `npm test`) was clean before every commit.

HELPER_NUMBERS

## What I sampled, and why

| File group | Read | Why these |
|---|---|---|
| Pair arcs (`pairArcsA/B`) | 8 arcs in full, all of effective chapter 5 or earlier; 3 later arcs spot-read (helper B) | The earliest arcs between the earliest companions are the ones most players see |
| Court scenes | All 22 of chapters 2–4, 9 later ones (helper B) | Same |
| Joint scenes | The invitation rules in full; 3 scenes with their repeats | The rule mattered more than the prose: see decision 1 |
| Gathering lines | Banquet, hot spring and council in full; the tryst gate | They play in every gathering, for everyone |
| Echoes | All 12 chapter echoes and their display rule; Lin Yue's first echo talk | The chapter echoes are the first thing a reborn player reads in each chapter |
| Domain courts | For all ten: the first greetings, the first three news items, the first two petitions, the maiden steps; Xing Lan's and Chi Yue's courts in full (helper A) | Session 4, leftover 2: how each court opens against its chapter's climax |
| Maiden questlines (`skillsAndQuests`) | All 30 steps (helper A) | They are short and every sovereign has them |
| Dispatches (`storyQuests`) | 30 of 50: every companion thread, the flag events, the late Heavenly Script ones | Companion dispatches are among the first texts a new player sees, and they repeat |
| Tutorial | Every step | Every player reads it in the first ten minutes |
| Lore Archive | The Heavenly Script entries and their unlock rules | They are where a spoiler would hurt most |
| World and Spirit Walk | The city descriptions and greetings; the companion walks | The first walks meet Lin Yue, Wan'er and Qingxue before they join |
| Main story | Every beat changed since Session 1 (`git diff df889ce`) | Plan scope |

## Scripts

| Script | What it does | Found | Fixed |
|---|---|---|---|
| `quotes.ts` | Every string literal in `src/data` with speech in straight "quotes"; `--fix` curls them (opening after a space, `*`, `(` or an opening mark; after a dash it follows the pairing), including the static parts of `${…}` templates | 8,147 strings in 22 files: talksB/C, lifeB/C/F/G/H, packB/C, courtsB, the roster's pulse lines, the dispatches, the tutorial… | All. One mixed string fixed by hand. `audit:text` now has a `straight-quotes` check, so they can't come back |
| `dumpworld.ts` | Readable dump of the world files (pairs, court, joint, gather, echoes, domains, maiden, dispatch, lore, world, walk, tutorial, chapters) for reading and for helpers | n/a | n/a |
| `lib.ts` `worldUnits()` | Loads the world text as units with its cast (present by construction), earliest chapter, gates and flag; dispatches parse their `hasRecruited` and realm conditions | 718 units | n/a |
| `world.ts` | The Session 4 checks over the world units: COSTAR, SOD, PARTNER, LATE, PAST, KISS (no milestone gate in these files) and REUNION (Ming Yue and Liu Qing without `bond_mingyue_complete`) | 146 COSTAR (none LATER after the dispatch fix), 23 KISS, 10 SOD, 3 PAST, 1 REUNION | Every row triaged: see below |

What `world.ts` found, by tag:
- **KISS (23):** kisses with the Sovereign in court farewells, petitions, pair arcs and court scenes,
  none of which has a milestone gate. Feng Ling's farewell, three petitions, three pair arcs and two
  court scenes are now near misses in voice. Kept: wed-stage greetings (the wedding now waits for
  milestone 4), kisses between the two women of a romance pair, and kisses on the hand, wrist or brow.
- **SOD (10):** Sons of Destiny settled in text that plays on every path: Lin Feng's "splintered" ring,
  Mu Qingyang's cauldron "cold in her storehouse", Duan Lie "broken", Jiang Wuya's "thinner thread",
  Cang "fled toward the Starfall Court" (Session 4 fixed this in Hua Qing's bond step but not her court),
  Fang Yi's eye. All now read true on the three outcomes.
- **REUNION (1):** a dispatch put Ming Yue and Liu Qing on the window bench together before their reunion.
  It now waits for `bond_mingyue_complete`.
- **PAST (3):** two court scenes looked back on the tournament from chapter 2 (now chapter 3); Ye Mo's
  "morning after the eclipse" maiden step now reads true on every timing.
- **COSTAR:** all mentions, ceremony guests or locals, except eight named presences in pair arcs and court
  scenes (reworded) and Bai Zhan in Yan Feiyan's steps (leftover 4).

Patterns found by reading, fixed across all files:
- **Speech in single quotes in the main story.** Every main-story beat wrote speech as 'this', with no
  curly quotes at all (56 speeches). Now “curly”. Single quotes stay for written words (a slip of paper,
  an inscription) and for quotes inside speech, which is the house convention elsewhere.
- **-ize spellings** the lint missed (`monopolize`, `weaponized`, `itemize`). Fixed; the lint list now
  covers fourteen more stems.

## Engine changes (small, opt-in where possible)

- **Joint scenes wait for milestone 4 with both women** (`eligibleJointScenes`; `JointScene.minMilestones`,
  default 4). A test covers it.
- **The pavilion:** the "bold pavilion kiss" waits for her milestone 2; the canopy (fade to black) needs
  every guest to be a woman past milestone 4; the tryst occasion is disabled until then, and says why.
- **Domain weddings wait for bond scene 4** (`WEDDING_BOND_SCENES`), shown as a requirement chip. The
  wedding scene's vow line no longer gets straight quotes wrapped around curly ones.
- **Realm campaigns open with their sovereign's chapter** (`RealmTarget.minChapter`, Yun Xi 2 … Chi Yue
  11). The locked list says "Chapter N". This also makes "Resolve 2 domains (Crimson Lotus Gorge)" mean
  the Gorge, since nothing else is open yet.
- **Pair-arc choices** take `notFlag`, `realmIndex`, `minRenown` and `minDread`. A choice hidden only by
  an idle-game gate shows locked with its reason (`choiceLockHint`), so players learn it exists.
- **Locked talk options name the realm** ("Req Golden Core", not "Req Higher Realm").
- **Chapter echoes** show only for chapters the last life reached, and the label reads "Samsara echo",
  not a second "The Script remembers".
- **Dispatches:** `DISPATCH_TEMPLATES` is exported for the scripts; Lin Yue's broth reads the player's
  choices (a `text: (s) => …` branch); the auction dispatch waits until Fang Yi is unsettled.

DECISIONS

LEFTOVERS

MEDIUM
