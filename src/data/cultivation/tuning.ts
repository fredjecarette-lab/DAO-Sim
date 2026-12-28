// =============================================================================
// DEEPER CULTIVATION — BALANCE KNOBS (Phase 8)
// Every number that controls cultivation pacing lives here. Edit freely; then run
//   npx tsx scripts/cultivationSim.ts
// to see realm / layer timelines for idle and active players.
// No imports from gameData here (gameData reads these values).
// =============================================================================

export const CULTIVATION_TUNING = {
  // --- Realms & layers ------------------------------------------------------
  /**
   * Total Qi to fill each realm (all 9 layers). Index = realm (REALMS in gameData).
   * Early realms are quick (a quick start); every realm after Foundation takes a lot longer.
   * Old saves (pre-Phase 8) are mapped by their fraction of the old realm total.
   * Dec 2026: recalibrated with the steeper meditation spots and a typical Dao Tree spend (scripts/simProfiles.ts
   * typicalTree), so a cultivator who uses both keeps the old pace and one who ignores them is slower.
   */
  realmQi: [
    170, // Mortal Body (a couple of minutes)
    9_100, // Qi Condensation I
    76_000, // Qi Condensation II
    580_000, // Qi Condensation III
    13_000_000, // Foundation Establishment
    160_000_000, // Golden Core (smoothed Nov 2026: each realm about ×2–3 the last instead of jumps of ×4–7)
    1_100_000_000, // Nascent Soul (story realms shortened Nov 2026: ×0.9 … ×0.55 through True Immortal)
    9_500_000_000, // Soul Transformation
    49_000_000_000, // Void Tribulation
    190_000_000_000, // Dao Sovereign
    840_000_000_000, // Mahayana Ascension
    4_000_000_000_000, // Half-Step Immortal
    13_000_000_000_000, // True Immortal (reaching the next realm ends the main story)
    140_000_000_000_000, // Eternal Dao Monarch (the story's last realm; recalibrated Nov 2026)
    // The Beyond stage (owner, Dec 2026: the ranks went by too fast): opened by the story's ending. On the
    // owner's save each takes a week or more even with a seclusion every night (scripts/lateSim.ts cult), its own art
    // counted (1.3, 1.6, 1.7 and 2 times the Taiyi method with a full court: `courtQi`, techniques.ts).
    460_000_000_000_000, // Unbound Heaven
    1_200_000_000_000_000, // World Bearer
    2_700_000_000_000_000, // Primordial Origin
    7_200_000_000_000_000, // Nameless Dao
  ],
  /** Realm totals before the Dec 2026 recalibration: saves keep the same fraction of their realm (realmQiRev). */
  realmQiNov2026: [150, 7_000, 50_000, 380_000, 5_800_000, 68_000_000, 415_000_000, 3_230_000_000, 16_800_000_000, 59_000_000_000, 227_000_000_000, 1_080_000_000_000, 3_250_000_000_000, 31_000_000_000_000],
  /** Old realm totals (before Phase 8), only used to migrate saves. */
  legacyRealmQi: [150, 600, 1500, 3200, 8000, 18000, 40000, 84000, 162000, 300000, 552000, 1008000, 1800000, 3360000],
  layers: 9,
  /** Share of the realm's Qi each layer needs (sums to 1). Later layers need a little more. */
  layerWeights: [0.08, 0.09, 0.1, 0.105, 0.11, 0.115, 0.125, 0.13, 0.145],
  /** Stage names by layer (1-based): early 1-3, middle 4-6, late 7-8, peak 9. */
  stageNames: ["", "Early", "Early", "Early", "Middle", "Middle", "Middle", "Late", "Late", "Peak"],
  /** Each layer above 1: idle + meditation Qi +X (0.03 = +3%). */
  /** A meditation gives at least this many seconds of idle Qi, times what speeds meditation (about one second on a late
   *  save; at 0.5, half an hour of tapping was a quarter of a realm). */
  meditateIdleSec: 0.15,
  layerQiPerLayer: 0.03,
  /** Each layer above 1: realm base power +X. */
  layerPowerPerLayer: 0.025,
  /** Dao Insight for reaching these layers of every realm (the Dao Tree's steady income). */
  layerInsightLayers: [3, 6, 9],
  /** Meditation XP for every layer-up (× (realm + 1)). */
  layerMeditationXp: 25,
  /** A failed breakthrough drops you back to the start of this layer (layer 7 ≈ 60% of the realm). */
  failLayer: 7,

  // --- Breakthrough -----------------------------------------------------------
  /** Base chance drops by this many points per target realm above `chanceDropFrom`. */
  chanceDropPerRealm: 4,
  chanceDropFrom: 3,
  /** Past Half-Step Immortal each realm asks this much more (game/breakthroughOdds.ts), never under the floor. */
  lateDropPerRealm: 18,
  lateDropFrom: 11,
  lateFloor: 35,
  /** Toxicity lowers the chance: −toxicity / X points (capped). */
  toxicityChanceDiv: 8,
  toxicityChanceMax: 12,
  /** Dao Heart adds daoHeart / X points. */
  daoHeartChanceDiv: 20,
  /** Each Golden Core grade adds this many points to later breakthroughs. */
  coreGradeChance: 1,

  // --- Dantian reserve -------------------------------------------------------
  /** Reserve capacity = this share of the realm's Qi, raised by acupoints and vessels. */
  reserveBase: 0.2,
  reservePerAcupoint: 0.01,

  // --- Foundation & Golden Core --------------------------------------------
  foundationBase: 40,
  foundationPerAcupoint: 0.8,
  foundationAcupointMax: 25,
  foundationPerPerfectMeditation: 0.05,
  foundationMeditationMax: 10,
  /** Grade thresholds (score ≥) and their breakthrough chance effect. */
  foundationGrades: [
    { min: 0, name: "Flawed", chance: -6 },
    { min: 35, name: "Common", chance: 0 },
    { min: 60, name: "Heavenly", chance: 5 },
    { min: 80, name: "Perfect", chance: 10 },
  ],
  /** Golden Core grade = foundation / X (+1 clean tribulation, +1 heart demon passed), 1..9. */
  coreGradeDiv: 12,
  /** Each core grade: +X idle Qi and power for the rest of the run. */
  coreGradeQi: 0.03,
  coreGradePower: 0.03,
  /** Saves already past Golden Core get this grade. */
  migratedCoreGrade: 5,

  // --- Dao Heart & Comprehension --------------------------------------------
  daoHeartStart: 20,
  comprehensionStart: 10,
  /** Dao Comprehension minigame cooldown. */
  comprehendCooldownMin: 15,
  /** Comprehension gained per minigame = 1 + quality × X. */
  comprehendGain: 3,
  /** Chance per won minigame for +1 Dao Insight (× quality). */
  comprehendInsightChance: 0.35,
  /** Each Comprehension point: technique mastery +1%. */
  comprehensionMasteryPerPoint: 0.01,

  // --- Meditation spots -----------------------------------------------------
  /** Spot element matches one of your roots: density +X × purity (× root strength). */
  spotAffinityPerPurity: 0.05,
  /** Sect Spirit Vein: "Spirit Gathering Array" perks at these levels, +X density each (all spots). */
  arrayLevels: [3, 5, 7, 9, 12, 15],
  arrayDensityPerPerk: 0.05,

  // --- Live meditation ------------------------------------------------------
  /** Breathing Rhythm win: × (1 + X × quality) meditation Qi. */
  breathBonus: 1.2,

  // --- Closed-door Seclusion -------------------------------------------------
  /** Seclusion unlocks at this realm (Qi Condensation I). */
  seclusionMinRealm: 1,
  seclusionMinHours: 1,
  seclusionMaxHours: 8,
  /** Qi multiplier = base + perHour × (hours − 1). 8h ≈ ×3. */
  seclusionMultBase: 2,
  seclusionMultPerHour: 0.15,
  /** Chained seclusions: the bonus above ×1 shrinks by 1 / (1 + hours secluded in the last day / this). */
  seclusionFatigueHours: 8,
  /** Meditation XP multiplier while secluded. */
  seclusionMeditationXp: 1.5,
  /** Deviation risk = base + perHour × hours, minus reductions, at least `riskMin`. */
  riskBase: 0.04,
  riskPerHour: 0.01,
  riskMin: 0.01,
  riskPerDaoHeart: 0.0006,
  riskPerMeditationLevel: 0.0006,
  riskPerFoundationGrade: 0.01,
  /** Protective items (burned on entering). */
  wardItems: [
    { key: "shieldTalisman", kind: "scroll", risk: 0.03, label: "Jade Bell Shield Talisman" },
    { key: "spiritArrayScroll", kind: "scroll", risk: 0.03, density: 0.1, label: "Spirit-Gathering Array Scroll" },
  ] as { key: string; kind: "scroll"; risk: number; density?: number; label: string }[],
  /** A companion guard: −X risk, plus −Y per point of affection. */
  guardRisk: 0.03,
  guardRiskPerAffection: 0.0003,
  /** Deviation: lose this share of the seclusion's bonus Qi; injury × this; Dao Heart −X. */
  deviationQiLoss: 0.4,
  deviationInjuryMult: 0.5,
  deviationDaoHeart: 4,
  /** Finishing a full seclusion without deviation: Dao Heart +X. Leaving early keeps the Qi earned. */
  seclusionDaoHeart: 1,

  // --- Spirit stones --------------------------------------------------------
  /** One absorption = this many minutes of your normal idle Qi. */
  absorbMinutes: 10,
  /** Stone cost per realm (×growth^uses today). */
  absorbBaseCost: 25,
  absorbRealmGrowth: 1.9,
  absorbDailyGrowth: 1.4,

  // --- Pills & toxicity ------------------------------------------------------
  /** Pill Qi: "X% of max Qi" is capped at X × this many seconds of idle Qi (keeps late realms sane). */
  pillPctSecondsCap: 120,
  /** Pill effectiveness = max(floor, 1 − toxicity × X). 50 toxicity ≈ 70%. */
  toxicityEffectPerPoint: 0.006,
  toxicityEffectFloor: 0.3,
  /** Toxicity fades by this much per hour (also offline). */
  toxicityDecayPerHour: 8,
  toxicityMax: 100,
  /** Toxicity each pill adds (default 6). */
  pillToxicity: {
    qiPill: 6,
    breakPill: 10,
    demonPill: 14,
    meridianPill: 8,
    lotusIncense: 0,
    tribulationPill: 16,
    gatheringPill: 4,
    clarityPill: 4,
    ginsengPill: 10,
    frostMarrowPill: 8,
    flameCorePill: 6,
    foundationPill: 14,
    bloodvineElixir: 18,
    daoFruitPill: 12,
    purifyPill: 0,
    ginsengVigorPill: 4,
    furyPill: 6,
    bastionPill: 6,
    treasureHoundPill: 6,
    dreamPill: 6,
    thunderWarPill: 8,
    cloudGatherPill: 6,
    starPurifyPill: 0,
    pantaoPill: 12,
    chaosLotusPill: 14,
  } as Record<string, number>,

  // --- Meridians & acupoints ------------------------------------------------
  /** Each opened acupoint: idle + meditation Qi +X, power +Y (3 acupoints = one old meridian rank). */
  acupointQi: 0.04,
  acupointPower: 15,
  /** Cost of the n-th acupoint (n = opened so far): stones = base × growth^n; time = sec × growth^n. */
  acupointStoneBase: 30,
  acupointStoneGrowth: 1.17,
  acupointTimeSec: 60,
  acupointTimeGrowth: 1.09,
  /** Qi cost = this share of your current layer's requirement (paid from Qi inside the layer). */
  acupointLayerShare: 0.15,
  /** Old meridian rank → acupoints. */
  acupointsPerOldRank: 3,

  // --- Heart demons & tribulations ------------------------------------------
  /** Target realms with a Heart Demon trial. */
  heartDemonRealms: [4, 5, 6, 8, 10, 12, 13, 14, 15, 16, 17],
  /** Heart demon outcome: chance points for a clear win / a shaken pass / a fall. */
  heartDemonWin: 8,
  heartDemonShaken: 0,
  heartDemonFall: -10,
  heartDemonDaoHeartWin: 4,
  heartDemonDaoHeartFall: -3,

  // --- Life skills ↔ cultivation ---------------------------------------------
  /** Every major realm above Mortal: all life skills +X speed (gathering and crafting). */
  realmSkillSpeed: 0.01,
  /** Root → its life skills +X speed per purity (× root strength). */
  rootSkillSpeedPerPurity: 0.02,

  // --- Companions ------------------------------------------------------------
  /** Dual cultivation: +X idle Qi for N minutes; once per companion every H hours. */
  dualQiMult: 0.25,
  dualMinutes: 45,
  /** Idle Qi granted at once by a dual cultivation (minutes' worth). */
  dualInstantMinutes: 90,
  dualCooldownHours: 8,
  dualAffection: 2,
  /** Romance stages allowed to dual-cultivate (the deepest bonds only, as in the Inner Court). */
  dualStages: ["Dao Companion", "Devoted Disciple", "Corrupted Thrall"],
};

export type CultivationTuning = typeof CULTIVATION_TUNING;
