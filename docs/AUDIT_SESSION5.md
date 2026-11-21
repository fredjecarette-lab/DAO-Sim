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

Patches applied: 80 from helper A (53 on the courts and maiden steps, 26 on the realm campaigns, Feng
Ling and Xuan Ji, plus 2 of mine on top), 257 from helper B (65 on pair arcs and court scenes, 192
trimming pet phrases), and about 40 of mine, besides the 8,147 quote fixes. Over the session 60-odd
files changed.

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

## The leftovers from Session 4

| # | Leftover | Status |
|---|---|---|
| 1 | 20 never-read flags (Lin Yue, Su Tang, Bai Ruoxi, Ming Yue) | Done. Three in-scene callbacks: the proposal strikes out "Pending" in Lin Yue's ledger; Ming Yue's reunion letter remembers the jealous answer; Qin Shuang's first talk remembers Ruoxi's "Come lose in person". Seventeen epilogue lines. `sutang_kissed` was kept: it is a real choice (the third option waits for Lantern Night). `unread-flags.sh` is clean for all four |
| 2 | Sovereigns' courts against their chapter climax | Done (helper A, and an engine gate): see decision 4 |
| 3 | Chapter 9's loose order | Watched in the court and arc samples; nothing retold. The Jade Hall is now never staged by the Upper Citadel campaign either |
| 4 | Bai Zhan in Yan Feiyan's steps | Done: he comes up the mountain for the ration list and the banner, joined or not; t10's front rank speaks instead |
| 5 | 25 `costars.ts --later` rows | Read: all letters, mentions or life talks that play long after the co-star arrives. No change |
| 6 | Fuzzy pairs | Sampled at threshold 6 (27 rows): every talk is gated after its milestone or is a deliberate rematch (Han Feng's t08) |
| 7 | Pet phrases in the central ten | Su Tang's "between you and me" and Ming Yue's "not one sour note" kept as voice. Trimmed by helper B: Han Feng's gourd taps from 95 to 14, Shen Lian's "a hundred and forty" from 35 to 10, Chi Lian's "three hundred years" from about 102 to 15, each kept where the gesture or the number lands |
| 8 | The epilogue's length | Left for Session 6 (about 250 flag fates now) |

## Director's decisions

1. **The order of firsts is a rule of the whole game, not only of the bond story.** Session 4 enforced it
   in talks, moments, Living Together and echoes. This session found four systems that skipped it:
   shared nights with two women (affection only), the pavilion's kiss and canopy (affection 45), domain
   weddings (affection 88–92, with a wedding night), and choices in pair arcs, court scenes and dispatches
   that kiss or spend the night. The first three now wait for the milestone in the engine; the last three,
   which have no milestone gate, are near misses in voice ("Not tonight, my lord. I want you to wonder").
   Bible §2 now says so.
2. **Speech is in curly quotes everywhere.** About a third of the game (talksB/C, five life files, two
   pack files, the domains B courts, the pulse lines, the dispatches, the tutorial) and every main-story
   beat used straight or single quotes. A mechanical fix, but it is the first thing a reader of AAA prose
   notices, and the lint now holds it. Written words (a note, an inscription) keep single quotes.
3. **A realm campaign wins the realm, not the hero.** The ten campaigns each told their chapter's climax
   a second time, often with another ending (Qin Haoran "falls in three strokes before the frozen court"
   before the lake; Lin Feng's luck swallowed before chapter 2 decides it). Now the campaign breaks the
   Son's faction, blockade or followers, and his fate stays with the climax beat, on all three outcomes.
   With decision 4 this makes the campaign the *setup* of the climax instead of a spoiler of it.
4. **No court opens before its chapter.** Courts opened on realm status alone, and realms were gated only
   by gate level and power, so the Gorge could fall in chapter 2 and the Eclipse anywhere in chapter 10.
   Rather than rewrite every court for every timing, `RealmTarget.minChapter` (helper A's proposal) ties
   each campaign to its sovereign's chapter. Court text was also made path-neutral (helper A), so it reads
   true whenever in the chapter the court opens.
5. **A maiden questline is not the bond quest.** Feng Ling's, Hua Qing's, Xing Lan's and Chi Yue's maiden
   steps were their bond steps under the same titles, so players played them twice. Helper A wrote twelve
   new steps from each sovereign's own court material (Hua Qing's late Dao partner's name, Xing Lan's glass
   room, Chi Yue's wine on a Monarch's tomb). Ye Mo's questline was renamed for the same reason.
6. **Dispatches remember.** They repeat once all are seen, so a fixed line goes stale: Lin Yue's broth
   now knows whether you told her about the black knot or cut it; the auction dispatch stops once Fang Yi
   is settled; the Ming Yue and Liu Qing dispatch waits for the reunion; Qin Shuang no longer quotes
   Haoran's "destiny" with pride.
7. **Pair arcs can react to the idle game.** None did (helper B). Choices now take realm, renown and dread
   gates, shown locked with their reason, and three early arcs use them as models (decision 9).
8. **The tutorial is in the world.** Lin Yue spoke as a resident three steps before she arrives at the
   gate; those steps are now Fate Sight, the memory of your first life. There are no "Cloudpeak elders" in
   the ruins of chapter 1: the supplies come from the old sect's buried stores. Not every sovereign is
   "promised to a fated hero".
9. **Chapter echoes only remember what the last life reached.** A reborn player who stopped at chapter 5
   was told the Script remembered the Upper Tribunal falling.
10. **Kept as written:**
    - Written words in single quotes (letters, inscriptions, seal-script), the house convention.
    - The Lore Archive's realm-index unlocks: they match the rumour dispatches, and the Scribe's entry
      waits for Mahayana, after the chapter-10 reveal.
    - Chi Lian's wrist kiss at the sworn greeting, Ye Mo's illusion blowing a kiss, kisses between the
      women of a romance pair.
    - The joint scenes' close-friend nights, under the owner's Session 3 call; they now come after milestone 4.
    - Han Feng's tourney prince is a cousin of his own prince (helper B's open question), so the arc can play
      before his talks reveal where the prince is.


## Leftovers for Session 6

1. **The epilogue** has about 250 flag fates, plus the realms and endings. Judge how many a typical player sees, and whether
   the screen needs grouping by companion (Session 4, leftover 8).
2. **Courts don't react to the idle game.** Greetings depend only on the bond stage (helper A). A
   `req` on a greeting, or one renown and one dread greeting per court, would surface growth cheaply.
3. **City texts are static.** "Lately every auction ends the same way" (Jade Harbour) stays true forever.
   A `desc: (s) => …` like the dispatches' would let cities move on after their chapter.
4. **`withCompanions` on court scenes and pair-arc steps** (helper B, and continuity notes §2): skip, not
   block, until named co-stars have joined. Tie Shan's shield in `temper_and_edge` and Su Tang's betting
   book are the cases left.
5. **A flag when a milestone is reached** (`ms_<id>_4`), so a pair arc could earn a real shared night
   instead of always writing a near miss (helper B).
6. **The `conquered` objective counts any realm.** `minChapter` makes this mostly moot (only the right
   realms are open), but a `targetId` would make "Resolve 2 domains (Crimson Lotus Gorge)" exact.
7. **Courts in chapters 2–6 open a beat before the Son's flag is set.** All court text now reads true
   either way; an `opensAfterBeat` would let later writers assume the climax (helper A, optional).
8. **Pair arcs read in full: 8 of 25.** The later arcs were spot-read only. The faults found
   (co-stars, Sons of Destiny written as settled, a kiss with the Sovereign) recurred in the spot reads, so
   a full read of the chapter 6–11 arcs is the best use of an optional full-read budget.
9. **Dead code:** `handleKissCompanion` and `handleFadeToBlackTryst` in `App.tsx` are passed to the
   companion page but never used. Remove them, or they may be wired up again without the milestone gate.


## Notes on the medium

- **The world now pushes back on the same terms as the companions.** Session 4 made the Script's second
  try a shared mechanic in thirty bond steps. This session extended the same rule to the campaigns, the
  courts and the maiden steps: the conquest is the setup, the chapter climax is the verdict, and every
  court reads true on all three verdicts. A player who harvests Fang Yi and one who releases him read the
  same court, and both feel it was written for them.
- **The order of firsts is now systemic.** Four systems could stage a first night or kiss before the
  bond story did. That kind of break is what makes a dating sim feel like parallel games stapled together.
  Now the bond story owns its firsts everywhere, and the side systems (shared nights, weddings, the
  pavilion) become the *reward* for reaching them.
- **Reactivity per system** (what the samples showed):
  - **Talks:** strong. Gated callbacks are everywhere after Sessions 2–4.
  - **Pair arcs:** good branching inside an arc (flags carry from step to step, two payoffs added), but
    blind to the idle game until this session. Now three models exist; the rest are the cheapest next win.
  - **Courts:** react to the bond stage and petition flags only.
  - **Dispatches:** the weakest at remembering, because they repeat. The `text: (s) => …` pattern (Lin
    Yue's broth) is the model.
  - **Chapter echoes:** a lovely idea, now honest about what the last life reached.
- **Surfacing the hooks.** Locked options now name the realm, and pair-arc choices show locked with their
  reason. A player who sees "✦ Step up to the rope … · Req Renown 40" knows the scene will answer them
  when they come back stronger. This is the idle game's loop (leave, grow, return) turned into story.
- **Models to copy:**
  - Lin Yue's first echo talk, "A Pulse Counted Before": déjà vu written as a healer's instinct ("Seventy-one").
  - `pa_sabre_black_reed`: Fate Sight taught as a skill, and the thirty-one names (helper B).
  - `pa_price_of_a_secret`: a three-step exam where the lie flag carries through (helper B).
  - `cs_mask_and_believer` and `cs_ledger_no_debts`: a court scene in one exchange.
  - Hua Qing's new maiden step III, "Two Plain Cups": an empress swearing herself over the cheaper cup.
  - Xing Lan's maiden step III, "Words She Didn't Foresee": the reader of the Script losing her place.
  - The new Golden Core hook in `pa_guardian_holiday`: the Sovereign's realm felt three valleys away,
    and Yun Xi's "You have grown," as if you were a sapling she once watered.

## Method and tools

- Every edit went through exact, unique replacements (`apply-patches.ts`), or through `quotes.ts`, which
  edits string literals in place. Patch files are in the session scratchpad: one per topic for mine
  (`l1`, `dispatch`, `tutorial`, `duels`, `baizhan`, `arc_hooks`, `notflag`…), `helperA.jsonl`,
  `helperA2.jsonl`, `helperB.jsonl`, `helperB2.jsonl`.
- New tools are listed in `docs/AUDIT_PLAN.md`. `world.ts` reads every world file through `lib.ts`;
  extend `worldUnits()` when a new file group is added.
- `quotes.ts --fix` must be followed by `npm run lint`: its scanner is not a TypeScript parser (the
  repo's TypeScript 7 has no JS API), and a template inside a template once fooled it.

