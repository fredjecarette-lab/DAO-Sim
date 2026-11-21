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
| `bash scripts/narrative/unread-flags.sh <ids>` | choices that are set but never followed up |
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

**Session 3: the six remaining central companions, in full** (about 220K words)
- Who: Gu Qingcheng, Ye Wan'er, Shen Lian, Su Qingxue, Han Feng and Chi Lian.
- Read everything for each:
  - pack: profile, recruitment, bond quest, milestones, idle thoughts;
  - echo, main and life talks;
  - moments and Living Together;
  - their lines in reach-outs, court scenes, pair arcs, joint scenes, endings and (Chi Lian) her domain court.
- Check that the Session 2 rewrites of their talks read well, and clear the Session 2 leftovers that touch them.
- Use one helper agent at most, for one or two of the six, with its own files.

**Session 4: script sweep of all text, then the other 31 companions' core**
- First, sweep everything with the machine checks, plus small new scripts for the patterns found so far:
  - companions named in scenes who may not have joined (outside the co-star rule);
  - path-dependent wording that ignores the player's choice (e.g. a Son of Destiny "broken" or "dead" without a flag);
  - late-plot terms against each text's effective chapter;
  - repeated pet phrases per companion;
  - first kisses or nights outside milestones in moments and Living Together.
- Fix what they find.
- Then, for each of the other 31 companions, read in full:
  - the first main talk;
  - all five milestones;
  - the bond-quest steps;
  - the five endings;
  - and anything the sweep flagged.
- Sample one life talk and one Living Together scene each.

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

## Prompt for the next session (Session 3)

Paste this into a fresh chat (after merging the previous session's PR):

> You are the narrative director of this game, a xianxia idle game with a dating-sim / visual-novel layer, in this repo. Run **Session 3 of `docs/AUDIT_PLAN.md`**: the six remaining central companions, read in full.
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
> 3. **Game:** text matches what the player actually did, the unlock gates, the stats and the realm, sect and deeds. Choices are real and remembered later. The order of firsts holds: milestone 2 = first kiss, milestone 4 = first night, milestone 5 = the ceremony (bible §2).
>
> **Also judge the medium.** Are we using the visual-novel / dating-sim form to its limit: branching that matters, choices remembered, reactivity, pacing? Does the writing tie into the idle game, so the player feels they grow (realm, sect, deeds, breakthroughs, time away)? Where it doesn't, add the hooks. Note the best scenes as models to copy.
>
> **Read first:**
> - `docs/AUDIT_PLAN.md`;
> - `docs/AUDIT_SESSION1.md`, and `docs/AUDIT_SESSION2.md` (its decisions and the leftovers at the end);
> - `docs/STORY_BIBLE.md` and `docs/CONTINUITY_NOTES.md`;
> - `docs/COMPANION_FRAMEWORK.md` and `docs/LIVING_TOGETHER.md`.
>
> **Scope:** Gu Qingcheng, Ye Wan'er, Shen Lian, Su Qingxue, Han Feng and Chi Lian.
> - **Read in full for each:**
>   - pack: profile, recruitment, bond quest, milestones, idle thoughts (now shown on the companion card);
>   - echo, main and life talks;
>   - moments and Living Together;
>   - her or his lines in reach-outs, court scenes, pair arcs, joint scenes, endings and (Chi Lian) her domain court.
> - **Check:** the order talks → milestones → closeness scenes. Check that the Session 2 rewrites of their main talks read well, and clear the Session 2 leftovers that touch them.
>
> **Tools** (all in `docs/AUDIT_PLAN.md`):
> - `npx tsx scripts/narrative/dump.ts <your scratchpad> <ids…>` for readable text;
> - `overlap.ts`, `fades.ts` and `unread-flags.sh` for the known patterns.
>
> Run `npm run audit:text`, `npm run audit:dialogue`, `npm test` and `npm run lint` before every commit; all must be clean.
>
> **How to work:**
> - Read in the main session. Use at most one helper agent, with a narrow brief and its own files, so no two editors touch the same file.
> - Commit and push as you go on the session branch.
> - Engine changes are allowed when the story needs them; keep them small.
>
> **Output:** `docs/AUDIT_SESSION3.md`, with:
> - per companion: what you fixed, what you rewrote or wrote new, and why;
> - the director's decisions;
> - leftovers for Session 4;
> - notes on the medium.
>
> Update `docs/AUDIT_PLAN.md`: mark Session 3 done, and replace this prompt with the one for Session 4. Then stop, give me a short summary, and offer to open a PR.
