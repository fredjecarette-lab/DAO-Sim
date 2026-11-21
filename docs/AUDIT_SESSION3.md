# Narrative audit, Session 3: the six remaining central companions

Read in full for each of the six: the pack (profile, recruitment, bond quest, five milestones, idle
thoughts), echo, main and life talks, everyday moments and Living Together, and their lines in
reach-outs, court scenes, pair arcs, joint scenes, choices, endings, the epilogue and (Chi Lian) her
domain court and maiden steps. About 190,000 words of their own text, plus the shared scenes.

- **Gu Qingcheng, Ye Wan'er, Shen Lian and Su Qingxue** were read in the main session.
- **Han Feng and Chi Lian** were read by one helper. It wrote exact patches to its own file rather
  than editing the shared source files. I reviewed all 92 patches (one line was changed) and applied them.

`npm run lint`, `audit:text`, `audit:dialogue` and `npm test` are clean, and `overlap.ts` finds one
generic row left ("She is quiet for a long time."). For all six companions, `unread-flags.sh` finds
no choice that is set and never followed up.

## What the session found (patterns)

1. **Milestones that retell an earlier talk in other words.** `overlap.ts` only catches sentences
   that match word for word, so these had slipped through Session 2:
   - Qingcheng's M1 re-runs t01's audit, and her M3 retells t03 (the hand on her shoulder, "the gift",
     "Correct answer", the same inner thought);
   - Shen Lian's M1 re-runs t02's examination, and her M3 retells t01, t03 and t05 (the border
     villages, the witch, the age reveal);
   - Chi Lian's M1 and M3 repeat t01 and t03;
   - Han Feng's t08 and t10 repeat M1 and M4.

   All of these are rewritten (below).
2. **Years that don't add up.** Qingcheng's talks said "seventeen" or "twenty" years about 35 times
   (it is eighteen since the gift and nine since she walked out). Shen Lian's said "forty years" since
   the trial about 26 times (it is twenty, per the continuity notes). Han Feng had "thirty years in the
   guard", and Qingxue "twenty years" since the well-lid (sixteen). The settled timelines are now in the bible (§7).
3. **Chapter-2 events staged after chapter 2 is over.** Wan'er's bond step III needed Elder Mo awake
   in Lin Feng's ring. Qingxue's bond steps II and III happened at the Azure Mist tournament. Both have
   affection gates that put them after ch2 settles Lin Feng. Both now use Session 2's fix for Lin Yue:
   the Script's late second try, a Correction that works on every path.
4. **One option's outcome written as fact.** Some lines assumed a choice only one option makes:
   - Wan'er's "no lies" promise, and her "You're her Dao Partner" about Qingxue;
   - Shen Lian's "the court calls her your partner";
   - Qingcheng's sea, which she only mentions in one option;
   - Shen Lian's girl in row six;
   - Chi Lian's lines that depend on what happened to Chu Tianming.

   Each is now gated on its flag or made path-neutral.
5. **Reach-outs can arrive whenever affection allows.** They have only a lower chapter gate. Wan'er's
   "let him walk into your trap" could come after Lin Feng's arc was over, and Shen Lian's reach-out
   gave away her bond step III before it happened. Both are rewritten.
6. **No idle-game hooks in any authored talk.** None of the six companions' talks reacted to realm,
   renown or dread. Eight now do (decision 9).

## Gu Qingcheng

**Fixed**
- Her timeline: given away at 16, walked out at 25, now 34. About 35 lines in talks t02–t10, life
  talks 01–10 and her pack say eighteen years (since the gift) or nine (free).
- t06: Cang "had lived three thousand years". He is ten thousand, and that is a chapter-9 reveal.
  Now "a man nobody in the Citadel remembers being young".
- t05: Su Tang's network was "forty teahouses" at chapter 5, but her network is founded later.
  Now six teahouses and two ferries.
- t09 is gated to chapter 10 but opened "After the Jade Hall". It is now your last night in the Citadel before Starfall.
- M4's dawn image (in your robe, correcting your letters' grammar) was reused in t10 and life04. Both now have new images.
- life05's copying room had a "narrow window"; two other scenes say it had none. Now a blank wall.
- The Living Together first night was called "Clause Four", which clashes with the reciprocal clause
  four that t08 and three life talks rely on. It is now "A Rider at Midnight". The forged wager in m07
  cites "Article nine".
- Form of address:
  - a kiss vignette after M2 said "Sect Master"; it now says "my lord";
  - three chapter-4 Fang Yi reactions said "my lord" before she can know who you are; they now say "Sect Master".
- Endings:
  - devoted: the clause numbering now matches t10;
  - absent: it said the Empress never learned the truth, but ch9_b4 has Qingcheng lay the ledger before her on every path.
- Hua Qing pair arc: the missing folio was "three centuries" old; it is now nine years. "Sixteen when
  you came to court" is now fourteen.
- Court scene: Hua Qing said she was "promised to the Throne". It is now "my gift to the Patriarch".
- Joint scene: "a century of dust" in a palace Feng Zhi left eight years ago is now eight years. Su Tang's "Miss Gu" is now "Lady Gu".

**Rewritten or new**
- **M1:** no longer re-runs the audit. She brings the buyer at the end of the stolen rice, an Azure
  Peak deacon, and has already sold him the news that you know.
- **M3, "Closed for the Day":** her birthday, which she has told no one about in eighteen years. She
  was presented the morning after her sixteenth. You give her nothing but an empty desk and a closed
  Shadow Hall. This makes life07 land: Hua Qing gets her birthday wrong by a day, because she
  remembers the morning she gave her away.
- **Six unread choices now pay off:**
  - the Empress's page you promised her (t09);
  - "never property", placed above clause one (t10);
  - the rule you witnessed, held against the copying-room wall (life05);
  - the private house, which turns Heaven away at the door (life08);
  - the closed account and the burned room (life10).
- life10's "The Sea" now waits for the life09 option where she says it.

**Scenes to copy:** the wine-drop custom running from t02 to M2 to the first kiss ("this one is
free"); the copying-room marks in life05 (3,280, and one more); Qingcheng negotiating with the Scribe
in life08; the Living Together tea scene, "the language of cups".

## Ye Wan'er

**Fixed**
- Bond step II told her of a death "in Chapter Two", after chapter 2 is over. Bond step III and its
  completion needed Elder Mo whispering in Lin Feng's ring. Both are now a late Correction ("a voice he
  takes for his conscience"), and t06 and t08 follow.
- t03 and t04 assumed the "no lies" promise from t01's villain option. Both are now path-neutral.
- Small fixes:
  - life01: "a weapon for twenty years" (she is 24) is now "for years";
  - life09: "waiting six years" is now "since the night you told me";
  - life10: "notes for God" is now "notes for Heaven".
- life02 said "You're her Dao Partner", assuming Qingxue's elevation. It is now "She has your dawns".
  Its "her left heel still drifts on the seventh form" ignored the fix in Qingxue's t02; now she
  notes that somebody fixed the seventh.
- life06's [Ye Xuan released] option is reworded to match the main story ("his own name back").
- The devoted ending no longer assumes the romance with Qingxue.
- The affection-15 reach-out is now in the past tense and gated to chapter 3.
- Two court scenes at chapter 2 had her "reading" the Script before bond step II tells her it exists.
  Now it is intuition.
- Wan'er × Qingxue pair arc: the Marquis now *remembers* her (long enough to betroth her) instead of
  acknowledging her, so her life05 letter is the first acknowledgement.
- Her echo2 fade (affection 40, before this life's milestones) is now a near miss.

**New:** three unread choices pay off:
- testing Lin Yue (t03): a purse "from Lin Feng's enemies" and a thank-you letter with a pressed flower;
- refusing the Marquis (life07);
- taking the Marquisate (life10): the empty chair at the New Year feast.

**Scenes to copy:**
- t07's near miss ("Tonight was the dress rehearsal"), then M4's gauze, then the Living Together
  first night, "The Door, Not the Window", where she knocks for the first time;
- life09, where Lin Feng's Echo shatters when she reads his script aloud;
- the Living Together tea scene, "Half means stay".

## Shen Lian

**Fixed**
- "Forty years" since the trial is now twenty, in about 26 lines across t01–t09 and life04, 06, 08
  and 10. "Forty years of furnaces" is now "a century".
- Small fixes:
  - recruitment thought: "a boy half my age" (she is 140) is now "a boy who looks barely twenty";
  - M5: Yao Ling (chapter 5) threw petals at a milestone that can come in chapter 3; now Lin Yue and half the Alchemy Hall do;
  - life07: now gated to chapter 10, since it is about Cang's bargain (ch9_b6).
- life02 ("your partner") and her "narrow bed" in life04 and life10 assumed choices. Now neutral.
- life09 named "the girl in row six", who exists only in one life08 option. Now "every border girl at a borrowed cauldron".
- `shenlian_kissed` was set by all three options and never read. Removed.
- Her affection-60 reach-out named her master's cauldron before bond step III reveals it. It is now
  foreshadowing: "it hums like an old friend".
- Her echo2 fade is now a near miss.

**Rewritten or new**
- **M1, "Office Hours, Reversed":** the seventh nightly inspection. She is asleep at the bench, and you
  take her pulse her way. "That's my line."
- **M3, "The Page She Saved":** the one sheet she pulled from the fire is Ling Su's note: "Lian. Bank
  the fire low, go to bed, and stop letting old men make you small. The pill will keep. So will I." You read it aloud.
- **Payoffs:**
  - the public or sealed canon at the Pill Conference (the girl in row six, or the elders' begging letters);
  - the Sanctuary told to stew (an empty space in the Hall of Masters);
  - the truce with Qingxue (she guards Shen Lian's door after the collapse);
  - epilogue lines for her bed, her suite and the feud.

**Scenes to copy:** bond step II's six hours of refinement, then t05's "a stone down a well"; life07
"Borrowed Years" (a longevity formula made from your qi, "like Cang"); life10's duel with Mu
Qingyang's Echo ("Perfect isn't the same as alive"); the Living Together first night, "The Furnace Goes Out".

## Su Qingxue

**Fixed**
- Bond steps II and III staged the Script's rescue at the tournament, after chapter 2. Her talks
  already place the "fall in the snow" page at the grove (ch2_b3). Bond step III is now the Script's
  second try, at the lotus rites; life09's Echo ambush is the last.
- t01: "When we met in the grove" can come before ch2_b3. It is now "at Azure Mist".
- t06: "twenty years" since the well-lid is now sixteen.
- t08 quoted a vow (duel anyone who lies) that she only makes at M5. It now recalls her t01 line, "I will know if you flatter".
- t09: "Ten thousand years ago, you said…", which you never told her, is now what Elder Mo said in the ring, publicly, in chapter 2.
- The tournament reach-out is now gated to chapter 3.
- A Chi Yue court line put Azure Peak's founder thirty thousand years ago, against t02 (he learned
  his forms from you). It is now ten thousand.

**New:** four unread choices pay off:
- the thread she swore to cut (t07);
- asking every day ("Thirty-one mornings. I counted.");
- the annals ("Saintess candidate found", beside the year of the raid);
- her first "Xuanye" (t10: "I did not say it for a month, so that it would keep").

**Scenes to copy:** t02, "The Seventh Stance": the flaw becomes a motif that runs through bond step
III, t07, life08 and the Living Together spar. Also M1's inspection notebook; the snow kiss, the
second snowfall, then the Living Together first kiss, "A Matter of Record"; the Living Together first
night, "A Letter in Nine Points"; and life09, "I am spoken for. Twice."

## Han Feng (helper; reviewed)

**Fixed**
- His years: 45 years old, about ten in the guard, exiled twenty years ago. This is fixed in t05, two
  court scenes and a dispatch (he never refused an order; he broke the prince's jaw).
- t01, t06, t07 and life05, 09 and 10 assumed one option. Now neutral.
- The affection-75 reach-out had the debt backwards.
- His devoted ending now uses his milestone-5 title, Blood Marshal.
- About a quarter of the gourd taps are cut.

**Rewritten**
- bond step I, which replayed t02's pouring scene, is now the first Spirit Kitchen batch;
- t06 gave away bond step III's twist; it now names only Xie's seal and sets up Gao Shun;
- t07 used bond step IV's line ("I drank so I wouldn't count");
- t08 replayed M1, and its "first salute in twenty years" clashed with bond step IV. It is now a near miss;
- t10 S3 replayed M4's oath. It is now the bare stone left under the thirty-one names, which life02 fills.

**Payoffs:** the prince alive (t09), the prince paying for the stone (t10, "the bastard bought the
chisel"), and refusing the Court (epilogue).

**Scenes to copy:** t02's thirty-one cups; life02 "Thirty-Two"; life07, counting six hundred soldiers
over the bridge; the Living Together first oath, "No Contest Tonight", the model closeness scene for the men.

## Chi Lian (helper; reviewed)

**Fixed**
- Bond step III's "Echo" (a chapter 10–11 word) is now "something wearing it".
- life02: the Yun Xi feud is a century. life10: her mother's wine is "nearly" three hundred years old.
- t05: she visits; she doesn't leave her throne.
- life04, 08 and 09 assumed choices (Chu Tianming's fate, the freed girls, "twice").
- Her bonded ending contradicted M1. A court line had her see Chi Yue leave, but that was before she was born.
- life03 now waits for Ming Yue's reunion, under the Session 2 rule.

**Rewritten**
- t01 is now an interrupted draw ("We finish this properly. On my night, not his."), so M1 keeps her
  first loss. Its never-read flag is renamed `chilian_stare_unfinished` and pays off in t02.
- t03 is a near miss, so M3 keeps the story of her mother.
- t04 and t08 no longer tell bond steps II and III before they happen. Bond step II's charm is a Correction.
- These no longer stage a first loss, kiss or night ahead of her milestones; each is now a near miss or a ribbon oath before her court:
  - moments m04, m06 and m08;
  - echo2;
  - maiden step III.

**Payoffs:** refusing the art that tore the sky (life09), the rim sects (life08), and the Nightingale Clause (epilogue).

**Scenes to copy:** life06, "A Cold Spring" (its rule, "never cold", pays off in life10); life04, the
Truth Spring; the Living Together first night, "The Queen Asks".

## Director's decisions

1. **A milestone owns its moment; an earlier talk that told it is rewritten.** Where a talk and a
   milestone told the same story, the milestone kept it, and the talk became a near miss or a different
   beat (Chi Lian t01 and t03, Han Feng t08 and t10). Where the talk did it better and earlier,
   the milestone got a new scene (Qingcheng M1 and M3, Shen Lian M1 and M3). The new milestones are
   built from facts the talks set up (the birthday and the day-after; Ling Su's handwriting), so they
   deepen instead of repeat.
2. **Chapter-2 scenes that outlive chapter 2 become Corrections.** Wan'er's bond step III and Qingxue's
   bond steps II and III follow Session 2's fix for Lin Yue: the Script tries again, late and clumsily,
   "whatever you did with his luck". It is true on every path and makes the Script persistent. The
   lotus rites are now the shared setting of that second try.
3. **Past-life echoes follow the order of firsts for nights, not memories.** An echo may remember a
   past night, but a first night in this life is a near miss until milestone 4. Applied to Wan'er,
   Shen Lian and Chi Lian; written into the bible (§2). Twelve other echoes still fade; that is for Session 4.
4. **Timelines go in the bible.** The arithmetic for Qingcheng, Shen Lian, Han Feng, Qingxue and Chi
   Lian is now canon in bible §7, so later writers stop reopening it.
5. **Payoffs, not deletions.** Every unread flag for the six now pays off: 21 new gated options and 27
   epilogue lines. The exception is `shenlian_kissed`, which every option set, so it carried no choice and was removed.
6. **The Marquis remembers before he acknowledges.** The Wan'er × Qingxue pair arc no longer
   pre-empts her life05 letter; the arc's betrothal now comes from a father who has merely remembered she exists.
7. **Reach-outs are written to be true on arrival.** Without an upper gate, a reach-out must read
   correctly whenever it comes. Two were rewritten into the past tense or as foreshadowing, and two were raised a chapter.
8. **"Any more", game-wide.** 124 lines are fixed, and `audit:text` now flags "anymore".
9. **Idle hooks where the scene is already about growth.** Eight options gated on realm, renown or
   dread, two per woman. They react to the Sovereign's progress inside an existing beat:
   - Qingcheng revalues you at Golden Core, and banks your dread on her exchange;
   - Wan'er answers your dread, and your Void Tribulation ("it'll have to send the author");
   - Shen Lian charts your Nascent Soul's pulse, and borrows your renown at the Abyss;
   - Qingxue takes a point from a Nascent Soul, and fills her order's hall with your name.

   Labels name the realm, since a locked option only says "Req Higher Realm". None invents a specific deed.
10. **Small engine fix.** Option ids were built from "abcde"/"abcdef", so three stages elsewhere with
    six or seven options (Tie Shan life07, Mei Ying life10, Hua Qing life10) had ids ending in
    "undefined". The id letters now run to h.
11. **Kept as written.**
    - Qingcheng appears twice for the first time, in ch4_b2 (the guest room) and at the gate (the
      sedan chair). Both read correctly in either order.
    - M5 and life01 share "equal shares, equal votes, equal risk". It is deliberate: she is quoting the contract.
    - Wan'er's "darling" (38 uses in about 31,000 words). It is part of her voice, alongside "my saint" and "~".
    - Han Feng t10 is not gated on milestone 4. It is set at the pass the evening after bond step IV,
      so the fix is a different beat, not a gate.

## Session 2 leftovers cleared

- Han Feng's talks sharing lines with his milestones: done (t02, t07, t08 and t10, and life01 with M5).
- Chi Lian's t01 and t03 overlapping M1 and M3: done. The same pattern, in paraphrase, is also fixed
  for Qingcheng and Shen Lian.
- `unread-flags.sh` missed flags read as bare object keys (the epilogue). It now counts them.

## Leftovers for Session 4

1. **Echo fades in twelve other companions.** chiyue, duguxue, fengling, huaqing, liuqing, qingmo,
   shenyi, shuyao, xinglan, xuanji, yanming and yemo still fade in an echo talk that can come before
   milestone 4. Make each a near miss (bible §2).
2. **Milestones that retell talks in other words.** `overlap.ts` misses these. Add a fuzzy check that
   compares key nouns and names between each milestone and the talks before it, and read the M1 and M3
   of the other 31 companions with this in mind.
3. **Reach-outs have no upper gate.** A small engine addition (`maxChapter`, and `flag` or `notFlag` on
   `ReachOutNote`) would let writers keep time-bound notes honest. Until then, sweep reach-outs for
   present-tense lines about events that end.
4. **Lines that assume another companion's elevation**, such as "your Dao Partner" or "your partner"
   applied to another woman. Two were found here; script the rest.
5. **The eve-before-milestone-5 edge case** from Session 2 is unchanged. Qingcheng t10 opens at
   affection 80 and M5 needs 92. A `maxMilestones` unlock would need to skip rather than block, or the chain stalls.
6. **Joint scenes where the two women kiss each other** (Qingcheng with Wan'er, and with Feng Zhi).
   **Resolved by the owner:** they may kiss in a shared night without becoming a pair. Kept as
   written; bible §7 updated.
7. **Hooks for Han Feng and Chi Lian.** No realm, renown or dread option was added for them. The
   helper suggested an option gated on seclusion or a failed breakthrough (the old guard outside your
   door all through it). The engine has no requirement for "after a failed breakthrough"; a flag set by
   the reaction system would make it possible.
8. **From the helper:**
   - Xie Wuyou's reach-out "He does not yet know I am the reason he has a neck" can arrive after Han Feng's bond step III;
   - Han Feng life05's villain option sets no flag;
   - Ming Yue's reach-out "since she went to your mountain" doesn't check recruitment;
   - Chi Lian's maiden step I still describes the staring game (it is a prompt, not a scene).
9. **The flaky `audit:dialogue`, diagnosed.** The generic Inner Court pulse events in
   `src/data/companionsRoster.ts` give every pair the same fixed lines. The audit samples a random
   week, so now and then five companions say the same sentence and it fails ("shared by many
   companions"). The worst one ("You too? Last night he stayed until the incense burned down…") and
   the plan line after it now draw from pools of six, picked per pair. About ten other fixed lines
   in those events (`grep -n 'text: `"' src/data/companionsRoster.ts | grep -v '${'`) still need
   the same treatment. Until then, if the audit fails once and passes on a rerun, note it.
10. **Sweep other bond steps set at resolved chapter events.** Script a search of bond steps and
    milestones for the tournament, the grove, the auction, the banquet and the duel, and check their
    affection gates against the chapter in which each event resolves.

## Notes on the medium

- **Reactivity inside an arc is strong; across arcs it was weak and is better now.** All six remember
  their own flags well. The gaps were callbacks written as fact. The new pattern to copy is a gated
  option that names its source: "[The thread]", "[Asked every day]", "[Never property]". It tells the
  player the game remembered, and the line lands because the earlier choice was theirs.
- **The bond-step/talk/milestone triangle works when each has a different job.**
  - The bond step does the event.
  - The talk is the aftermath, in conversation.
  - The milestone is the private beat the event made possible.

  The weak spots were talks and milestones competing for the same beat. The new M3s for Qingcheng and
  Shen Lian, and the helper's t01/M1 split for Chi Lian, are models.
- **Motifs carry the romance better than confession.** Qingcheng's wine drop, Qingxue's seventh
  stance, Shen Lian's pulse and Wan'er's front row each run from the first talk to the epilogue.
  Each reappears in a new key (counted, reversed, refused, granted), which is the dating-sim form
  at its best: the player learns a private language with each woman.
- **The idle game now shows in the writing, but only just.** Eight hooks are a start. The cheapest
  next step is one realm or reputation option per companion in a mid-arc talk, as a reaction inside
  an existing scene (her pulse, her ledger, her review), not a new scene. The "reaction" messages
  (breakthrough, failed breakthrough, welcome back) are already excellent and in voice.
- **Pacing:** the six arcs read well at one talk a day. Life talks with 30–48 hour rests suit the late
  game. The order is sound throughout: milestone 2, the Living Together first kiss, the second-kiss
  talks; then milestone 4, the first night, the later-night talks.

## Method and tools

- Readable dumps from `scripts/narrative/dump.ts`. Patches were applied by a small script that
  refuses any `old` string occurring more or less than once, so each edit is exact and auditable.
- One helper, read-only on `src`, wrote patches to its own file. They were validated against the
  live tree in a temporary worktree, then reviewed and applied here.
- New: `scripts/narrative/check-all.sh` runs the four pre-commit checks and exits non-zero on the
  first failure, which catches the flaky case above.
