# Narrative audit, Session 7: the four open items of the director's report

This session closed the four items of the top ten in `docs/DIRECTOR_REPORT.md` that Session 6 left
open: talks that notice the Sovereign's growth (item 4), dispatches that remember (item 7), court
scenes that last (item 9), and side stories that follow the bond story (item 10). Working on the
dispatches turned up two more faults a player would see; both are fixed, with two small nits from Session 6.

Who did what:
- **Main session:** items 7, 9 and 10, the two extra fixes, every engine change, review of all helper
  lines, and this report.
- **Helper A:** one growth option for each of the 20 companions of chapters 1–4 (talksA, talksB).
- **Helper B:** one growth option for each of the 21 companions of chapters 5–11 (talksB, talksC).

Both helpers worked in their own worktrees and wrote exact patches to their own files; I reviewed every
line and applied them with `apply-patches.ts`. `check-all.sh` was clean before every commit.

## Results

`npx tsx scripts/narrative/measure.ts`, before (end of Session 6) and after:

| Measure | Before | After |
|---|---|---|
| Talks that notice the idle game (realm, renown, dread, path), all 820 | 48 (6%) | 89 (11%) |
| … the central ten's main talks / life talks | 6% / 5% | 9% / 11% |
| Companions with no growth hook in any talk | 7 | 0 |
| Dispatches that read the player's story or growth | 2 of 50 | 20 of 50 |
| Typical playthrough: scenes that react to a choice or the idle game (319) | 37% | 41% |
| New authored court scenes per real day | up to ~3 | at most 1 |
| Side-story outcomes that land once the bond story has got there | 0 | 3 (and the engine for any) |
| Rumours told as news after their chapter was decided | 9 possible | 0 |
| Dispatch outcomes shown on screen | only in the sect log | in the dialog |

## Item 4: talks notice growth

Forty-one new talk options, one per companion, each a reaction inside an existing scene, gated on the
Sovereign's realm, renown or dread, and shown locked with its reason until he has grown enough. The seven
companions who had no growth hook at all (Lin Yue, Su Tang, Han Feng, Ruoxi, Ming Yue, Yao Ling, Mo Qing)
now have one. No new option sets a flag, kisses or spends the night.

Models from this batch:
- Dugu Xue's sword won't clear its sheath against him: "It rattles against the scabbard like a dog that
  won't go near a bigger one."
- Qing Mo's frightened clerks file him under "Calamities", between a flood and a plague of locusts; her
  first free act as Chronicler is to re-head the entry "Corrections, Reversed".
- Chi Yue, usurped in the Abyss's nursery rhymes after thirty thousand years: "I'll forgive you. Eventually."
- Lin Yue counts his pulse slowing with every realm: “Somebody should notice when it changes. I'm going
  to keep counting.”
- Qingcheng books his good name under “Goodwill”: “the largest single entry in the household, and the only
  one I didn't earn. I've filed it under 'Yours'.”
- Ming Yue's old buyer apologises three times in one invitation: “The man who bought me at nine for forty
  taels is afraid to ask me for one song.”

## Item 7: dispatches remember

Dispatches repeat once all are seen, so a fixed line goes stale. The 17 repeatable dispatches, which a
player meets again and again, and Wan'er's and Qingxue's first ones now vary with the player's story:
- **Choices:** Lin Feng's fate in Lin Yue's alchemy and in Qingxue's letter; the chapter-1 vow on the
  founding stele.
- **Growth:** renown and dread at the caravan, the Sword-Washing Assembly and Wan'er's window; the realm in
  the violet comet; a failed breakthrough at the beast tide; the size of the sect at the midnight petition
  and on the lantern boat.
- **The bond story:** the milestone flags for Shen Lian, Ruoxi ("Partner"), Qingcheng and the plum-arch
  rival; Wan'er and Qingxue's romance at the tea table; a wedded sovereign's tribute.
- **The court:** Mei Ying offended by the spirit fox, once she has joined.

## Item 9: court scenes last as long as their chapter

Court scenes already open chapter by chapter (two to nine per chapter), but the Inner Court used them up
in two or three days and then replayed them every three days. Now at most one new authored scene plays per
real day (a scene still waiting for an answer counts), and an authored scene rests eight days before it may
replay. A chapter's new scenes now spread over about a week. Test added.

## Item 10: side stories follow the bond story

`outcomeAfter` (petitions, pair arcs) and `msgAfter` (dispatches) give an outcome a later version once a
flag is set, usually her milestone flag `ms_<id>_N` from Session 6. Three near misses now land once the bond
story has got there:
- Leng Shuang's "What the Stars Read Now" petition: the kiss lands after her milestone 2.
- Xing Lan's suitor petition: the kiss in front of Heaven's nineteenth candidate lands after milestone 2.
- Shen Lian's hot-spring invitation: after milestone 4 she does not let go (and her note changes too).

`world.ts` reads the later outcomes and accepts an `ms_<id>_2+` flag as the milestone gate for a kiss.

## Found on the way

1. **Dispatch outcomes were invisible.** Choosing a decree closed the dialog, and its outcome went only to
   the sect log, so the prose most players never read was the payoff of every dispatch. The dialog now stays
   open to show the outcome (with *actions* in italics and paragraphs kept) until the player closes it.
2. **Rumours told as news after their chapter.** In the browser, the chapter-4 Dao Path recalled how Chu
   Tianming's story ended, and a rumour then introduced him as news. Nine rumour and omen dispatches (Lin
   Feng's ring to the eclipse Echo) had only a realm gate. Each now plays only until its chapter's climax is
   decided (`beforeClimax`). Test added.
3. **Two on-screen nits from Session 6, fixed:** the first talk bubble's fallback (the disposition stage,
   "Thawing Beneath the Frost") is now labelled "Mood", not "Inner thought"; the first gate hint reads
   "to start flirting" rather than "before romantic flirting".

## Director's decisions

1. **Growth options are reactions, not new scenes**, and none sets a flag (a flag would need a payoff).
2. **Pacing over volume for court scenes.** Writing more scenes is a session of its own; one new scene a
   day keeps the authored ones spread through each chapter at no writing cost. Revisit if players report a
   quiet Inner Court in the late chapters (chapters 10–11 open only six scenes between them).
3. **Later outcomes replace, they don't add.** A near miss is the right scene before the milestone and the
   wrong one after it; the later version keeps the same beats and lets the kiss land.
4. **Qingcheng's dispatch does not say the Upper Court has fallen.** Only the Upper Tribunal falls; the
   variation now follows her bond story instead.
5. **Pair arcs got the `outcomeAfter` engine but no content.** Their two near misses with the Sovereign
   (Wan'er's "Tonight is hers" and Ming Yue's "Not tonight") are about the two women's own moment and should
   stay near misses.

## Leftovers

1. **The player's chosen name: done** at the owner's request. Every place the story used the Sovereign's
   name (205 in 21 files: "Xuanye", "Mo Xuanye", "Sect Master Mo", "Big Brother Mo", "Young Master Mo",
   "Sovereign Mo") is now a variable, `{name}`, `{fullName}` or `{surname}`, filled from the name chosen in
   character creation (`src/game/playerName.ts`; registries in `src/data/nameVariables.ts`). A rename updates
   every view at once; the companion texts copied into the save are refreshed; old saved chat that still says
   "Xuanye" is filled in when shown. "Elder Mo" (the voice in Lin Feng's ring), Ye Mo and Qing Mo are other
   people and are untouched. The new `player-name` lint rule stops the name coming back; a test checks that no
   registry holds an unresolved variable after a rename, and `audit:dialogue` catches one in generated messages.
2. **The full read** in the order `docs/AUDIT_PLAN.md` gives (the 17 later pair arcs first).
3. **A human playtest of the first week**, which no script replaces.
4. **The breakthrough mini-game in the tutorial** may be hard for new players (the automated hold failed the
   first attempt in Session 6); not investigated.
