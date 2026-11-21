import { DaoKeystoneDef, DaoSkillDef, MaidenQuestlineDef } from "../types/game";

export const DAO_SKILLS: DaoSkillDef[] = [
  // =========================================================
  // BRANCH 1: PRIMORDIAL QI & MERIDIAN ARTS
  // =========================================================
  {
    id: "spirit_breath",
    branch: "qi",
    name: "Endless Spirit Circulation",
    desc: "Refines your breathing cycle to draw denser heaven-and-earth Qi with every breath.",
    effectPerRank: "+15% Passive Qi / rank",
    maxRank: 5,
  },
  {
    id: "lotus_focus",
    branch: "qi",
    name: "Jade Lotus Concentration",
    desc: "Sharpens active meditation. Now and then a Critical Epiphany triples a meditation's Qi.",
    effectPerRank: "+20% Meditate Qi & +6% Crit Chance / rank",
    maxRank: 5,
    requires: { skillId: "spirit_breath", rank: 1 },
  },
  {
    id: "tribulation_ward",
    branch: "qi",
    name: "Nine-Heavens Tribulation Ward",
    desc: "Fortifies your dantian against tribulation lightning and breakthrough backlash.",
    effectPerRank: "+4% Breakthrough Chance / rank",
    maxRank: 5,
    requires: { skillId: "spirit_breath", rank: 2 },
  },
  {
    id: "vein_resonance",
    branch: "qi",
    name: "Subterranean Vein Mastery",
    desc: "Attunes you to the sect's Spirit Vein and your vassals' tribute for a richer flow of stones.",
    effectPerRank: "+18% Spirit Stones/s / rank",
    maxRank: 5,
    requires: { skillId: "lotus_focus", rank: 2 },
  },
  {
    id: "immortal_dantian",
    branch: "qi",
    name: "Boundless Celestial Sea",
    desc: "Widens your dantian into an ocean of Qi that feeds both cultivation and might.",
    effectPerRank: "+12% All Qi & +85 Combat Power / rank",
    maxRank: 5,
    requires: { skillId: "tribulation_ward", rank: 2 },
  },

  // =========================================================
  // BRANCH 2: FATED VILLAIN & SOVEREIGN GUILE
  // =========================================================
  {
    id: "velvet_facade",
    branch: "guile",
    name: "Saintly Mask, Ruthless Heart",
    desc: "The saint's smile, the demon's shadow: every Renown, Dread and Influence gain grows larger.",
    effectPerRank: "+20% Fame, Dread & Influence gains / rank",
    maxRank: 5,
  },
  {
    id: "pavilion_harmony",
    branch: "guile",
    name: "Harem Equilibrium",
    desc: "Keeps rivalries in the inner court playful instead of bitter, and every kindness lands warmer.",
    effectPerRank: "-14% Jealousy & +15% Affection gains / rank",
    maxRank: 5,
    requires: { skillId: "velvet_facade", rank: 1 },
  },
  {
    id: "domain_sovereignty",
    branch: "guile",
    name: "Nine-Provinces Vassalage",
    desc: "Strengthens the blessings of allied and dominated domains and shortens the wait between tributes.",
    effectPerRank: "+25% Domain Bonuses & -8s Reap Cooldown / rank",
    maxRank: 5,
    requires: { skillId: "velvet_facade", rank: 2 },
  },
  {
    id: "dual_qi_resonance",
    branch: "guile",
    name: "Yin-Yang Harmony",
    desc: "Draws a steady thread of Qi from every companion whose Affection is 40 or more.",
    effectPerRank: "+1.5% Passive Qi per bonded companion / rank",
    maxRank: 5,
    requires: { skillId: "pavilion_harmony", rank: 2 },
  },
  {
    id: "fated_plunder",
    branch: "guile",
    name: "Destiny Plunder Mandate",
    desc: "Strips luck and treasuries from defeated rivals, and teaches your strikes where heaven's favour is thinnest.",
    effectPerRank: "+18% Raid Spoils & +6% Strike Damage / rank",
    maxRank: 5,
    requires: { skillId: "domain_sovereignty", rank: 2 },
  },

  // =========================================================
  // BRANCH 3: MARTIAL SUPREMACY & PILL MASTERY
  // =========================================================
  {
    id: "sword_intent",
    branch: "martial",
    name: "Sovereign Blade Intent",
    desc: "Condenses killing sword Qi into every strike you make.",
    effectPerRank: "+65 Combat Power & +8% Strike Damage / rank",
    maxRank: 5,
  },
  {
    id: "combo_synergy",
    branch: "martial",
    name: "Twin-Star Formation",
    desc: "Trains your party companions to move as one for crushing joint techniques.",
    effectPerRank: "+15% Party Companion Power & +12% Combo / rank",
    maxRank: 5,
    requires: { skillId: "sword_intent", rank: 1 },
  },
  {
    id: "botanical_alchemy",
    branch: "martial",
    name: "Sacred Cauldron Affinity",
    desc: "Herbs grow richer under your hand and cauldrons sometimes yield an extra pill.",
    effectPerRank: "+10% Double Harvest & +10% Bonus Pill / rank",
    maxRank: 5,
    requires: { skillId: "sword_intent", rank: 1 },
  },
  {
    id: "blood_rejuvenation",
    branch: "martial",
    name: "Abyssal Vigour Recovery",
    desc: "Each strike you land draws back a little vitality, carrying you through long battles.",
    effectPerRank: "+4% Max HP healed per Strike / rank",
    maxRank: 5,
    requires: { skillId: "combo_synergy", rank: 2 },
  },
  {
    id: "expedition_logistics",
    branch: "martial",
    name: "Swift Banner March",
    desc: "Faster marches and fuller packs: expeditions return sooner with more spoils.",
    effectPerRank: "-8% Mission Time & +15% Mission Spoils / rank",
    maxRank: 5,
    requires: { skillId: "combo_synergy", rank: 2 },
  },
  // =========================================================
  // BRANCH 4: SECT STEWARDSHIP & CRAFTSMANSHIP
  // =========================================================
  {
    id: "artisan_hammer",
    branch: "craft",
    name: "Celestial Smith-Heart",
    desc: "One rhythm for pick, axe and hammer: you gather faster and forge rarer gear.",
    effectPerRank: "+12% Gather Speed & +4% Rare Forge Chance / rank",
    maxRank: 5,
  },
  {
    id: "runic_brush",
    branch: "craft",
    name: "Jade Brush Mastery",
    desc: "Every swing and brushstroke teaches more: all gathering and crafting skills learn faster.",
    effectPerRank: "+15% Gathering & Crafting XP / rank",
    maxRank: 5,
    requires: { skillId: "artisan_hammer", rank: 1 },
  },
  {
    id: "steward_command",
    branch: "craft",
    name: "Pavilion Steward Mandate",
    desc: "Your Sect Stewards bring back extra stones and stockpiles every cycle.",
    effectPerRank: "+1 Bonus Resource Chance & +10% Steward Stones / rank",
    maxRank: 5,
    requires: { skillId: "artisan_hammer", rank: 2 },
  },
  {
    id: "grove_seeker",
    branch: "craft",
    name: "Secret Grove Fortune",
    desc: "Your party finds the hidden caches inside the Secret Groves.",
    effectPerRank: "+15% Grove Drops & +5% Gear Drop Chance / rank",
    maxRank: 5,
    requires: { skillId: "runic_brush", rank: 2 },
  },
  {
    id: "dao_harmony_crest",
    branch: "craft",
    name: "Boundless Sect Synergy",
    desc: "Companions' equipped artifacts resonate with your sect, and bond quests pay better.",
    effectPerRank: "+45 Companion Gear Power & +15% Bond Stones / rank",
    maxRank: 5,
    requires: { skillId: "steward_command", rank: 2 },
  },
  // =========================================================
  // BRANCH 5 (Phase 8): INNER ARTS — SECLUSION, HEART & THE HUNDRED ARTS
  // =========================================================
  {
    id: "closed_door_patience",
    branch: "inner",
    name: "Closed-Door Patience",
    desc: "A night in seclusion passes like a single breath. Your sealed cultivation runs deeper.",
    effectPerRank: "+8% Seclusion Qi multiplier / rank",
    maxRank: 5,
    glyph: "閉",
  },
  {
    id: "still_lake_heart",
    branch: "inner",
    name: "Still-Lake Heart",
    desc: "Your heart settles like a lake at dawn. Heart demons find no ripple to grasp.",
    effectPerRank: "+3 Dao Heart & −1% Qi deviation risk / rank",
    maxRank: 5,
    requires: { skillId: "closed_door_patience", rank: 1 },
    glyph: "湖",
  },
  {
    id: "cauldron_body",
    branch: "inner",
    name: "Cauldron-Tempered Body",
    desc: "Your meridians learn to burn away pill dross before it settles.",
    effectPerRank: "−8% Pill toxicity / rank",
    maxRank: 5,
    requires: { skillId: "closed_door_patience", rank: 2 },
    glyph: "鼎",
  },
  {
    id: "hundred_arts_accord",
    branch: "inner",
    name: "Hundred Arts Accord",
    desc: "Mining, brewing, fishing, forging: every art becomes a form of cultivation.",
    effectPerRank: "+4% Life-skill XP & speed / rank",
    maxRank: 5,
    requires: { skillId: "still_lake_heart", rank: 2 },
    glyph: "藝",
  },
  {
    id: "shoreless_dantian",
    branch: "inner",
    name: "Shoreless Dantian",
    desc: "Your dantian has no far shore. More Qi waits in reserve for the next realm.",
    effectPerRank: "+10% Dantian reserve & +3% Idle Qi / rank",
    maxRank: 5,
    requires: { skillId: "cauldron_body", rank: 2 },
    glyph: "海",
  },
  {
    id: "shrink_earth",
    branch: "inner",
    name: "Shrink the Earth to an Inch",
    desc: "Fold the land under your feet: teleport to any place you can travel to, paying Qi instead of time.",
    effectPerRank: "Rank 1: teleport for Qi · each further rank −25% Qi cost",
    maxRank: 3,
    requires: { skillId: "shoreless_dantian", rank: 1 },
    reqRealm: 6,
    glyph: "縮",
  },
];

/** Tier of a node in its branch (0 = root, 1, 2 …) from its prerequisite chain. */
export function daoSkillTier(def: DaoSkillDef): number {
  let tier = 0;
  let cur: DaoSkillDef | undefined = def;
  while (cur?.requires && tier < 6) {
    const reqId: string = cur.requires.skillId;
    cur = DAO_SKILLS.find((s) => s.id === reqId);
    tier += 1;
  }
  return tier;
}

/**
 * Phase 8 pacing: deeper nodes open at later realms, and every rank costs more Insight
 * (rank × (tier + 1)). A root rank 1 still costs 1 Insight.
 */
export const DAO_TREE_TUNING = {
  /** Realm needed by tier (root, tier 1, tier 2). The Inner Arts branch opens later. */
  reqRealmByTier: [0, 1, 4],
  innerReqRealmByTier: [1, 3, 5],
};

export function daoSkillReqRealm(def: DaoSkillDef): number {
  if (typeof def.reqRealm === "number") return def.reqRealm;
  const t = Math.min(2, daoSkillTier(def));
  return (def.branch === "inner" ? DAO_TREE_TUNING.innerReqRealmByTier : DAO_TREE_TUNING.reqRealmByTier)[t];
}

/** Insight cost of buying `nextRank` (1-based) of this node. */
export function daoRankCost(def: DaoSkillDef, nextRank: number): number {
  return nextRank * (daoSkillTier(def) + 1);
}

/** Total Insight to max every node (for the progress header). */
export function daoTreeTotalCost(): number {
  return DAO_SKILLS.reduce((sum, d) => {
    let c = 0;
    for (let r = 1; r <= d.maxRank; r += 1) c += daoRankCost(d, r);
    return sum + c;
  }, 0);
}

/** How many Dao Tree nodes can be learned / deepened right now. */
export function daoAffordableCount(game: { skills: Record<string, number>; insightPoints: number; realmIndex: number }): number {
  return DAO_SKILLS.filter((d) => {
    const r = game.skills[d.id] ?? 0;
    if (r >= d.maxRank || game.realmIndex < daoSkillReqRealm(d)) return false;
    if (d.requires && (game.skills[d.requires.skillId] ?? 0) < d.requires.rank) return false;
    return game.insightPoints >= daoRankCost(d, r + 1);
  }).length;
}

export const DAO_KEYSTONES: DaoKeystoneDef[] = [
  {
    id: "ks_vanguard_3",
    reqRanks: 8,
    title: "Keystone I · Tri-Star Battle Array",
    effectSummary: "Unlocks 3rd Party Slot · +10% Passive Qi/s",
    desc: "Three companions can march together in expeditions and Secret Groves, opening deeper party synergies.",
  },
  {
    id: "ks_artisan_spark",
    reqRanks: 16,
    title: "Keystone II · Artisan's Heavenly Spark",
    effectSummary: "+15% Gather Speed · +8% Rare Forge Odds",
    desc: "Your sect's mines, timber groves and spirit anvils work as if an immortal were watching.",
  },
  {
    id: "ks_twin_vein",
    reqRanks: 26,
    title: "Keystone III · Twin-Vein Sovereign",
    effectSummary: "+15% Passive Qi/s · +20% Spirit Stones/s",
    desc: "Your Dao and the mountain's dragon vein beat as one: more Qi for you, more stones for the sect.",
  },
  {
    id: "ks_vanguard_4",
    reqRanks: 40,
    title: "Keystone IV · Four-Pillars Vanguard",
    effectSummary: "Unlocks 4th Party Slot · +12% Breakthrough Chance",
    desc: "Four companions can march with you, and your footing holds through violent tribulations.",
  },
  {
    id: "ks_immortal_authority",
    reqRanks: 60,
    title: "Keystone V · Eternal Dao Authority",
    effectSummary: "+25% Combat Power · +25% All Qi/s",
    desc: "Every branch of your Dao converges into one sovereign authority felt across the Nine Provinces.",
  },
  {
    id: "ks_unshaken_foundation",
    reqRanks: 85,
    title: "Keystone VI · Unshaken Foundation",
    effectSummary: "+10 Foundation · −2% Qi deviation risk",
    desc: "Ten thousand insights settle into bedrock. Your cultivation base no longer trembles.",
  },
  {
    id: "ks_hundred_arts_sovereign",
    reqRanks: 115,
    title: "Keystone VII · Sovereign of the Hundred Arts",
    effectSummary: "+10% All life-skill XP · +15% All Qi/s",
    desc: "Every art, every breath and every strike is one Dao. Nothing you do is wasted.",
  },
];

export function getInsightRefineCost(boughtInsight: number): number {
  return Math.round(110 * Math.pow(1.42, boughtInsight));
}

export function computeSkillBonuses(
  skills: Record<string, number>,
  highAffectionCount: number
) {
  const rank = (id: string) => Math.max(0, skills[id] ?? 0);
  const totalSkillRanks = Object.values(skills).reduce((sum, v) => sum + Math.max(0, v), 0);

  const spiritBreath = rank("spirit_breath");
  const lotusFocus = rank("lotus_focus");
  const tribulationWard = rank("tribulation_ward");
  const veinResonance = rank("vein_resonance");
  const immortalDantian = rank("immortal_dantian");

  const velvetFacade = rank("velvet_facade");
  const pavilionHarmony = rank("pavilion_harmony");
  const domainSovereignty = rank("domain_sovereignty");
  const dualQi = rank("dual_qi_resonance");
  const fatedPlunder = rank("fated_plunder");

  const swordIntent = rank("sword_intent");
  const comboSynergy = rank("combo_synergy");
  const botanicalAlchemy = rank("botanical_alchemy");
  const bloodRejuv = rank("blood_rejuvenation");
  const expLogistics = rank("expedition_logistics");

  const artisanHammer = rank("artisan_hammer");
  const runicBrush = rank("runic_brush");
  const stewardCommand = rank("steward_command");
  const groveSeeker = rank("grove_seeker");
  const daoHarmonyCrest = rank("dao_harmony_crest");

  // Keystones
  const maxPartySize = totalSkillRanks >= 40 ? 4 : totalSkillRanks >= 8 ? 3 : 2;
  const keystoneQiMult =
    (totalSkillRanks >= 8 ? 1.1 : 1) *
    (totalSkillRanks >= 26 ? 1.15 : 1) *
    (totalSkillRanks >= 60 ? 1.25 : 1) *
    (totalSkillRanks >= 115 ? 1.15 : 1);
  // Phase 8: Inner Arts branch + late keystones.
  const closedDoor = rank("closed_door_patience");
  const stillLake = rank("still_lake_heart");
  const cauldronBody = rank("cauldron_body");
  const hundredArts = rank("hundred_arts_accord");
  const shoreless = rank("shoreless_dantian");
  const seclusionBonus = closedDoor * 0.08;
  const daoHeartBonus = stillLake * 3;
  const deviationReduce = stillLake * 0.01 + (totalSkillRanks >= 85 ? 0.02 : 0);
  const toxicityReduce = Math.min(0.6, cauldronBody * 0.08);
  const lifeSkillBonus = hundredArts * 0.04;
  const lifeSkillXpBonus = hundredArts * 0.04 + (totalSkillRanks >= 115 ? 0.1 : 0);
  const reserveBonus = shoreless * 0.1;
  const foundationBonus = totalSkillRanks >= 85 ? 10 : 0;
  const keystoneGatherBonus = totalSkillRanks >= 16 ? 0.15 : 0;
  const keystoneForgeBonus = totalSkillRanks >= 16 ? 0.08 : 0;
  const keystoneStonesMult = totalSkillRanks >= 26 ? 1.2 : 1;
  const keystoneBreakBonus = totalSkillRanks >= 40 ? 12 : 0;
  const keystonePowerMult = totalSkillRanks >= 60 ? 1.25 : 1;

  const passiveQiMult =
    (1 + shoreless * 0.03) *
    (1 + spiritBreath * 0.15) *
    (1 + immortalDantian * 0.12) *
    (1 + dualQi * 0.015 * highAffectionCount) *
    keystoneQiMult;

  const tapQiMult = (1 + lotusFocus * 0.2) * (1 + immortalDantian * 0.12);
  const tapCritChance = lotusFocus * 0.06;
  const breakBonus = tribulationWard * 4 + keystoneBreakBonus;
  const stonesMult = (1 + veinResonance * 0.18) * keystoneStonesMult;
  const flatPowerBonus = immortalDantian * 85 + swordIntent * 65;

  const fameMult = 1 + velvetFacade * 0.2;
  const jealousyMult = Math.max(0.25, 1 - pavilionHarmony * 0.14);
  const affectionMult = 1 + pavilionHarmony * 0.15;
  const domainBonusMult = 1 + domainSovereignty * 0.25;
  const domainCooldownReductionSec = domainSovereignty * 8;
  const raidSpoilMult = 1 + fatedPlunder * 0.18;
  const strikeDamageMult = 1 + swordIntent * 0.08 + fatedPlunder * 0.06;

  const companionPowerMult = 1 + comboSynergy * 0.15;
  const comboBonusMult = 1 + comboSynergy * 0.12;
  const doubleHarvestBonus = botanicalAlchemy * 0.1;
  const bonusPillChance = botanicalAlchemy * 0.1;
  const lifestealPct = bloodRejuv * 0.04;
  const missionTimeMult = Math.max(0.55, 1 - expLogistics * 0.08);
  const missionLootMult = 1 + expLogistics * 0.15;

  const gatherSpeedBonus = artisanHammer * 0.12 + keystoneGatherBonus;
  const rareForgeBonus = artisanHammer * 0.04 + keystoneForgeBonus;
  const skillXpMult = 1 + runicBrush * 0.15;
  const stewardBonusRank = stewardCommand;
  const groveDropMult = 1 + groveSeeker * 0.15;
  const groveGearBonus = groveSeeker * 0.05;
  const companionGearFlatBonus = daoHarmonyCrest * 45;
  const bondQuestStoneMult = 1 + daoHarmonyCrest * 0.15;

  return {
    totalSkillRanks,
    maxPartySize,
    seclusionBonus,
    daoHeartBonus,
    deviationReduce,
    toxicityReduce,
    lifeSkillBonus,
    lifeSkillXpBonus,
    reserveBonus,
    foundationBonus,
    keystonePowerMult,
    passiveQiMult,
    tapQiMult,
    tapCritChance,
    breakBonus,
    stonesMult,
    flatPowerBonus,
    fameMult,
    jealousyMult,
    affectionMult,
    domainBonusMult,
    domainCooldownReductionSec,
    raidSpoilMult,
    strikeDamageMult,
    companionPowerMult,
    comboBonusMult,
    doubleHarvestBonus,
    bonusPillChance,
    lifestealPct,
    missionTimeMult,
    missionLootMult,
    gatherSpeedBonus,
    rareForgeBonus,
    skillXpMult,
    stewardBonusRank,
    groveDropMult,
    groveGearBonus,
    companionGearFlatBonus,
    bondQuestStoneMult,
  };
}

export const MAIDEN_QUESTLINES: MaidenQuestlineDef[] = [
  {
    companionId: "yunxi",
    realmId: "azure_mist_valley",
    title: "The Guardian of the Mist",
    steps: [
      {
        title: "I. Tea Beneath the Broken Pavilion",
        desc: "Lin Feng's followers smashed the Lotus Pavilion where Fairy Yun Xi has held court for a century. Fund its rebuilding so Azure Mist has a court again, and let a guardian who has served the valley for a hundred years be served tea for once.",
        reqAffection: 28,
        reqStones: 80,
        rewardText: "+8 Affection · +8 Trust · +1 Dao Insight",
        affGain: 8,
        trustGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Drained Spring",
        desc: "On the advice of the voice in his ring, Lin Feng drained the valley's lotus spring for his breakthroughs. Bring Jade Lotuses to revive it. Yun Xi kneels beside you in the mud of the hundred and eight terraces and asks, quietly, what you see in her ward's fate, and in hers.",
        reqAffection: 42,
        reqHerbs: { lotus: 2 },
        rewardText: "+10 Affection · +10 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 10,
        insightGain: 1,
      },
      {
        title: "III. The Thread She Cut Herself",
        desc: "The Script has tied a red thread from Yun Xi to Lin Feng: a bride's fate, for a boy she once bandaged. Fund new mist-wards across the terraces, then stand beside her in the Lotus Pavilion while she cuts that thread with her own hand and swears herself to you. She stays Azure Mist's guardian, now keeping it in your name.",
        reqAffection: 58,
        reqStones: 160,
        rewardText: "Sworn to you! Yun Xi keeps Azure Mist in your name · +12 Affection · +10 Trust · +2 Dao Insight",
        affGain: 12,
        trustGain: 10,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "chilian",
    realmId: "crimson_lotus_gorge",
    title: "The Demoness Who Would Not Be Tamed",
    steps: [
      {
        title: "I. A Goblet in the Crimson Spring",
        desc: "Demoness Chi Lian receives you waist-deep in the steam of her throne-spring for her favourite game: whoever looks away first pours the wine. Fund her Crimson Guard as the price of admission, and don't you dare blink.",
        reqAffection: 32,
        reqStones: 140,
        rewardText: "+8 Affection · +6 Corruption · +1 Dao Insight",
        affGain: 8,
        corruptionGain: 6,
        insightGain: 1,
      },
      {
        title: "II. Peach Blossoms in the Ranks",
        desc: "Chu Tianming's peach-blossom luck has turned half her guards into lovesick mutineers who want the 'fated hero' on her lotus-stone throne. Show overwhelming power and break the mutiny before she has to boil anyone. What becomes of the mutineers is for her court to judge.",
        reqAffection: 48,
        reqPower: 340,
        rewardText: "+10 Affection · +10 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 10,
        insightGain: 1,
      },
      {
        title: "III. A Ribbon Before the Court",
        desc: "Light Velvet Lotus Incense before her throne. The Script wrote a silk leash for her wrist, to be tied by a fated hero; she means to bind a ribbon round yours instead, before her whole court, and call it an oath. Whoever ends up wearing it, Chi Lian swears herself to you from her own throne, and keeps the Gorge in both your names.",
        reqAffection: 62,
        reqIncense: 1,
        rewardText: "Sworn to you! Chi Lian rules the Gorge in your name · +14 Affection · +10 Corruption · +2 Dao Insight",
        affGain: 14,
        corruptionGain: 10,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "fengzhi",
    realmId: "jade_merchant_city",
    title: "The Princess Who Hired Her Own Assassins",
    steps: [
      {
        title: "I. An Audience Bought in Gold",
        desc: "Princess Feng Zhi receives no one twice. Fund her harbour courts so the second audience is hers to request, climb the Emerald Spire's ninety-nine stairs, and answer her weiqi question honestly.",
        reqAffection: 32,
        reqStones: 180,
        rewardText: "+8 Affection · +8 Awe · +1 Dao Insight",
        affGain: 8,
        aweGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Lantern Festival, Rewritten",
        desc: "The Script says Fang Yi will 'rescue' her at the Lantern Festival from assassins she hired herself. Prove your strength (600+ Power) so the knives meet you first, and let the hero arrive to find the princess already pouring you tea.",
        reqAffection: 48,
        reqPower: 600,
        rewardText: "+10 Affection · +10 Trust · +1 Dao Insight",
        affGain: 10,
        trustGain: 10,
        insightGain: 1,
      },
      {
        title: "III. By Our Own Decree",
        desc: "Burn Velvet Lotus Incense in her observatory above the harbour. She will not be rescued and will not be ruled; she will choose. Watch the exiled princess write the only decree she has ever signed with 'I': her oath to you. She keeps the Metropolis, and now keeps it in your name.",
        reqAffection: 62,
        reqIncense: 1,
        rewardText: "Sworn to you! Feng Zhi rules the Metropolis in your name · +14 Affection · +8 Trust · +4 Corruption · +2 Dao Insight",
        affGain: 14,
        trustGain: 8,
        corruptionGain: 4,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "xuanji",
    realmId: "emerald_bamboo_sanctuary",
    title: "The Widow of the Sunken Springs",
    steps: [
      {
        title: "I. Tea at the Sunken Springs",
        desc: "Matron Xuan Ji pours tea for every petitioner and keeps the Sanctuary's springs alive for a thousand mouths. Fund the channels the cauldron left bitter, sit in her pavilion, and let her guess your age.",
        reqAffection: 32,
        reqStones: 200,
        rewardText: "+8 Affection · +8 Trust · +1 Dao Insight",
        affGain: 8,
        trustGain: 8,
        insightGain: 1,
      },
      {
        title: "II. Lotus for the Spring Heart",
        desc: "Mu Qingyang has begun asking after the Spring Heart, the living vein beneath her pavilion. Bring Jade Lotuses to strengthen it, so that for the first time in two hundred years she can refuse a guest without the Sanctuary suffering for it.",
        reqAffection: 48,
        reqHerbs: { lotus: 3 },
        rewardText: "+10 Affection · +10 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 10,
        insightGain: 1,
      },
      {
        title: "III. The Matron Keeps Something",
        desc: "Light Velvet Lotus Incense by the springs at dusk. For two centuries she has given everything away: her water, her years, her husband to the Alliance's judges. Tonight she pours two cups and swears herself to you over them, the first thing she has ever kept for herself. She remains the Sanctuary's Matron, now in your name.",
        reqAffection: 64,
        reqIncense: 1,
        rewardText: "Sworn to you! Xuan Ji keeps the Sanctuary in your name · +14 Affection · +10 Trust · +2 Dao Insight",
        affGain: 14,
        trustGain: 10,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "lengshuang",
    realmId: "frostveil_domain",
    title: "The Thaw That Was Not Written",
    steps: [
      {
        title: "I. Embers for the Astral Wall",
        desc: "Star-beasts press against Frostveil's shattered barriers. Fund the astral wall, then stand in the Frozen Citadel's throne room and endure an hour of the Snow Queen's silence without breaking it.",
        reqAffection: 32,
        reqStones: 260,
        rewardText: "+8 Affection · +8 Trust · +1 Dao Insight",
        affGain: 8,
        trustGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Destined Duel",
        desc: "The stars have scheduled Qin Haoran's 'destined' duel for the ninth snowfall. Prove your stature (1,050+ Power) on the midnight ice terrace and tell the Queen where his luck will strike. At dawn she freezes it mid-swing, and the hero kneels instead.",
        reqAffection: 48,
        reqPower: 1050,
        rewardText: "+10 Affection · +12 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 12,
        insightGain: 1,
      },
      {
        title: "III. The Hearth-Rite",
        desc: "Bring Jade Lotuses and a Blood Orchid for the hearth-rite in her hidden warm room. Ask; do not command. If she answers, she will take off one gauntlet and swear herself to you bare-handed, and remain Frostveil's Queen in your name.",
        reqAffection: 65,
        reqHerbs: { lotus: 2, orchid: 1 },
        rewardText: "Sworn to you! Leng Shuang rules Frostveil in your name · +14 Affection · +10 Trust · +2 Dao Insight",
        affGain: 14,
        trustGain: 10,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "yemo",
    realmId: "velvet_abyss_citadel",
    title: "One Night Without a Throne",
    steps: [
      {
        title: "I. Beneath the Empty Cages",
        desc: "Every guest of the Obsidian Throne walks beneath the twelve empty tribute cages, and Empress Ye Mo watches who looks up. Pay the Abyss's tribute in Spirit Stones, then sit at her chessboard until dawn: three games, one won, one lost, one she sweeps off the board rather than let it be decided.",
        reqAffection: 35,
        reqStones: 450,
        rewardText: "+8 Affection · +8 Corruption · +1 Dao Insight · the first mark on her ivory tablet",
        affGain: 8,
        corruptionGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Cardinal's Letters",
        desc: "Your Shadow Hall has caught Cardinal Yin's letters to Ye Xuan: the coup's date, the bought ministers, her court promised to the hero like wine. Bring Blood Orchids for her bath and the letters for her brazier, and persuade the Empress to lose her throne on purpose, for exactly one night.",
        reqAffection: 52,
        reqHerbs: { orchid: 3 },
        rewardText: "+10 Affection · +10 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 10,
        insightGain: 1,
      },
      {
        title: "III. The Leek on the Throne",
        desc: "Ye Xuan wakes on the obsidian throne to find every traitor kneeling to Ye Mo, who sits at his feet drinking tea; she lets the hero walk out alive, to grow. Burn Velvet Lotus Incense beside the reclaimed throne, where the Empress, who swore never to be anyone's gift, swears herself to you of her own choosing and keeps the Abyss in her hand.",
        reqAffection: 68,
        reqIncense: 1,
        rewardText: "Empress Ye Mo is Sworn to you and keeps her throne. +15 Affection · +12 Corruption · +2 Dao Insight",
        affGain: 15,
        corruptionGain: 12,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "fengling",
    realmId: "ashen_blade_wastes",
    title: "The Thirteenth Banner",
    steps: [
      {
        title: "I. The Widows' Ledger",
        desc: "War-Queen Feng Ling takes no tribute for herself, only for the widows of her twelve banners. Bring Spirit Stones for the ledger's silver, drink molten spirit wine in her war tent, and read the season's dead aloud for her, every name, without wincing.",
        reqAffection: 34,
        reqStones: 400,
        rewardText: "+8 Affection · +8 Awe · +1 Dao Insight",
        affGain: 8,
        aweGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Kneeling at Ashfall Pass",
        desc: "The Script says she kneels to the war-god Duan Lie at Ashfall Pass and gives him her legions. Tell her the moment his borrowed blood will flare, and stand beside her with power enough that, when it does, her hidden twelfth banner falls on his flank and the war-god is the one in the ash.",
        reqAffection: 50,
        reqPower: 2200,
        rewardText: "+10 Affection · +10 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 10,
        insightGain: 1,
      },
      {
        title: "III. The Thirteenth Banner",
        desc: "By lamplight, refusing all help, Feng Ling sews a thirteenth banner: crooked, badly stitched, your sigil beside hers. Burn Velvet Lotus Incense over it before her legions while she swears her war to yours, as an equal, never a subject, and goes on ruling the Wastes.",
        reqAffection: 66,
        reqIncense: 1,
        rewardText: "War-Queen Feng Ling is Sworn to you and keeps her twelve banners. +15 Affection · +8 Corruption · +2 Dao Insight",
        affGain: 15,
        corruptionGain: 8,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "huaqing",
    realmId: "immortal_citadel",
    title: "A Crown Set on the Floor",
    steps: [
      {
        title: "I. An Audience Without Flattery",
        desc: "Empress Hua Qing grants a second audience on one condition: a truth about Patriarch Cang she has never heard spoken aloud. Lay Spirit Stones before the Cloud Throne as protocol demands, then tell her the dates: the week her Dao partner questioned the Tribunal, and the week of his 'accident'.",
        reqAffection: 36,
        reqStones: 800,
        rewardText: "+8 Affection · +8 Trust · +1 Dao Insight",
        affGain: 8,
        trustGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Cipher Ledgers",
        desc: "The proof against Cang lies in the Empress's own cipher ledgers, which Gu Qingcheng carried out of the Upper Court nine years ago. Bring the two enemies into one room, Blood Orchids for the peace-tea, and enough power that the Empress's guard listens instead of arresting the spymaster. Learn whether pride can admit it was wrong.",
        reqAffection: 54,
        reqHerbs: { orchid: 3 },
        reqPower: 4500,
        rewardText: "+10 Affection · +10 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 10,
        insightGain: 1,
      },
      {
        title: "III. The Crown on the Floor",
        desc: "At Jiang Wuya's coronation trial she sets her crown on the floor between the Saint-Son and you. He lunges for it; you don't move; she reads the ledgers aloud to the whole Citadel. Burn Velvet Lotus Incense with her afterwards on the Verdict Stair, where the Empress swears herself to you as an equal and keeps the Cloud Throne.",
        reqAffection: 70,
        reqIncense: 1,
        rewardText: "Empress Hua Qing is Sworn to you and keeps the Cloud Throne. +15 Affection · +10 Trust · +2 Dao Insight",
        affGain: 15,
        trustGain: 10,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "xinglan",
    realmId: "starfall_celestial_court",
    title: "The Margins of Heaven",
    steps: [
      {
        title: "I. A Conversation No One Wrote",
        desc: "Saintess Xing Lan has predicted every word anyone has said to her for five hundred years. Steady the Starfall astrolabe pillars with Spirit Stones so the Script can't listen in, then talk with her until she hears something she didn't foresee: rice prices, rain, a dog named Turnip.",
        reqAffection: 36,
        reqStones: 750,
        rewardText: "+8 Affection · +8 Trust · +1 Dao Insight",
        affGain: 8,
        trustGain: 8,
        insightGain: 1,
      },
      {
        title: "II. The Line in the Margin",
        desc: "In the sealed observatory the Script's current draft hangs in the air as moving starlight, signed by the Scribe of Ten Thousand Fates. Bring Jade Lotuses for its wards and hold it against Grand Astrologer Heng's star-guards (3,000+ Power) while she shows you the page about Cloudpeak's founder, burned but for one line: 'and the villain refused'.",
        reqAffection: 54,
        reqHerbs: { lotus: 3 },
        reqPower: 3000,
        rewardText: "+10 Affection · +12 Awe · +1 Dao Insight",
        affGain: 10,
        aweGain: 12,
        insightGain: 1,
      },
      {
        title: "III. The Daughter Who Strays",
        desc: "Heaven Corrects its Daughter: a star-seal to bind her and deliver her to Jiang Wuya as his prize. Every rebellion before this one cost a friend's life. Break the seal, burn Velvet Lotus Incense beneath the meteors, and hear Heaven's Daughter swear herself to you, a reader who chose her own page, still ruling the Court.",
        reqAffection: 70,
        reqIncense: 1,
        rewardText: "Saintess Xing Lan is Sworn to you and keeps the Starfall Court. +16 Affection · +12 Trust · +2 Dao Insight",
        affGain: 16,
        trustGain: 12,
        insightGain: 2,
      },
    ],
  },
  {
    companionId: "chiyue",
    realmId: "crimson_eclipse_abyss",
    title: "The Woman Who Tore the Sky",
    steps: [
      {
        title: "I. An Alliance, Asked Twice",
        desc: "Ten thousand years ago Matriarch Chi Yue offered the young Sovereign of Cloudpeak an alliance, and he politely refused. She alone still remembers his name. Bring Spirit Stones to the scarlet throne and drink her eclipse-wine while she asks again, and decides whether the reborn villain is a better vintage.",
        reqAffection: 38,
        reqStones: 1500,
        rewardText: "+8 Affection · +8 Awe · +1 Dao Insight",
        affGain: 8,
        aweGain: 8,
        insightGain: 1,
      },
      {
        title: "II. Grandmother and Granddaughter",
        desc: "Chi Yue keeps a letter to Chi Lian, unsent for three hundred years, and a slate counting the days of silence. Carry it to the Gorge through the Echo-ridden roads, then hold the rim against the Echo Legion with power enough that grandmother and granddaughter can stand on it side by side and say three words each.",
        reqAffection: 56,
        reqPower: 11000,
        rewardText: "+10 Affection · +10 Trust · +1 Dao Insight",
        affGain: 10,
        trustGain: 10,
        insightGain: 1,
      },
      {
        title: "III. A Thread From the Wound",
        desc: "Burn Velvet Lotus Incense at the edge of the scar she tore in the sky thirty thousand years ago. Heaven's oldest rebel, who never bowed to anything, swears herself to you there, and keeps her scarlet throne and her exiles until the day you climb together toward the Scribe.",
        reqAffection: 72,
        reqIncense: 1,
        rewardText: "Matriarch Chi Yue is Sworn to you and keeps the scarlet throne. +15 Affection · +10 Corruption · +2 Dao Insight",
        affGain: 15,
        corruptionGain: 10,
        insightGain: 2,
      },
    ],
  },
];
