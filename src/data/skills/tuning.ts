// =============================================================================
// LIFE SKILLS & INNER ARTS — BALANCE KNOBS
// Every number that controls skill pacing lives here. Edit freely; then run
//   npx tsx scripts/skillSim.ts
// to see how fast a fresh idle / active player levels and unlocks things.
// =============================================================================

export const SKILL_TUNING = {
  // --- XP curve -------------------------------------------------------------
  /** XP needed to go from level L to L+1 = round(xpBase * L^xpPower * xpGrowth^L). */
  // Smoothed (playtest: "I want to reach 99 at one point"): the first levels pace as before (Lv.13 in about
  // two hours), but each level grows 3.5% instead of 5.8%, so 99 takes ~555 h of gathering at base speed
  // (~3,960 h before), roughly 200-250 h with tools, hall and mastery: weeks of play per skill, not months.
  xpBase: 70,
  xpPower: 1.4,
  xpGrowth: 1.035,
  maxLevel: 99,

  /** The opening levels of the crafts and gathering skills teach slower (owner, Dec 2026: "I don't want to put some in
   *  and the next day be level 30"): XP earned at Lv.1 is × earlyXpStart, easing up to full XP at earlyXpUntil.
   *  Applied to what you earn (not the table), so levels already reached stay; later levels are untouched. */
  earlyXpStart: 0.35,
  earlyXpUntil: 45,
  /** How long the slowdown holds before easing off (2: stays near earlyXpStart, then lifts towards earlyXpUntil). */
  earlyXpEase: 2,

  // --- Offline -------------------------------------------------------------
  /** Max hours of offline progress (gathering, meditation, overseers…). */
  offlineCapHours: 12,
  /** Outgrown work teaches less (owner, Dec 2026: “reasons to fish and cook the next fish, not spam the level 1”): a
   *  recipe or spot more than outgrownGrace levels below your skill gives outgrownStep less XP per further level, down
   *  to outgrownFloor (data/skills/xp.ts outgrownXpMult). */
  // Tightened after a playtest night: 8,500 Lv.1 minnows carried a cook to Lv.25 (and the whole garb).
  outgrownGrace: 10,
  outgrownStep: 0.07,
  outgrownFloor: 0.1,
  /** Outgrown spots also yield fewer materials (owner, Dec 2026: 52,000 plumes from a Lv.4 spot at Lv.32): your own
   *  actions there bring materials as often as the XP share above, but never less than this, so a crafter can still
   *  gather the plain materials. Rare finds are untouched; overseers keep their full yield. */
  outgrownDropFloor: 0.35,

  // --- Mastery (per gathering location, levels 1-20) ------------------------
  masteryMaxLevel: 20,
  /** Mastery XP needed for level L→L+1 = masteryBase * L^masteryPower. */
  masteryBase: 40,
  masteryPower: 1.7,
  /** Mastery XP per action = action seconds × this. */
  masteryXpPerSec: 1,
  /** Each mastery level: action speed +X. */
  masterySpeedPerLevel: 0.015,
  /** Each mastery level: chance to double the main drop +X. */
  masteryDoublePerLevel: 0.01,
  /** Mastery 10: +1 to the main drop. Mastery 20: rare-find chance ×2. */
  masteryBonusMinLevel: 10,
  masteryRareLevel: 20,

  // --- Live (minigame) -------------------------------------------------------
  /** A winning live round gives this many actions' worth of drops+XP instantly… (actions are GATHER_PACE times
   *  longer and richer in XP since Nov 2026: 1–3 of them give about the XP the old 3–6 did, with fewer materials) */
  liveBaseActions: 1,
  /** …plus this many more at perfect quality. */
  liveQualityActions: 2,
  /** Extra rare-find rolls on a perfect round. */
  livePerfectRareRolls: 1,
  /** Meditation XP per meditate tap (×(1+quality) when the minigame is won). */
  meditateTapXp: 8,

  // --- Overseers ------------------------------------------------------------
  /** Overseer speed vs. your own speed: base + per companion level (capped). */
  overseerBaseSpeed: 0.25,
  overseerSpeedPerLevel: 0.01,
  overseerMaxSpeed: 0.5,

  // --- Crafting batches & queues -------------------------------------------
  /** Max units per queued crafting job = base + per station-building level. */
  batchBase: 5,
  batchPerBuildingLevel: 2,
  /** Queue slots: 3, +1 at station building Lv.5 and Lv.10. */
  queueBonusLevels: [5, 10],

  // --- Sect buildings -------------------------------------------------------
  /** Each level of the linked Sect building gives this much speed / XP to its skills. */
  buildingSkillBonusPerLevel: 0.03,

  // --- Spirit pets ----------------------------------------------------------
  /** Chance per second of skill activity to find that skill's pet (~1 per 70h). */
  petChancePerSecond: 1 / 250000,

  // --- Dao Rites ------------------------------------------------------------
  /** Max devotion points that can be stored. */
  devotionCap: 5000,
  /** Blessing slots: 1, +1 at each level listed. */
  blessingSlotLevels: [30, 60, 90],

  // --- Meditation -----------------------------------------------------------
  /** Passive Qi bonus per Meditation level (0.004 = +0.4%/level, +39.6% at 99). */
  meditationQiPerLevel: 0.004,
  /** Qi-per-meditation bonus per Meditation level. */
  meditationTapPerLevel: 0.008,

  // --- Body Tempering ---------------------------------------------------------
  temperingPowerPerLevel: 0.006,
  temperingHpPerLevel: 0.01,
  temperingInjuryPerLevel: 0.005,
  temperingInjuryMax: 0.45,
  /** Levels that grant +1 meridian rank. */
  temperingMeridianLevels: [20, 40, 60, 80, 99],

  // --- Gathering level → global speed (old rule kept small) -------------------
  /** Each gathering level above 1 (all 5 skills) adds this much global gather speed, capped. */
  globalGatherPerLevel: 0.002,
  globalGatherMax: 0.3,
} as const;
