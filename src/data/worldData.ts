import {
  CampaignPrepSpec,
  CampaignStageDef,
  CityDef,
  EquipSlot,
  GameState,
  MerchantStockItem,
  RealmOutpostDef,
  RealmTarget,
  ResourceKey,
} from "../types/game";
import { TOOLS } from "./skills/tools";
import { SKILL_DEFS } from "./skills/skillDefs";
import { REALM_TARGETS, getTechniqueMasteryLevel } from "./gameData";

export const SECT_HOME_TRAVEL_SEC = 8;
export const MAX_ACTIVE_OUTPOSTS = 3;

const BASE_CITIES: CityDef[] = [
  {
    id: "qingyun_market",
    name: "Qingyun Border Market",
    subtitle: "Outer Province Trade Crossroads · Herb & Bamboo Hub",
    travelSec: 12,
    minGateLevel: 0,
    accentColor: "#1b7a58",
    desc: "Lantern-strung market stalls at the foot of Cloudpeak Mountain where wandering cultivators barter herbs, beast hides, and borderland rumors.",
    exclusiveRecipeId: "qingyun_jade_fan",
    exclusiveRecipeCost: 55,
    exclusiveTechniqueId: "qingyun_cloud_step",
    exclusiveTechniqueCost: 75,
    merchantName: "Old Peddler Lin",
    merchantGreeting:
      "Fresh herbs from the foothills, quartz chips, and talisman ink—every coin spent keeps a blade sharp!",
    merchantStock: [
      {
        id: "qm_grass",
        kind: "herb",
        itemKey: "grass",
        name: "Spirit Grass Bundle",
        qty: 3,
        costStones: 22,
        desc: "Essential Qi-refining herb used for Spirit Qi Pills.",
      },
      {
        id: "qm_bamboo",
        kind: "resource",
        itemKey: "spirit_bamboo",
        name: "Cloudpeak Bamboo",
        qty: 4,
        costStones: 24,
        desc: "Supple green stalks for early weapons and scroll shafts.",
      },
      {
        id: "qm_ink",
        kind: "resource",
        itemKey: "spirit_ink",
        name: "Shadow-Fox Ink",
        qty: 3,
        costStones: 28,
        desc: "Condensed talisman ink for combat wards.",
      },
      {
        id: "qm_qipill",
        kind: "pill",
        itemKey: "qiPill",
        name: "Spirit Qi Pill",
        qty: 1,
        costStones: 30,
        desc: "Essential healing and Qi pill for expeditions.",
      },
      {
        id: "qm_shield",
        kind: "scroll",
        itemKey: "shieldTalisman",
        name: "Jade Bell Shield Talisman",
        qty: 1,
        costStones: 36,
        desc: "Blocks a boss strike and restores 18% HP.",
      },
    ],
    npcs: [
      {
        id: "npc_qingyun_elder",
        name: "Scoutmaster Shen",
        title: "Retired Border Pathfinder",
        greeting:
          "Heading into the Nine Provinces, young elder? Don't walk into a realm blind—pack pills and forge real steel first.",
        lore: "Qingyun Market once paid half its taxes to Azure Mist Valley until Lin Feng fenced off the upper lotus springs for his private retinue.",
        rumor:
          "Rumor from Azure Mist: Lin Feng relies on an arrogant vanguard formation. A Shield Talisman or sharp footwork breaks his outer blockade easily.",
        rumorRealmId: "azure_mist_valley",
        quest: {
          id: "sq_qingyun_lanterns",
          npcName: "Scoutmaster Shen",
          title: "Repack Border Supply Crates",
          prompt: "Bring 4 Spirit Copper Ore and 2 Spirit Bamboo so the border scouts can repair their signal beacons.",
          reqResources: { copper_ore: 4, spirit_bamboo: 2 },
          rewardStones: 85,
          rewardInsight: 1,
          rewardRenown: 8,
          completionLine:
            "\"Steady work! Take these Spirit Stones and an insight slip I rescued from an old ruin.\"",
        },
      },
      {
        id: "npc_qingyun_chronicler",
        name: "Tea-House Storyteller Su",
        title: "Nine Provinces Chronicler",
        greeting: "A cup of mist-tea and a whisper of truth cost far less than a duel, cultivator.",
        lore: "Every caravan from Crimson Lotus Gorge carries Blood Orchids wrapped in oiled silk so Demoness Chi Lian's scouts can track smugglers.",
        rumor:
          "Whisper: Elder Zhou's mutineers in Crimson Lotus Gorge fight with poisoned crossbows. Bring a Qi Pill before confronting them.",
        rumorRealmId: "crimson_lotus_gorge",
      },
    ],
  },
  {
    id: "jade_harbor",
    name: "Jade Metropolis Harbor",
    subtitle: "Grand Canal Caravan Port · Forging & Ore Guild",
    travelSec: 18,
    minGateLevel: 1,
    accentColor: "#a46a10",
    desc: "Bustling river-port of gilded merchant barges, swordsmith halls, and auction spires where rare northern ores change hands daily.",
    exclusiveRecipeId: "harbor_gilded_saber",
    exclusiveRecipeCost: 140,
    exclusiveTechniqueId: "golden_abacus_sutra",
    exclusiveTechniqueCost: 185,
    merchantName: "Guild Factor Qiao",
    merchantGreeting:
      "Cold Iron from the north, Starsteel shavings, and ironwood timber—name your weight in Spirit Stones!",
    merchantStock: [
      {
        id: "jh_cold_iron",
        kind: "resource",
        itemKey: "cold_iron",
        name: "Cold Iron Ore",
        qty: 3,
        costStones: 55,
        desc: "Frost-tempered ore for Tier 2 swords and armor.",
      },
      {
        id: "jh_ironwood",
        kind: "resource",
        itemKey: "ironwood",
        name: "Black Ironwood",
        qty: 3,
        costStones: 48,
        desc: "Dense dark timber for scabbards and staffs.",
      },
      {
        id: "jh_sand",
        kind: "resource",
        itemKey: "runic_sand",
        name: "Cinnabar Runic Sand",
        qty: 3,
        costStones: 52,
        desc: "Talisman sand prized by combat scribes.",
      },
      {
        id: "jh_lightning",
        kind: "scroll",
        itemKey: "lightningScroll",
        name: "Nine-Lightning Sword Scroll",
        qty: 1,
        costStones: 72,
        desc: "Blasts expedition bosses for 1.65x Party Power.",
      },
      {
        id: "jh_lotus_seed",
        kind: "seed",
        itemKey: "lotus",
        name: "Jade Lotus Seed Pack",
        qty: 2,
        costStones: 34,
        desc: "High-grade herb seeds for your sect garden.",
      },
    ],
    npcs: [
      {
        id: "npc_harbor_quartermaster",
        name: "Quartermaster Pei",
        title: "Canal Guild Inspector",
        greeting:
          "Magistrate Wei's tax barges have been bleeding honest merchants dry. Every swordsmith on the quay curses his seal.",
        lore: "Jade Harbor's auction houses fund half the flying-sword smiths between Cloudpeak and Frostveil.",
        rumor:
          "Intel on Jade Merchant Metropolis: Wei keeps forged extortion ledgers inside his second-tier customs spire. Seizing them breaks his guards' morale.",
        rumorRealmId: "jade_merchant_city",
        quest: {
          id: "sq_harbor_escort",
          npcName: "Quartermaster Pei",
          title: "Arm the Harbor Watch",
          prompt: "Supply 3 Cold Iron Ore and 2 Beast Cores to reinforce the canal patrol blades.",
          reqResources: { cold_iron: 3, beast_core: 2 },
          rewardStones: 195,
          rewardInsight: 1,
          rewardInfluence: 14,
          completionLine:
            "\"The Harbor Guild won't forget this favor! Here is your fee and our seal of Influence.\"",
        },
      },
      {
        id: "npc_harbor_smith",
        name: "Master Forger Iron-Hand",
        title: "Traveling Guild Armorer",
        greeting: "A dull blade kills its wielder faster than a strong rival. Temper your weapon before marching!",
        lore: "Many disciples chase higher realms while wearing Tier 1 rags—then wonder why realm guardians smash their ribs in two strikes.",
        rumor:
          "Rumor from Ashen Blade Wastes: Duke Lie's chariots boast thick iron plating. Bring Tier 3 forged weapons or Lightning Scrolls.",
        rumorRealmId: "ashen_blade_wastes",
      },
    ],
  },
  {
    id: "cinnabar_valley",
    name: "Cinnabar Pill Valley",
    subtitle: "Steaming Cauldron Ravine · Rare Herbs & Elixirs",
    travelSec: 22,
    minGateLevel: 2,
    accentColor: "#9e2433",
    desc: "An aromatic canyon warmed by geothermal pill-fires where apothecaries trade Jade Lotuses, Blood Orchids, and secret furnace sutras.",
    exclusiveRecipeId: "cinnabar_pill_censer",
    exclusiveRecipeCost: 260,
    exclusiveTechniqueId: "vermilion_cauldron_sutra",
    exclusiveTechniqueCost: 340,
    merchantName: "Apothecary Wan",
    merchantGreeting:
      "True alchemy marries patience with fearless flame. Care for mature lotuses or a Breakthrough Elixir?",
    merchantStock: [
      {
        id: "cv_lotus",
        kind: "herb",
        itemKey: "lotus",
        name: "Jade Lotus Blossom",
        qty: 2,
        costStones: 62,
        desc: "Pure blossom for breakthrough and meridian pills.",
      },
      {
        id: "cv_orchid",
        kind: "herb",
        itemKey: "orchid",
        name: "Blood Orchid Bloom",
        qty: 2,
        costStones: 68,
        desc: "Scarlet herb for Blood-Marrow Pills and Lotus Incense.",
      },
      {
        id: "cv_breakpill",
        kind: "pill",
        itemKey: "breakPill",
        name: "Jade Breakthrough Elixir",
        qty: 1,
        costStones: 115,
        desc: "Boosts breakthrough rate and is needed from Foundation onward.",
      },
      {
        id: "cv_bloodseal",
        kind: "scroll",
        itemKey: "bloodSeal",
        name: "Abyssal Blood-Siphon Seal",
        qty: 1,
        costStones: 110,
        desc: "Combat talisman dealing 1.25x power & healing 35% of damage.",
      },
      {
        id: "cv_breakward",
        kind: "scroll",
        itemKey: "breakTalisman",
        name: "Heaven-Stabilizing Ward",
        qty: 1,
        costStones: 105,
        desc: "Grants +16% Breakthrough chance; required from Golden Core on.",
      },
    ],
    npcs: [
      {
        id: "npc_cinnabar_alchemist",
        name: "Elder Vermilion",
        title: "Valley Furnace Keeper",
        greeting:
          "Emerald Bamboo Sanctuary's springs have turned bitter under Poison Lord Gu. Even our valley feels the taint.",
        lore: "Matron Xuan Ji once studied side by side with Cinnabar Valley's founders before establishing her bamboo sanctuary.",
        rumor:
          "Apothecary secret: Poison Lord Gu's blight cauldron can be purged mid-campaign if you carry a Jade Breakthrough Elixir or high Flame skill.",
        rumorRealmId: "emerald_bamboo_sanctuary",
        quest: {
          id: "sq_cinnabar_elixir",
          npcName: "Elder Vermilion",
          title: "Cool the Twin Cauldrons",
          prompt: "Deliver 3 Jade Lotus and 2 Spirit Qi Pills to stabilize an overheating furnace.",
          reqHerbs: { lotus: 3 },
          reqPills: { qiPill: 2 },
          rewardStones: 280,
          rewardInsight: 2,
          rewardResources: { dragon_scale: 2 },
          completionLine:
            "\"Just in time! Take these Crimson Wyrm Scales from our deep storage and two Dao Insight slips.\"",
        },
      },
      {
        id: "npc_cinnabar_courier",
        name: "Courier Bai",
        title: "Snow-Pass Messenger",
        greeting:
          "Crossing Frostveil's glaciers takes more than bravery—your meridians freeze if your technique mastery is shallow.",
        lore: "Queen Leng Shuang rewards allies who break sieges swiftly without harming Frostveil's spirit veins.",
        rumor:
          "Frostveil tip: Star Sovereign Mo's barrier weakens drastically if you disable his outer relay pylons first.",
        rumorRealmId: "frostveil_domain",
      },
    ],
  },
  {
    id: "starfall_citadel",
    name: "Starfall Astral Citadel",
    subtitle: "High-Realm Floating Observatory · Sovereign Relics",
    travelSec: 28,
    minGateLevel: 3,
    accentColor: "#593b8b",
    desc: "Floating marble terraces suspended above meteoric clouds where Nascent Soul elders trade Starsteel, Wyrm Scales, Void Essence, and forbidden manuals.",
    exclusiveRecipeId: "starfall_astral_mantle",
    exclusiveRecipeCost: 520,
    exclusiveTechniqueId: "astral_void_mirror",
    exclusiveTechniqueCost: 680,
    merchantName: "Star-Steward Mo",
    merchantGreeting:
      "Only high-realm materials pass through this observatory. Inspect the star-forged crates at your leisure.",
    merchantStock: [
      {
        id: "sc_starsteel",
        kind: "resource",
        itemKey: "starsteel",
        name: "Astral Starsteel",
        qty: 2,
        costStones: 145,
        desc: "Meteoric alloy for Tier 3–4 sovereign gear.",
      },
      {
        id: "sc_wyrm",
        kind: "resource",
        itemKey: "dragon_scale",
        name: "Crimson Wyrm Scale",
        qty: 2,
        costStones: 175,
        desc: "Heat-forged monster scale for high-tier armors.",
      },
      {
        id: "sc_demoncore",
        kind: "resource",
        itemKey: "demon_core",
        name: "Abyssal Fiend Core",
        qty: 2,
        costStones: 185,
        desc: "Condensed core brimming with dark qi.",
      },
      {
        id: "sc_void",
        kind: "resource",
        itemKey: "void_essence",
        name: "Void Crystal Essence",
        qty: 1,
        costStones: 240,
        desc: "Rare spatial dust for Immortal-tier crafting.",
      },
      {
        id: "sc_tribulation",
        kind: "pill",
        itemKey: "tribulationPill",
        name: "Heaven-Defying Pill",
        qty: 1,
        costStones: 340,
        desc: "+50% Breakthrough chance; required at Soul Transformation+.",
      },
    ],
    npcs: [
      {
        id: "npc_starfall_seer",
        name: "Astronomer Yue",
        title: "Celestial Astrolabe Keeper",
        greeting:
          "The stars above Starfall Celestial Court flicker erratically—Star-Lord Xuan's stolen halo strains heaven itself.",
        lore: "Upper Realm decrees used to flow cleanly until Patriarch Cang's tribunal began hoarding tribulation pills for his own lineage.",
        rumor:
          "Starfall omen: Do not march on the Upper Citadel or Eclipse Abyss without Tier 4+ gear and full talismans—their vanguard traps crush unprepared squads.",
        rumorRealmId: "starfall_celestial_court",
        quest: {
          id: "sq_starfall_astrolabe",
          npcName: "Astronomer Yue",
          title: "Calibrate the Falling Star Mirror",
          prompt: "Bring 3 Astral Starsteel and 2 Abyssal Fiend Cores to mend the southern astrolabe.",
          reqResources: { starsteel: 3, demon_core: 2 },
          rewardStones: 620,
          rewardInsight: 2,
          rewardResources: { heaven_jade: 2, void_essence: 1 },
          completionLine:
            "\"The mirror shines cleanly once more. Accept this Nine-Heavens Jade and Void Essence.\"",
        },
      },
      {
        id: "npc_starfall_envoy",
        name: "Envoy Fei",
        title: "Velvet Abyss Defector",
        greeting:
          "Empress Ye Mo rules with silk and venom, yet even she detests Cardinal Yin's sloppy coup.",
        lore: "Crimson Eclipse Abyss and Velvet Abyss Citadel once signed a non-aggression pact written in wyrm blood.",
        rumor:
          "Abyssal counsel: Disarming Cardinal Yin's blood altars in Stage 2 drops his duel strength by nearly a quarter.",
        rumorRealmId: "velvet_abyss_citadel",
      },
    ],
  },
];

// --- Phase 7: life-skill wares (tools and gathering materials) added to each city merchant ---
const toolStock = (tier: number, prefix: string): MerchantStockItem[] =>
  TOOLS.filter((t) => t.tier === tier && t.buyPrice).map((t) => ({
    id: `${prefix}_${t.id}`,
    kind: "tool" as const,
    itemKey: t.id,
    name: t.name,
    qty: 1,
    costStones: t.buyPrice ?? 0,
    desc: `${SKILL_DEFS[t.skill].name} tool: +${Math.round(t.speed * 100)}% speed. Wield at Lv.${t.reqSkill}.`,
  }));
const mat = (id: string, key: ResourceKey, name: string, qty: number, cost: number, desc: string): MerchantStockItem => ({
  id,
  kind: "resource",
  itemKey: key,
  name,
  qty,
  costStones: cost,
  desc,
});

export const LIFE_MERCHANT_WARES: Record<string, MerchantStockItem[]> = {
  qingyun_market: [
    ...toolStock(1, "qm"),
    mat("qm_dew", "dew_grass", "Morning Dew Grass", 5, 20, "Wild grass for porridge and Qi-Gathering Powder."),
    mat("qm_minnow", "silver_minnow", "Silver Minnows", 4, 18, "Fresh fish for your first dishes."),
  ],
  jade_harbor: [
    ...toolStock(2, "jh"),
    mat("jh_carp", "jade_carp", "Jade Carp", 3, 40, "Pond carp for Jade Carp Soup."),
    mat("jh_meat", "game_meat", "Spirit Game Meat", 4, 30, "Hunter's cut for roasts and skewers."),
  ],
  cinnabar_valley: [
    mat("cv_mushroom", "cloud_mushroom", "Cloudcap Mushrooms", 4, 45, "Soft mushrooms for Clarity Pills."),
    mat("cv_ginseng", "spirit_ginseng", "Cliff Spirit Ginseng", 2, 90, "Hundred-year ginseng for strong pills."),
  ],
  starfall_citadel: [
    mat("sc_crystal", "spirit_crystal", "Spirit Crystals", 3, 120, "Crystals for tools, gear and tempering."),
    mat("sc_resin", "pine_resin", "Resin-Pine Amber", 4, 90, "Amber for talismans and tempering."),
  ],
};

export const CITIES: CityDef[] = BASE_CITIES.map((c) => ({
  ...c,
  merchantStock: [...c.merchantStock, ...(LIFE_MERCHANT_WARES[c.id] ?? [])],
}));

export const REALM_CAMPAIGN_PREP: Record<string, CampaignPrepSpec> = {
  azure_mist_valley: { minGearTier: 1, minTechMastery: 1, minPills: 1, minScrolls: 0 },
  crimson_lotus_gorge: { minGearTier: 1, minTechMastery: 2, minPills: 2, minScrolls: 1 },
  jade_merchant_city: { minGearTier: 2, minTechMastery: 2, minPills: 2, minScrolls: 1 },
  emerald_bamboo_sanctuary: { minGearTier: 2, minTechMastery: 3, minPills: 2, minScrolls: 1 },
  frostveil_domain: { minGearTier: 3, minTechMastery: 3, minPills: 3, minScrolls: 2 },
  ashen_blade_wastes: { minGearTier: 3, minTechMastery: 4, minPills: 3, minScrolls: 2 },
  velvet_abyss_citadel: { minGearTier: 4, minTechMastery: 4, minPills: 3, minScrolls: 2 },
  immortal_citadel: { minGearTier: 4, minTechMastery: 5, minPills: 4, minScrolls: 2 },
  starfall_celestial_court: { minGearTier: 5, minTechMastery: 5, minPills: 4, minScrolls: 3 },
  crimson_eclipse_abyss: { minGearTier: 5, minTechMastery: 6, minPills: 5, minScrolls: 3 },
};

export interface CampaignPrepReport {
  spec: CampaignPrepSpec;
  powerOk: boolean;
  gearOk: boolean;
  techOk: boolean;
  suppliesOk: boolean;
  score: number; // 0..4
  unpreparedRisk: boolean;
  highestGearTier: number;
  masteryLvl: number;
  pillsCount: number;
  scrollsCount: number;
  ratingLabel: "Well-Prepared" | "Passable" | "Underprepared Risk";
  riskWarning: string;
}

export function evaluateCampaignPrep(
  game: GameState,
  target: RealmTarget,
  playerPower: number
): CampaignPrepReport {
  const spec = REALM_CAMPAIGN_PREP[target.id] ?? {
    minGearTier: 1,
    minTechMastery: 1,
    minPills: 1,
    minScrolls: 0,
  };
  const equippedTiers = (["weapon", "armor", "treasure"] as EquipSlot[]).map((slot) => {
    const uid = game.protagonistGear?.[slot];
    const item = uid ? game.inventoryGear.find((g) => g.uid === uid) : null;
    return item?.tier ?? 0;
  });
  const highestGearTier = Math.max(0, ...equippedTiers);
  const masteryLvl = getTechniqueMasteryLevel(
    game.techniqueMastery?.[game.activeTechniqueId] ?? 0
  );
  const pillsCount = game.pills?.qiPill ?? 0;
  const scrollsCount =
    (game.scrolls?.shieldTalisman ?? 0) +
    (game.scrolls?.lightningScroll ?? 0) +
    (game.scrolls?.bloodSeal ?? 0);

  const powerOk = playerPower >= target.recommendedPower;
  const gearOk = highestGearTier >= spec.minGearTier;
  const techOk =
    masteryLvl >= spec.minTechMastery ||
    (spec.minTechMastery <= 2 && game.activeTechniqueId !== "basic_breath");
  const suppliesOk = pillsCount >= spec.minPills && scrollsCount >= spec.minScrolls;

  const score =
    (powerOk ? 1 : 0) + (gearOk ? 1 : 0) + (techOk ? 1 : 0) + (suppliesOk ? 1 : 0);
  const unpreparedRisk = score <= 1 || (!powerOk && !gearOk);

  const ratingLabel =
    score >= 3
      ? "Well-Prepared"
      : !unpreparedRisk
      ? "Passable"
      : "Underprepared Risk";

  const riskWarning = unpreparedRisk
    ? "Critical gaps in gear, power, or supplies! Marching now risks an opening Ambush (-25% starting HP & +15% Enemy Boss Power)."
    : score < 4
    ? "Minor preparation gaps remain, though your vanguard can handle the frontier."
    : "Your blades, pills, talismans, and technique are battle-ready.";

  return {
    spec,
    powerOk,
    gearOk,
    techOk,
    suppliesOk,
    score,
    unpreparedRisk,
    highestGearTier,
    masteryLvl,
    pillsCount,
    scrollsCount,
    ratingLabel,
    riskWarning,
  };
}

export function getCampaignStages(target: RealmTarget): [CampaignStageDef, CampaignStageDef] {
  const stage1: CampaignStageDef = {
    stageNum: 1,
    title: `Stage 1 · ${target.name} Perimeter`,
    subtitle: "Vanguard Checkpoint & Reconnaissance",
    narrative: `Your banner reaches the borders of ${target.name}. ${target.enemyName}'s forward sentries guard the spirit-gate pass while captive valley scouts signal from the ridge.`,
    choices: [
      {
        label: "Deploy Jade Shield & Breach Cleanly",
        hint: "Uses 1 Jade Bell Shield · Preserves squad HP & weakens boss formation",
        tone: "tactical",
        reqScroll: "shieldTalisman",
        hpDeltaPct: 5,
        bossAtkWeakenPct: 10,
        bonusStones: Math.round(target.rewardStones * 0.12),
        resultText: `Your Jade Bell ward shatters the sentries' volley cleanly, letting your vanguard seize supply caches along the pass.`,
      },
      {
        label: "Shadow-Flank with Cultivation Technique",
        hint: "Relies on squad Power >= 95% Rec · Gain Morale ATK +12%",
        tone: "martial",
        reqPowerRatio: 0.95,
        heroAtkBuffPct: 12,
        fame: 4,
        resultText: `Moving like mist through the canyon ridge, you silence the lookouts before an alarm horn sounds.`,
      },
      {
        label: "Storm the Frontier Gate Head-On",
        hint: "Always available · Direct clash (-12% HP, +8% Morale ATK, +Stones)",
        tone: "risky",
        hpDeltaPct: -12,
        heroAtkBuffPct: 8,
        dread: 4,
        bonusStones: Math.round(target.rewardStones * 0.15),
        resultText: `You smash straight through the vanguard barricade amid flying splinters, taking scrapes while scattering their ranks.`,
      },
    ],
  };

  const stage2: CampaignStageDef = {
    stageNum: 2,
    title: `Stage 2 · Approaching ${target.rulerName}'s Citadel`,
    subtitle: "Inner Crisis & Tactical Edge",
    narrative: `Deeper inside ${target.name}, ${target.enemyName} (${target.enemyTitle}) is draining spirit arrays to corner ${target.rulerName}. One decisive move before the throne room shapes the duel ahead.`,
    choices: [
      {
        label: "Unleash Nine-Lightning Scroll on Array Core",
        hint: "Uses 1 Lightning Scroll · Boss starts at -18% HP & -12% ATK",
        tone: "mystic",
        reqScroll: "lightningScroll",
        bossHpDamagePct: 18,
        bossAtkWeakenPct: 12,
        resultText: `Thunderbolts tear through ${target.enemyName}'s defensive formation, jolting him before the throne duel even begins!`,
      },
      {
        label: "Share a Spirit Qi Pill with Wounded Scouts",
        hint: "Uses 1 Spirit Qi Pill · Restore +18% HP, +10% Hero ATK & +Renown",
        tone: "tactical",
        reqPill: "qiPill",
        hpDeltaPct: 18,
        heroAtkBuffPct: 10,
        fame: 8,
        resultText: `${target.rulerName}'s grateful scouts rally behind your banner and show you a hidden flank into the inner hall.`,
      },
      {
        label: "Cut the Enemy Supply Caravan",
        hint: "No items required · Boss -8% HP, gain loot (-10% HP)",
        tone: "risky",
        hpDeltaPct: -10,
        bossHpDamagePct: 8,
        bonusStones: Math.round(target.rewardStones * 0.18),
        dread: 5,
        resultText: `You torch the rival supply wagons outside the citadel gate, seizing their war chest before kicking open the throne doors.`,
      },
    ],
  };

  return [stage1, stage2];
}

export const REALM_OUTPOSTS: Record<string, RealmOutpostDef> = {
  azure_mist_valley: {
    realmId: "azure_mist_valley",
    travelSec: 15,
    outpostName: "Azure Lotus Terrace Outpost",
    gatherCycleSec: 12,
    primaryDrop: { key: "spirit_quartz", qty: 1 },
    secondaryDrop: { kind: "herb", key: "grass", qty: 2, chance: 0.7 },
    merchantName: "Valley Herbalist Mei",
    merchantStock: [
      {
        id: "am_grass",
        kind: "herb",
        itemKey: "grass",
        name: "Fresh Spirit Grass",
        qty: 4,
        costStones: 24,
        desc: "Dew-soaked blades cut straight from Yun Xi's mist terraces.",
      },
      {
        id: "am_quartz",
        kind: "resource",
        itemKey: "spirit_quartz",
        name: "Valley Spirit Quartz",
        qty: 2,
        costStones: 30,
        desc: "Clear crystal shards washed up along the spring basin.",
      },
    ],
    npcs: [
      {
        id: "npc_am_disciple",
        name: "Elder Sister Qing",
        title: "Valley Spring Keeper",
        greeting: "Since you broke Lin Feng's blockade, the mountain mist smells sweeter by the day.",
        lore: "Fairy Yun Xi insisted on setting aside one whole lotus terrace to supply Cloudpeak Sect.",
        rumor: "Caravans heading south from Jade Metropolis say Magistrate Wei doubled his tariffs again.",
        quest: {
          id: "sq_realm_azure",
          npcName: "Elder Sister Qing",
          title: "Restore the Dew Conduit",
          prompt: "Bring 3 Cloudpeak Bamboo to repair the valley spring aqueduct.",
          reqResources: { spirit_bamboo: 3 },
          rewardStones: 95,
          rewardInsight: 1,
          rewardRenown: 10,
          completionLine: "\"The lotus waters flow cleanly again! Please accept this token of Azure Mist.\"",
        },
      },
    ],
  },
  crimson_lotus_gorge: {
    realmId: "crimson_lotus_gorge",
    travelSec: 18,
    outpostName: "Crimson Cinnabar Mine Outpost",
    gatherCycleSec: 14,
    primaryDrop: { key: "runic_sand", qty: 1 },
    secondaryDrop: { kind: "herb", key: "orchid", qty: 1, chance: 0.5 },
    merchantName: "Silk-Knife Merchant Bao",
    merchantStock: [
      {
        id: "clg_orchid",
        kind: "herb",
        itemKey: "orchid",
        name: "Gorge Blood Orchid",
        qty: 2,
        costStones: 58,
        desc: "Crimson petals steeped in hot-spring mist.",
      },
      {
        id: "clg_sand",
        kind: "resource",
        itemKey: "runic_sand",
        name: "Cinnabar Runic Sand",
        qty: 3,
        costStones: 48,
        desc: "Fine crimson sand for lightning and blood seals.",
      },
    ],
    npcs: [
      {
        id: "npc_clg_guard",
        name: "Crimson Guard Captain Yan",
        title: "Hot-Spring Palace Sentinel",
        greeting: "Lady Chi Lian has never smiled so warmly since Elder Zhou's mutiny was crushed.",
        lore: "Deep beneath the hot springs lie veins of rich cinnabar that feed half the talisman scribes nearby.",
        rumor: "Rumors whisper that Emerald Bamboo Sanctuary's springs have turned black with poison.",
      },
    ],
  },
  jade_merchant_city: {
    realmId: "jade_merchant_city",
    travelSec: 20,
    outpostName: "Guild Assay Depot",
    gatherCycleSec: 14,
    primaryDrop: { key: "cold_iron", qty: 1 },
    secondaryDrop: { kind: "resource", key: "copper_ore", qty: 2, chance: 0.75 },
    merchantName: "Imperial Broker Zhu",
    merchantStock: [
      {
        id: "jmc_iron",
        kind: "resource",
        itemKey: "cold_iron",
        name: "Assayed Cold Iron",
        qty: 3,
        costStones: 52,
        desc: "Tax-free ingots reserved for allied sect leaders.",
      },
      {
        id: "jmc_qipill",
        kind: "pill",
        itemKey: "qiPill",
        name: "Guild-Grade Qi Pill",
        qty: 2,
        costStones: 54,
        desc: "Two crisp Spirit Qi Pills from Princess Feng Zhi's reserves.",
      },
    ],
    npcs: [
      {
        id: "npc_jmc_clerk",
        name: "Stewardess Ling",
        title: "Princess Feng Zhi's Chief Accountant",
        greeting: "With Magistrate Wei gone, trade revenue across the Grand Canal has already doubled.",
        lore: "Every caravan manifest in the city now carries Cloudpeak's wax seal beside Princess Feng Zhi's crest.",
        rumor: "Northern merchants fear Star Sovereign Mo's siege around Frostveil Domain.",
      },
    ],
  },
  emerald_bamboo_sanctuary: {
    realmId: "emerald_bamboo_sanctuary",
    travelSec: 22,
    outpostName: "Purified Bamboo Apothecary",
    gatherCycleSec: 15,
    primaryDrop: { key: "spirit_bamboo", qty: 2 },
    secondaryDrop: { kind: "herb", key: "lotus", qty: 1, chance: 0.55 },
    merchantName: "Apothecary Pupil Chu",
    merchantStock: [
      {
        id: "ebs_lotus",
        kind: "herb",
        itemKey: "lotus",
        name: "Sanctuary Jade Lotus",
        qty: 2,
        costStones: 56,
        desc: "Pure emerald-spring lotus blossom.",
      },
      {
        id: "ebs_meridian",
        kind: "pill",
        itemKey: "meridianPill",
        name: "Nine-Star Meridian Pill",
        qty: 1,
        costStones: 165,
        desc: "Rare pill that permanently tempers one Meridian rank.",
      },
    ],
    npcs: [
      {
        id: "npc_ebs_elder",
        name: "Elder Herbalist Lu",
        title: "Purified Spring Caretaker",
        greeting: "The bamboo shoots sing again in the morning wind thanks to your intervention.",
        lore: "Matron Xuan Ji cultivates medicinal orchids and lotuses found nowhere else in the mortal realms.",
        rumor: "Refugees from Ashen Blade Wastes speak of Duke Lie mobilizing molten siege engines.",
      },
    ],
  },
  frostveil_domain: {
    realmId: "frostveil_domain",
    travelSec: 25,
    outpostName: "Frostveil Astral Quarry",
    gatherCycleSec: 16,
    primaryDrop: { key: "cold_iron", qty: 2 },
    secondaryDrop: { kind: "resource", key: "starsteel", qty: 1, chance: 0.45 },
    merchantName: "Glacier Quartermaster Han",
    merchantStock: [
      {
        id: "fv_starsteel",
        kind: "resource",
        itemKey: "starsteel",
        name: "Glacier Starsteel",
        qty: 2,
        costStones: 135,
        desc: "Starlight-infused ingots pried from Frostveil glaciers.",
      },
      {
        id: "fv_shield",
        kind: "scroll",
        itemKey: "shieldTalisman",
        name: "Frost-Bell Shield Talisman",
        qty: 2,
        costStones: 66,
        desc: "Two protective combat wards tempered in snow-jade.",
      },
    ],
    npcs: [
      {
        id: "npc_fv_knight",
        name: "Valkyrie Captain Xue",
        title: "Queen's Snow Guard",
        greeting: "You stood firm against Star Sovereign Mo. Frostveil's spears honor strength above all.",
        lore: "Fallen meteorites embed themselves in the glacier spires every winter, birthing Astral Starsteel.",
        rumor: "Whispers drift from Velvet Abyss Citadel—Cardinal Yin plots openly against Empress Ye Mo.",
      },
    ],
  },
  ashen_blade_wastes: {
    realmId: "ashen_blade_wastes",
    travelSec: 26,
    outpostName: "Volcanic Wyrm-Forge Outpost",
    gatherCycleSec: 18,
    primaryDrop: { key: "thunder_wood", qty: 1 },
    secondaryDrop: { kind: "resource", key: "dragon_scale", qty: 1, chance: 0.5 },
    merchantName: "Forge-Trader Huo",
    merchantStock: [
      {
        id: "abw_scale",
        kind: "resource",
        itemKey: "dragon_scale",
        name: "Molten Wyrm Scale",
        qty: 2,
        costStones: 160,
        desc: "Tough subterranean wyrm plates for Tier 4+ armor.",
      },
      {
        id: "abw_demonpill",
        kind: "pill",
        itemKey: "demonPill",
        name: "Blood-Marrow Pill",
        qty: 1,
        costStones: 95,
        desc: "Surges +85% Max Qi and feeds fiery demonic tempering.",
      },
    ],
    npcs: [
      {
        id: "npc_abw_smith",
        name: "Berserker Forgemaster Gang",
        title: "War-Queen's Chief Armorer",
        greeting: "Since Duke Lie's chariots became scrap iron, our furnaces haven't stopped roaring!",
        lore: "Lady Feng Ling's war-fortress sits atop a dormant wyrm nest rich in scales and lightning-struck timber.",
        rumor: "Patriarch Cang's tribunal in the Upper Citadel grows harsher every month.",
      },
    ],
  },
  velvet_abyss_citadel: {
    realmId: "velvet_abyss_citadel",
    travelSec: 28,
    outpostName: "Obsidian Velvet Collector",
    gatherCycleSec: 18,
    primaryDrop: { key: "demon_core", qty: 1 },
    secondaryDrop: { kind: "resource", key: "spirit_ink", qty: 2, chance: 0.7 },
    merchantName: "Velvet Broker Wu",
    merchantStock: [
      {
        id: "vac_core",
        kind: "resource",
        itemKey: "demon_core",
        name: "Abyssal Fiend Core",
        qty: 2,
        costStones: 170,
        desc: "Condensed core prized by dark-art crafters.",
      },
      {
        id: "vac_incense",
        kind: "pill",
        itemKey: "lotusIncense",
        name: "Velvet Lotus Incense",
        qty: 1,
        costStones: 130,
        desc: "Aromatic companion gift cherished in inner chambers.",
      },
    ],
    npcs: [
      {
        id: "npc_vac_attendant",
        name: "Shadow Maiden Zi",
        title: "Obsidian Throne Attendant",
        greeting: "Cardinal Yin's shadow blades now kneel to your emblem instead.",
        lore: "Empress Ye Mo keeps her obsidian wine cellars stocked with spirit ink and abyssal beast cores.",
        rumor: "Starfall Celestial Court's astrolabe trembles under a stolen destiny halo.",
      },
    ],
  },
  immortal_citadel: {
    realmId: "immortal_citadel",
    travelSec: 30,
    outpostName: "Cloud-Throne Jade Vein",
    gatherCycleSec: 20,
    primaryDrop: { key: "heaven_jade", qty: 1 },
    secondaryDrop: { kind: "resource", key: "immortal_wood", qty: 1, chance: 0.45 },
    merchantName: "Cloud-Treasury Envoy",
    merchantStock: [
      {
        id: "ic_jade",
        kind: "resource",
        itemKey: "heaven_jade",
        name: "Nine-Heavens Jade",
        qty: 1,
        costStones: 230,
        desc: "Immortal mineral crystallized in celestial dragon veins.",
      },
      {
        id: "ic_trib",
        kind: "pill",
        itemKey: "tribulationPill",
        name: "Heaven-Defying Pill",
        qty: 1,
        costStones: 310,
        desc: "+50% Breakthrough success for high-tier ascensions.",
      },
    ],
    npcs: [
      {
        id: "npc_ic_minister",
        name: "Grand Chancellor Bai",
        title: "Cloud Court Minister",
        greeting: "Deposing Patriarch Cang spared ten thousand junior sects from ruinous tribute.",
        lore: "Empress Hua Qing opened the Upper Cloud veins so Cloudpeak's forge may craft Immortal weapons.",
        rumor: "At the crimson horizon, Blood-Monarch Yan lays siege to Eclipse Matriarch Chi Yue.",
      },
    ],
  },
  starfall_celestial_court: {
    realmId: "starfall_celestial_court",
    travelSec: 32,
    outpostName: "Astrolabe Meteor Extractor",
    gatherCycleSec: 20,
    primaryDrop: { key: "starsteel", qty: 2 },
    secondaryDrop: { kind: "resource", key: "void_essence", qty: 1, chance: 0.55 },
    merchantName: "Astral Archivist Lian",
    merchantStock: [
      {
        id: "scc_void",
        kind: "resource",
        itemKey: "void_essence",
        name: "Void Crystal Essence",
        qty: 1,
        costStones: 225,
        desc: "Condensed spatial dust from broken astrolabe pillars.",
      },
      {
        id: "scc_wood",
        kind: "resource",
        itemKey: "immortal_wood",
        name: "Immortal Mulberry",
        qty: 2,
        costStones: 210,
        desc: "Celestial bark humming with thousand-year spirit vigor.",
      },
    ],
    npcs: [
      {
        id: "npc_scc_scribe",
        name: "Star-Maiden Rou",
        title: "Observatory Keeper",
        greeting: "With Xuan's false halo broken, Starfall's destiny threads flow smoothly again.",
        lore: "Saintess Xing Lan divines fallen starsteel fragments from the outer void every night.",
        rumor: "Only the Crimson Eclipse Abyss remains unconquered at the edge of the Nine Provinces.",
      },
    ],
  },
  crimson_eclipse_abyss: {
    realmId: "crimson_eclipse_abyss",
    travelSec: 35,
    outpostName: "Eclipse Core Sanctum",
    gatherCycleSec: 22,
    primaryDrop: { key: "void_essence", qty: 1 },
    secondaryDrop: { kind: "resource", key: "heaven_jade", qty: 1, chance: 0.6 },
    merchantName: "Scarlet Vault Steward",
    merchantStock: [
      {
        id: "cea_jade",
        kind: "resource",
        itemKey: "heaven_jade",
        name: "Eclipse-Forged Jade",
        qty: 2,
        costStones: 410,
        desc: "Twin bars of Nine-Heavens Jade from Chi Yue's treasury.",
      },
      {
        id: "cea_void",
        kind: "resource",
        itemKey: "void_essence",
        name: "Abyssal Void Essence",
        qty: 2,
        costStones: 420,
        desc: "Apex void crystals harvested beneath eternal eclipse light.",
      },
    ],
    npcs: [
      {
        id: "npc_cea_marshal",
        name: "Blood-Banner Marshal Tu",
        title: "Scarlet Palace Warden",
        greeting: "Three strokes to topple Blood-Monarch Yan—no wonder Matriarch Chi Yue keeps your banner beside hers.",
        lore: "The Eclipse Abyss sits at the seam of mortal heavens and immortal void, condensing supreme treasures.",
        rumor: "Even the Upper Heavens watch Cloudpeak Sect with quiet awe now.",
      },
    ],
  },
};

export function getLocationDisplayName(locationId: string): string {
  if (!locationId || locationId === "sect") return "Cloudpeak Sect (Home)";
  const city = CITIES.find((c) => c.id === locationId);
  if (city) return city.name;
  const realm = REALM_TARGETS.find((r) => r.id === locationId);
  if (realm) return realm.name;
  return "Cloudpeak Sect (Home)";
}
