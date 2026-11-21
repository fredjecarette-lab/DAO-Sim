# Narrative audit, Session 4: the script sweep and the other 31 companions

The session had two halves:
- **A script sweep of all companion text.** Nine new scripts look for the patterns earlier sessions
  found by hand. Each finding was fixed or consciously kept.
- **The core of the other 31 companions.** For each, I read in full the first main talk, all five
  milestones, every bond-quest step and the five endings, plus whatever the sweep flagged, and
  sampled one life talk and one Living Together scene.

Who read what:
- **Main session (10):** Ye Mo, Hua Qing, Shen Yi, Qing Mo, Ling Xiao, Mo Qing, Yan Luo, Xuan Ji,
  Xing Lan and Chi Yue. I also did the game-wide fixes and the engine changes.
- **Helper A (chapters 2–5, 11):** Lu Chen, Yun Xi, Hua Qian, Xie Wuyou, Zhao Linyu, Liu Qing, Bai
  Zhan, Feng Zhi, Yao Ling, Xiu Yin and Gu Wen.
- **Helper B (chapters 6–8, 10):** Qin Shuang, Ying Xue, Yan Feiyan, Leng Shuang, Dugu Xue, Yan Ming,
  Tie Shan, Feng Ling, Mei Ying and Shu Yao.

Neither helper edited `src`. They wrote exact patches to their own files: 169 from A and 129 from B.
I validated both files against the live tree, reviewed samples of every kind of change (changing one
line), and applied them. Every edit in the session went through `scripts/narrative/apply-patches.ts`,
which refuses any `old` string that doesn't occur exactly once.

`npm run lint`, `audit:text`, `audit:dialogue` and `npm test` are clean (`check-all.sh`). The
dialogue audit was run many times in a row and no longer fails at random (see decision 9). Over the
session, 49 files changed, with about 1,600 lines added and 530 removed.

## The sweep

All of these live in `scripts/narrative/`. They share `lib.ts`, which loads every piece of companion
text as a unit with its source, gates and effective chapter (the pack chapter, `minChapter`, and the
`afterTalk` chain).

| Script | What it looks for | Found | Fixed |
|---|---|---|---|
| `costars.ts` | Companions named where the engine's co-star rule can't hold the scene back: milestones, bond steps, moments and Living Together; talk options; short names in narration (the engine matches only full names). Tags: LATER (her chapter is after the text's), ALIAS, MAYBE. | 54 LATER, 27 ALIAS, 87 MAYBE | All real cases, either reworded ("on the mountain this week", an unnamed disciple, a letter) or given the full name so the engine waits. Kept: letters and backstory mentions, and ceremony guests under the continuity notes' exception. 25 LATER rows remain; each is a mention, not a presence. |
| `pathwords.ts` | A Son of Destiny written as broken, dead, harvested or freed in ungated text; "your Dao Partner", "your consort" and similar applied to another woman. | 30 SOD rows, 28 PARTNER rows | The real cases: Zhao Linyu's "ruined but alive… you advised", her echo's "harvested it from Fang Yi", Shu Yao's "your consort" for Mei Ying, Ye Mo's "your Dao Partner" for Shen Yi, Ruoxi's "she is your partner" for Qingxue, and Chi Yue's "when we've broken its pen". The rest are the Script's own plans, or a woman's own elevation. |
| `latewords.ts late` | Late-plot terms (the Scribe, the Echoes, the Pen, the Daughter of Destiny, Cang's fate) against each text's effective chapter. | 6 | None needed changing. 5 rows remain (verb uses, and Mo Qing knowing his own student), all checked. |
| `latewords.ts event` | Bond steps and milestones at affection 30+ that stage their chapter's Son of Destiny or a set-piece (the tournament, the grove, the auction, the banquet, the duel). | 64 | About 45 rewritten as the Script's second try, or as a compatible view anchored before the outcome (decision 2). |
| `latewords.ts past` | Text that looks back on a set-piece ("after the eclipse coup", "after the Starfall Court", "after the Echo War") but can play before that set-piece's chapter is over. | 44 | 41 talks raised to the following chapter. The 7 rows left are milestones that are relative to their own bond step, or false positives. |
| `years.ts` | Every "N years" phrase per companion, beside her canon age. | Drift in Yan Luo, Qin Shuang, Tie Shan/Yan Feiyan, Mei Ying, Leng Shuang, Liu Qing, Lu Chen, Xie Wuyou, Gu Wen and Hua Qian | Each settled and written into bible §7. |
| `fuzzy.ts` | Milestones that retell a talk in other words, by counting the rare content words they share. | 37 pairs at a threshold of 7 | 25 milestones rewritten. The 18 pairs left are talks gated after their milestone that remember it on purpose, or eves. |
| `reachouts.ts` | Reach-outs about time-bound events with no upper gate. | 7 live, 23 more to read | 16 notes now carry `maxChapter`. Xie Wuyou's "the reason he has a neck" carries `notFlag`. Six are rewritten in the past tense, or to read true whenever they arrive. |
| `petphrases.ts` | 4–7-word phrases a companion repeats across many texts. | Long lists | Trimmed the tics that wore thin: Yun Xi's "a hundred and twenty years and…", Feng Zhi's seal-tapping, Qin Shuang's tally. Signatures that are voice were kept (Shen Yi's "this one", Ye Mo's gilded nail). |
| `firsts.ts` | Fades before milestone 4 and kisses before milestone 2, in moments, Living Together and echoes. | 12 echo fades, 42 kiss rows | 0 fades left. 9 moments gated on milestone 2 or 4. Three Living Together kisses are now near misses or a kiss on the hand. 13 echo kisses are now near misses. |
| `eves.ts` | Each t10 against milestone 5, flagging a t10 written as the eve. | 18 eves | 8 ceremonies now wait for their eve (decision 6). |
| `apply-patches.ts` | The exact-replacement tool, from Session 3, now kept in the repo. | n/a | n/a |

Two game-wide fixes came out of the sweep:
- **The generic Inner Court pulse events** (`companionsRoster.ts`): 10 fixed lines and 14 templated
  ones, where only the name changed between pairs, now draw from pools of five or six per pair. "Monopolized" is fixed.
- **Dispatches:** once every dispatch has been seen, repeats skip the last five you read, and the
  seen list keeps its order. That was the other random failure in `audit:dialogue`.

## Engine changes (small, all opt-in)

- `CompanionMoment.minMilestones`: a moment that kisses or wakes as an established couple waits for
  the milestone. Nine moments use it.
- `ReachOutNote.maxChapter`, `flag` and `notFlag`, so time-bound notes stay true (Session 3, leftover 3).
- `MilestoneSceneDef.reqTalk`: a milestone waits for a talk. It is used by the `EVE_OF_THE_CEREMONY`
  list in `companions/index.ts`, so milestone 5 follows the t10 written as its eve (Session 3,
  leftover 5). Gu Qingcheng's t10 now follows t08, so it no longer waits behind t09's chapter-10 gate.
- `breakthrough_failed`: a story flag set the first time a breakthrough fails (Session 3, leftover 7).
  Han Feng, Mo Qing and Yao Ling remember it.

## Per companion

### Main session

**Empress Ye Mo**
- **Fixed:**
  - Her realm is won at the eclipse (the ch8_b5 objective), so her maiden questline and bond quest
    always came after a coup they retold step for step.
  - Bond step I replayed t02's three games with a fixed result that could contradict the player's choice.
  - Her absent ending had her face the coup "without you".
  - life03 called Shen Yi "your Dao Partner".
  - echo2's fade and echo2's kiss.
- **Rewritten or new:**
  - **The second coup** (decision 3). Bond step I is now a cipher night (the master key hidden in the
    move nobody made). Bond steps II–III are the Cardinal's leftover ministers and their pretender,
    whose thread turns grey at dawn. Bond step IV reads true whether the Cardinal is hiding or in chains.
  - Maiden steps II and III are now the morning after the eclipse, and the twelve cages.
  - t05 plans the second coup; t06 waits for it and for chapter 9.
- **Payoffs and hooks:** nine epilogue lines; [Dread] in t03.
- **Scene to copy:** t05, "Lose on Purpose", now with real stakes.

**Empress Hua Qing**
- **Fixed:**
  - Bond step II (the ledgers) is now the private reading, true before or after the Jade Hall.
  - Bond step III is anchored to the opening of the coronation trial, which is the Jade Hall of
    ch9_b5, as Shen Yi's t07 tells it.
  - The affection-75 reach-out asked how to apologise, after she has apologised.
  - Her bonded ending broke the path where Cang is kept; her absent ending said "without you".
  - echo2's fade.
  - t06 now waits for chapter 10.
- **Rewritten or new:** M1, "Nineteen", built on her idle thought about the length of your bow (it
  replayed t01's five rings).
- **Payoffs and hooks:** two epilogue lines; [Dao Sovereign] in t05: "Your wards bowed to me today."

**Shen Yi**
- **Fixed:**
  - t07 and t08 follow the Jade Hall and Cang's hall, so they now wait for chapter 10.
  - t08's "now he is gone" broke the path where Cang is kept.
  - An idle thought used "Qingxue", which the engine can't see as a co-star.
  - echo2's fade and its kiss.
  - m08 is gated on milestone 2.
- **Rewritten or new:** M1, "Item One": a list of forty-one forbidden things and one red ribbon (it
  replayed t02's dumplings). It sets up M2's lapse and M4's ribbons.
- **Payoffs and hooks:** five epilogue lines; [Renown] in t06: the ledger goes out under your name.
- **Scene to copy:** the new M1.

**Qing Mo**
- **Fixed:**
  - Bond step III is now the Script's order "in Patriarch Cang's seal, whether or not his hand can still hold a brush".
  - t07 now waits for chapter 10.
  - echo2's fade.
  - m08 is gated.
- **Rewritten or new:**
  - **M1, "Disputed":** you contest the one line the Annals hold about her (it replayed t02).
  - **M3, "A Debt for a Brush":** an ink-seller remembers her erased sister, which proves the
    restoration worked (it replayed t05 word for word).
- **Payoffs and hooks:** three epilogue lines; [Dao Sovereign] in t06: the ink writes "Sovereign" by itself.
- **Scene to copy:** M3.

**Ling Xiao**
- **Fixed:**
  - M2's drinking scene named Tie Shan and Yan Feiyan; it is now his own sergeants.
  - Bond step III is anchored to the Jade Hall.
  - t07 now waits for chapter 10.
- **Rewritten or new:** M1, "Eleven Reports": ordered to take a day off, he files a report every hour
  (it replayed t02's Go).
- **Payoffs and hooks:** three epilogue lines; [Renown] in t06.

**Mo Qing**
- **Fixed:**
  - M5 dropped "the final ascent" and two co-stars.
  - t07 now waits for chapter 10.
  - Two shared sentences.
- **Rewritten or new:**
  - **M1, "The Drunken Abbot":** a constellation his master invented (it replayed t02's blind Go).
  - **M2, "Ask Me in Person":** you change his answer to Xing Lan's letter (it replayed t03).
- **Payoffs and hooks:** two epilogue lines; [After a failed breakthrough] in t04.

**Yan Luo**
- **Fixed:**
  - His age is now 330 (decision 7).
  - His cloak no longer shares Yan Feiyan's image.
  - His devoted ending names his rank.
- **Rewritten or new:**
  - **M1, "The Dare":** seven children and the headsman's sword (it replayed t02).
  - **M5, "Counsel for the Defence":** you argue for Heaven, and lose on purpose (it replayed t10).
- **Payoffs and hooks:** [Dread] in t04: "a pardon from that hand is a debt."
- **Kept:** his bond steps II–III and t05–t06 are a compatible view of the eclipse (the palace steps
  come before the throne room). He arrives early in chapter 8, so they can come before it.

**Matron Xuan Ji**
- **Fixed:**
  - Bond step II is the Script's second try with Mu Qingyang.
  - M5 drops two co-stars.
  - echo2's fade.
- **Rewritten or new:**
  - **M1, "Asleep at the Spring":** you brew for the brewer (it replayed t02's age game).
  - **M5:** pays off the t10 eve instead of repeating it. Three cups are poured, one for Song Heng.
- **Payoffs and hooks:** nine epilogue lines; [Golden Core] in t05: "a garden that asks to be tended."
- **Scene to copy:** the new M5.

**Saintess Xing Lan**
- **Fixed:**
  - Bond step III no longer delivers her to Jiang Wuya on every path ("the order leaves the name blank").
  - echo2's fade and its kiss.
  - t08 now waits for chapter 12.
  - m08 is gated.
- **Rewritten or new:**
  - **M1, "Her Turn":** her prepared surprises, undone by a candied hawthorn (it replayed t01's goats).
  - **M3, "Tomorrow's Page":** the night after the star-seal, she keeps rereading the page to check you
    are still in it (it replayed t05).
- **Payoffs and hooks:** three epilogue lines; [Mahayana] in t06: "you walked through them like rain."

**Matriarch Chi Yue**
- **Fixed:**
  - Bond step IV assumed the pen would be broken.
  - echo2's fade.
  - m08 is gated.
- **Payoffs and hooks:** three epilogue lines; [Half-Step Immortal] in t04: "Don't make me outlive you, boy."

### Helper A (reviewed)

**Lu Chen**
- **Fixed:**
  - Bond step III is now a Correction.
  - His master died eight years ago.
  - life01 now waits for chapter 3.
- **Rewritten or new:**
  - **M1, "Lesson One Is Not a Strike".**
  - **M3, "Teach Me That Face":** he fails seven times to learn your cold face.
  - **t10 is now the eve of M4's oath.**
- **Payoffs and hooks:** [Face to face]; [Mercy vow]; [Foundation Establishment].

**Fairy Yun Xi**
- **Fixed:**
  - Bond steps III–IV and t06/t09 no longer have Lin Feng and Elder Mo live after chapter 2.
  - Bond step IV is now "The Oldest Ward".
  - The "a hundred and twenty years" tics are trimmed.
  - echo2's kiss contradicted M2's "no one has kissed me".
- **Rewritten or new:** M1, "The Mist Misbehaves".
- **Payoffs and hooks:** nine epilogue lines; [Golden Core].

**Hua Qian**
- **Fixed:**
  - Co-stars in bond steps II–III.
  - Her years.
  - t08, now "Slower".
  - Both echoes are near misses.
- **Rewritten or new:** M3, "Where the Blossoms Come From": the plum tree on the cliff.
- **Payoffs and hooks:** [Dread].

**Xie Wuyou**
- **Fixed:**
  - The order sparing Han Feng was altered twenty years ago, at 18.
  - Bond step I replayed t03.
  - Bond step IV no longer fixes the column name the player chooses in t08.
  - t03 pre-empted M3 and M4.
  - life06 now waits for chapter 10.
- **Payoffs and hooks:** ten epilogue lines; [Renown].

**Zhao Linyu**
- **Fixed:**
  - Bond steps I, II and IV read true around ch4_b5 and on every Fang Yi outcome.
  - M2 names the Moon-Pearl Auction.
  - Ying Xue removed from t07.
  - Kisses: m06 and the Living Together tea and stargazing scenes are near misses; m10 is gated.
  - Her devoted ending names her rank.
- **Rewritten or new:** M5 no longer re-lists t10's contract; she signs first.
- **Payoffs and hooks:** [Cloudpeak's ledger]; [Invoiced Heaven]; [Renown].

**Liu Qing**
- **Fixed:**
  - Ming Yue is no longer on stage before their reunion (decision 10):
    - bond step III's fire is now the child's pipa;
    - bond step IV is a letter;
    - M5 has an unseen pipa;
    - life02 waits for the reunion.
  - Her years: twenty-two.
  - Co-stars from later chapters removed.
  - m08 and m09 are gated on milestone 4.
  - echo2's fade.
- **Payoffs and hooks:** [Renown].

**Bai Zhan**
- **Fixed:**
  - Bond step II is now a Correction.
  - t10 now waits for M4, remembers the oath and ends on the eve.
  - Bai Ke died ten years ago, at the Iron Gate.
- **Payoffs and hooks:** [Golden Core].
- **Scene to copy:** t10's empty hall.

**Princess Feng Zhi**
- **Fixed:**
  - Bond steps II and III are now Corrections.
  - Her history with Linyu is untangled.
  - Seal-tapping varied.
- **Payoffs and hooks:** [Kept your secret]; [Dread].

**Yao Ling**
- **Fixed:**
  - Bond steps II and IV are path-neutral.
  - Shen Lian is sent for, not assumed.
  - Her backstory's years.
- **Rewritten or new:** M3, the rest of the scar story, now on her terrace (the grove isn't planted until bond step IV).
- **Payoffs and hooks:** [Answered honestly]; [After a failed breakthrough].

**Xiu Yin**
- **Fixed:** bond step II is now a Correction.
- **Rewritten or new:** M5 is the ceremony under Song Heng's carved name.
- **Payoffs and hooks:** [Side by side]; [Golden Core].

**Gu Wen**
- **Fixed:**
  - Bond step III is now a Correction, and losing is his own choice.
  - t09 is now a near miss.
  - t10 now waits for M4 and ends at the doors.
  - The cauldron timeline.
  - His devoted ending names his rank.
- **Payoffs and hooks:** [Nascent Soul].
- **Scene to copy:** bond step III with t08, the model for a "farm the hero" step that is true on every outcome.

### Helper B (reviewed)

**Qin Shuang**
- **Fixed:**
  - Bond steps III and IV are now the lake's second try.
  - Fourteen years as the whetstone.
  - echo2's kiss.
- **Rewritten or new:**
  - **M1, "Whoever Breaks It Pays".**
  - **M3:** pays off t02's "not yet".
- **Payoffs and hooks:** [The Rival page]; [Stopped counting]; [Nascent Soul].

**Ying Xue**
- **Fixed:**
  - Bond step II is now a Correction.
  - M1's co-star removed.
  - Two reach-outs.
- **Rewritten or new:** M3, Lu's rule and the boots in the snow: "First time I've told one where he's laughing."
- **Payoffs and hooks:** [Dread].

**Yan Feiyan**
- **Fixed:**
  - Bond step II is now borrowed luck.
  - t10 was M5 word for word; it is now the eve.
  - Ten years since the Gate.
- **Payoffs and hooks:** [Renown].

**Queen Leng Shuang**
- **Fixed:**
  - Bond step I's cure.
  - The name clash between two Leng Ruis.
  - Ten years since the uncles.
  - echo2's kiss.
- **Rewritten or new:** M3, "Thirty-One Drafts": "We do not know how to ask. We are asking."
- **Payoffs and hooks:** [Soul Transformation].
- **Scene to copy:** M3.

**Dugu Xue**
- **Fixed:**
  - Ashfall Pass is now a Correction.
  - m05 is gated on milestone 2 and retitled.
  - echo2's fade.

**Yan Ming**
- **Fixed:**
  - The halberd's thread is now "whoever Heaven hands it to".
  - echo2's fade, with a kiss on the forehead.
- **Payoffs and hooks:** [Soul Transformation].

**Tie Shan**
- **Fixed:** his two sieges are reconciled with Yan Feiyan's, including one line in `mainStory.ts` ch7_b3.
- **Rewritten or new:**
  - **Bond step II:** a second letter.
  - **M5:** he falls asleep on watch, and you hold his shield ("Court-martial me").
  - **t10:** gated on milestone 4.

**War-Queen Feng Ling**
- **Fixed:**
  - Ashfall Pass is now a Correction.
  - t04's ch6 reference.
  - A new flag, `fengling_letter_threat`, read in t09.
  - m09 is gated; the stargazing kiss is now a kiss on the hand.
  - echo2's fade.
- **Rewritten or new:**
  - **M1, "Day One of the Siege":** her herald reads your virtues.
  - **M3, "The First Page":** "Sun", written with the wrong heart.
- **Scene to copy:** M3.

**Mei Ying**
- **Fixed:**
  - Four centuries at court.
  - Bond step II.
  - m08 is gated on milestone 4.
- **Rewritten or new:** M3, fox-fire over your door: "a fox guarding a door like a dog".
- **Payoffs and hooks:** [Renown].

**Shu Yao**
- **Fixed:**
  - Bond step II.
  - life03's "your consort" for Mei Ying.
  - echo2's fade.
- **Rewritten or new:** M3, "Something to Hold": "This one remembers this shape."
- **Payoffs and hooks:** [Void Tribulation].

Every one of the 31 now shows no never-read flag in `unread-flags.sh`. That took about 125 epilogue
lines and a dozen gated payoff options. Each has at least one idle-game hook: 29 new options, plus
the two that already existed (Dugu Xue, Tie Shan), gated on realm, renown, dread or `breakthrough_failed`.
Han Feng and Chi Lian got theirs too, so 31 new hooks in all. Feng Ling's ([Soul Transformation],
t05: she loses the arm-wrestle in three heartbeats and sets the terms anyway) was added at the end.

## Director's decisions

1. **A milestone owns its moment** (Session 3, decision 1, applied to all 31). The fuzzy check found
   that the most common fault in these packs was an M1 or M3 that condensed t01–t05. About 25
   milestones are new scenes, built from facts the talks set up. Examples: Shen Yi's forbidden
   things, Mo Qing's invented constellation, Hua Qing's nineteen-second bow, Qing Mo's debt for a
   brush. Where a t10 had staged the ceremony itself, the t10 became the eve.
2. **Two kinds of chapter set-piece in a bond step.**
   - A step that replays the set-piece after the main story has shown it becomes **the Script's
     second try**, true on all three outcomes. Shared settings keep the companions consistent with
     each other: the lake, Ashfall Pass, Fang Yi's and Mu Qingyang's borrowed luck.
   - A step that is **a private angle on the same event** stays a compatible view, anchored before
     the outcome: Shen Yi's recital, Ling Xiao's legions and Hua Qing's crown at the coronation trial
     (which *is* the Jade Hall), and Yan Luo on the palace steps.
   - The wording varies per companion, so "whatever you did with his luck" doesn't become a cliché.
3. **The Velvet Abyss had two coups.** Ye Mo's realm is won at the eclipse, so her quest could only
   ever come after it. Rather than replay it, her bond quest is the Cardinal's second coup, which
   keeps her best idea (losing on purpose for one night) and foreshadows the Echoes (Heaven writes
   itself a spare). Yan Luo's arc stays a view of the eclipse.
4. **Looking back needs the next chapter.** A talk that opens "After the X" waits for the chapter after X:
   - "After the Starfall Court" (the reveal is ch10_b4) waits for chapter 11;
   - "after the eclipse coup" waits for chapter 9;
   - "after the Echo War" waits for chapter 12.
   That is 41 talks. They are late life talks, so the delay is cheap.
5. **The order of firsts now covers echo kisses.** The helpers found Yun Xi's M2 ("no one has kissed
   me") contradicted by her echo kiss, so every echo kiss before milestone 2 is now a near miss that
   remembers the old kiss (bible §2). Moments that kiss as an established couple wait for the milestone.
6. **The eve comes before the ceremony.** Eight M5s wait for their t10 (`reqTalk`). The gate is used
   only where t10's chain has no later chapter gate and names no co-star, so it delays M5 by a day
   at most. Liu Qing and Qing Mo were left off the list because their t10s could stall (`eves.ts`).
7. **Yan Luo is 330.** Twenty-five lines count three centuries since Gao Ren, and his Abyss ledger is
   two centuries old. Changing his age, and adding a century on the roads to his backstory, was three
   edits instead of twenty-five. The bible table is updated.
8. **Blood Marshal is a rank, like Dao Partner.** Han Feng, Yan Feiyan and Yan Luo can all hold it.
   Their scenes no longer share an image (the obsidian cloak).
9. **Pools, not single lines, in generic events.** Every fixed or templated line in the generic pulse
   events now has five or six variants picked per pair. The random `audit:dialogue` failure is gone at the source.
10. **Ming Yue and Liu Qing stay apart until the reunion.** This is the bible §7 rule, now applied to
    Liu Qing's own bond steps (the fire, the founding) and her life02.
11. **Kept as written:**
    - Ceremony guests who may not have joined (Shen Lian at Yao Ling's and Gu Wen's M5, among others),
      under the continuity notes' exception.
    - Liu Qing's endings, which assume the Ming Yue pair, and Yao Ling's, which assume Xiu Yin.
      Both pairs are canon in the bible.
    - Chi Lian's maiden step I still describes the staring game. It is a prompt, and her M1 is the scene.
    - Ming Yue's "since she went to your mountain" reach-out: the engine's co-star rule already holds
      it, because it names her in full.

## Session 3 leftovers

| # | Leftover | Status |
|---|---|---|
| 1 | Twelve echo fades | Done. Each is a near miss (seven here, five by helper B). |
| 2 | A fuzzy check for retold milestones | Done: `fuzzy.ts`. About 25 milestones rewritten. |
| 3 | No upper gate on reach-outs | Done: `maxChapter`, `flag` and `notFlag`, used by 17 notes. |
| 4 | "Your Dao Partner" applied to another woman | Done: `pathwords.ts`; four lines fixed. |
| 5 | The eve before milestone 5 | Done: `reqTalk` and `EVE_OF_THE_CEREMONY` (8 ceremonies); Qingcheng's t10 re-chained. |
| 6 | Joint-scene kisses | Resolved by the owner in Session 3. |
| 7 | Hooks for Han Feng and Chi Lian | Done: [After a failed breakthrough] (Han Feng t04) and [Dread] (Chi Lian t05). |
| 8 | Helper notes | Done: Xie Wuyou's reach-out has `notFlag`; Han Feng life05's spy option sets `hanfeng_life_court_spy` (with an epilogue line); Ming Yue's reach-out is held by the engine; Chi Lian's maiden step is kept. |
| 9 | Flaky `audit:dialogue` | Done: pools for 24 lines; dispatch repeats fixed. |
| 10 | Bond steps set at resolved events | Done: `latewords.ts event`. |

## Leftovers for Session 5

1. **Never-read flags in the Session 2 four.** `unread-flags.sh` still lists 20 flags for Lin Yue
   (10), Su Tang (4), Bai Ruoxi (3) and Ming Yue (3). Session 2 predates the payoff rule. Most need
   one epilogue line each; a few (`sutang_kissed`, `ruoxi_kissed`) may need removing as non-choices.
2. **Sovereigns' court talks and their chapter climax.** A domain sovereign's court opens when her
   realm is won, which is usually that chapter's climax objective. Ye Mo's arc is now consistent and
   Hua Qing's reads true either way, but the court talks of Xing Lan (ch10, the reveal) and Chi Yue
   (ch11, the Echo War) should be read with this in mind. An engine option (a court that opens a beat
   earlier) would be cleaner than rewriting.
3. **Ch9 is long, and its order is loose.** Shen Yi, Ling Xiao, Mo Qing and Qing Mo all meet the Jade
   Hall in their bond steps as a compatible view. That's fine if their step comes first, and slightly
   retold if it comes after. Watch for it when sampling chapter 9.
4. **Bai Zhan is central to Yan Feiyan's bond steps III–IV and t10** with no recruitment check
   (helper B). Make those steps read true whether or not Bai Zhan has joined.
5. **25 `costars.ts --later` rows** are letters and mentions. Read them once in Session 5's world sample.
6. **Fuzzy pairs at threshold 7** (18 rows) are mostly intended callbacks. At threshold 6 there are
   more. Sample them when reading pair arcs and court scenes.
7. **Pet phrases outside the 31:** run `petphrases.ts` on the central ten. Wan'er's "darling" was kept
   in Session 3; check the others.
8. **The epilogue is long now** (about 400 flag lines). Session 6 could judge how many lines a typical
   player sees, and whether the epilogue screen needs grouping by companion.

## Notes on the medium

- **The best new pattern is the payoff milestone.** When a milestone stops retelling a talk, it can
  *answer* it:
  - Qing Mo's ink-seller proves her restoration worked;
  - Xuan Ji's three cups pay off the eve;
  - Leng Shuang's thirty-one drafts pay off "I would have asked, if I knew how";
  - Mo Qing's letter pays off his first reply to Xing Lan.
  This is the dating-sim form at its best: the game remembers, and the player sees what their
  attention bought. Copy it.
- **The Script's second try is now a mechanic as much as a fix.** Thirty bond steps share it, and they
  agree with each other. The world feels like one Script pushing back, not thirty authors. It also
  foreshadows the Echoes chapters ahead.
- **Idle hooks are now in every arc.** Thirty-one new options (including Han Feng's and Chi Lian's) react to realm, renown, dread or a
  failed breakthrough. The strongest put the world's reaction in her mouth:
  - Hua Qing's wards bow;
  - Qing Mo's ink writes "Sovereign" unbidden;
  - Xing Lan feels the starlight bend around you;
  - Han Feng sits outside your door through a failed breakthrough.
  The next step (Session 6) is to surface these hooks: a locked option says only "Req Higher Realm",
  so players may not know they exist until they come back stronger.
- **Pacing:** the new gates (eves, moment milestones, look-back chapters) never block a chain. Each
  waits for one day or one chapter at most, and the eve gate is used only where it cannot stall.
- **Models to copy:**
  - Gu Wen's bond step III with his t08, a "farm the hero" step true on every outcome;
  - Qin Shuang's new M1, where the rule pays for supper;
  - Feng Ling's M3, "Sun" with the wrong heart;
  - Shen Yi's M1, a list as a love story;
  - Ye Mo's t05, now a plan with stakes;
  - Tie Shan's M5, asleep on the wall.

## Method and tools

- Helpers wrote patch files only. Each was dry-run against the live tree and tested in a copied tree,
  then reviewed here and applied with `apply-patches.ts`. My own patches went through the same tool
  (one file per companion, in my scratchpad).
- New scripts are listed in `docs/AUDIT_PLAN.md`. Each has a header comment explaining its tags and
  how to read the output. Every one of them produces some false positives; read each hit.
