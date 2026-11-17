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
