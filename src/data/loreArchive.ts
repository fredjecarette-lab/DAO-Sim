import {
  CROPS,
  PILLS,
  REALMS,
  REALM_TARGETS,
  STORY_FLAG_META,
  TECHNIQUES,
  getFlagDisplayName,
} from "./gameData";
import {
  FORGE_RECIPES,
  RESOURCES,
  SCROLL_RECIPES,
  SECRET_GROVES,
} from "./craftingData";
import { CITIES } from "./worldData";
import { Companion, CropKey, GameState } from "../types/game";
import {
  COMPANION_ART_SETS,
  MILESTONE_CG_GALLERY,
  SCENE_BACKDROPS,
  SCENE_BACKDROP_GALLERY,
  getCompanionLookLabel,
} from "./companionIllustrations";
import {
  ITEM_ART,
  ITEM_GALLERY_PLATES,
  getCropIllustration,
  getGearIllustration,
  getPillImageFilter,
  getPillIllustration,
  getResourceIllustration,
  getScrollIllustration,
} from "./itemIllustrations";
import { BUILDING_GALLERY_PLATES } from "./buildingIllustrations";

export type LoreCategoryId =
  | "art_gallery"
  | "companions"
  | "alchemy_relics"
  | "bestiary"
  | "world"
  | "chronicles";

export interface LoreGalleryPlate {
  label: string;
  imageUrl: string;
  caption?: string;
  imageFilter?: string;
}

export interface LoreArchiveEntry {
  id: string;
  category: LoreCategoryId;
  subCategory: string;
  title: string;
  subtitle: string;
  regionOrOrigin: string;
  threatOrTier: string;
  unlocked: boolean;
  unlockHint: string;
  summary: string;
  loreText: string;
  traitsOrSpecs: string[];
  spoilsOrEffects: string;
  imageUrl?: string;
  imageFilter?: string;
  galleryImages?: LoreGalleryPlate[];
  accentColor?: "jade" | "amber" | "crimson" | "amethyst";
  companionRef?: Companion;
}

export const LORE_CATEGORY_META: {
  id: LoreCategoryId;
  label: string;
  shortLabel: string;
  subtitle: string;
  bannerUrl: string;
  loreIntro: string;
}[] = [
  {
    id: "bestiary",
    label: "Bestiary & Adversaries",
    shortLabel: "Bestiary",
    subtitle: "Spirit Beasts, Secret Grove Alphas & Sovereign Realm Bosses",
    bannerUrl: "/src/assets/images/expedition_dragon_inkwash_1794843255056.webp",
    loreIntro:
      "Across the mist-choked ridges of the Nine Provinces, ancient spirit veins birth both Territorial Alpha Beasts and rival Sect Patriarchs. Recording their Qi signatures, elemental weaknesses, and core drops in the Cloudpeak Bestiary sharpens your vanguard's strikes.",
  },
  {
    id: "world",
    label: "Nine Provinces & Sects",
    shortLabel: "World & Sects",
    subtitle: "Cloudpeak Sanctuary, Trade Metropolises & Ten Sovereign Domains",
    bannerUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    loreIntro:
      "Eight centuries after the Blood-Moon Sundering, the mortal and immortal territories are divided between five bustling trade hubs and ten warring Sovereign Realms—with Cloudpeak Sect rising above Qingyun Border Market as the fulcrum of fate.",
  },
  {
    id: "companions",
    label: "Inner Court & Bloodlines",
    shortLabel: "Companions",
    subtitle: "Fated Maidens, Harem Consorts, Realm Sovereigns & Sworn Brothers",
    bannerUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    loreIntro:
      "Every maiden who enters the Crimson-Jade Inner Pavilion is bound by oath and heart solely to the Sovereign of Cloudpeak. Here lie the private dossiers, noble bloodlines, secret quirks, and sworn fellowships of all forty-one fated figures.",
  },
  {
    id: "alchemy_relics",
    label: "Herbs, Elixirs & Relics",
    shortLabel: "Items & Relics",
    subtitle: "Spirit Flora, Nine-Tripod Pills, Forged Artifacts & Talismans",
    bannerUrl: "/src/assets/images/alchemy_cauldron_hall_1794843100617.webp",
    loreIntro:
      "From Spirit Grass tended on the Herb Terrace to Tier-5 Immortal Relics quenched in Starsteel and Void Essence, a Sovereign's treasury is the foundation of eternal dominion.",
  },
  {
    id: "chronicles",
    label: "Heavenly Laws & Canon",
    shortLabel: "Chronicles",
    subtitle: "Fourteen Realms, Cultivation Manuals, Samsara & Recorded Decisions",
    bannerUrl: "/src/assets/images/abode_meditation_cave_1794843100710.webp",
    loreIntro:
      "To ascend from a Mortal Vessel to a Dao Ancestor requires mastering the Five Elements, walking the razor edge between Righteous Immortal and Heavenly Demon, and etching your choices into the Wheel of Samsara.",
  },
  {
    id: "art_gallery",
    label: "Archive Illustration Gallery",
    shortLabel: "Art Gallery",
    subtitle: "Companion Portraits, Milestone CGs, Sect Vistas & Illustrated Relics",
    bannerUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    loreIntro:
      "Every commissioned silk scroll, companion portrait variation, candlelit milestone painting, mountain panorama, and alchemical relic plate cataloged inside Cloudpeak's Archive Pavilion.",
  },
];

const GROVE_ECOLOGY_LORE: Record<
  string,
  {
    habitat: string;
    ecology: string;
    weakness: string;
    combatTraits: string[];
  }
> = {
  grove_mist_den: {
    habitat: "Whispering Bamboo Hollow · Lower Cloudpeak Mist-Veins",
    ecology:
      "Born where moonlit spirit-fog pools around century-old iron-bamboo roots, the Nine-Tail Ironclaw Fox weaves mirrored illusions to disorient trespassers before raking their meridians with metallic claws.",
    weakness: "Metal & Fire Techniques · Crisp Bell-Sound Dispersion",
    combatTraits: [
      "Mirage Double-Strike (evades sluggish openings)",
      "Iron-Tipped Tail Sweep",
      "Condenses pure Beast Cores inside its sternum",
    ],
  },
  grove_cold_cavern: {
    habitat: "Subterranean Cold-Iron Cavern · Three Hundred Fathoms Below Cloudpeak",
    ecology:
      "An animated mass of Cold-Iron Jade and spirit quartz awakened by a dormant earth-vein. Over centuries of absorbing subterranean chill, its stone carapace has grown harder than mortal steel.",
    weakness: "Earth-Shattering Heavy Strikes & Purifying Pill-Fire",
    combatTraits: [
      "Glacial Carapace Ward (high physical resilience)",
      "Seismic Stalactite Slam",
      "Sheds high-purity Cold-Iron Jade & Refining Essence when shattered",
    ],
  },
  grove_wyrm_trench: {
    habitat: "Magma Fissure Beneath Crimson Lotus Gorge",
    ecology:
      "A wingless lesser drake whose scales have been steeped in sulfur and earth-fire for four hundred years. Its molten breath can liquefy ordinary bronze blades in a single exchange.",
    weakness: "Water & Frost Sword Intent · Heart-Scale Piercing",
    combatTraits: [
      "Earth-Fire Magma Breath (burn DoT)",
      "Coiled Dragon-Scale Whip",
      "Yields prized Dragon Scales and Blood-Moon Silk threads",
    ],
  },
  grove_immortal_ruins: {
    habitat: "Sunken Astral Pagoda · Upper Cloud-Rift Ruins",
    ecology:
      "Forged during the First Immortal Dynasty to guard a fallen Star-Observatory, this sentinel of Starsteel and Void Essence executes trespassers using ancient spatial sword-arrays.",
    weakness: "Nascent Soul+ Divine Sense & Void-Cleaving Talismans",
    combatTraits: [
      "Astral Spatial Blink",
      "Nine-Star Halberd Execution",
      "Core contains Starsteel Ingots, Void Essence & Heavenly Thunder Scrolls",
    ],
  },
};

const WILD_FAUNA_ENTRIES: Omit<LoreArchiveEntry, "unlocked">[] = [
  {
    id: "fauna_silver_kit",
    category: "bestiary",
    subCategory: "Wild Spirit Fauna",
    title: "Silver-Plumed Bamboo Kit",
    subtitle: "Lesser Spirit Creature · Cloudpeak Bamboo Sea",
    regionOrOrigin: "Cloudpeak Outer Terraces",
    threatOrTier: "Harmless Spirit Beast · Tier 1",
    unlockHint: "Encountered along Cloudpeak bamboo trails",
    summary:
      "Inquisitive silver-furred fox kits that steal fallen Spirit Grass and hoard shiny river stones inside hollow bamboo stalks.",
    loreText:
      "Considered an auspicious omen by Cloudpeak herb-disciples. Though incapable of true martial combat, a Silver-Plumed Kit can smell unharvested spirit springs three miles away and often guides kind-hearted cultivators to hidden moss hollows.",
    traitsOrSpecs: ["Keen Spirit-Herb Scent", "Illusion-Puff Escape", "Fond of Honeyed Spirit Fruit"],
    spoilsOrEffects: "Leads disciples to untouched Spirit Grass & River Spirit Stones",
    imageUrl: SCENE_BACKDROPS.garden,
    accentColor: "jade",
  },
  {
    id: "fauna_spirit_stag",
    category: "bestiary",
    subCategory: "Wild Spirit Fauna",
    title: "Jade-Antlered Mist Stag",
    subtitle: "Woodland Guardian · Verdant Hunting Grounds",
    regionOrOrigin: "Cloudpeak Timber Ridge",
    threatOrTier: "Docile Guardian · Tier 2",
    unlockHint: "Tracked in the Spirit Beast Hunting Grounds",
    summary:
      "A towering white stag whose antlers crystallize ambient Wood Qi into translucent green jade.",
    loreText:
      "Hunted only with restraint by Cloudpeak's outer stewards. Every autumn, Jade-Antlered Stags shed their crystallized horn-tips near spirit cedar groves, providing prime reagent powder for talisman ink and bow-string reinforcement.",
    traitsOrSpecs: ["Wood-Qi Aura", "Bounding Mist Leap", "Sheds Jade Antler Velvet"],
    spoilsOrEffects: "Beast Hides · Spirit Ink · Beast Cores",
    imageUrl: ITEM_ART.timber,
    accentColor: "jade",
  },
  {
    id: "fauna_abyssal_crow",
    category: "bestiary",
    subCategory: "Wild Spirit Fauna",
    title: "Three-Eyed Blood-Lotus Crow",
    subtitle: "Carrion Omen · Crimson Lotus Gorge",
    regionOrOrigin: "Southern Marsh & Gorge",
    threatOrTier: "Pack Hazard · Tier 3",
    unlockHint: "Spotted during Southern Gorge expeditions",
    summary:
      "Flocks of crimson-feathered crows that nest in blood-lotus brambles and feed on spilled cultivator Qi.",
    loreText:
      "Originally bred as scout familiars by the Crimson Demon Cult. Their third eye records the last breath of fallen swordsmen, and their tail-plumes are prized by talisman scribes for holding volatile fire-runes.",
    traitsOrSpecs: ["Soul-Noise Shriek", "Demonic Qi Tracking", "Fire-Resistant Plumage"],
    spoilsOrEffects: "Spirit Ink · Demon Cores · Crimson Plumes",
    imageUrl: ITEM_ART.monster,
    accentColor: "crimson",
  },
];

const GROVE_ART_MAP: Record<string, string> = {
  grove_mist_den: SCENE_BACKDROPS.dragon,
  grove_cold_cavern: ITEM_ART.ore,
  grove_wyrm_trench: ITEM_ART.monster,
  grove_immortal_ruins: ITEM_ART.arcane,
};

export function buildLoreArchiveEntries(state: GameState): LoreArchiveEntry[] {
  const discovered = new Set(state.discoveredIds ?? []);
  const entries: LoreArchiveEntry[] = [];

  // =========================================================================
  // 1. BESTIARY & ADVERSARIES
  // =========================================================================
  for (const grove of SECRET_GROVES) {
    const isDiscovered =
      discovered.has(`grove:${grove.id}`) ||
      (state.buildings.grand_gate ?? 0) >= grove.minGateLevel;
    const eco = GROVE_ECOLOGY_LORE[grove.id];
    const dropSummary = grove.drops
      .map(
        (d) =>
          `${d.min}-${d.max} ${RESOURCES[d.key]?.name ?? d.key} (${Math.round(
            d.chance * 100
          )}%)`
      )
      .join(" · ");

    entries.push({
      id: `bestiary_${grove.id}`,
      category: "bestiary",
      subCategory: "Secret Grove Alpha Beasts",
      title: grove.enemyName,
      subtitle: `${grove.name} · ${grove.tierLabel}`,
      regionOrOrigin: eco?.habitat ?? grove.name,
      threatOrTier: `${grove.recommendedPower.toLocaleString()} Power · Gate Lv.${grove.minGateLevel}`,
      unlocked: isDiscovered,
      unlockHint: `Raise Mountain Gate to Lv.${grove.minGateLevel} or clear ${grove.name}`,
      summary: grove.desc,
      loreText:
        eco?.ecology ??
        "A territorial spirit beast infused with dense elemental Qi inside a secluded mountain grove.",
      traitsOrSpecs: [
        ...(eco?.combatTraits ?? []),
        `Elemental Weakness: ${eco?.weakness ?? "Overwhelming Martial Power"}`,
      ],
      spoilsOrEffects: `+${grove.rewardStones} Spirit Stones · ${dropSummary}`,
      imageUrl: GROVE_ART_MAP[grove.id] ?? ITEM_ART.monster,
      galleryImages: [
        {
          label: grove.enemyName,
          imageUrl: GROVE_ART_MAP[grove.id] ?? ITEM_ART.monster,
          caption: eco?.habitat ?? grove.name,
        },
        {
          label: "Beast Core & Spoils",
          imageUrl: ITEM_ART.monster,
          caption: dropSummary,
        },
      ],
      accentColor: "amber",
    });
  }

  for (const fauna of WILD_FAUNA_ENTRIES) {
    entries.push({
      ...fauna,
      unlocked: true,
    });
  }

  for (const target of REALM_TARGETS) {
    const status = state.realmStatus?.[target.id];
    const conquered =
      Boolean(status) ||
      (state.conqueredRealms ?? []).includes(target.id) ||
      (state.destroyedRealms ?? []).includes(target.id);
    const rulerComp = state.companions.find((c) => c.id === target.linkedCompanionId);

    entries.push({
      id: `boss_${target.id}`,
      category: "bestiary",
      subCategory: "Sovereign Realm Antagonists",
      title: target.enemyName,
      subtitle: `${target.enemyTitle} · ${target.name}`,
      regionOrOrigin: target.name,
      threatOrTier: `${target.recommendedPower.toLocaleString()} Power · ${
        status ? `Status: ${status.toUpperCase()}` : "Unconquered"
      }`,
      unlocked: conquered || (state.buildings.grand_gate ?? 0) >= target.minGateLevel,
      unlockHint: `March upon ${target.name} (${target.recommendedPower.toLocaleString()} Power)`,
      summary: target.desc,
      loreText: `${target.enemyName} (${target.enemyTitle}) holds martial dominance over ${target.name}, contesting the authority of ${
        rulerComp?.name ?? target.rulerName
      }. ${target.miniStory}`,
      traitsOrSpecs: [
        `Domain: ${target.name} (${target.realmTier})`,
        `Contested Sovereign: ${target.rulerName} (${target.rulerArchetype})`,
        `Recommended Vanguard Power: ${target.recommendedPower.toLocaleString()}`,
      ],
      spoilsOrEffects: `Victory Spoils: +${target.rewardStones.toLocaleString()} Spirit Stones · Domain Pact: ${target.domainBenefitDesc ?? "Realm Tribute"}`,
      imageUrl: SCENE_BACKDROPS.arena,
      galleryImages: [
        {
          label: `${target.name} Frontier`,
          imageUrl: SCENE_BACKDROPS.dragon,
          caption: `${target.enemyName} · ${target.recommendedPower.toLocaleString()} Power`,
        },
        ...(rulerComp?.portraitUrl
          ? [
              {
                label: `Ruler · ${rulerComp.name}`,
                imageUrl: rulerComp.portraitUrl,
                caption: `${target.rulerName} · ${target.rulerArchetype}`,
              },
            ]
          : []),
      ],
      accentColor: "crimson",
    });
  }

  // =========================================================================
  // 2. NINE PROVINCES & SECTS
  // =========================================================================
  entries.push({
    id: "world_cloudpeak_sect",
    category: "world",
    subCategory: "Sovereign Sanctuary",
    title: "Cloudpeak Sect & Crimson-Jade Inner Pavilion",
    subtitle: "Ancestral Seat of the Fated Sovereign",
    regionOrOrigin: "Cloudpeak Mountain Range · Above Qingyun Border Market",
    threatOrTier: `Sect Style: ${state.sectStyle.toUpperCase()} · Day ${state.day}`,
    unlocked: true,
    unlockHint: "Starting Sanctuary",
    summary:
      "Perched atop three converging spirit veins high above Qingyun Border Market, Cloudpeak Sect is your sovereign stronghold, alchemy sanctuary, and private Inner Court.",
    loreText:
      "Founded eight hundred years ago during the Blood-Moon Sundering, Cloudpeak Sect fell into quiet slumber until your awakening. Its upper terraces house the Immortal Cave Abode, Spirit Herb Garden, Nine-Tripod Alchemy Hall, Artifact Forge, Scribe Workshop, and the lantern-lit Crimson-Jade Inner Pavilion where your sworn consorts reside.",
    traitsOrSpecs: [
      "Converging Triple Spirit-Vein Foundation",
      "Direct Mountain Road to Qingyun Border Market",
      "Protected by the Grand Mountain Gate & Scripture Tower Arrays",
    ],
    spoilsOrEffects:
      "Generates passive Spirit Qi, Spirit Stones, Herb harvests, and Crowned Favorite Consort resonance.",
    imageUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    galleryImages: SCENE_BACKDROP_GALLERY.map((plate) => ({
      label: plate.title,
      imageUrl: plate.imageUrl,
      caption: plate.subtitle,
    })),
    accentColor: "jade",
  });

  const cityBackdrops = [
    SCENE_BACKDROPS.village,
    SCENE_BACKDROPS.pavilion,
    SCENE_BACKDROPS.alchemy,
    SCENE_BACKDROPS.arena,
    SCENE_BACKDROPS.dragon,
  ];
  CITIES.forEach((city, cityIdx) => {
    const minRealm = city.minRealmIndex ?? 0;
    const unlocked = state.realmIndex >= minRealm;
    const cityImg = cityBackdrops[cityIdx % cityBackdrops.length];
    entries.push({
      id: `world_city_${city.id}`,
      category: "world",
      subCategory: "Five Great Trade Metropolises",
      title: city.name,
      subtitle: city.subtitle,
      regionOrOrigin: "Nine Provinces Caravan Network",
      threatOrTier: `Unlocks at ${REALMS[minRealm]?.name ?? "Mortal Body"} · Travel ${city.travelSec}s`,
      unlocked,
      unlockHint: `Reach ${REALMS[minRealm]?.name ?? "higher realm"} & Gate Lv.${city.minGateLevel}`,
      summary: city.desc,
      loreText: `${city.desc}\n\nPresided over by merchant master ${city.merchantName} ("${city.merchantGreeting}"), ${city.name} trades regional alchemy stock, forging blueprints, and secret cultivation manuals while local notables (${city.npcs
        .map((n) => n.name)
        .join(", ")}) offer regional commissions.`,
      traitsOrSpecs: [
        `Merchant Pavilion: ${city.merchantName} (${city.merchantStock.length} Wares)`,
        `Notable Figures: ${city.npcs.map((n) => `${n.name} (${n.title})`).join(" · ")}`,
        `Exclusive Manual: ${TECHNIQUES.find((t) => t.id === city.exclusiveTechniqueId)?.name ?? city.exclusiveTechniqueId}`,
      ],
      spoilsOrEffects: `Blueprint, Secret Technique Manual & ${city.npcs.length} Local Encounters`,
      imageUrl: cityImg,
      accentColor: "amber",
    });
  });

  for (const realmTarget of REALM_TARGETS) {
    const status = state.realmStatus?.[realmTarget.id];
    const ruler = state.companions.find((c) => c.id === realmTarget.linkedCompanionId);
    entries.push({
      id: `world_realm_${realmTarget.id}`,
      category: "world",
      subCategory: "Ten Sovereign Domains",
      title: realmTarget.name,
      subtitle: status
        ? `Conquered Domain (${status.toUpperCase()})`
        : `${realmTarget.realmTier} · ${realmTarget.recommendedPower.toLocaleString()} Power`,
      regionOrOrigin: "Nine Provinces & Upper Heavens",
      threatOrTier: `Garrison Power: ${realmTarget.recommendedPower.toLocaleString()}`,
      unlocked: true,
      unlockHint: "Known across the Nine Provinces",
      summary: realmTarget.desc,
      loreText: `${realmTarget.miniStory}\n\nWhether you Ally with ${
        ruler?.name ?? realmTarget.rulerName
      } as an Immortal Sovereign or Dominate her halls as a Fated Villain shapes the tribute flowing back to Cloudpeak.`,
      traitsOrSpecs: [
        `Domain Sovereign: ${ruler?.name ?? realmTarget.rulerName}`,
        `Current Allegiance: ${status ? status.toUpperCase() : "Unconquered"}`,
        `Tribute Pact: ${realmTarget.domainBenefitDesc ?? `+${realmTarget.tributePerSec} Stones/s`}`,
      ],
      spoilsOrEffects: `${realmTarget.domainBenefitDesc ?? "Domain Tribute"} · +${realmTarget.rewardStones.toLocaleString()} Conquest Stones`,
      imageUrl: ruler?.portraitUrl ?? SCENE_BACKDROPS.dragon,
      galleryImages: [
        {
          label: `${realmTarget.name} Vista`,
          imageUrl: SCENE_BACKDROPS.dragon,
          caption: realmTarget.realmTier,
        },
        ...(ruler?.portraitUrl
          ? [
              {
                label: ruler.name,
                imageUrl: ruler.portraitUrl,
                caption: `${ruler.title} · Domain Sovereign`,
              },
            ]
          : []),
      ],
      accentColor: status === "allied" ? "jade" : status === "dominated" ? "crimson" : "amethyst",
    });
  }

  // =========================================================================
  // 3. COMPANIONS & BLOODLINES
  // =========================================================================
  for (const comp of state.companions) {
    const isFav = state.favoriteCompanionId === comp.id;
    const homeRealm = REALM_TARGETS.find((r) => r.id === comp.homeRealmId);
    const domainOpen =
      state.realmStatus?.[comp.homeRealmId] === "allied" ||
      state.realmStatus?.[comp.homeRealmId] === "dominated";
    const isKnown = comp.recruited || domainOpen || comp.affection > 20;

    const likeNames = comp.likes
      .map((id) => state.companions.find((x) => x.id === id)?.name)
      .filter(Boolean)
      .join(", ");
    const dislikeNames = comp.dislikes
      .map((id) => state.companions.find((x) => x.id === id)?.name)
      .filter(Boolean)
      .join(", ");

    const artSet = COMPANION_ART_SETS[comp.id];
    const galleryImages: LoreGalleryPlate[] | undefined =
      artSet && artSet.length > 0
        ? artSet.map((url, idx) => ({
            label: getCompanionLookLabel(idx, artSet.length),
            imageUrl: url,
            caption: `${comp.name} · ${getCompanionLookLabel(idx, artSet.length)}`,
          }))
        : comp.portraitUrl
        ? [{ label: "Portrait", imageUrl: comp.portraitUrl, caption: comp.title }]
        : undefined;

    entries.push({
      id: `comp_${comp.id}`,
      category: "companions",
      subCategory:
        comp.gender === "male"
          ? "Sworn Martial Brothers"
          : comp.staysInDomain
          ? "Realm Sovereign Consorts"
          : "Inner Court Maidens & Concubines",
      title: `${comp.name}${isFav ? " ★ Crowned Favorite" : ""}`,
      subtitle: `${comp.title} · ${comp.formalRank ?? comp.romanceStage}`,
      regionOrOrigin: homeRealm?.name ?? "Cloudpeak & Nine Provinces",
      threatOrTier: `Lv.${comp.level} ${comp.combatRole} · ${
        comp.gender === "male" ? `Brotherhood ${comp.affection}` : `Affection ${comp.affection}`
      }/100`,
      unlocked: true,
      unlockHint: comp.recruited ? "Recruited into Cloudpeak" : "Meet at the Mountain Gate or Home Realm",
      summary: comp.bio,
      loreText: `${comp.backstory ?? comp.bio}${
        comp.gender === "female"
          ? `\n\nInner Court Devotion: Bound exclusively to the Sovereign of Cloudpeak. ${
              comp.spicyQuirk ? `Private Quirk: ${comp.spicyQuirk}` : ""
            }`
          : `\n\nSworn Brother Note: ${comp.spicyQuirk ?? "Loyal vanguard comrade of Cloudpeak Sect."}`
      }`,
      traitsOrSpecs: [
        `Personality: ${(comp.personalityTags ?? [comp.sectRole]).join(" · ")}`,
        ...(comp.favoriteThings?.length ? [`Favorites: ${comp.favoriteThings.join(" · ")}`] : []),
        ...(comp.petPeeves?.length ? [`Dislikes: ${comp.petPeeves.join(" · ")}`] : []),
        ...(likeNames ? [`Inner Court Friends: ${likeNames}`] : []),
        ...(dislikeNames ? [`Rivals: ${dislikeNames}`] : []),
      ],
      spoilsOrEffects: isFav
        ? "Crowned Favorite Consort (+16% Passive Qi · +85 Power · +0.8 Stones/s)"
        : isKnown
        ? `Trust ${comp.trust}/100 · Awe ${comp.awe}/100 · Milestones ${(comp.completedMilestones ?? []).length}/5`
        : "Awaiting deeper acquaintance in the Inner Pavilion",
      imageUrl: comp.portraitUrl,
      galleryImages,
      accentColor: isFav ? "crimson" : comp.gender === "female" ? "amethyst" : "jade",
      companionRef: comp,
    });
  }

  // =========================================================================
  // 4. HERBS, ELIXIRS & RELICS
  // =========================================================================
  for (const [cropKey, crop] of Object.entries(CROPS) as [CropKey, (typeof CROPS)[CropKey]][]) {
    const growSec = Math.round(crop.time / 1000);
    entries.push({
      id: `herb_${cropKey}`,
      category: "alchemy_relics",
      subCategory: "Spirit Herb Flora",
      title: crop.name,
      subtitle: `Spirit Terrace Flora · ${growSec}s Growth Cycle`,
      regionOrOrigin: "Cloudpeak Spirit Herb Terrace",
      threatOrTier: `Seed Cost: ${crop.cost} Stones · Stock: ${state.herbs[cropKey] ?? 0}`,
      unlocked: true,
      unlockHint: "Cultivated on the Herb Terrace",
      summary: crop.desc,
      loreText: `Nurtured in spirit-vein soil on the Cloudpeak Herb Terrace, ${crop.name} (${crop.affinity} Affinity) absorbs morning mountain dew and astral starlight. Essential for Nine-Tripod pill refinement and companion gifts.`,
      traitsOrSpecs: [
        `Growth Duration: ${growSec}s base`,
        `Seed Price: ${crop.cost} Spirit Stones`,
        `Current Harvest Stock: ${state.herbs[cropKey] ?? 0}`,
      ],
      spoilsOrEffects: "Primary reagent for Nine-Tripod Alchemy & Gate Recruitment Gifts",
      imageUrl: getCropIllustration(cropKey),
      accentColor: "jade",
    });
  }

  for (const pill of PILLS) {
    const isUnlocked = discovered.has(`pill:${pill.key}`) || (state.pills[pill.key] ?? 0) > 0;
    const recipeText = Object.entries(pill.recipe)
      .map(([k, amt]) => `${amt} ${CROPS[k as CropKey]?.name ?? k}`)
      .join(" + ");
    entries.push({
      id: `pill_${pill.key}`,
      category: "alchemy_relics",
      subCategory: "Nine-Tripod Elixirs & Incense",
      title: pill.name,
      subtitle: `Immortal Elixir · Alchemy Hall Lv.${pill.minAlchemyLevel}`,
      regionOrOrigin: "Nine-Tripod Alchemy Cauldron",
      threatOrTier: `Recipe: ${recipeText} · Owned: ${state.pills[pill.key] ?? 0}`,
      unlocked: isUnlocked || pill.minAlchemyLevel <= 1,
      unlockHint: `Brew in Alchemy Hall (Lv.${pill.minAlchemyLevel})`,
      summary: pill.desc,
      loreText: `Refined over earth-fire in the Nine-Tripod Cauldron Hall using ${recipeText}, ${pill.name} condenses volatile herb essences into a fragrant, shelf-stable immortal elixir.`,
      traitsOrSpecs: [
        `Reagents: ${recipeText}`,
        `Required Alchemy Hall: Lv.${pill.minAlchemyLevel}`,
      ],
      spoilsOrEffects: pill.desc,
      imageUrl: getPillIllustration(pill.key),
      imageFilter: getPillImageFilter(pill.key),
      accentColor: pill.key === "lotusIncense" ? "amethyst" : "amber",
    });
  }

  for (const res of Object.values(RESOURCES)) {
    const isUnlocked =
      discovered.has(`res:${res.key}`) || (state.resources?.[res.key] ?? 0) > 0 || res.tier <= 1;
    entries.push({
      id: `res_${res.key}`,
      category: "alchemy_relics",
      subCategory: "Nine-Provinces Raw Materials",
      title: res.name,
      subtitle: `Tier ${res.tier} ${res.category} · Stock: ${state.resources?.[res.key] ?? 0}`,
      regionOrOrigin: "Cloudpeak Wilds & Secret Groves",
      threatOrTier: `Tier ${res.tier}`,
      unlocked: isUnlocked,
      unlockHint: "Gather in Wilds or Secret Groves",
      summary: res.desc,
      loreText: `${res.desc} Harvested across the mountain veins and stored in the Cloudpeak Vault for Artifact Forging and Talisman Scribing.`,
      traitsOrSpecs: [`Material Tier: T${res.tier}`, `Vault Stock: ${state.resources?.[res.key] ?? 0}`],
      spoilsOrEffects: "Used in Artifact Forge & Scribe Workshop recipes",
      imageUrl: getResourceIllustration(res.key, res.category),
      accentColor: "amber",
    });
  }

  for (const recipe of FORGE_RECIPES) {
    const isUnlocked = discovered.has(`recipe:${recipe.id}`) || recipe.tier <= 1;
    const bs = recipe.baseStats;
    entries.push({
      id: `forge_${recipe.id}`,
      category: "alchemy_relics",
      subCategory: "Forged Spirit Artifacts",
      title: recipe.name,
      subtitle: `Tier ${recipe.tier} ${recipe.slot.toUpperCase()} · Forge Lv.${recipe.minForgeLevel}`,
      regionOrOrigin: recipe.cityExclusive
        ? `Sold in ${CITIES.find((c) => c.id === recipe.cityExclusive)?.name ?? "Trade City"}`
        : "Cloudpeak Artifact Forge",
      threatOrTier: `Forging Lv.${recipe.reqSkillLevel} · ${recipe.costStones} Stones`,
      unlocked: isUnlocked,
      unlockHint: recipe.cityExclusive
        ? `Purchase blueprint in ${CITIES.find((c) => c.id === recipe.cityExclusive)?.name ?? "City"}`
        : `Forge at Artifact Forge Lv.${recipe.minForgeLevel}`,
      summary: recipe.desc,
      loreText: `${recipe.desc} When quenched in spirit essence on the Cloudpeak anvil, its runes can roll Common, Spirit, Earth, Heaven, or Immortal rarity.`,
      traitsOrSpecs: [
        `Base Power: +${bs.power}`,
        `Passive Qi Bonus: +${bs.qiPerSecBonus} Qi/s`,
        ...(bs.breakBonus ? [`Breakthrough Bonus: +${bs.breakBonus}%`] : []),
      ],
      spoilsOrEffects: `+${bs.power} Base Power · +${bs.qiPerSecBonus} Qi/s (scales with Rarity & Tempering)`,
      imageUrl: getGearIllustration(recipe.slot),
      accentColor: "crimson",
    });
  }

  for (const scroll of SCROLL_RECIPES) {
    const isUnlocked =
      discovered.has(`scroll:${scroll.key}`) || (state.scrolls?.[scroll.key] ?? 0) > 0 || scroll.reqSkillLevel <= 1;
    entries.push({
      id: `scroll_${scroll.key}`,
      category: "alchemy_relics",
      subCategory: "Runic Scrolls & Talismans",
      title: scroll.name,
      subtitle: `${scroll.kind.toUpperCase()} Talisman · Workshop Lv.${scroll.minWorkshopLevel}`,
      regionOrOrigin: "Cloudpeak Scribe Workshop",
      threatOrTier: `Scribing Lv.${scroll.reqSkillLevel} · Owned: ${state.scrolls?.[scroll.key] ?? 0}`,
      unlocked: isUnlocked,
      unlockHint: `Scribe at Scribe Workshop Lv.${scroll.minWorkshopLevel}`,
      summary: scroll.desc,
      loreText: `Inscribed with vermilion beast-blood ink on spirit-cedar paper, ${scroll.name} releases its sealed Dao law the instant Qi is channeled into its crest.`,
      traitsOrSpecs: [`Scroll Type: ${scroll.kind}`, `Cost: ${scroll.costStones} Stones`],
      spoilsOrEffects: scroll.desc,
      imageUrl: getScrollIllustration(scroll.key),
      accentColor: "amethyst",
    });
  }

  // =========================================================================
  // 5. HEAVENLY LAWS & CHRONICLES
  // =========================================================================
  entries.push({
    id: "law_14_realms",
    category: "chronicles",
    subCategory: "Heavenly Cultivation Ladder",
    title: "The Fourteen Immortal Realms",
    subtitle: `Current Realm: ${REALMS[state.realmIndex]?.name ?? "Mortal Body"} (${state.realmIndex + 1}/${REALMS.length})`,
    regionOrOrigin: "Universal Heavenly Dao",
    threatOrTier: `Stage ${state.realmIndex + 1} of ${REALMS.length}`,
    unlocked: true,
    unlockHint: "Innate Heavenly Law",
    summary:
      "From Mortal Body and Qi Condensation through Golden Core, Nascent Soul, Dao Integration, Tribulation Transcendence, Mahayana, and True Immortal.",
    loreText:
      "Every cultivator begins with mortal meridians clogged by worldly dust. By drawing ambient Qi into the dantian and surviving the Heavenly Lightning Tribulations at each bottleneck, a Sovereign sheds mortality step by step:\n\n" +
      REALMS.map(
        (r, i) =>
          `${i + 1}. ${r.name} (${r.titlePrefix}) — Max Qi ${r.maxQi.toLocaleString()}${
            i <= state.realmIndex ? " [ATTAINED]" : ""
          }`
      ).join("\n"),
    traitsOrSpecs: [
      `Attained Realms: ${state.realmIndex + 1} / ${REALMS.length}`,
      `Acupoints Opened: ${state.cultivation?.acupoints.length ?? 0} / 60`,
      `Samsara Cycles Completed: ${state.samsaraCount}`,
    ],
    spoilsOrEffects: "Each realm breakthrough multiplies base Qi flow, unlocks higher tiers, and deepens longevity.",
    imageUrl: SCENE_BACKDROPS.abode,
    accentColor: "jade",
  });

  for (const tech of TECHNIQUES) {
    const unlocked =
      state.realmIndex >= tech.unlockRealm &&
      (!tech.cityExclusive || (state.unlockedTechniques ?? []).includes(tech.id));
    const techArt =
      tech.element === "Wood"
        ? ITEM_ART.lotus
        : tech.element === "Fire"
        ? ITEM_ART.demonPill
        : tech.element === "Metal"
        ? ITEM_ART.weapon
        : tech.element === "Water"
        ? SCENE_BACKDROPS.garden
        : ITEM_ART.talisman;
    entries.push({
      id: `tech_${tech.id}`,
      category: "chronicles",
      subCategory: "Sacred Cultivation Manuals",
      title: tech.name,
      subtitle: `${tech.element ?? "Earth"} Element · ${tech.path.toUpperCase()} Path`,
      regionOrOrigin: tech.cityExclusive
        ? `Preserved in ${CITIES.find((c) => c.id === tech.cityExclusive)?.name ?? "City Hall"}`
        : "Cloudpeak Archive Pavilion",
      threatOrTier: `${tech.qiPerSecMult}x Idle Qi · +${tech.powerBonus} Power`,
      unlocked,
      unlockHint: `Requires ${REALMS[tech.unlockRealm]?.name ?? "higher realm"} & Archive Lv.${tech.unlockTowerLevel}`,
      summary: tech.desc,
      loreText: `${tech.desc} Practicing this breathing cadence attunes your dantian to the ${
        tech.element ?? "Earth"
      } element, permanently increasing mastery as you meditate.`,
      traitsOrSpecs: [
        `Element: ${tech.element ?? "Earth"}`,
        `Idle Qi Multiplier: ${tech.qiPerSecMult}x`,
        `Meditate Tap Multiplier: ${tech.tapMult}x`,
        `Combat Power Bonus: +${tech.powerBonus}`,
      ],
      spoilsOrEffects: `+${tech.powerBonus} Power · +${tech.breakBonus}% Breakthrough Chance`,
      imageUrl: techArt,
      accentColor: "amber",
    });
  }

  for (const [flagKey, meta] of Object.entries(STORY_FLAG_META)) {
    const recorded = state.storyFlags.includes(flagKey);
    entries.push({
      id: `flag_${flagKey}`,
      category: "chronicles",
      subCategory: "Recorded World Canon & Decrees",
      title: getFlagDisplayName(flagKey),
      subtitle: recorded ? "Inscribed in Your World Canon" : "Unwritten Fate Branch",
      regionOrOrigin: "Chronicles of the Fated Dao",
      threatOrTier: recorded ? "CANON RECORDED" : "UNWRITTEN",
      unlocked: recorded,
      unlockHint: "Make pivotal choices in Sect Encounters, Conquests, or Companion Chambers",
      summary: meta.desc,
      loreText: recorded
        ? `${meta.desc}\n\nThis decree has been permanently inscribed into your timeline. Companions across the Inner Pavilion and rulers throughout the Nine Provinces remember this deed when speaking with you.`
        : `A fated juncture not yet inscribed in this cycle: "${meta.desc}"`,
      traitsOrSpecs: [
        recorded ? "Active in Companion & World Dialogue" : "Locked Fate Branch",
      ],
      spoilsOrEffects: "Unlocks bespoke story reactivity and inner-court dialogue branches",
      imageUrl: SCENE_BACKDROPS.pavilion,
      accentColor: recorded ? "amethyst" : "amber",
    });
  }

  // =========================================================================
  // 6. PAVILION ILLUSTRATION GALLERY (All Portraits, CGs, Vistas & Items)
  // =========================================================================
  for (const comp of state.companions) {
    const artSet = COMPANION_ART_SETS[comp.id];
    const poses = artSet && artSet.length > 0 ? artSet : [comp.portraitUrl];
    const galleryImages: LoreGalleryPlate[] = poses.map((url, idx) => ({
      label: getCompanionLookLabel(idx, poses.length),
      imageUrl: url,
      caption: `${comp.name} · ${comp.title} (${getCompanionLookLabel(idx, poses.length)})`,
    }));

    entries.push({
      id: `art_comp_${comp.id}`,
      category: "art_gallery",
      subCategory: "Companion Portraits & Attire",
      title: comp.name,
      subtitle: `${comp.title} · ${poses.length} Illustration${poses.length > 1 ? "s" : ""}`,
      regionOrOrigin: comp.staysInDomain ? "Realm Sovereign" : "Inner Pavilion",
      threatOrTier: `${poses.length} Look${poses.length > 1 ? "s" : ""} · ${comp.romanceStage}`,
      unlocked: true,
      unlockHint: "Cataloged in the Archive Pavilion",
      summary: comp.bio,
      loreText: comp.backstory ?? comp.bio,
      traitsOrSpecs: poses.map(
        (_, idx) => `Plate ${idx + 1}: ${getCompanionLookLabel(idx, poses.length)}`
      ),
      spoilsOrEffects: `${poses.length} curated character plate${poses.length > 1 ? "s" : ""}`,
      imageUrl: comp.portraitUrl,
      galleryImages,
      accentColor: comp.gender === "female" ? "amethyst" : "jade",
      companionRef: comp,
    });
  }

  for (const cg of MILESTONE_CG_GALLERY) {
    entries.push({
      id: `art_${cg.id}`,
      category: "art_gallery",
      subCategory: "Milestone Event Scenes",
      title: cg.title,
      subtitle: cg.subtitle,
      regionOrOrigin: "Inner Court & Brotherhood Chronicles",
      threatOrTier: "16:9 Event CG Plate",
      unlocked: true,
      unlockHint: "Unlocked in Archive Pavilion",
      summary: `${cg.subtitle} — full-scene milestone painting from your companionship journey.`,
      loreText: `${cg.title} (${cg.subtitle}). Rendered in classic gufeng ink-and-silk color for pivotal heart milestones.`,
      traitsOrSpecs: [cg.subtitle],
      spoilsOrEffects: "Milestone Event CG Illustration",
      imageUrl: cg.imageUrl,
      galleryImages: [{ label: cg.title, imageUrl: cg.imageUrl, caption: cg.subtitle }],
      accentColor: "crimson",
    });
  }

  for (const scene of SCENE_BACKDROP_GALLERY) {
    entries.push({
      id: `art_${scene.id}`,
      category: "art_gallery",
      subCategory: "Sect & Nine Provinces Vistas",
      title: scene.title,
      subtitle: scene.subtitle,
      regionOrOrigin: "Cloudpeak Sanctuary & Frontier",
      threatOrTier: "Atmospheric Backdrop",
      unlocked: true,
      unlockHint: "Unlocked in Archive Pavilion",
      summary: `${scene.subtitle} — environmental backdrop displayed during cultivation, sect life, and dialogues.`,
      loreText: `${scene.title} captures ${scene.subtitle.toLowerCase()} across shifting mists and lantern light.`,
      traitsOrSpecs: [scene.subtitle],
      spoilsOrEffects: "Environmental Scenic Illustration",
      imageUrl: scene.imageUrl,
      galleryImages: [{ label: scene.title, imageUrl: scene.imageUrl, caption: scene.subtitle }],
      accentColor: "jade",
    });
  }

  for (const itemPlate of ITEM_GALLERY_PLATES) {
    entries.push({
      id: itemPlate.id,
      category: "art_gallery",
      subCategory: "Items, Alchemy & Relics",
      title: itemPlate.title,
      subtitle: itemPlate.subtitle,
      regionOrOrigin: "Treasury & Workshop Specimen",
      threatOrTier: "Cataloged Item Plate",
      unlocked: true,
      unlockHint: "Unlocked in Archive Pavilion",
      summary: `${itemPlate.subtitle} — illustrated specimen from Cloudpeak's herb terraces, cauldrons, and anvils.`,
      loreText: `${itemPlate.title} (${itemPlate.subtitle}). Documented in the Archive Pavilion's material ledger.`,
      traitsOrSpecs: [itemPlate.subtitle],
      spoilsOrEffects: "Illustrated Material & Artifact Plate",
      imageUrl: itemPlate.imageUrl,
      galleryImages: [{ label: itemPlate.title, imageUrl: itemPlate.imageUrl, caption: itemPlate.subtitle }],
      accentColor: "amber",
    });
  }

  for (const bldgPlate of BUILDING_GALLERY_PLATES) {
    entries.push({
      id: bldgPlate.id,
      category: "art_gallery",
      subCategory: "Sect Architecture & Restoration",
      title: bldgPlate.title,
      subtitle: bldgPlate.subtitle,
      regionOrOrigin: "Ancient Cloudpeak Mountain",
      threatOrTier: "Architectural Plate",
      unlocked: true,
      unlockHint: "Cataloged in the Archive Pavilion",
      summary: `${bldgPlate.subtitle} — architectural plate recording Cloudpeak Sect's ruins, restorations, and imperial sanctums.`,
      loreText: `${bldgPlate.title} (${bldgPlate.subtitle}). Architectural study preserved inside the Archive Pavilion.`,
      traitsOrSpecs: [bldgPlate.subtitle],
      spoilsOrEffects: "Sect Architecture Progression Plate",
      imageUrl: bldgPlate.imageUrl,
      galleryImages: [{ label: bldgPlate.title, imageUrl: bldgPlate.imageUrl, caption: bldgPlate.subtitle }],
      accentColor: "jade",
    });
  }

  return entries;
}

