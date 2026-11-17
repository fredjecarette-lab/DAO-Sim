import { GameState, SpiritWalkEncounter } from "../types/game";
import { REALMS } from "./gameData";

interface WalkTemplate {
  id: string;
  kind: SpiritWalkEncounter["kind"];
  condition?: (state: GameState) => boolean;
  build: (state: GameState) => Omit<SpiritWalkEncounter, "id">;
}

const WALK_TEMPLATES: WalkTemplate[] = [
  {
    id: "walk_linyue_trail",
    kind: "companion",
    condition: (s) => s.companions.some((c) => c.id === "linyue"),
    build: (s) => {
      const linyue = s.companions.find((c) => c.id === "linyue");
      const recruited = Boolean(linyue?.recruited);
      return {
        kind: "companion",
        title: recruited
          ? "Lin Yue Gathering Dew on the Ridge"
          : "A Cloak Among the Mountain Pines",
        subtitle: recruited ? "Sect Companion · Ridge Walk" : "Chance Meeting · Lin Yue",
        speakerId: "linyue",
        text: recruited
          ? "Lin Yue kneels beside a dew-heavy fern along the cliff trail, a woven basket resting over her arm. Seeing you crest the mist-line, her expression softens immediately."
          : "A slender outer disciple in pale green linen pauses beneath an old pine, clutching a half-written herbal ledger while glancing warily toward the sect's upper steps.",
        choices: [
          {
            label: "Share half your gourd of warm spirit tea & walk together",
            tone: "right",
            r: 4,
            qi: 18,
            companionId: "linyue",
            affection: 5,
            trust: 5,
            herbs: { grass: 2 },
            msg: "Lin Yue smiled brightly over shared spirit tea (+5 Affection, +5 Trust, +2 Spirit Grass).",
          },
          {
            label: "Tease her about sneaking out past evening curfew",
            tone: "demon",
            d: 3,
            r: 1,
            stones: 20,
            companionId: "linyue",
            affection: 4,
            awe: 3,
            msg: "Lin Yue flushed and pressed a pouch of loose Spirit Stones into your palm to buy your silence (+4 Affection, +20 Stones).",
          },
          {
            label: "Inspect the wild herbs she spotted & move on",
            tone: "neutral",
            qi: 14,
            herbs: { grass: 3 },
            msg: "You harvested wild mountain Spirit Grass along the ridge (+3 Spirit Grass, +14 Qi).",
          },
        ],
      };
    },
  },
  {
    id: "walk_waner_lantern",
    kind: "companion",
    condition: (s) => s.companions.some((c) => c.id === "waner"),
    build: (s) => {
      const waner = s.companions.find((c) => c.id === "waner");
      const recruited = Boolean(waner?.recruited);
      return {
        kind: "companion",
        title: recruited
          ? "Crimson Silk on the Wind"
          : "The Fox-Eyed Wanderer at Dusk",
        subtitle: recruited ? "Companion Encounter · Ye Wan'er" : "Fated Trail · Ye Wan'er",
        speakerId: "waner",
        text: recruited
          ? "Ye Wan'er perches on a mossy boulder overlooking the valley, spinning a crimson silk fan between pale fingers. 'Strolling alone without inviting me, Senior Brother? How cold~'"
          : "A veiled woman in crimson gauze watches Cloudpeak Sect from a ridge pavilion, humming softly. 'Such dense Qi for a sleepy mountain... tell me, are all the disciples here as captivating as you?'",
        choices: [
          {
            label: "Draw close & whisper that the view is finer beside her",
            tone: "demon",
            d: 5,
            qi: 20,
            companionId: "waner",
            affection: 6,
            awe: 3,
            msg: "Ye Wan'er laughed softly against your collar (+6 Affection, +20 Qi).",
          },
          {
            label: "Trade intelligence on rival elders over plum wine",
            tone: "neutral",
            r: 2,
            d: 2,
            stones: 28,
            companionId: "waner",
            affection: 3,
            trust: 4,
            msg: "Ye Wan'er tossed you a silver seal & sect rumor ledger (+28 Stones, +4 Trust).",
          },
          {
            label: "Keep polite distance & warn her off Cloudpeak traps",
            tone: "right",
            r: 4,
            qi: 16,
            companionId: "waner",
            trust: 3,
            msg: "Ye Wan'er tilted her head in amusement at your restraint (+3 Trust, +16 Qi).",
          },
        ],
      };
    },
  },
  {
    id: "walk_qingxue_sword",
    kind: "companion",
    condition: (s) => s.realmIndex >= 1 && s.companions.some((c) => c.id === "qingxue"),
    build: () => ({
      kind: "companion",
      title: "Frost-Mist Sword Form on the Ridge",
      subtitle: "Ridge Pavilion · Su Qingxue",
      speakerId: "qingxue",
      text: "Silver sword light parts the morning fog ahead. Su Qingxue finishes a silent kata atop a granite slab, snow-white sleeves settling cleanly around her scabbard as she notices your footsteps.",
      choices: [
        {
          label: "Cross wooden training blades to refine mutual sword intent",
          tone: "right",
          r: 5,
          qi: 28,
          companionId: "qingxue",
          affection: 4,
          trust: 6,
          msg: "A crisp ten-exchange spar honed your meridians (+28 Qi, +6 Trust with Su Qingxue).",
        },
        {
          label: "Step inside her guard & steady her wrist playfully",
          tone: "demon",
          d: 4,
          qi: 18,
          companionId: "qingxue",
          affection: 6,
          awe: 4,
          msg: "Su Qingxue's breath hitched before she sheathed her blade with crimson ears (+6 Affection).",
        },
        {
          label: "Salute respectfully and harvest frost-kissed ore nearby",
          tone: "neutral",
          stones: 25,
          resources: { cold_iron: 2, copper_ore: 3 },
          msg: "You pried cold-iron shards from the frost-cut ridge (+2 Cold Iron, +3 Copper Ore).",
        },
      ],
    }),
  },
  {
    id: "walk_luchen_wine",
    kind: "companion",
    condition: (s) => s.companions.some((c) => c.id === "luchen" && c.recruited),
    build: () => ({
      kind: "companion",
      title: "Two Gourds Under the Crag",
      subtitle: "Sworn Comrades · Lu Chen",
      speakerId: "luchen",
      text: "Lu Chen sits straddling a pine root with his heavy greatsword leaned beside him, tossing a glazed wine jug as you approach along the ridge.",
      choices: [
        {
          label: "Drink & compare heavy-blade stances until the mist clears",
          tone: "right",
          r: 3,
          qi: 24,
          companionId: "luchen",
          affection: 5,
          trust: 6,
          skillXp: { skill: "hunting", amount: 25 },
          msg: "Lu Chen roared with laughter over fierce stances (+5 Brotherhood, +6 Trust, +25 Hunting XP).",
        },
        {
          label: "Test his guard with a sudden palm strike",
          tone: "demon",
          d: 3,
          stones: 30,
          companionId: "luchen",
          awe: 6,
          affection: 3,
          msg: "Sparked steel echoed down the ridge; Lu Chen grinned in fierce respect (+6 Awe, +30 Stones).",
        },
      ],
    }),
  },
  {
    id: "walk_dao_stele",
    kind: "stele",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(18, Math.round(r.baseGain * 3.5));
      return {
        kind: "stele",
        title: "Moss-Grown Daoist Stele",
        subtitle: "Ancient Inscription · Ridge Summit",
        text: "Half-buried in wild orchids stands a weathered limestone tablet etched with half-erased sword-strokes. Faint golden and violet Qi pulses within the cracked calligraphy.",
        choices: [
          {
            label: "Trace the upright sword-strokes calmly with focused breath",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `Tracing the ancient strokes cleared a minor meridian knot (+${qiBonus} Qi, +5 Immortal).`,
          },
          {
            label: "Siphon the tablet's dormant spirit seal straight into your dantian",
            tone: "demon",
            d: 6,
            qi: Math.round(qiBonus * 1.2),
            stones: 26,
            msg: `You drained the stele's lingering seal dry (+${Math.round(qiBonus * 1.2)} Qi, +26 Stones).`,
          },
          {
            label: "Copy the seal runes onto spare parchment for later crafting",
            tone: "neutral",
            skillXp: { skill: "scribing", amount: 30 },
            resources: { spirit_ink: 3, runic_sand: 2 },
            msg: "Copied crisp talisman geometry from the weathered slab (+3 Spirit Ink, +2 Runic Sand, +30 Scribing XP).",
          },
        ],
      };
    },
  },
  {
    id: "walk_spirit_vein_outcrop",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "Exposed Spirit-Quartz & Herb Seam",
      subtitle: "Wild Ridge Vein · Gathering Find",
      text: "A landslide along the cliffside exposed a glittering seam of Spirit Copper laced with wild Jade Lotus buds and spirit bamboo shoots.",
      choices: [
        {
          label: "Mine the mineral seam & pocket loose stones",
          tone: "neutral",
          stones: 32,
          resources: { copper_ore: 5, spirit_quartz: 2 },
          skillXp: { skill: "mining", amount: 32 },
          msg: "Prized out clean ore from the cliff seam (+5 Copper Ore, +2 Spirit Quartz, +32 Mining XP).",
        },
        {
          label: "Carefully harvest the delicate herbs & bamboo shoots",
          tone: "right",
          r: 3,
          herbs: { grass: 2, lotus: 1 },
          resources: { spirit_bamboo: 4 },
          skillXp: { skill: "logging", amount: 28 },
          msg: "Gathered unblemished mountain herbs (+2 Grass, +1 Jade Lotus, +4 Spirit Bamboo).",
        },
      ],
    }),
  },
  {
    id: "walk_rogue_cultivators",
    kind: "skirmish",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      return {
        kind: "skirmish",
        title: "Toll-Bandits Blocking the Mountain Pass",
        subtitle: "Ridge Ambush · Rogue Disciples",
        text: "Three ragged rogue cultivators step out from behind a stone arch, flaunting stolen sect talismans and demanding a toll of Spirit Stones to pass.",
        choices: [
          {
            label: "Shatter their leader's weapon cleanly & lecture them off the ridge",
            tone: "right",
            r: 6,
            stones: 38,
            qi: Math.max(15, Math.round(r.baseGain * 2)),
            msg: "Your palm wind sent their blades clattering into the brush (+38 Stones, +6 Immortal).",
          },
          {
            label: "Stripping their satchels & forcing them to kowtow in terror",
            tone: "demon",
            d: 6,
            stones: 58,
            resources: { beast_hide: 3, spirit_ink: 2 },
            msg: "You confiscated their entire haul and sent them fleeing down the mountain (+58 Stones, +3 Hide, +2 Ink).",
          },
          {
            label: "Slip over the cliff-pines unseen while pocketing dropped herbs",
            tone: "neutral",
            herbs: { orchid: 1, grass: 2 },
            skillXp: { skill: "hunting", amount: 25 },
            msg: "Vanished through the misted canopy undisturbed (+1 Blood Orchid, +2 Grass).",
          },
        ],
      };
    },
  },
  {
    id: "walk_celestial_crane",
    kind: "omen",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(22, Math.round(r.baseGain * 4));
      return {
        kind: "omen",
        title: "White Crane Bearing a Dropped Jade Slip",
        subtitle: "Auspicious Omen · Cloudpeak Ridge",
        text: "A snow-feathered spirit crane glides overhead and drops a warm jade slip onto the footpath before vanishing into sunlit cloudbanks.",
        choices: [
          {
            label: "Absorb the residual breathing diagram carved in the jade",
            tone: "right",
            r: 4,
            qi: qiBonus,
            msg: `Ancient breath-cycles settled smoothly into your dantian (+${qiBonus} Qi).`,
          },
          {
            label: "Shatter the jade slip to refine its raw stone essence",
            tone: "demon",
            d: 4,
            stones: 45,
            resources: { refining_essence: 2 },
            msg: "Crushed the jade core into pure crafting essence (+45 Stones, +2 Refining Essence).",
          },
        ],
      };
    },
  },
  {
    id: "walk_shenlian_cauldron_herbs",
    kind: "companion",
    condition: (s) => s.companions.some((c) => c.id === "shenlian"),
    build: (s) => {
      const sl = s.companions.find((c) => c.id === "shenlian");
      const recruited = Boolean(sl?.recruited);
      return {
        kind: "companion",
        title: recruited
          ? "Shen Lian Tasting Wild Fire-Orchids"
          : "The Emerald Alchemist on the Cliff",
        subtitle: "Ridge Apothecary · Shen Lian",
        speakerId: "shenlian",
        text: "Grand Alchemist Shen Lian kneels beside a geothermal crevice where crimson Fire-Orchids bloom in the warm vapor, her emerald sleeves pinned back to reveal pale wrists.",
        choices: [
          {
            label: "Reach past her shoulder to pluck the hottest blossom for her",
            tone: "demon",
            d: 4,
            qi: 26,
            companionId: "shenlian",
            affection: 6,
            awe: 3,
            herbs: { orchid: 2 },
            msg: "Shen Lian's breath brushed your cheek as she accepted the warm orchid (+6 Affection, +2 Blood Orchid).",
          },
          {
            label: "Channel steady Wood-Qi to preserve the root's medicinal essence",
            tone: "right",
            r: 5,
            qi: 30,
            companionId: "shenlian",
            affection: 4,
            trust: 6,
            herbs: { lotus: 1, grass: 2 },
            msg: "Shen Lian praised your delicate Qi control (+6 Trust, +1 Lotus, +2 Grass).",
          },
          {
            label: "Collect the sulfur-encrusted spirit crystals around the vent",
            tone: "neutral",
            stones: 35,
            resources: { refining_essence: 2, spirit_quartz: 2 },
            msg: "Harvested alchemical crystals from the geothermal vent (+35 Stones, +2 Essence).",
          },
        ],
      };
    },
  },
  {
    id: "walk_ruoxi_glaive_waterfall",
    kind: "companion",
    condition: (s) => s.companions.some((c) => c.id === "ruoxi"),
    build: () => ({
      kind: "companion",
      title: "Cleaving the Mountain Cataract",
      subtitle: "Ridge Cataract · Bai Ruoxi",
      speakerId: "ruoxi",
      text: "Beneath a roaring mountain waterfall, Bai Ruoxi swings her heavy northern glaive against the plunging torrent—water spray clinging to her flushed skin and soaked martial tunic.",
      choices: [
        {
          label: "Leap into the spray & match her heavy cleave strike-for-strike",
          tone: "right",
          r: 5,
          qi: 32,
          companionId: "ruoxi",
          affection: 5,
          awe: 6,
          msg: "Your twin shockwaves split the waterfall in half; Ruoxi laughed in breathless admiration (+5 Affection, +6 Awe).",
        },
        {
          label: "Drape your dry outer cloak over her wet shoulders & pull her close",
          tone: "demon",
          d: 4,
          qi: 24,
          companionId: "ruoxi",
          affection: 7,
          trust: 4,
          msg: "Caught off guard, the fierce northern warrior blushed crimson beneath your cloak (+7 Affection).",
        },
        {
          label: "Retrieve the cold-iron nuggets washed down into the plunge pool",
          tone: "neutral",
          stones: 34,
          resources: { cold_iron: 3 },
          skillXp: { skill: "mining", amount: 30 },
          msg: "Pulled dense river-tempered Cold Iron from the pool (+3 Cold Iron, +34 Stones).",
        },
      ],
    }),
  },
  {
    id: "walk_qingcheng_pavilion_scroll",
    kind: "companion",
    condition: (s) => s.companions.some((c) => c.id === "qingcheng"),
    build: () => ({
      kind: "companion",
      title: "Golden Abacus Under the Red Maples",
      subtitle: "Maple Overlook · Mu Qingcheng",
      speakerId: "qingcheng",
      text: "Mu Qingcheng lounges in a cliffside gazebo surrounded by falling maple leaves, auditing caravan tribute ledgers with a gold-trimmed abacus while sipping Osmanthus wine.",
      choices: [
        {
          label: "Take the wine cup from her lips & claim a kiss as 'mountain tax'",
          tone: "demon",
          d: 5,
          stones: 48,
          companionId: "qingcheng",
          affection: 7,
          awe: 4,
          msg: "Mu Qingcheng licked her lips with a slow, wicked smile and handed over the tribute pouch (+7 Affection, +48 Stones).",
        },
        {
          label: "Review the caravan routes together to optimize sect revenue",
          tone: "right",
          r: 4,
          stones: 55,
          companionId: "qingcheng",
          trust: 6,
          affection: 4,
          msg: "Together you uncovered a lucrative Jade Harbor trade shortcut (+6 Trust, +55 Stones).",
        },
        {
          label: "Gather fallen Spirit-Maple timber & resin nearby",
          tone: "neutral",
          resources: { ironwood_log: 3, spirit_ink: 2 },
          skillXp: { skill: "logging", amount: 32 },
          msg: "Harvested seasoned Ironwood & maple ink-resin (+3 Ironwood, +2 Ink).",
        },
      ],
    }),
  },
  {
    id: "walk_favorite_consort_picnic",
    kind: "companion",
    condition: (s) =>
      Boolean(s.favoriteCompanionId) &&
      s.companions.some((c) => c.id === s.favoriteCompanionId && c.recruited && c.gender === "female"),
    build: (s) => {
      const fav = s.companions.find((c) => c.id === s.favoriteCompanionId)!;
      return {
        kind: "companion",
        title: `${fav.name}'s Surprise Ridge Picnic`,
        subtitle: "Crowned Favorite · Private Trail",
        speakerId: fav.id,
        text: `Waiting beneath a blossoming peach tree along the cloud-ridge, your Crowned Favorite ${fav.name} waves you over to a silk mat spread with warm wine and spirit pastries—her Golden Lotus Hairpin glinting in the sun.`,
        choices: [
          {
            label: "Rest your head in her lap & let her feed you spirit-peaches",
            tone: "demon",
            d: 4,
            r: 2,
            qi: 42,
            stones: 30,
            companionId: fav.id,
            affection: 8,
            trust: 5,
            msg: `${fav.name} stroked your hair tenderly while whispering how proud she is to be your First Consort (+8 Affection, +42 Qi).`,
          },
          {
            label: "Harmonize your Dual-Qi together overlooking the Nine Provinces",
            tone: "right",
            r: 6,
            qi: 52,
            companionId: fav.id,
            affection: 6,
            trust: 6,
            msg: `Pure dual resonance surged between you and ${fav.name} (+52 Qi, +6 Affection, +6 Trust).`,
          },
        ],
      };
    },
  },
  {
    id: "walk_hidden_hotspring_grotto",
    kind: "omen",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(28, Math.round(r.baseGain * 4.5));
      return {
        kind: "omen",
        title: "Steaming Jade-Mist Grotto",
        subtitle: "Hidden Sanctuary · Cloudpeak Cliff",
        text: "Behind a curtain of hanging wisteria vines lies a naturally heated mineral pool fed by Cloudpeak's deep dragon-vein, its turquoise water rich with dissolved spirit jade.",
        choices: [
          {
            label: "Soak & circulate your primary scripture to cleanse meridian fatigue",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `Warm mineral Qi washed through all twelve meridians (+${qiBonus} Qi, +5 Immortal).`,
          },
          {
            label: "Mark the secret grotto for private midnight trysts with your inner court",
            tone: "demon",
            d: 5,
            qi: Math.round(qiBonus * 0.9),
            stones: 40,
            msg: `You warded the wisteria curtain with a private lovers' seal (+${Math.round(qiBonus * 0.9)} Qi, +40 Stones).`,
          },
          {
            label: "Dredge the pool bed for precipitated Spirit Quartz & Jade",
            tone: "neutral",
            stones: 38,
            resources: { spirit_quartz: 4, refining_essence: 1 },
            skillXp: { skill: "mining", amount: 28 },
            msg: "Collected warm Spirit Quartz from the spring floor (+4 Spirit Quartz, +38 Stones).",
          },
        ],
      };
    },
  },
  {
    id: "walk_thunder_struck_pine",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "Lightning-Tempered Millennium Pine",
      subtitle: "Rare Timber · Storm Crag",
      text: "A thousand-year cliff pine split by purple tribulation lightning still smolders with golden sap and violet arc-sparks along its heartwood.",
      choices: [
        {
          label: "Harvest the lightning-charred Ironwood & golden sap",
          tone: "neutral",
          stones: 30,
          resources: { ironwood_log: 4, spirit_bamboo: 3 },
          skillXp: { skill: "logging", amount: 38 },
          msg: "Hewed prime thunder-tempered timber for the Forge (+4 Ironwood, +3 Spirit Bamboo, +38 Logging XP).",
        },
        {
          label: "Absorb the residual tribulation sparks to harden your dantian",
          tone: "demon",
          d: 5,
          qi: 46,
          stones: 25,
          msg: "Crackling tribulation essence tempered your meridians (+46 Qi, +25 Stones).",
        },
      ],
    }),
  },
  {
    id: "walk_injured_spirit_stag",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "Silver-Antlered Spirit Stag in the Brambles",
      subtitle: "Beast Trail · Misty Hollow",
      text: "A majestic silver-antlered stag with glowing jade eyes is tangled in iron-vine brambles near a patch of wild Blood Orchids.",
      choices: [
        {
          label: "Sever the iron-vines cleanly & accept its shed antler-velvet gift",
          tone: "right",
          r: 6,
          qi: 34,
          herbs: { lotus: 1, grass: 2 },
          msg: "The stag bowed its head and nudged a cluster of Jade Lotus into your hand (+1 Lotus, +2 Grass, +34 Qi).",
        },
        {
          label: "Subdue the beast for prime Monster Cores, Hide & Blood Orchids",
          tone: "demon",
          d: 6,
          stones: 36,
          herbs: { orchid: 2 },
          resources: { monster_core: 2, beast_hide: 4 },
          skillXp: { skill: "hunting", amount: 38 },
          msg: "A swift hunt yielded rich crafting materials (+2 Monster Cores, +4 Beast Hide, +2 Blood Orchids).",
        },
      ],
    }),
  },
  {
    id: "walk_rival_sect_spy",
    kind: "skirmish",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      return {
        kind: "skirmish",
        title: "Shadow-Cloaked Scout Sketching Your Wards",
        subtitle: "Counter-Espionage · Western Cliff",
        text: "Crouched atop a watch-pine, a scout bearing a rival sect's brass token sketches the layout of your Spirit Vein Pavilion onto silk parchment.",
        choices: [
          {
            label: "Capture him with a flicked pebble & turn him over to the Law Hall",
            tone: "right",
            r: 6,
            stones: 42,
            qi: Math.max(18, Math.round(r.baseGain * 2.5)),
            msg: "Clean capture earned praise across the mountain (+42 Stones, +6 Immortal).",
          },
          {
            label: "Feed him fake defensive maps & empty his treasury pouch",
            tone: "demon",
            d: 7,
            stones: 66,
            resources: { spirit_ink: 3, runic_sand: 3 },
            msg: "He fled carrying a fatal trap-map while you pocketed his supplies (+66 Stones, +3 Ink, +3 Sand).",
          },
        ],
      };
    },
  },
  {
    id: "walk_ancient_sword_cairn",
    kind: "stele",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(24, Math.round(r.baseGain * 4.2));
      return {
        kind: "stele",
        title: "Cairn of the Seven Wandering Swords",
        subtitle: "Sword Monument · Wind-Swept Pass",
        text: "Seven ancient greatswords stand planted in a circle of white river stones, humming a harmonic chord whenever the mountain gale blows through their hilts.",
        choices: [
          {
            label: "Sit in the center of the circle & temper your Sword-Heart",
            tone: "right",
            r: 6,
            qi: qiBonus,
            msg: `Seven-fold sword resonance refined your Qi sea (+${qiBonus} Qi, +6 Immortal).`,
          },
          {
            label: "Extract the Starsteel pommel-gems from the rusted hilts",
            tone: "demon",
            d: 5,
            stones: 48,
            resources: { starsteel: 2, cold_iron: 3 },
            skillXp: { skill: "forging", amount: 30 },
            msg: "Prized out rare Starsteel & Cold Iron from the ancient hilts (+2 Starsteel, +3 Cold Iron, +48 Stones).",
          },
        ],
      };
    },
  },
  {
    id: "walk_wandering_peddler",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "Old Peddler with a Mystery Gourd",
      subtitle: "Mountain Trader · Cloud Bridge",
      text: "A white-browed peddler carrying rattling bamboo baskets offers you a trade before descending toward Qingyun Market.",
      choices: [
        {
          label: "Appraise his herb basket & claim the hidden centennial roots",
          tone: "right",
          r: 4,
          herbs: { lotus: 2, orchid: 1, grass: 2 },
          msg: "Your keen eye spotted prime Jade Lotus & Blood Orchid tucked at the bottom (+2 Lotus, +1 Orchid, +2 Grass).",
        },
        {
          label: "Intimidate him into handing over his black-market crafting pouch",
          tone: "demon",
          d: 5,
          stones: 52,
          resources: { monster_core: 2, spirit_ink: 3, refining_essence: 2 },
          msg: "Trembling at your aura, he surrendered his rarest wares (+52 Stones, +2 Cores, +3 Ink).",
        },
      ],
    }),
  },
  {
    id: "walk_astral_meteor_fragment",
    kind: "omen",
    condition: (s) => s.realmIndex >= 2,
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(35, Math.round(r.baseGain * 5));
      return {
        kind: "omen",
        title: "Smoking Star-Core in the Bamboo Hollow",
        subtitle: "Heavenly Phenomenon · Astral Fragment",
        text: "A fist-sized fragment of violet star-metal lies glowing inside a small crater along the ridge, radiating pure cosmic Qi and metallic warmth.",
        choices: [
          {
            label: "Refine the warm cosmic radiation directly into your meridians",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `Astral starlight expanded your dantian capacity (+${qiBonus} Qi).`,
          },
          {
            label: "Quench the meteorite in mountain dew for high-tier Starsteel",
            tone: "neutral",
            stones: 45,
            resources: { starsteel: 3, spirit_quartz: 3 },
            skillXp: { skill: "mining", amount: 40 },
            msg: "Recovered pure Starsteel from the fallen meteor (+3 Starsteel, +3 Quartz, +45 Stones).",
          },
        ],
      };
    },
  },
];

export function generateSpiritWalkEncounter(state: GameState): SpiritWalkEncounter {
  const eligible = WALK_TEMPLATES.filter((t) => !t.condition || t.condition(state));
  const picked =
    eligible[Math.floor(Math.random() * eligible.length)] ?? WALK_TEMPLATES[4];
  const built = picked.build(state);
  return {
    ...built,
    id: `walk_${picked.id}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
  };
}
