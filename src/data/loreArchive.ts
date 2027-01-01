import { undertakingOf } from "./undertakings";
import { hasMetCompanion as metById } from "./companions/costars";
import { playKeys, THEN_FACE } from "../game/realmHall";
import { CONCORD_SCENES } from "./concord";
import { coupleEarned, couplePaintings, couples } from "../game/couples";
import { artFor, artUrls, rawArt } from "./artRegistry";
import { FIRST_HEARTHS } from "./firstHearths";
import { realmHallOf } from "./realmHalls";
import { realmNightsOf } from "./realmNights";
import { unwrittenNightOf } from "./unwrittenNights";
import { BOOK_PLATES, CHRONICLE_PLATES, bookPlateId, chroniclePlateId } from "./bookArt";
import { WALK_TIDBITS } from "./walkTidbits";
import { WALK_ROUTES } from "./walkRoutes";
import { regionMastery, regionNotes } from "../game/gatheringLore";
import { NOTE_THRESHOLDS } from "./gatheringLore";
import { REGION_GATHERING } from "./skills/secondSpots";
import { groveCreatureArt } from "./groveCreatures";
import { installNameVariables } from "../game/playerName";
import { artKey } from "../game/artSeen";
import { UNWRITTEN } from "./unwritten";
import { seasonWriting } from "./seasons";
import { ZONES } from "./martial/zones";
import type { ResourceKey } from "../types/game";
import { bestiaryTier, monsterStats, zoneCreatures } from "../game/martialEngine";
import { DOMAIN_COURTS, DOMAIN_STAGE_LABEL, courtProgress, domainStage, getDomainCourt } from "./domains";
import { DREAMS } from "./dreams";
import { COMPANION_TALKS, JOINT_SCENES, getCompanionPack } from "./companions";
import { MAIDEN_QUESTLINES } from "./skillsAndQuests";
import { MAIN_STORY_CHAPTERS } from "./mainStory";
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
  COMPANION_LINGERIE,
  LINGERIE_POSE_INDEX,
  hasLingeriePose,
  lingeriePortraits,
  openLooks,
  outfitLooks,
  boudoirPortraits,
  nightPaintings,
  walkIntimatePaintings,
  lingerieUnlocked,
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
import { CULTIVATION_TUNING } from "./cultivation/tuning";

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
  /** The spoils as items, each drawn as a link to its sheet (the plain line stays for search); `spoilsLead` goes first. */
  spoilsItems?: { kind: "resource"; key: string; name: string; note?: string }[];
  spoilsLead?: string;
  imageUrl?: string;
  imageFilter?: string;
  /** A cut-out (a creature, an item): shown whole on a soft glow, never cropped to fill a wide box. */
  cutout?: boolean;
  galleryImages?: LoreGalleryPlate[];
  /** Art gallery: how many plates this entry can hold in all (seen or not). */
  galleryTotal?: number;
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
      "Across the mist-choked ridges of the Nine Provinces, ancient spirit veins breed territorial beasts, and Heaven breeds heroes. Recording their Qi signatures, weaknesses and spoils in the Cloudpeak Bestiary sharpens your vanguard's strikes, whichever kind you are hunting.",
  },
  {
    id: "world",
    label: "Nine Provinces & Sects",
    shortLabel: "World & Sects",
    subtitle: "Cloudpeak, Factions, Cities & Ten Domains",
    bannerUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    loreIntro:
      "Ten thousand years after Cloudpeak burned, the Nine Provinces lie beneath the floating Upper Realm, divided among orthodox sects, demonic powers, merchant cities and the domains of ten sovereigns. Every era, Heaven writes its story over them. This era, Cloudpeak has risen again on its ridge, and the story has begun to go wrong.",
  },
  {
    id: "companions",
    label: "Inner Court & Bloodlines",
    shortLabel: "Companions",
    subtitle: "Companions, Domain Sovereigns & Sworn Brothers",
    bannerUrl: "/src/assets/images/pavilion_lantern_hall_1794843101470.webp",
    loreIntro:
      "Many of them were written into someone else's story: a hero's first love, a hero's patroness, a hero's tragic sister, the villain's assassin. They found their way to Cloudpeak instead. Here lie the dossiers, bloodlines, quirks and sworn fellowships of all forty-one.",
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
      "The laws of cultivation, the Heavenly Script that bends them, and the choices you have already written into this era. Every realm you climb is a page Heaven did not intend you to turn.",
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
    habitat: "Veiled Claw Den · Lower Cloudpeak Mist-Veins",
    ecology:
      "Born where moonlit spirit-fog pools around century-old iron-bamboo roots, the Ironclaw Mist Fox weaves mirrored illusions to disorient trespassers before raking their meridians with metallic claws.",
    weakness: "Metal & Fire Techniques · Crisp Bell-Sound Dispersion",
    combatTraits: [
      "Mirage Double-Strike (evades sluggish openings)",
      "Iron-Tipped Tail Sweep",
      "Condenses pure Beast Cores inside its sternum",
    ],
  },
  grove_cold_cavern: {
    habitat: "Hoarstone Delve · Three Hundred Fathoms Below Cloudpeak",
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
    imageUrl: artFor("creatures", "bamboo_hollows_silver_kit") ?? SCENE_BACKDROPS.garden,
    cutout: true,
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
      "A towering white stag whose antlers crystallise ambient Wood Qi into translucent green jade.",
    loreText:
      "Hunted only with restraint by Cloudpeak's outer stewards. Every autumn, Jade-Antlered Stags shed their crystallised horn-tips near spirit cedar groves, providing prime reagent powder for talisman ink and bow-string reinforcement.",
    traitsOrSpecs: ["Wood-Qi Aura", "Bounding Mist Leap", "Sheds Jade Antler Velvet"],
    spoilsOrEffects: "Beast Hides · Spirit Ink · Beast Cores",
    imageUrl: artFor("creatures", "misty_thickets_jade_stag") ?? ITEM_ART.timber,
    cutout: true,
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
    imageUrl: artFor("creatures", "lotus_marshes_blood_crow") ?? ITEM_ART.monster,
    cutout: true,
    accentColor: "crimson",
  },
];

/** Each grove beast's painting (data/groveCreatures.ts), the same one the grove list and the fight show. */
const groveArt = (id: string): string => groveCreatureArt(id) || GROVE_ART_MAP[id] || ITEM_ART.monster;

const GROVE_ART_MAP: Record<string, string> = {
  grove_mist_den: SCENE_BACKDROPS.dragon,
  grove_cold_cavern: ITEM_ART.ore,
  grove_wyrm_trench: ITEM_ART.monster,
  grove_immortal_ruins: ITEM_ART.arcane,
};

/**
 * A companion's portraits for the galleries: her everyday poses, and her lingerie portraits (pose 4
 * and COMPANION_LINGERIE) only once her first night has happened (Session 7).
 */
function galleryPoses(comp: GameState["companions"][number]): { url: string; label: string }[] {
  const ladder = COMPANION_ART_SETS[comp.id] ?? [];
  const everyday = ladder
    .map((url, i) => ({ url, label: getCompanionLookLabel(i, ladder.length, comp.gender), i }))
    // (A portrait standing in for a retired pose is listed once.)
    .filter((p) => (!hasLingeriePose(comp) || p.i !== LINGERIE_POSE_INDEX) && ladder.indexOf(p.url) === p.i)
    .map(({ url, label }) => ({ url, label }));
  const looks = openLooks(comp);
  return [...everyday, ...looks, ...intimatePoses(comp)];
}

/** Her lingerie, boudoir portraits and night paintings (after her first night); the Gallery keeps them as their own kind. */
function intimatePoses(comp: GameState["companions"][number]): { url: string; label: string }[] {
  if (!lingerieUnlocked(comp)) return [];
  const boudoir = boudoirPortraits(comp);
  const silk = lingeriePortraits(comp).filter((url) => !boudoir.some((b) => b.url === url));
  return [
    ...silk.map((url, n) => ({ url, label: silk.length > 1 ? `Candlelit Silk ${["I", "II", "III", "IV"][n] ?? n + 1}` : "Candlelit Silk" })),
    ...boudoir,
    ...nightPaintings(comp),
  ];
}

const WEDDING_STAGES = [
  ["proposal", "The proposal"],
  ["wedding", "The wedding"],
  ["night", "The wedding night"],
  ["morning", "The morning after"],
] as const;

/** Her four wedding paintings that exist (a realm sovereign's proposal is her pact). */
export function weddingPlates(id: string): { url: string; label: string }[] {
  const sovereign = DOMAIN_COURTS.some((d) => d.companionId === id);
  return WEDDING_STAGES.map(([stage, label]) => ({
    url: artFor("weddings", `${id}_${stage}`) ?? "",
    label: stage === "proposal" && sovereign ? "The pact" : label,
  })).filter((p) => p.url);
}

/** Her dream's paintings that exist: the telling, the five chapters, the day it comes true. */
export function dreamPlates(id: string): { url: string; label: string }[] {
  const d = DREAMS[id];
  if (!d) return [];
  return [
    { url: artFor("dreams", `${id}_told`) ?? "", label: "She tells you" },
    ...d.steps.map((st, i) => ({ url: artFor("dreams", `${id}_ch${i + 1}`) ?? "", label: st.title })),
    { url: artFor("dreams", id) ?? "", label: d.celebration.title },
  ].filter((p) => p.url);
}

/** A gallery plate; `done` marks one whose scene has already played (seen before the gallery recorded it). */
export type StoryPlate = { url: string; label: string; done?: boolean };

const TALK_NUMBERS = Array.from({ length: 10 }, (_, i) => String(i + 1).padStart(2, "0"));

/** Every talk painting she has (art/gemini/talks/<talk id>): named after the talk, in the order you heard them,
 *  the rest in story order (her ten talks, then her ten days). */
export function talkPlates(id: string, heard: string[] = []): StoryPlate[] {
  const titles = new Map((COMPANION_TALKS[id] ?? []).map((t) => [t.id, t.title]));
  const ids = [...TALK_NUMBERS.map((n) => `${id}_t${n}`), ...TALK_NUMBERS.map((n) => `${id}_life${n}`)];
  const order = (tid: string) => (heard.includes(tid) ? heard.indexOf(tid) : heard.length + ids.indexOf(tid));
  return ids
    .map((tid) => ({ tid, url: artFor("talks", tid) ?? "", label: titles.get(tid) ?? (tid.includes("_life") ? `A day ${Number(tid.slice(-2))}` : `Talk ${Number(tid.slice(-2))}`), done: heard.includes(tid) }))
    .filter((p) => p.url)
    .sort((a, b) => order(a.tid) - order(b.tid))
    .map(({ url, label, done }) => ({ url, label, done }));
}

/** Her tale's chapter paintings that exist (art/gemini/tale/<id>_1…4), then a sovereign's court tale (<id>_court1…3). */
export function talePlates(id: string, titles: string[] = [], chaptersDone = 0, courtDone = 0): StoryPlate[] {
  const court = MAIDEN_QUESTLINES.find((q) => q.companionId === id);
  return [
    ...[1, 2, 3, 4].map((n) => ({ url: artFor("tale", `${id}_${n}`) ?? "", label: titles[n - 1] ?? `Chapter ${n}`, done: chaptersDone >= n })),
    ...[1, 2, 3].map((n) => ({
      url: artFor("tale", `${id}_court${n}`) ?? "",
      label: court?.steps[n - 1]?.title.replace(/^[IVXL]+\.\s*/, "") ?? `Court ${n}`,
      done: courtDone >= n,
    })),
  ].filter((p) => p.url);
}

/** Her five bond scenes (art/gemini/milestones/<id>_m1…m5), in order, named after the scene. */
export function bondPlates(id: string, done: string[] = []): StoryPlate[] {
  return (getCompanionPack(id)?.milestones ?? [])
    .map((m) => ({ url: artFor("milestones", m.id) ?? "", label: m.title, done: done.includes(m.id) }))
    .filter((p) => p.url);
}

/** The paintings made for her book alone (art/gemini/books/<id>_<n>), in reading order; collected as you read past them. */
export function bookPlates(id: string): StoryPlate[] {
  return (BOOK_PLATES[id] ?? [])
    .map((p) => ({ url: artFor("books", bookPlateId(id, p.n)) ?? "", label: p.title }))
    .filter((p) => p.url);
}

/** The Chronicle's own paintings (art/gemini/books/chronicle_<id>), in reading order. */
export function chroniclePlates(): StoryPlate[] {
  return CHRONICLE_PLATES.map((p) => ({ url: artFor("books", chroniclePlateId(p)) ?? "", label: p.title })).filter((p) => p.url);
}

/** Their paintings from the Spirit Walk: their road stories, the two of you on the road, and what you made together, and (after her first night) the Walk's intimate moments. */
export function walkPlates(comp: GameState["companions"][number]): StoryPlate[] {
  return [
    ...(WALK_TIDBITS[comp.id] ?? []).map((t) => ({ url: artFor("walkstories", t.id) ?? "", label: t.title })),
    { url: artFor("together", comp.id) ?? "", label: "On the road together" },
    { url: artFor("undertakings", comp.id) ?? "", label: undertakingOf(comp.id)?.title ?? "" },
    ...(lingerieUnlocked(comp) ? walkIntimatePaintings(comp) : []),
  ].filter((p) => p.url);
}

/** Her portraits of her realm (realm maidens), found in her hall (game/realmHall.ts hallPortraits). */
export function realmPortraitPlates(comp: GameState["companions"][number]): StoryPlate[] {
  const hall = realmHallOf(comp.id);
  if (!hall) return [];
  return [
    ...hall.places.map((pl) => ({ key: pl.id, label: pl.name })),
    { key: "regalia", label: hall.regalia.setName },
    { key: "secret", label: "Unguarded" },
    ...playKeys(comp.id).map((key) => ({ key, label: "At play" })),
  ]
    .map((x) => ({ url: artFor("realmportraits", `${comp.id}_${x.key}`) ?? "", label: x.label }))
    .filter((p) => p.url);
}

/** Her nights in her realm (realm maidens): two paintings a night, kept once seen in her chambers. */
export function realmNightPlates(comp: GameState["companions"][number]): StoryPlate[] {
  return [
    ...realmNightsOf(comp.id).flatMap((n) => [
      ...(["front", "back"] as const).map((side) => ({ url: artFor("realmnights", `${comp.id}_${n.set}_${side}`) ?? "", label: n.title })),
      // An earlier painting of the same night, kept for its dawn.
      { url: artFor("realmnights", `${n.id}_dawn`) ?? "", label: `${n.title} · Dawn` },
    ]),
    // Her face from before the grey, in the slots she wears it in (game/realmHall.ts THEN_FACE).
    ...Object.values(THEN_FACE[comp.id] ?? {})
      .filter((to) => !to.startsWith("realmnights/"))
      .map((to) => ({ url: artFor(to.split("/")[0], to.split("/")[1]) ?? "", label: "As she was" })),
  ].filter((p) => p.url);
}

/** A road's paintings: its two waypoints and its steles. */
function roadPlates(route: (typeof WALK_ROUTES)[number]): StoryPlate[] {
  return [
    ...route.waypoints.map((w, i) => ({ url: artFor("roads", `${route.zoneId}_${i + 1}`) ?? "", label: w.name })),
    ...route.steles.map((st, i) => ({ url: artFor("steles", `${route.zoneId}_${i}`) ?? "", label: st.title })),
  ].filter((p) => p.url);
}

/** Story paintings outside the companions: the chapters of the tale and the regions' gathering moments. */
function storyPlates(): { id: string; url: string; title: string; subtitle: string }[] {
  return [
    ...MAIN_STORY_CHAPTERS.map((c) => ({ id: `art_chapter_${c.id}`, url: artFor("chapters", c.id) ?? "", title: c.title, subtitle: "A chapter of the tale" })),
    ...MAIN_STORY_CHAPTERS.flatMap((c) =>
      c.beats.map((b) => ({ id: `art_story_${b.id}`, url: artFor("story", b.id) ?? "", title: b.title, subtitle: c.title.replace(/^Chapter [IVXLC]+ · /, "") })),
    ),
    ...ZONES.map((z) => ({ id: `art_moment_${z.id}`, url: artFor("moments", z.id) ?? "", title: z.name, subtitle: "A rare gathering moment" })),
    ...(["winter", "spring", "summer", "autumn"] as const).map((s) => ({ id: `art_season_${s}`, url: artFor("seasons", s) ?? "", title: `The Abode in ${s}`, subtitle: "The seasons" })),
  ].filter((p) => p.url);
}

/** Every picture the gallery can hold (artSeen records only these). */
export function galleryUniverse(): string[] {
  const women = Object.keys(COMPANION_ART_SETS);
  return [
    ...women.flatMap((id) => [...weddingPlates(id), ...dreamPlates(id)].map((p) => p.url)),
    // Every companion's talks, tales, bond scenes and shared nights (men's too).
    ...artUrls(["talks", "tale", "milestones", "joint"]),
    ...Object.keys(DREAMS).flatMap((id) => dreamPlates(id).map((p) => p.url)),
    ...DOMAIN_COURTS.flatMap((d) => weddingPlates(d.companionId).map((p) => p.url)),
    ...storyPlates().map((p) => p.url),
    // The books' own paintings.
    ...Object.keys(BOOK_PLATES).flatMap((id) => bookPlates(id).map((p) => p.url)),
    ...chroniclePlates().map((p) => p.url),
    ...Object.values(COMPANION_ART_SETS).flat(),
    ...Object.values(COMPANION_LINGERIE).flat(),
    ...artUrls(["looks", "boudoir", "nights", "lantern"]),
    // The Walk's own paintings (kept once tapped, ArtReveal).
    ...artUrls(["walkintimate", "walkstories", "together", "undertakings", "ties", "roads", "steles"]),
    // Her portraits found in her realm (kept once tapped in her chambers).
    ...artUrls(["realmportraits", "realmnights"]),
    // The Unwritten: their open break with the Script, and the thread turned violet.
    ...artUrls(["unwritten", "unwrittennights"]),
    // The Concord of Thrones: the realm maidens' scenes together.
    ...artUrls(["concord"]),
    // Two companions together: a pair's oil painting (game/couples.ts).
    ...artUrls(["couples"]),
    ...MILESTONE_CG_GALLERY.map((p) => p.imageUrl),
    ...SCENE_BACKDROP_GALLERY.map((p) => p.imageUrl),
    ...ITEM_GALLERY_PLATES.map((p) => p.imageUrl),
    ...BUILDING_GALLERY_PLATES.map((p) => p.imageUrl),
  ].filter((u): u is string => typeof u === "string" && u.length > 0);
}

/**
 * Someone you've actually met: joined, spoken with, or begun their gate questline. The Archive and the
 * Gallery only record people you know (no spoilers for the cast still to come).
 */
export function hasMetCompanion(state: GameState, comp: Companion): boolean {
  // Same rule as the rest of the game (joined, spoken with, or arrived at your gate), plus a begun
  // gate questline.
  return metById(state, comp.id) || (state.recruitProgress?.[comp.id] ?? 0) > 0;
}

export function buildLoreArchiveEntries(state: GameState): LoreArchiveEntry[] {
  // Each painting under its own name, whichever face Chi Yue wears now (artRegistry rawArt).
  return rawArt(() => buildEntries(state));
}

function buildEntries(state: GameState): LoreArchiveEntry[] {
  // The gallery fills up (Session 7): a plate shows once its picture has been shown in the game.
  const seenArt = new Set((state.seenArt ?? []).map(artKey));
  const seenPlate = (url: string | undefined) => Boolean(url && seenArt.has(artKey(url)));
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
      threatOrTier: `Combat Lv.${grove.recommendedPower} · Gate Lv.${grove.minGateLevel}`,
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
      spoilsLead: `+${grove.rewardStones} Spirit Stones`,
      spoilsItems: grove.drops.map((d) => ({
        kind: "resource" as const,
        key: d.key,
        name: RESOURCES[d.key]?.name ?? d.key,
        note: `${d.min}-${d.max} (${Math.round(d.chance * 100)}%)`,
      })),
      imageUrl: groveArt(grove.id),
      cutout: true,
      galleryImages: [
        {
          label: grove.enemyName,
          imageUrl: groveArt(grove.id),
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

  // Phase 9: every creature of the hunting grounds; lore opens with your kills (1 / 100 / 1000).
  const martialKills = state.martial?.kills ?? {};
  ZONES.forEach((zone, zi) => {
    zoneCreatures(zone).forEach((mon) => {
      const kills = martialKills[mon.id] ?? 0;
      const tier = bestiaryTier(kills);
      const st = monsterStats(zi, mon.rank);
      const role = mon.rank === 10 ? "Guardian" : mon.rank === 9 ? "Elite" : `Rank ${mon.rank}`;
      entries.push({
        id: `mon_${mon.id}`,
        category: "bestiary",
        subCategory: `Hunting grounds · ${zone.name}`,
        title: mon.name,
        subtitle: `${mon.title} · ${role} · Lv.${st.level}`,
        regionOrOrigin: zone.name,
        threatOrTier: mon.rank === 10 ? "Duel" : `HP ${st.hp.toLocaleString()} · ATK ${st.atk.toLocaleString()}`,
        unlocked: kills > 0,
        unlockHint: `Slay it on the hunting grounds of ${zone.name}`,
        summary: mon.lore[0],
        loreText: [
          ...mon.lore.slice(0, Math.max(1, tier)),
          ...(tier < 3 ? [`(Slay ${[1, 100, 1000][tier].toLocaleString()} to learn more · ${kills.toLocaleString()} slain)`] : []),
        ].join("\n\n"),
        traitsOrSpecs: [
          `Kind: ${mon.kind}`,
          ...(mon.weak ? [`Weak to ${mon.weak === "flyingsword" ? "Flying Sword" : mon.weak === "spellcraft" ? "Spellcraft" : "Blade Arts"}`] : []),
          ...(mon.resist ? [`Resists ${mon.resist === "flyingsword" ? "Flying Sword" : mon.resist === "spellcraft" ? "Spellcraft" : "Blade Arts"}`] : []),
          `${kills.toLocaleString()} slain`,
        ],
        spoilsOrEffects: mon.drops
          .map((d) => (d.key === "stones" ? "Spirit Stones" : RESOURCES[d.key as ResourceKey]?.name ?? d.key))
          .join(" · "),
        spoilsLead: mon.drops.some((d) => d.key === "stones") ? "Spirit Stones" : undefined,
        spoilsItems: mon.drops
          .filter((d) => d.key !== "stones" && RESOURCES[d.key as ResourceKey])
          .map((d) => ({ kind: "resource" as const, key: d.key, name: RESOURCES[d.key as ResourceKey]!.name })),
        imageUrl: (kills > 0 && artFor("creatures", mon.id)) || ITEM_ART.monster,
        cutout: true,
        accentColor: mon.rank >= 9 ? "crimson" : "amber",
      });
    });
  });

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
      threatOrTier: `Combat Lv.${target.recommendedPower} · ${
        status ? `Status: ${status.toUpperCase()}` : "Unconquered"
      }`,
      unlocked: conquered || (state.buildings.grand_gate ?? 0) >= target.minGateLevel,
      unlockHint: `March upon ${target.name} (Combat Lv.${target.recommendedPower})`,
      summary: target.desc,
      loreText: `${target.enemyName} (${target.enemyTitle}) holds martial dominance over ${target.name}, contesting the authority of ${
        rulerComp?.name ?? target.rulerName
      }. ${target.miniStory}`,
      traitsOrSpecs: [
        `Domain: ${target.name} (${target.realmTier})`,
        `Contested Sovereign: ${target.rulerName} (${target.rulerArchetype})`,
        `Recommended Combat Level: ${target.recommendedPower}`,
      ],
      spoilsOrEffects: `Victory Spoils: +${target.rewardStones.toLocaleString()} Spirit Stones · Domain Pact: ${target.domainBenefitDesc ?? "Realm Tribute"}`,
      imageUrl: SCENE_BACKDROPS.arena,
      galleryImages: [
        {
          label: `${target.name} Frontier`,
          imageUrl: SCENE_BACKDROPS.dragon,
          caption: `${target.enemyName} · Combat Lv.${target.recommendedPower}`,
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
    title: "Cloudpeak Sect",
    subtitle: "The Ruined Sect, Rising Again",
    regionOrOrigin: "Cloudpeak Mountain Range · Above Qingyun Border Market",
    threatOrTier: `Sect Style: ${state.sectStyle.toUpperCase()} · Day ${state.day}`,
    unlocked: true,
    unlockHint: "Starting Sanctuary",
    summary:
      "Perched on three converging spirit veins high above Qingyun Border Market, Cloudpeak was the first great sect of its age, then a ruin for ten thousand years, and now yours again.",
    loreText:
      "Ten thousand years ago Sovereign {fullName} founded Cloudpeak on this ridge and became the first cultivator to see the Heavenly Script. When he refused the villain's role it wrote for him, Heaven answered with a Correction: his disciples turned on him, the sect burned, and his name was scraped from every record.\n\nThe ruins slept until a weak mortal woke among them with fragments of memory and Fate Sight. Now the Spirit Vein flows again, the Mystic Herb Terrace and Nine-Tripod Alchemy Hall are lit, the Scripture Tower is filling, and the Crimson-Jade Inner Pavilion is full of people the Script meant for other stories.",
    traitsOrSpecs: [
      "Converging Triple Spirit-Vein Foundation",
      "Direct Mountain Road to Qingyun Border Market",
      "Protected by the Grand Mountain Gate & Scripture Tower Arrays",
    ],
    spoilsOrEffects:
      "Generates passive Spirit Qi, Spirit Stones and herb harvests, and shelters everyone who chose Cloudpeak over their written fate.",
    imageUrl: "/src/assets/images/sect_map_panorama_1794845936313.webp",
    galleryImages: SCENE_BACKDROP_GALLERY.map((plate) => ({
      label: plate.title,
      imageUrl: plate.imageUrl,
      caption: plate.subtitle,
    })),
    accentColor: "jade",
  });

  const realmIdx = state.realmIndex;
  const worldLore: {
    id: string;
    title: string;
    subtitle: string;
    region: string;
    unlockAt: number;
    hint: string;
    summary: string;
    text: string;
    specs: string[];
    img: string;
    accent: LoreArchiveEntry["accentColor"];
  }[] = [
    {
      id: "world_fall_of_cloudpeak",
      title: "The Fall of Cloudpeak",
      subtitle: "Ten Thousand Years Ago",
      region: "Cloudpeak Ridge",
      unlockAt: 0,
      hint: "Known from the start",
      summary: "The night Heaven turned a sect against its founder.",
      text: "No history records it. The steles have their names scraped away, and the graves are blank. But you remember the torches coming up the mountain, carried by your own disciples, and the strange calm on their faces, as if they were reading lines.\n\nThat was the first Correction anyone ever suffered for refusing the Script. Cloudpeak burned for nine days. When it was over, the world forgot there had ever been a Sovereign on the ridge.",
      specs: ["Founder: Sovereign {fullName} (erased)", "Cause: refusal of the villain's role", "Survivors: none on record"],
      img: SCENE_BACKDROPS.village,
      accent: "crimson",
    },
    {
      id: "world_righteous_alliance",
      title: "The Righteous Alliance",
      subtitle: "Orthodox Sects of the Nine Provinces",
      region: "Azure Peak, Bamboo Sanctuary & the Orthodox Sects",
      unlockAt: 0,
      hint: "Known from the start",
      summary: "The orthodox sects that revere Heaven's chosen heroes.",
      text: "Azure Peak, the Bamboo Sanctuary and a hundred lesser sects make up the Righteous Alliance. They are not wicked. They believe, honestly, that the young geniuses Heaven showers with luck are heroes, and that whoever stands against such a hero must be a villain.\n\nThat belief makes them the Script's most useful instrument. Rumour in the Alliance already calls Cloudpeak's master a demon in a gentle young master's robes.",
      specs: ["Stance: reveres the Sons of Destiny", "View of Cloudpeak: suspicious", "Notable: Su Qingxue, Saintess of Azure Peak"],
      img: SCENE_BACKDROPS.arena,
      accent: "jade",
    },
    {
      id: "world_upper_tribunal",
      title: "The Upper Tribunal",
      subtitle: "Rulers of the Upper Realm",
      region: "The Floating Citadel",
      unlockAt: 4,
      hint: "Learn of the powers above the clouds (Foundation Establishment)",
      summary: realmIdx >= 4 ? "The council that judges the Nine Provinces from above the clouds." : "Not yet recorded.",
      text:
        realmIdx >= 9
          ? "The Upper Tribunal rules the floating Citadel of the Upper Realm and passes verdicts on every sect below. It is led by Patriarch Cang, who has lived far longer than any cultivator should, because he made a bargain: he serves the Heavenly Script knowingly, and in exchange the Script keeps him alive.\n\nHis enforcer, Cardinal Yin, arranges the accidents. His grandson, the Saint-Son Jiang Wuya, was raised to be Heaven's final hero. Empress Hua Qing of the Upper Heavens has distrusted all three for three thousand years."
          : realmIdx >= 4
          ? "Word has come down from the Upper Court, carried by people who left it in a hurry: the Tribunal has started asking about Cloudpeak. It rules the floating Citadel above the Nine Provinces and judges the sects below. Its Patriarch, Cang, is very old. Its enforcer, Cardinal Yin, writes beautiful letters.\n\nNo one alive has seen the Tribunal lose."
          : "Above the clouds, someone is watching. You do not yet know who.",
      specs: realmIdx >= 4 ? ["Leader: Patriarch Cang", "Enforcer: Cardinal Yin", "Seat: the Upper Realm Sovereign Citadel"] : ["Unrecorded"],
      img: SCENE_BACKDROPS.dragon,
      accent: "amber",
    },
    {
      id: "world_crimson_eclipse",
      title: "The Crimson Eclipse",
      subtitle: "The Scar beyond the Sky",
      region: "Beyond the Starfall Court",
      unlockAt: 10,
      hint: "Climb beyond the Starfall Court (Mahayana Ascension)",
      summary: realmIdx >= 10 ? "The wound in the sky, and the rebel who made it." : "Not yet recorded.",
      text:
        realmIdx >= 10
          ? "Thirty thousand years ago someone refused the Script so violently that the sky itself tore. The scar never closed. Matriarch Chi Yue has ruled it ever since, and has outlived three Immortal Monarchs while Heaven pretended she did not exist.\n\nNow Heaven has stopped pretending. It is sending back every hero it ever favoured, as Echoes with borrowed faces, to finish the story by force."
          : "Old women in Qingyun say the blood moon is the scar beyond the sky, bleeding through. Nobody knows what scar they mean.",
      specs: realmIdx >= 10 ? ["Ruler: Matriarch Chi Yue", "Age of the scar: 30,000 years", "Threat: Heaven's Echoes"] : ["Unrecorded"],
      img: SCENE_BACKDROPS.dragon,
      accent: "crimson",
    },
  ];
  for (const w of worldLore) {
    entries.push({
      id: w.id,
      category: "world",
      subCategory: "Factions & Histories",
      title: w.title,
      subtitle: w.subtitle,
      regionOrOrigin: w.region,
      threatOrTier: realmIdx >= w.unlockAt ? "Recorded" : "Unrecorded",
      unlocked: realmIdx >= w.unlockAt,
      unlockHint: w.hint,
      summary: w.summary,
      loreText: w.text,
      traitsOrSpecs: w.specs,
      spoilsOrEffects: "World lore",
      imageUrl: w.img,
      accentColor: w.accent,
    });
  }

  const cityBackdrops = [
    SCENE_BACKDROPS.village,
    SCENE_BACKDROPS.pavilion,
    SCENE_BACKDROPS.alchemy,
    SCENE_BACKDROPS.arena,
    SCENE_BACKDROPS.dragon,
  ];
  CITIES.forEach((city, cityIdx) => {
    const unlocked = (state.buildings.grand_gate ?? 0) >= city.minGateLevel;
    const cityImg = cityBackdrops[cityIdx % cityBackdrops.length];
    entries.push({
      id: `world_city_${city.id}`,
      category: "world",
      subCategory: "Trade Cities",
      title: city.name,
      subtitle: city.subtitle,
      regionOrOrigin: "Nine Provinces Caravan Network",
      threatOrTier: `Mountain Gate Lv.${city.minGateLevel} · Travel ${city.travelSec}s`,
      unlocked,
      unlockHint: `Raise the Mountain Gate to Lv.${city.minGateLevel}`,
      summary: city.desc,
      loreText: `${city.desc}\n\nPresided over by merchant master ${city.merchantName} (“${city.merchantGreeting}”), ${city.name} trades regional alchemy stock, forging blueprints, and secret cultivation manuals while local notables (${city.npcs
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

  // Gatherer's notes: each region's three, opened by mastering its gathering spots (game/gatheringLore.ts).
  ZONES.forEach((zone, zi) => {
    const notes = regionNotes(state, zi);
    const open = notes.filter((n) => n.open);
    entries.push({
      id: `world_gatherer_${zone.id}`,
      category: "world",
      subCategory: "Gatherer's Notes",
      title: zone.name,
      subtitle: `Gatherer’s notes · ${open.length}/${notes.length}`,
      regionOrOrigin: REGION_GATHERING[zi]?.lore ?? zone.name,
      threatOrTier: `Region mastery ${regionMastery(state, zi)}`,
      unlocked: open.length > 0,
      unlockHint: `Master the gathering spots of ${zone.name} (mastery ${NOTE_THRESHOLDS[0]})`,
      summary: REGION_GATHERING[zi]?.lore ?? "",
      loreText: open.map((n) => `${n.note.title}. ${n.note.text}`).join("\n\n"),
      traitsOrSpecs: notes.map((n) => (n.open ? n.note.title : `Locked · region mastery ${n.need}`)),
      spoilsOrEffects: "Every spot in the region counts, in every craft.",
      imageUrl: artFor("zones", zone.id) ?? SCENE_BACKDROPS.garden,
      accentColor: "jade",
    });
  });

  for (const realmTarget of REALM_TARGETS) {
    const status = state.realmStatus?.[realmTarget.id];
    const ruler = state.companions.find((c) => c.id === realmTarget.linkedCompanionId);
    const court = getDomainCourt(realmTarget.id);
    const courtP = courtProgress(state, realmTarget.id);
    const courtStage = domainStage(state, realmTarget.id);
    const chronicle = court ? court.news.filter((n) => courtP.newsRead.includes(n.id)) : [];
    entries.push({
      id: `world_realm_${realmTarget.id}`,
      category: "world",
      subCategory: "Ten Sovereign Domains",
      title: realmTarget.name,
      subtitle: status
        ? `Conquered Domain (${status.toUpperCase()})`
        : `${realmTarget.realmTier} · Combat Lv.${realmTarget.recommendedPower}`,
      regionOrOrigin: "Nine Provinces & Upper Heavens",
      threatOrTier: `Garrison: Combat Lv.${realmTarget.recommendedPower}`,
      unlocked: true,
      unlockHint: "Known across the Nine Provinces",
      summary: realmTarget.desc,
      loreText: [
        realmTarget.miniStory,
        court ? `${court.courtName}. ${court.courtDesc}` : "",
        `Whether you Ally with ${
          ruler?.name ?? realmTarget.rulerName
        }, win her trust as a better player than Heaven, or burn the domain for its spoils shapes what flows back to Cloudpeak, and what becomes of the luck its hero leaves behind.`,
        chronicle.length > 0
          ? `Chronicle of the realm, as heard at her court:\n${chronicle.map((n) => `· ${n.title}: ${n.text}`).join("\n")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n"),
      traitsOrSpecs: [
        `Domain Sovereign: ${ruler?.name ?? realmTarget.rulerName}`,
        `Current Allegiance: ${status ? status.toUpperCase() : "Unconquered"}`,
        ...(court
          ? [
              `Her court: ${court.courtName}`,
              `Your bond: ${courtStage ? DOMAIN_STAGE_LABEL[courtStage] : "not yet aligned"}${courtP.wed ? ` · you rule as ${court.playerTitle}` : ""}`,
              `Court visits: ${courtP.visits} · Chronicle ${courtP.newsRead.length}/${court.news.length}`,
            ]
          : []),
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
    if (!hasMetCompanion(state, comp)) continue;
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

    const artSet = galleryPoses(comp).filter((p) => seenPlate(p.url));
    const galleryImages: LoreGalleryPlate[] | undefined =
      artSet.length > 0
        ? artSet.map((p) => ({
            label: p.label,
            imageUrl: p.url,
            caption: `${comp.name} · ${p.label}`,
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
          ? "Domain Sovereigns"
          : "Inner Court Companions",
      title: `${comp.name}${isFav ? " ★ Crowned Favourite" : ""}`,
      subtitle: `${comp.title} · ${comp.formalRank ?? comp.romanceStage}`,
      regionOrOrigin: homeRealm?.name ?? "Cloudpeak & Nine Provinces",
      threatOrTier: `Lv.${comp.level} ${comp.combatRole} · ${
        comp.gender === "male" ? `Brotherhood ${comp.affection}` : `Affection ${comp.affection}`
      }/100`,
      unlocked: true,
      unlockHint: comp.recruited ? "Joined Cloudpeak" : "Meet at the Grand Mountain Gate or in their home domain",
      summary: comp.bio,
      loreText: `${comp.backstory ?? comp.bio}${
        comp.gender === "female"
          ? comp.spicyQuirk
            ? `\n\nPrivate Quirk: ${comp.spicyQuirk}`
            : ""
          : `\n\nSworn Brother Note: ${comp.spicyQuirk ?? "Loyal vanguard comrade of Cloudpeak Sect."}`
      }`,
      traitsOrSpecs: [
        `Personality: ${(comp.personalityTags ?? [comp.sectRole]).join(" · ")}`,
        ...(comp.favoriteThings?.length ? [`Favourites: ${comp.favoriteThings.join(" · ")}`] : []),
        ...(comp.petPeeves?.length ? [`Dislikes: ${comp.petPeeves.join(" · ")}`] : []),
        ...(likeNames ? [`Inner Court Friends: ${likeNames}`] : []),
        ...(dislikeNames ? [`Rivals: ${dislikeNames}`] : []),
      ],
      spoilsOrEffects: isFav
        ? "Crowned Favourite (+16% Passive Qi · +85 Power · +0.8 Stones/s)"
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
  for (const h of FIRST_HEARTHS) {
    entries.push({
      id: `hearth_${h.art}`,
      category: "alchemy_relics",
      subCategory: "The First Hearths",
      title: h.title,
      subtitle: h.subtitle,
      regionOrOrigin: h.stands,
      threatOrTier: "Kept since the rebuilding",
      unlocked: (state.buildings[h.hall] ?? 0) > 0,
      unlockHint: `Raise the ${h.hallName}`,
      summary: h.summary,
      loreText: h.lore,
      traitsOrSpecs: h.marks,
      spoilsOrEffects: "",
      imageUrl: artFor("props/craft", h.art, "mid"),
      cutout: true,
      accentColor: "amber",
    });
  }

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
      cutout: true,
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
      unlockHint: `Learn it at Alchemy Lv.${pill.reqSkillLevel}`,
      summary: pill.desc,
      loreText: `Refined over earth-fire in the Nine-Tripod Cauldron Hall using ${recipeText}, ${pill.name} condenses volatile herb essences into a fragrant, shelf-stable immortal elixir.`,
      traitsOrSpecs: [
        `Reagents: ${recipeText}`,
        `Alchemy skill: Lv.${pill.reqSkillLevel}`,
        `Pill toxicity: ${CULTIVATION_TUNING.pillToxicity[pill.key] ?? 6}`,
      ],
      spoilsOrEffects: pill.desc,
      imageUrl: getPillIllustration(pill.key),
      cutout: true,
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
      cutout: true,
      accentColor: "amber",
    });
  }

  for (const recipe of FORGE_RECIPES.filter((r) => (r.line === undefined || r.legendary) && !r.regaliaOf)) {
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
      cutout: true,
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
      cutout: true,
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
    title: "The Ladder of Realms",
    subtitle: `Current Realm: ${REALMS[state.realmIndex]?.name ?? "Mortal Body"} (${state.realmIndex + 1}/${REALMS.length})`,
    regionOrOrigin: "Universal Heavenly Dao",
    threatOrTier: `Stage ${state.realmIndex + 1} of ${REALMS.length}`,
    unlocked: true,
    unlockHint: "Innate Heavenly Law",
    summary:
      "From Mortal Body and Qi Condensation through Golden Core, Nascent Soul, Void Tribulation, Dao Sovereign and Mahayana Ascension to True Immortal, Eternal Dao Monarch and the four realms past the Script.",
    loreText:
      "Every cultivator begins with mortal meridians clogged by worldly dust. Qi is drawn into the dantian, refined through nine layers per realm, and forced through a bottleneck at each breakthrough. For most cultivators the tribulations and Heart Demons at those bottlenecks are simply the price of climbing. For someone the Script has cast as a villain, they are where Heaven pushes hardest.\n\n" +
      REALMS.map(
        (r, i) =>
          `${i + 1}. ${r.name} (${r.titlePrefix}) · Max Qi ${r.maxQi.toLocaleString()}${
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

  const harvested = Object.keys(state.realmStatus ?? {}).length >= 1;
  const sonsKnown: [number, string][] = [
    [1, "Lin Feng (Azure Mist): the exiled genius. An ancient soul who calls himself Elder Mo sleeps in his ring. His sister Lin Yue is his luck anchor, and the Script means for her to die so that he can awaken in grief."],
    [3, "Chu Tianming (Crimson Lotus Gorge): the charming wanderer, the 'flower-reaper's heir,' trailing peach-blossom luck and red threads."],
    [4, "Fang Yi (Jade Merchant Metropolis): the 'trash young master' whose heavenly eye sees treasure through rust."],
    [4, "Mu Qingyang (Emerald Bamboo Sanctuary): the quiet alchemist who woke holding a heaven-sent cauldron."],
    [5, "Qin Haoran (Frostveil): the wandering swordsman named the Snow Queen's 'destined consort' by the star-readers."],
    [6, "Duan Lie (Ashen Blade Wastes): a slave-pit fighter who remembered a past life as a god of war."],
    [7, "Ye Xuan (Velvet Abyss): a demon-blooded hero raised by Cardinal Yin to overthrow Empress Ye Mo."],
    [8, "Jiang Wuya (Upper Citadel): the Tribunal's Saint-Son, grandson of Patriarch Cang, groomed as Heaven's final hero."],
    [10, "Saintess Xing Lan (Starfall Court): Heaven's Daughter of Destiny, who can read the Script as you can, and hates it."],
  ];
  const sonsLines = sonsKnown.filter(([at]) => realmIdx >= at).map(([, line]) => `• ${line}`);
  const scriptLore: {
    id: string;
    title: string;
    subtitle: string;
    unlocked: boolean;
    hint: string;
    summary: string;
    text: string;
    specs: string[];
    accent: LoreArchiveEntry["accentColor"];
  }[] = [
    {
      id: "law_heavenly_script",
      title: "The Heavenly Script",
      subtitle: "天書 · The Story Heaven Writes",
      unlocked: true,
      hint: "Known from the start",
      summary: "The hidden story the Heavenly Dao writes for every era.",
      text: "Every era, the Heavenly Dao writes a story over the Nine Provinces. In it a few young geniuses are chosen as Sons of Destiny and showered with luck: ancient spirits in rings, hidden bloodlines, treasures falling from the sky, miraculous survivals. Their rise is fed by villains, people the Script casts to humiliate them, oppose them, and finally die to them on schedule.\n\nAlmost no one can see the Script. You could, ten thousand years ago. You can again. And once again it has cast you as the villain.\n\nThe question is what you will do about it.",
      specs: [
        "Immortal path: free people from their written fates",
        "Heavenly Demon path: devour the destiny Heaven hands out",
        "Fated Villain path: play the Script better than its author",
      ],
      accent: "amethyst",
    },
    {
      id: "law_fate_sight",
      title: "Fate Sight",
      subtitle: "The Gift You Woke With",
      unlocked: true,
      hint: "Known from the start",
      summary: "You see the threads the Script ties to every person.",
      text: "Since your rebirth you see a thread trailing from every living person, and its colour tells you what Heaven intends for them.\n\nGold: favoured by Heaven. Red: bound to a Son of Destiny's story. Grey: ordinary, free, unwritten. Black: marked for Correction.\n\nMost of the people you love have, at one time or another, had a thread that was not grey.",
      specs: ["Gold: Heaven-favoured", "Red: bound to a Son of Destiny", "Grey: ordinary", "Black: marked for Correction"],
      accent: "amber",
    },
    {
      id: "law_corrections",
      title: "Corrections",
      subtitle: "How Heaven Pushes Back",
      unlocked: realmIdx >= 1,
      hint: "Stray from the Script (Qi Condensation I)",
      summary: realmIdx >= 1 ? "Accidents, coincidences and tribulations aimed at those who stray." : "Not yet recorded.",
      text:
        realmIdx >= 1
          ? "When someone strays from the Script, Heaven corrects the story. It is rarely dramatic at first: a falling tile, a beast tide on the night of your breakthrough, an elder who suddenly remembers a grudge, an envoy with a summons. It grows less subtle the further you stray.\n\nMajor breakthroughs are where the Script pushes hardest. That is why your tribulations strike harder than they should, and why your Heart Demons speak in a voice that sounds like someone reading aloud."
          : "Something about the way accidents happen near you feels deliberate.",
      specs: ["Minor: coincidences and accidents", "Major: envoys, tribulations and Heart Demons", "First recorded victim: Cloudpeak"],
      accent: "crimson",
    },
    {
      id: "law_sons_of_destiny",
      title: "The Sons of Destiny",
      subtitle: "天命之子 · This Era's Heroes",
      unlocked: realmIdx >= 1,
      hint: "Meet this era's first hero (Qi Condensation I)",
      summary: realmIdx >= 1 ? "The young geniuses Heaven has chosen in this era." : "Not yet recorded.",
      text:
        realmIdx >= 1
          ? "Each arc of the Script has its hero, someone Heaven loves without reason. Each is certain he is the protagonist, and each has a page where the villain of Cloudpeak is humiliated before him. Those you have learned of:\n\n" +
            sonsLines.join("\n")
          : "Heaven has chosen its heroes for this era. You have not met them yet.",
      specs: [`Known: ${sonsLines.length} of this era's chosen`],
      accent: "amber",
    },
    {
      id: "law_fate_harvest",
      title: "Fate Harvest",
      subtitle: "What Is Left When a Hero Falls",
      unlocked: harvested,
      hint: "Defeat, outwit or redeem a Son of Destiny in a domain campaign",
      summary: harvested ? "Borrowed luck snaps free, and someone must decide where it goes." : "Not yet recorded.",
      text: harvested
        ? "When a Son of Destiny is defeated, outwitted or redeemed, part of the luck Heaven lent him snaps free. You can harvest it into yourself, release it back into the world, or redirect it to an ally. It is why the sect's fortunes leap after every campaign.\n\nSome villains of old learned to spare a rising hero so there would be more to reap later. They called it letting the leeks grow."
        : "Heaven's favour is only lent. You have not yet seen what happens when the borrower falls.",
      specs: ["Harvest (Heavenly Demon)", "Release (Immortal)", "Redirect (Fated Villain)"],
      accent: "jade",
    },
    {
      id: "law_scribe",
      title: "The Scribe of Ten Thousand Fates",
      subtitle: "The Author",
      unlocked: realmIdx >= 10,
      hint: "Learn the truth at the Starfall Court (Mahayana Ascension)",
      summary: realmIdx >= 10 ? "The hand that holds Heaven's pen." : "Not yet recorded.",
      text:
        realmIdx >= 10
          ? "The Script has an author: the Scribe of Ten Thousand Fates, avatar of the Heavenly Dao, who has written every era's story and every villain's death, including yours. Xing Lan has read its handwriting for five hundred years. Somewhere beyond the sky it is holding the pen over your page, and hesitating."
          : "Every story has an author.",
      specs: realmIdx >= 10 ? ["Seat: beyond the sky", "Instrument: the Pen of Heaven"] : ["Unrecorded"],
      accent: "amethyst",
    },
  ];
  for (const l of scriptLore) {
    entries.push({
      id: l.id,
      category: "chronicles",
      subCategory: "The Heavenly Script",
      title: l.title,
      subtitle: l.subtitle,
      regionOrOrigin: "Chronicles of the Fated Dao",
      threatOrTier: l.unlocked ? "Recorded" : "Unrecorded",
      unlocked: l.unlocked,
      unlockHint: l.hint,
      summary: l.summary,
      loreText: l.text,
      traitsOrSpecs: l.specs,
      spoilsOrEffects: "Core lore",
      imageUrl: SCENE_BACKDROPS.abode,
      accentColor: l.accent,
    });
  }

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
        ? `${meta.desc}\n\nThis choice is written into your story now, in your own hand rather than Heaven's. Your companions and the rulers of the Nine Provinces remember it.`
        : `A fated juncture not yet inscribed in this cycle: “${meta.desc}”`,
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
    const met = hasMetCompanion(state, comp);
    // Her portraits and looks; her lingerie, boudoir and nights are their own kind, Boudoir (owner, Dec 2026).
    const intimate = intimatePoses(comp);
    const artSet = galleryPoses(comp).filter((p) => !intimate.some((q) => q.url === p.url));
    const all = artSet.length > 0 ? artSet : [{ url: comp.portraitUrl, label: "Portrait" }];
    // Her lingerie pose stays out of the count until her first night (it is not spoiled as a total).
    const total = (new Set(COMPANION_ART_SETS[comp.id]).size || 1) - (hasLingeriePose(comp) ? 1 : 0) + outfitLooks(comp).length;
    const intimateTotal = lingerieUnlocked(comp)
      ? (COMPANION_LINGERIE[comp.id]?.length ?? 0) + (hasLingeriePose(comp) ? 1 : 0) + boudoirPortraits(comp).length + nightPaintings(comp).length
      : 0;
    const sets = [
      { key: "comp", sub: "Companion Portraits & Attire", list: all, total, hint: "Her portraits appear here once you have met her and seen them" },
      { key: "boudoir", sub: "Boudoir", list: intimate, total: intimateTotal, hint: "After your first night together" },
    ];
    for (const set of sets) {
      if (!set.total) continue;
      const poses = set.list.filter((p) => seenPlate(p.url));
      const galleryImages: LoreGalleryPlate[] = poses.map((p) => ({
        label: p.label,
        imageUrl: p.url,
        caption: `${comp.name} · ${comp.title} (${p.label})`,
      }));
      entries.push({
        id: `art_${set.key}_${comp.id}`,
        category: "art_gallery",
        subCategory: set.sub,
        title: comp.name,
        subtitle: `${comp.title} · ${poses.length}/${set.total} seen`,
        regionOrOrigin: comp.staysInDomain ? "Realm Sovereign" : "Inner Pavilion",
        threatOrTier: `${poses.length} Look${poses.length > 1 ? "s" : ""} · ${comp.romanceStage}`,
        // Counted toward what the gallery can hold, but shown only once you've met them.
        unlocked: met && poses.length > 0,
        unlockHint: set.hint,
        galleryTotal: set.total,
        summary: comp.bio,
        loreText: comp.backstory ?? comp.bio,
        traitsOrSpecs: poses.map((p, idx) => `Plate ${idx + 1}: ${p.label}`),
        spoilsOrEffects: `${poses.length} curated character plate${poses.length > 1 ? "s" : ""}`,
        imageUrl: poses[0]?.url,
        galleryImages,
        accentColor: comp.gender === "female" ? "amethyst" : "jade",
        companionRef: comp,
      });
    }
  }

  // Her wedding and her dream: one plate set each, filling in as the scenes are seen.
  for (const comp of state.companions) {
    if (!hasMetCompanion(state, comp)) continue;
    const taleTitles = (getCompanionPack(comp.id)?.bondQuest?.steps ?? []).map((st) => st.title);
    const heard = state.companionStoryProgress?.[comp.id]?.completedEpisodes ?? [];
    const sets: { key: string; sub: string; title: string; plates: StoryPlate[]; hint: string }[] = [
      { key: "bond", sub: "Milestone Event Scenes", title: `${comp.name}: bond scenes`, plates: bondPlates(comp.id, comp.completedMilestones), hint: "Appears as your bond grows" },
      { key: "talk", sub: "Tales", title: `${comp.name}: talks`, plates: talkPlates(comp.id, heard), hint: "Appears as you talk" },
      {
        key: "tale",
        sub: "Tales",
        title: `${comp.name}: ${comp.gender === "male" ? "his" : "her"} tale`,
        plates: talePlates(comp.id, taleTitles, state.companionQuests?.[comp.id] ?? 0, state.maidenQuests?.[comp.id] ?? 0),
        hint: "Appears as their tale unfolds",
      },
      { key: "book", sub: "Book Illustrations", title: `${comp.name}: ${comp.gender === "male" ? "his" : "her"} book`, plates: bookPlates(comp.id), hint: "Appears as you read the book" },
      { key: "walk", sub: "The Spirit Walk", title: `${comp.name}: on the road`, plates: walkPlates(comp), hint: "Appears as you walk together" },
      { key: "realm", sub: "Her Realm", title: `${comp.name}: her realm`, plates: realmPortraitPlates(comp), hint: "Found in her realm" },
      {
        key: "unwritten",
        sub: "The Unwritten",
        title: `${comp.name}: ${comp.gender === "male" ? "his" : "her"} thread`,
        plates: UNWRITTEN[comp.id]
          ? [
              { url: artFor("unwritten", `${comp.id}_3`) ?? "", label: UNWRITTEN[comp.id].steps[2].title, done: (state.unwritten?.[comp.id]?.step ?? 0) >= 3 },
              { url: artFor("unwritten", comp.id) ?? "", label: UNWRITTEN[comp.id].steps[3].title, done: (state.unwritten?.[comp.id]?.step ?? 0) >= 4 },
            ].filter((p) => p.url)
          : [],
        hint: "Appears as their thread turns",
      },
      { key: "realmnight", sub: "Her Realm", title: `${comp.name}: her nights`, plates: realmNightPlates(comp), hint: "Spent in her chambers" },
      {
        key: "unwrittennight",
        sub: "Unwritten night",
        title: `${comp.name}: ${unwrittenNightOf(comp.id)?.title ?? "her night"}`,
        plates: (["front", "back", "dawn"] as const)
          .map((side) => ({ url: artFor("unwrittennights", `${comp.id}_${side}`) ?? "", label: unwrittenNightOf(comp.id)?.title ?? "Unwritten night", done: (state.unwrittenNights ?? []).includes(comp.id) }))
          .filter((p) => p.url),
        hint: "Unwritten · after your first night",
      },
      {
        key: "lantern",
        sub: "The Seasons",
        title: `${comp.name}: the Lantern Festival`,
        plates: artFor("lantern", comp.id)
          ? [{ url: artFor("lantern", comp.id)!, label: seasonWriting(comp.id)?.festival.title ?? "The Lantern Festival", done: (state.seasons?.festivals ?? []).some((f) => f.id === comp.id) }]
          : [],
        hint: "Kept at the Lantern Festival",
      },
      ...(comp.gender !== "female" ? [] : [
      { key: "wed", sub: "Weddings", title: `${comp.name}: the wedding`, plates: weddingPlates(comp.id), hint: "Appears once you have wed her" },
      { key: "dream", sub: "Dreams Come True", title: `${comp.name}: ${DREAMS[comp.id]?.title ?? "her dream"}`, plates: dreamPlates(comp.id), hint: "Appears as her dream unfolds" },
      ]),
    ];
    for (const set of sets) {
      if (!set.plates.length) continue;
      const seen = set.plates.filter((p) => p.done || seenPlate(p.url));
      entries.push({
        id: `art_${set.key}_${comp.id}`,
        category: "art_gallery",
        subCategory: set.sub,
        title: set.title,
        subtitle: `${seen.length}/${set.plates.length} seen`,
        regionOrOrigin: comp.staysInDomain ? "Realm Sovereign" : "Inner Pavilion",
        threatOrTier: set.sub,
        unlocked: seen.length > 0,
        unlockHint: set.hint,
        galleryTotal: set.plates.length,
        summary: set.key === "dream" ? DREAMS[comp.id]?.goal ?? comp.bio : comp.bio,
        loreText: set.key === "dream" ? DREAMS[comp.id]?.goal ?? comp.bio : comp.bio,
        traitsOrSpecs: seen.map((p, i) => `Plate ${i + 1}: ${p.label}`),
        spoilsOrEffects: `${seen.length} painting${seen.length === 1 ? "" : "s"}`,
        imageUrl: seen[0]?.url,
        galleryImages: seen.map((p) => ({ label: p.label, imageUrl: p.url, caption: `${comp.name} · ${p.label}` })),
        accentColor: "amethyst",
        companionRef: comp,
      });
    }
  }

  // The Chronicle's own paintings, one set.
  {
    const plates = chroniclePlates();
    const seen = plates.filter((p) => seenPlate(p.url));
    if (plates.length)
      entries.push({
        id: "art_book_chronicle",
        category: "art_gallery",
        subCategory: "Book Illustrations",
        title: "The Chronicle",
        subtitle: `${seen.length}/${plates.length} seen`,
        regionOrOrigin: "The Nine Provinces",
        threatOrTier: "Book Illustrations",
        unlocked: seen.length > 0,
        unlockHint: "Appears as you read the Chronicle",
        galleryTotal: plates.length,
        summary: "Your story, retold.",
        loreText: "Your story, retold.",
        traitsOrSpecs: seen.map((p, i) => `Plate ${i + 1}: ${p.label}`),
        spoilsOrEffects: `${seen.length} painting${seen.length === 1 ? "" : "s"}`,
        imageUrl: seen[0]?.url,
        galleryImages: seen.map((p) => ({ label: p.label, imageUrl: p.url, caption: `The Chronicle · ${p.label}` })),
        accentColor: "amber",
      });
  }

  // The Concord of Thrones: each painted scene, kept once held (game/concord.ts).
  {
    const seenScenes = new Set(state.concord?.seen ?? []);
    const nameOf = (id: string) => state.companions.find((c) => c.id === id)?.name ?? id;
    for (const sc of CONCORD_SCENES) {
      const url = artFor("concord", sc.id);
      if (!url) continue;
      const seen = seenScenes.has(sc.id);
      const who = sc.members.length > 3 ? "The ten thrones" : sc.members.map(nameOf).join(" & ");
      entries.push({
        id: `art_concord_${sc.id}`,
        category: "art_gallery",
        subCategory: "The Concord",
        title: sc.title,
        subtitle: who,
        regionOrOrigin: sc.place,
        threatOrTier: "The Concord",
        unlocked: seen,
        unlockHint: "Held in the Concord",
        galleryTotal: 1,
        summary: sc.place,
        loreText: sc.place,
        traitsOrSpecs: [`Plate 1: ${sc.title}`],
        spoilsOrEffects: "1 painting",
        imageUrl: seen ? url : undefined,
        galleryImages: seen ? [{ label: sc.title, imageUrl: url, caption: `${who} · ${sc.title}` }] : [],
        accentColor: "amber",
      });
    }
  }

  // The Walk's roads: each road's waypoints and steles, kept as you tap them on the way.
  for (const route of WALK_ROUTES) {
    const plates = roadPlates(route);
    if (!plates.length) continue;
    const seen = plates.filter((p) => seenPlate(p.url));
    const zone = ZONES.find((z) => z.id === route.zoneId);
    entries.push({
      id: `art_road_${route.zoneId}`,
      category: "art_gallery",
      subCategory: "The Spirit Walk",
      title: route.road,
      subtitle: `${seen.length}/${plates.length} seen`,
      regionOrOrigin: zone?.name ?? "The Nine Provinces",
      threatOrTier: "The Spirit Walk",
      unlocked: seen.length > 0,
      unlockHint: "Appears as you walk the road",
      galleryTotal: plates.length,
      summary: route.departure,
      loreText: route.departure,
      traitsOrSpecs: seen.map((p, i) => `Plate ${i + 1}: ${p.label}`),
      spoilsOrEffects: `${seen.length} painting${seen.length === 1 ? "" : "s"}`,
      imageUrl: seen[0]?.url,
      galleryImages: seen.map((p) => ({ label: p.label, imageUrl: p.url, caption: `${route.road} · ${p.label}` })),
      accentColor: "jade",
    });
  }

  // The tale's chapter paintings and the regions' rare gathering moments.
  for (const plate of storyPlates()) {
    const seen = seenPlate(plate.url);
    entries.push({
      id: plate.id,
      category: "art_gallery",
      subCategory: "Story Paintings",
      title: plate.title,
      subtitle: plate.subtitle,
      regionOrOrigin: "The Nine Provinces",
      threatOrTier: "Painting",
      traitsOrSpecs: [],
      spoilsOrEffects: "1 painting",
      unlocked: seen,
      unlockHint: "Appears here once you have seen it in the game",
      galleryTotal: 1,
      summary: plate.subtitle,
      loreText: plate.subtitle,
      imageUrl: plate.url,
      galleryImages: [{ label: plate.title, imageUrl: plate.url, caption: plate.subtitle }],
    });
  }

  // Shared nights, in the order they come (data/companions/jointScenes.ts): each one's painting, once it has played.
  const byId = (id: string) => state.companions.find((c) => c.id === id);
  const nameOf = (id: string) => byId(id)?.name ?? id;
  const known = (id: string) => {
    const c = byId(id);
    return Boolean(c && hasMetCompanion(state, c));
  };
  // Two companions together (game/couples.ts): a pair's oil paintings, kept once their story is woven or their night
  // has happened. Only pairs you know, and only painted ones.
  for (const cp of couples()) {
    const urls = couplePaintings(cp.key);
    if (!urls.length || !known(cp.a) || !known(cp.b)) continue;
    const earned = coupleEarned(state, cp);
    const who = `${nameOf(cp.a)} & ${nameOf(cp.b)}`;
    const tie = cp.arcs[0]?.title ?? cp.nights[0]?.title ?? "";
    entries.push({
      id: `art_couple_${cp.key}`,
      category: "art_gallery",
      subCategory: "Entwined Fates",
      title: who,
      subtitle: tie,
      regionOrOrigin: "Inner Pavilion",
      threatOrTier: "Entwined",
      unlocked: earned,
      unlockHint: cp.arcs.length ? "Their fates woven" : "After their shared night",
      galleryTotal: urls.length,
      summary: tie,
      loreText: tie,
      traitsOrSpecs: [who],
      spoilsOrEffects: urls.length === 1 ? "1 painting" : `${urls.length} paintings`,
      imageUrl: earned ? urls[0] : undefined,
      galleryImages: earned ? urls.map((imageUrl, i) => ({ label: urls.length > 1 ? `${who} ${i + 1}` : who, imageUrl, caption: `${who} · ${tie}` })) : [],
      accentColor: "amber",
    });
  }
  for (const js of JOINT_SCENES) {
    const url = artFor("joint", js.id);
    // Only nights between two women you know (no spoilers for the cast still to come).
    if (!url || !known(js.hostId) || !known(js.guestId)) continue;
    const seen = seenPlate(url) || (state.sceneLog?.[`joint_${js.id}`]?.count ?? 0) > 0;
    const subtitle = `Shared night · ${nameOf(js.hostId)} & ${nameOf(js.guestId)}`;
    entries.push({
      id: `art_joint_${js.id}`,
      category: "art_gallery",
      subCategory: "Milestone Event Scenes",
      title: js.title,
      subtitle,
      regionOrOrigin: "Inner Pavilion",
      threatOrTier: "Shared night",
      unlocked: seen,
      galleryTotal: 1,
      unlockHint: "Appears here once the night has happened",
      summary: subtitle,
      loreText: subtitle,
      traitsOrSpecs: [subtitle],
      spoilsOrEffects: "1 painting",
      imageUrl: url,
      galleryImages: [{ label: js.title, imageUrl: url, caption: subtitle }],
      accentColor: "crimson",
    });
  }

  // The older stand-in scene paintings: kept only once seen (the painted scenes above have replaced them).
  for (const cg of MILESTONE_CG_GALLERY) {
    if (!seenPlate(cg.imageUrl)) continue;
    entries.push({
      id: `art_${cg.id}`,
      category: "art_gallery",
      subCategory: "Milestone Event Scenes",
      title: cg.title,
      subtitle: cg.subtitle,
      regionOrOrigin: "Inner Court & Brotherhood Chronicles",
      threatOrTier: "16:9 Event CG Plate",
      unlocked: seenPlate(cg.imageUrl),
      galleryTotal: 1,
      unlockHint: "Appears here once you have seen it in the game",
      summary: `${cg.subtitle}: full-scene milestone painting from your companionship journey.`,
      loreText: `${cg.title} (${cg.subtitle}). Rendered in classic gufeng ink-and-silk colour for pivotal heart milestones.`,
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
      unlocked: seenPlate(scene.imageUrl),
      galleryTotal: 1,
      unlockHint: "Appears here once you have seen it in the game",
      summary: `${scene.subtitle}: environmental backdrop displayed during cultivation, sect life, and dialogues.`,
      loreText: `${scene.subtitle.split(" · ").join(", ")}, caught in shifting mist and lantern light.`,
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
      unlocked: seenPlate(itemPlate.imageUrl),
      galleryTotal: 1,
      unlockHint: "Appears here once you have seen it in the game",
      summary: `${itemPlate.subtitle}: illustrated specimen from Cloudpeak's herb terraces, cauldrons, and anvils.`,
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
      unlocked: seenPlate(bldgPlate.imageUrl),
      galleryTotal: 1,
      unlockHint: "Appears here once you have seen it in the game",
      summary: `${bldgPlate.subtitle}: architectural plate recording Cloudpeak Sect's ruins, restorations, and imperial sanctums.`,
      loreText: `${bldgPlate.title} (${bldgPlate.subtitle}). Architectural study preserved inside the Archive Pavilion.`,
      traitsOrSpecs: [bldgPlate.subtitle],
      spoilsOrEffects: "Sect Architecture Progression Plate",
      imageUrl: bldgPlate.imageUrl,
      galleryImages: [{ label: bldgPlate.title, imageUrl: bldgPlate.imageUrl, caption: bldgPlate.subtitle }],
      accentColor: "jade",
    });
  }

  installNameVariables(entries); // the founder's name is the player's (Session 7)
  return entries;
}

