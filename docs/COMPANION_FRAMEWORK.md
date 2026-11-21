# Companion Framework

How every story system fits together so the game feels like a long RPG (Baldur's Gate 3 / Mass Effect style) and keeps giving you something new to read for 100+ hours.

Lore, cast and tone live in `docs/STORY_BIBLE.md`. This document explains the **machinery**: what triggers what, in what order, and where the content lives.

## 1. The two spines

| Spine | What it is | Where |
|---|---|---|
| **Main story** | 12 chapters, 73 beats. Your fight against the Sons of Destiny, the Fated Heroes the Heavens favour. Each beat asks for something you do anyway (cultivate, build, explore, bond). | `src/data/mainStory.ts` |
| **Companion stories** | 41 companions, each with an arrival, a recruitment, about 10 talks, a personal quest and 5 milestone scenes. | `src/data/companions/` |

The main story **gates** the companions. Each companion has a `chapter`, and she only comes to your gate once the story reaches it. Some talks also wait for a chapter (`unlock.minChapter`), so companions react to what just happened in the plot.

## 2. One companion's arc

```
Arrives at the gate ─► Gate questline (recruit) ─► Daily talks (about 10) ─┬─► Personal quest (3–5 steps)
 (story chapter +     (requirements: realm,          one per day; hidden     ├─► Milestone scenes 1–5
  trickle timer)       gifts, buildings, renown)     options; choices set    │    (romance / brotherhood)
                                                     flags                   └─► Elevation (Dao Partner / Sworn Brother)
```

- **Arrival trickle** (`GATE_TUNING` in `companionsRoster.ts`): the first 3 visitors come a couple of minutes apart. After that, one arrives about every 6 hours, and never before her story chapter.
- **Talks** (`talksA/B/C.ts`) have three stages each:
  - Options can be locked behind affection, trust, awe, renown, realm, alignment or story flags. These work like skill checks.
  - Choices change approval and can set flags that later talks and quests react to.
  - You get one new talk per companion per in-game day.
- **Personal quest** (`bondQuest` in each pack) is her own story: her past, her enemy, her secret.
- **Milestones** are 5 authored scenes per companion:
  - Women: the romance arc. Steamy scenes cut away at the most explicit moment.
  - Men: the brotherhood arc.

## 3. How she can be won (courting styles)

Each woman has a courting style (`COURTING_STYLE` in `guidedDialogue.ts`), so the cast feels like the source genre:

| Style | Feel |
|---|---|
| Eager & devoted | Hers from the first look. Loyal, sweet, sometimes possessive. |
| Hesitant & aloof | Proud or shy. She warms slowly through trust and respect. |
| Proud → won over | An enemy's fiancée or a rival's disciple. She starts defiant and is turned through the story. |
| Temptress & schemer | Already wicked. She hunts you as much as you court her. |

Your tools for winning her:

- **Gifts:** favourites give double.
- **Talks:** the right answers raise approval.
- **Train or corrupt:** mentoring moves her corruption up or down.
- **Lotus incense.**
- **Reputation:** renown, awe and dread unlock hidden dialogue options.

## 4. The court: women who love each other, too

Only the Sovereign forms romances with men. **Women can bond with each other.**

- **Relations** (pack `relations`): sister, friend, rival, enemy, mentor, lover and so on. They appear in her profile and colour her lines.
- **Romance between women** (`interRomance`) runs from secret crush to courting to lovers. Court scenes can deepen it or break it.
- **Court scenes** (`courtScenes.ts`, 57 scenes) are authored moments between two specific companions in the Inner Court feed: whispers, rivalries, jealousy, tenderness.
- **Invitations** (`jointScenes.ts`) need all of these:
  - two women who are lovers, or close friends or sisters;
  - both deeply bonded with you;
  - the story far enough along.

  Then one of them may invite you to spend the night with them both. Accept for the scene, or decline gently. Each invitation happens once, and some only follow an earlier one (`afterScene`). Men never take part.

## 5. Domain maidens and their courts

Ten maidens rule realms of their own (`staysInDomain`). Their path runs alongside the sect's:

```
Win her realm (World › campaign: ally or subdue)
  └─► Travel there › "Her Court" tab
        ├─ Hold court (once an hour): tribute that piles up while you're away (max 24h),
        │   one new piece of realm news / lore per visit, and a petition to judge beside her
        ├─ Maiden questline (3 steps) ─► she is Sworn to you (joins your roster, still rules her realm)
        ├─ Her personal quest + daily talks unlock
        ├─ Pact ─► more tribute, flag pact_<id>
        └─ Wedding ─► you rule the domain (title), much more tribute, flag wed_<id>
              └─ choose: she keeps her court, or comes home to Cloudpeak (change it on any visit)
```

- Content: `src/data/domains/courtsA.ts` and `courtsB.ts`. Each court has greetings for each stage, farewells, 8–10 news items, 5–6 petitions, a pact and a wedding.
- Rules and tuning: `src/data/domains/index.ts` (`DOMAIN_TUNING`).
- Petitions are small RPG judgements. Hidden options (marked ✦) appear when her affection, corruption or awe is high enough, or when a flag is set. Choices move her approval, your Righteous and Demonic standing, and story flags.

## 6. Things that come to you

- **Reach-outs** (`reachOuts.ts`) are messages a companion sends on her own. Each companion has a set, from shy early notes to intimate late ones. They mention her friends, rivals and the plot. If a companion has no authored notes, generic ones are used instead.
- **Dispatches** (`DISPATCH_TEMPLATES` in `storyQuests.ts`, 50 of them) are sect missions you send companions on. They come back with stories and loot.
- **Inner Court pulse:** about every few minutes of play, something happens between two companions present in the court. It can be a court scene, an invitation or a generic event.

## 7. Where to see it in the game

- **Companion page, Quests tab, "Your journey":**
  - how many talks you've heard and what unlocks the next one;
  - who she's close to;
  - her romance with another woman;
  - how many shared nights there are.
- **Story panel / Dao Path:** main-story chapter and beat, with progress.
- **Inner Court:** court scenes, invitations and reach-outs.
- **World › travel to a realm › Her Court:** holding court, petitions, pact and wedding.

## 8. Pacing targets

| Layer | Amount | Rough play time |
|---|---|---|
| Main story | 12 chapters | 100+ hours |
| Companion arrivals | 41 | About one every 6 hours after the first three |
| Talks | About 10 per companion, about 400 in total | One per companion per day |
| Court scenes | 57 | Random, gated by chapter |
| Invitations | One-time, need two bonded women | Late game |
| Reach-outs | 6–8 per companion | Random, by affection |

## 9. Adding content

- **New companion:**
  - add a pack in `packA/B/C.ts`, following the `CompanionStoryPack` type;
  - add her base entry in `companionsRoster.ts`;
  - give her a courting style.
- **New talk:** add to `COMPANION_TALKS[id]` in a talks file. Use `unlock` to place it in time, and `setFlag` and `req` for consequences.
- **The Sovereign's name:** write `{name}`, `{fullName}` or `{surname}`, never the name itself (bible §2). A new data registry with story text must be added to `NAME_VARIABLE_ROOTS` in `src/data/nameVariables.ts`.
- **New court scene, reach-out or invitation:** add to the matching file in `src/data/companions/`. Use only real ids from the packs.

## 10. Long-term content (keeps characters alive after the last milestone)

### Life together (`src/data/companions/lifeA/B/C.ts`)
About 10 more talks per companion that unlock after her final bond scene (`unlock.minMilestones: 5`; a wedded domain maiden counts as 5) and are spaced out with `unlock.restHours` (24–72h).
- **Women:** life as your Dao Partner, wife or devotee. She has jealousy, ambitions and old lovers; she reacts to the other women and to late-story events; and she gets new intimacy.
- **Men:** sworn-brother life (no romance).

They play after her main ten talks, in order.

### Entwined fates (`src/data/companions/pairArcsA/B.ts`, rules in `src/data/pairArcs.ts`)
Questlines in which two companions' stories collide. Each arc has 3–5 steps, and each step is a scene with choices.
- **Pacing:** steps rest about 20h between them (`restHours`), and at most 3 arcs run at once (`PAIR_ARC_TUNING`).
- **Requirements:** a step can ask for affection with both, a story chapter, stones or resources, or a flag.
- **Romance:** between two women, a choice can `spark`, `deepen` or `break` a romance between them. Men are friends, rivals, brothers or enemies only.
- **Where it shows:** Companions › Living Pulse › Entwined fates, and in each companion's Journey panel.

### Samsara echoes (`src/data/companions/echoes.ts`)
At each rebirth the soul keeps a `PastLife`: who you were close to, who you married, the story flags you set, and the chapter you reached. In the next life:
- `ECHO_ARRIVALS[id]` replaces her arrival scene if you were close (affection 60+).
- Echo talks (`unlock.pastLife: "met" | "bonded" | "elevated"`, `unlock.pastFlag`) play before her normal talks. They carry déjà vu, half-memories and the Script's interference.
- `CHAPTER_ECHOES[n]` shows "The Script remembers…" at the start of each main-story chapter.
