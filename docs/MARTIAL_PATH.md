# The Martial Path (hunting, combat skills, gear)

How fighting and gear work, and where the numbers live. Story and lore follow `docs/STORY_BIBLE.md`.

## 1. Hunting grounds
- **Fourteen zones, one per major realm** (`src/data/martial/zones.ts`, content in `zonesA.ts` and `zonesB.ts`).
- **Each zone has 10 creatures:**
  - 8 regulars (ranks 1–8), each a step tougher than the last;
  - an **elite** (rank 9), which unlocks after 150 kills in the zone;
  - a **guardian** (rank 10), which unlocks after 12 elite kills.
- **Guardians are duels** in the battle arena. Beating one opens the next zone, which also needs its realm. The first win always drops the guardian's legendary artifact.
- **Creature stats come from formulas, not from the content files.** They are built against the *typical hunter* arriving at that zone (`MARTIAL_TUNING.refHunter`, measured by `npx tsx scripts/martialSim.ts --calibrate`). Rank 1 is easy, and rank 8 and the elite are hard. Creature levels run from 1 to about 115.
- **Weaknesses:** every creature can be weak to, or resist, a style:
  - **Blade Arts** works on flesh and armor;
  - **Flying Sword** works on swift and winged things;
  - **Spellcraft** works on spirits, ghosts and constructs.

## 2. Hunting in the activity slot
- **One activity at a time:** hunting replaces gathering in your single activity slot, and seclusion pauses it. It runs live and offline (`stepHunt` in `src/game/martialEngine.ts`).
- **Fights resolve from expected values:** your hit against its defense, crits, fight length, and damage taken minus lifesteal.
- **Health:**
  - you recover 5% between fights;
  - **auto-eat** eats your chosen dish (then the others, best first) below the threshold you set;
  - with no food and too little health, you **fall back** and the hunt stops.
- **Each kill gives:**
  - XP for your style skill, with Iron Body getting 35% of that;
  - Spirit Stones;
  - creature drops;
  - a chance at gear from the zone's line (about 1 in 260 for regulars, 1 in 45 for the elite);
  - a bestiary kill.
- **Bestiary:** kills reveal lore at 1, 100 and 1,000, and give +3% / +8% damage against that creature.
- **Companions:** party companions gain 25% of your hunting XP as battle experience and level up.
- **Tuning:** `src/data/martial/tuning.ts`.

## 3. Combat skills (levels 1–99)
- **Blade Arts, Flying Sword and Spellcraft:** each level gives +2.5% attack in that style. The styles also differ in rhythm:
  - Blade is steady;
  - Flying Sword is fast, light and crit-heavy;
  - Spellcraft is slow and heavy.
- **Iron Body:** each level gives +1.5% defense and +1% health.
- **Combat level** = (best style × 2 + Iron Body + second style) / 4.
- **Your hunting stats:**
  - attack, defense and health start from your Power (cultivation, gear, companions);
  - gear hunting stats, set bonuses and skill levels are added on top;
  - timed dishes, pills and talismans add `huntAttack`, `huntDefense`, `huntHp` and `huntSpoils`.

## 4. Gear
- **12 positions on the paper doll:**

  | | | | |
  |---|---|---|---|
  | weapon | off-hand | crown | pendant |
  | robe | mantle | bracers | sash |
  | greaves | boots | ring | ring |

  Companions wear weapon, robe and pendant.
- **Zone gear lines** (`src/data/martial/gearLines.ts`): each zone has 13 recipes — a weapon in each of the three styles plus every other slot. They are forged from that zone's creature material and a second material gathered at the same realm tier (mining, woodcutting or hunting; `SECONDARY`), and need a Forging level of 1 / 7 / 14 / … / 91.
- **Weapons have a style:** in another style they give only 25% of their attack.
- **Rarity:** Common, Spirit, Earth, Heaven, Immortal, plus **Legendary** (guardian artifacts). Rarer pieces roll 0–3 random bonus stats (`rollAffixes` in `craftingData.ts`).
- **Set bonuses** for pieces from one line:
  - 2 pieces: +6% attack;
  - 4 pieces: +8% defense and +6% health;
  - 6 pieces: +12% damage and +15% spoils in that zone.
- **Loadouts:** each style keeps its own loadout, swapped when you change style. **Auto-equip** picks your strongest gear for the current style, and there's a per-companion Auto-equip on each companion's Gear tab.

## 5. Where it shows
- **World › Hunt:** stats, style, food, the running hunt, and zones with creature sheets showing danger, XP per hour, lore and drops.
- **Character › Hero:** paper doll, loadout tabs and auto-equip.
- **Character › Life:** the four combat skills.
- **Journal › Lore › Bestiary:** every creature.
- **Away summary:** kills, food eaten, and whether you fell back.
