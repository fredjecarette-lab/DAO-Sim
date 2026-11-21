# Narrative audit plan

The full text check before new content. **To run the next session, open a new chat and paste the
prompt at the end of this file** (it carries the director's mandate).

There are about 1.5 million words of game text, so reading everything would use several million
tokens. This plan takes a **middle path**: scripts sweep *all* the text for pattern problems, and
people-quality reading goes in full to what shapes the experience most (the central companions,
every companion's first talk, milestones and ending, and whatever the scripts flag). The rest is
sampled. Each session fits in one sitting. Do one session at a time and stop between them, so the
owner keeps control of their usage limits.

## Machine checks (cheap, re-run any time)

| Command | What it catches |
|---|---|
| `npm run audit:text` | typos and doubled words, unclosed `*actions*` and “quotes”, spacing, leftover placeholders, misspelt companion names, American spellings (the house style is British) |
| `npm run audit:dialogue` | repeated lines, shared templates across companions, pasted profile phrases, wrong pronouns, men in romance lines |
| `npm test` | engine rules (pacing, no stacking, unlocks) |
| `npx tsx scripts/narrative/dump.ts <outDir> <ids…>` | readable per-companion text: pack, talks with gates and flags, moments, Living Together |
| `npx tsx scripts/narrative/overlap.ts [ids]` | talks that replay a milestone scene or a bond-step reply |
| `npx tsx scripts/narrative/fades.ts` | fade-to-black talks without the milestone-4 gate (marked `!`) |
| `bash scripts/narrative/unread-flags.sh <ids>` | choices that are set but never followed up (quoted uses and bare keys such as the epilogue's) |
| `bash scripts/narrative/check-all.sh` | the four pre-commit checks in one go; exits non-zero on the first failure |
| `npx tsx scripts/narrative/costars.ts [--later] [ids]` | companions named where the engine's co-star rule can't hold the scene (milestones, bond steps, moments, Living Together, options, short names) |
| `npx tsx scripts/narrative/pathwords.ts [ids]` | a Son of Destiny broken/dead/harvested in ungated text; "your Dao Partner" said of another woman |
| `npx tsx scripts/narrative/latewords.ts [late\|event\|past] [ids]` | late-plot terms too early; bond steps that stage a settled set-piece; talks that look back on a set-piece before its chapter ends |
| `npx tsx scripts/narrative/years.ts <ids>` | every "N years" phrase per companion, beside her age |
| `npx tsx scripts/narrative/fuzzy.ts [--min N] [ids]` | milestones that retell a talk in other words (shared rare words) |
| `npx tsx scripts/narrative/petphrases.ts [--min N] [ids]` | phrases a companion repeats across many texts |
| `npx tsx scripts/narrative/firsts.ts [ids]` | fades before milestone 4 and kisses before milestone 2 in moments, Living Together and echoes |
| `npx tsx scripts/narrative/reachouts.ts [ids]` | reach-outs about time-bound events with no upper gate |
| `npx tsx scripts/narrative/eves.ts` | each t10 against milestone 5; which ceremonies wait for their eve |
| `npx tsx scripts/narrative/apply-patches.ts <file.jsonl> [--dry]` | applies exact patches, refusing any `old` that isn't unique |
| `codespell src/data -L empress,ore,…` | dictionary misspellings |

## What the reader checks (every session)

1. **Story sense:** events follow on, motives are clear, and nothing contradicts `docs/STORY_BIBLE.md` or `docs/CONTINUITY_NOTES.md`.
2. **Character:** each companion sounds like themselves and keeps their form of address. Men stay brotherhood only. Domain rulers stay at their courts.
3. **World fit:** xianxia terms are used consistently (realms, sects, the Script / the Pen / the Echoes). No spoilers before their chapter.
4. **Writing quality:** clear, vivid, no filler or clichés. Grammar and punctuation, in British spelling. Choices read as real choices.
5. **Game fit:** the text matches what the player actually did, the unlock gates and the stats. The order of firsts holds (milestone 2 = first kiss, milestone 4 = first night, milestone 5 = the ceremony; bible §2). Idle progress is reflected in the writing (realm, sect, deeds).
6. **The medium:** branching that matters, choices remembered later, reactivity to the idle game, pacing. Note the best scenes as examples to copy.

**The director's mandate (from Session 2 on).** The reader is the director, not a reviewer:
- Fix small things directly (grammar, a wrong name, a clunky line).
- Make and implement the bigger calls too: rewrite weak scenes, add gates, write new options, callbacks and epilogue lines where they make the experience better. Record every decision and its reason in the session report.
- Escalate only what would change the core premise, cut a companion or a major system, or is purely a matter of taste.

## Sessions

**Done**
- **Session 1, the main story:** `docs/AUDIT_SESSION1.md`.
- **Session 2, Lin Yue, Su Tang, Ming Yue and Bai Ruoxi:** `docs/AUDIT_SESSION2.md`. It also fixed the order of firsts and the replayed bond steps across every talk file, added the scripts above, and showed idle thoughts on the companion card.
- **Session 3, Gu Qingcheng, Ye Wan'er, Shen Lian, Su Qingxue, Han Feng and Chi Lian:** `docs/AUDIT_SESSION3.md`. Every unread choice for the six now pays off, milestones no longer retell earlier talks, timelines are settled in the bible, the first idle-game hooks are in, and "anymore" and the option-id bug are fixed game-wide.
- **Session 4, the script sweep and the other 31 companions:** `docs/AUDIT_SESSION4.md`. Nine new
  sweep scripts; about 25 retold milestones rewritten; chapter set-pieces in bond steps made the
  Script's second try; every echo fade and pre-milestone kiss a near miss; 41 look-back talks moved a
  chapter; small engine gates (moment `minMilestones`, reach-out `maxChapter`/`flag`, milestone
  `reqTalk` for the eve, `breakthrough_failed`); every unread choice of the 31 paid off; an idle hook
  in every arc; `audit:dialogue` no longer flaky.

**Session 4 (done): script sweep of all text, then the other 31 companions' core**
- First, sweep everything with the machine checks, plus small new scripts for the patterns found so far:
  - companions named in scenes who may not have joined (outside the co-star rule);
  - path-dependent wording that ignores the player's choice: a Son of Destiny "broken" or "dead" without a flag, one option's outcome written as fact, and "your Dao Partner" or "your partner" applied to another woman;
  - late-plot terms against each text's effective chapter;
  - bond steps and milestones set at chapter events that resolve before their affection gate (the tournament, the grove, the auction, the banquet, the duel): make them the Script's second try, a Correction (Session 3, decision 2);
  - "N years" phrases per companion, checked against her age and the bible's timelines;
  - milestones that retell an earlier talk in other words (`overlap.ts` only catches exact sentences; a fuzzy check on key nouns and names);
  - reach-outs with present-tense lines about events that end (they have no upper gate);
  - repeated pet phrases per companion;
  - fixed lines shared by every pair in the generic Inner Court pulse events (`companionsRoster.ts`); give each a small pool picked per pair, which also ends the flaky `audit:dialogue` (Session 3, leftover 9);
  - first kisses or nights outside milestones in moments, Living Together and echoes. Twelve echoes still fade: chiyue, duguxue, fengling, huaqing, liuqing, qingmo, shenyi, shuyao, xinglan, xuanji, yanming, yemo.
- Fix what they find.
- Then, for each of the other 31 companions, read in full:
  - the first main talk;
  - all five milestones;
  - the bond-quest steps;
  - the five endings;
  - and anything the sweep flagged.
- Sample one life talk and one Living Together scene each.
- Give each companion's never-read choices a payoff (`unread-flags.sh`), and add at least one realm, renown or dread option inside an existing scene where it reacts to the Sovereign's growth.
- Also clear the Session 3 leftovers in `docs/AUDIT_SESSION3.md`.

**Session 5: the world around the companions (sampled, script-led)**
- Pair arcs, court scenes, joint scenes, gatherings and echoes: read about 15%, choosing the most-seen first.
- Domains and courts, lore, the world, Spirit Walk, dispatches and tutorial text: read about 15%.
- Re-read the main-story beats changed since Session 1.
- Any pattern a sample shows gets a script and a fix across all files.

**Session 6: director's report**
- How well the game uses the visual-novel / dating-sim format, and how well it ties into the idle game.
- What's strongest, what's missing, and the top 10 improvements by impact. Implement the cheap ones.
- Publish the report as a page for the owner.

**Optional later: a full read.** If budget allows after Session 6, read in full what was only sampled, file group by file group. It costs roughly five to ten times a normal session, so do it only where the samples showed problems.

## Saving tokens

- Start each session in a **fresh chat**: a long conversation re-sends its history with every message.
- Read the dumps (`scripts/narrative/dump.ts`) rather than the raw `.ts` files; they are much shorter.
- Read in the main session. Use at most one or two helper agents per session, each with a narrow brief and its own files (two editors on one file lose work).
- Only use browser tests if a fix changes how something is shown on screen.
- One PR per session, merged by the owner.

## Prompt for the next session (Session 5)

Paste this into a fresh chat (after merging the previous session's PR):

> You are the narrative director of this game, a xianxia idle game with a dating-sim / visual-novel layer, in this repo. Run **Session 5 of `docs/AUDIT_PLAN.md`**: the world around the companions, sampled and script-led.
>
> **Your mandate:** you are the director, not a reviewer. Make the best creative and structural choices yourself, and implement them:
> - fix what's wrong;
> - rewrite weak scenes;
> - add gates, options, callbacks and epilogue lines;
> - write new material wherever it makes the experience better.
>
> Don't wait for approval. Only escalate a choice that would change the core premise, cut a companion or a major system, or is purely a matter of taste. Record every decision and its reason in the report.
>
> **The bar is AAA**, from three angles:
> 1. **Narrative:** the story makes sense; events follow on and motives are clear. Characters fit the story and feel part of the world. Side content and dialogue make sense in the game, the story and the lore. No contradictions with `docs/STORY_BIBLE.md` or `docs/CONTINUITY_NOTES.md`, and no spoilers before their chapter.
> 2. **Grammar and style:** British spelling, clean punctuation, the house style (“curly quotes” for speech, *asterisks* for actions), distinct voices, no filler, no clichés, no repetition across scenes.
> 3. **Game:** text matches what the player actually did, the unlock gates, the stats and the realm, sect and deeds. Choices are real and remembered later. The order of firsts holds: milestone 2 = first kiss, milestone 4 = first night, milestone 5 = the ceremony (bible §2, which covers echoes and moments too).
>
> **Also judge the medium.** Are we using the visual-novel / dating-sim form to its limit: branching that matters, choices remembered, reactivity, pacing? Does the writing tie into the idle game, so the player feels they grow (realm, sect, deeds, breakthroughs, time away)? Where it doesn't, add the hooks. Note the best scenes as models to copy.
>
> **Read first:**
> - `docs/AUDIT_PLAN.md` (the Session 5 list is the scope, and the tools table);
> - `docs/AUDIT_SESSION4.md` (its decisions and leftovers), and skim `docs/AUDIT_SESSION3.md`;
> - `docs/STORY_BIBLE.md` (§2, §5 and the §7 timelines, including Session 4's) and `docs/CONTINUITY_NOTES.md`;
> - `docs/COMPANION_FRAMEWORK.md` and `docs/LIVING_TOGETHER.md`.
>
> **Scope:**
> - **Pair arcs, court scenes, joint scenes, gatherings and echoes** (`pairArcsA/B`, `courtScenes`, `jointScenes`, `gatheringLines`, `echoes`): read about 15%, the most-seen first (early chapters, common pairs). Check them against the Session 4 rules: co-stars, set-pieces after their chapter, partners assumed, the order of firsts, Ming Yue and Liu Qing before their reunion.
> - **Domains and courts, lore, the world, Spirit Walk, dispatches and tutorial text** (`domains/courtsA/B`, `skillsAndQuests` maiden steps, `loreArchive`, `worldData`, `spiritWalkData`, `storyQuests` dispatches, `tutorialSteps`): read about 15%. Pay special attention to how each sovereign's court opens against her chapter's climax (Session 4, leftover 2).
> - **Re-read the main-story beats changed since Session 1** (`git log -p src/data/mainStory.ts`).
> - **Clear the Session 4 leftovers**, starting with the 20 never-read flags of Lin Yue, Su Tang, Bai Ruoxi and Ming Yue.
> - Any pattern a sample shows gets a script (keep it in `scripts/narrative/`) and a fix across all files.
>
> **Tools** (all in `docs/AUDIT_PLAN.md`):
> - `npx tsx scripts/narrative/dump.ts <your scratchpad> <ids…>` for a companion's readable text; write a small dumper for pair arcs, courts and dispatches if you need one;
> - `costars.ts`, `pathwords.ts`, `latewords.ts`, `fuzzy.ts`, `firsts.ts`, `reachouts.ts`, `years.ts`, `petphrases.ts`, `overlap.ts`, `unread-flags.sh` for the known patterns (extend `lib.ts` to load the file groups above);
> - `bash scripts/narrative/check-all.sh` before every commit; it must print the all-clear. If `node_modules` is missing, run `npm install` first and don't commit the lockfile it creates.
>
> **How to work:**
> - Edit with exact, unique replacements (`scripts/narrative/apply-patches.ts`) so every change is auditable.
> - Use at most two helper agents, each with a narrow brief. They write patches to their own scratch files and do not edit `src`; you review and apply them, so no two editors touch the same file.
> - Commit and push as you go on the session branch.
> - Engine changes are allowed when the story needs them; keep them small and opt-in.
>
> **Output:** `docs/AUDIT_SESSION5.md`, with:
> - what you sampled and why, file group by file group;
> - each script you wrote, what it found and what you fixed;
> - the director's decisions;
> - leftovers for Session 6;
> - notes on the medium (Session 6 writes the director's report from them).
>
> Update `docs/AUDIT_PLAN.md`: mark Session 5 done, and replace this prompt with the one for Session 6. Then stop, give me a short summary, and offer to open a PR.
