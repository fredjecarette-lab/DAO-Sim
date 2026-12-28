import { getCompanionPack } from "./companions";
import { pickLeastSeen } from "../game/freshPick";
import { GameState, SpiritWalkEncounter } from "../types/game";
import { REALMS } from "./gameData";
import { WALK_MOMENT_TUNING, generateWalkMoment, moodInForce } from "./walkMoments";
import { pastRevealed } from "../game/reveal";
import { rumoursOf } from "../game/rumours";
import { currentSeason } from "../game/seasons";

interface WalkTemplate {
  id: string;
  kind: SpiritWalkEncounter["kind"];
  condition?: (state: GameState) => boolean;
  build: (state: GameState) => Omit<SpiritWalkEncounter, "id">;
}

const isRecruited = (s: GameState, id: string) => s.companions.some((c) => c.id === id && c.recruited);
/** Met on the ridge: already in your sect, or the story has reached the chapter they arrive in. */
const canMeet = (s: GameState, id: string) =>
  isRecruited(s, id) || s.storyChapterIndex + 1 >= (getCompanionPack(id)?.chapter ?? 1);

/** How far your name has gone (strangers on the road meet a different man as it grows): 0 unknown, 1 feared and
 *  talked of, 2 a power the provinces bow to. Realm, realms taken, renown and dread together. */
export function walkStanding(s: GameState): 0 | 1 | 2 {
  const fame = (s.fame?.renown ?? 0) + (s.fame?.dread ?? 0);
  const taken = s.conqueredRealms?.length ?? 0;
  if (s.realmIndex >= 9 || taken >= 3 || fame >= 300) return 2;
  if (s.realmIndex >= 5 || taken >= 1 || fame >= 100) return 1;
  return 0;
}

/** Encounters that read true anywhere, not only on the ridge above Cloudpeak (they can meet you on a journey). */
const ROAD_SAFE = new Set([
  "walk_golden_thread_traveler",
  "walk_injured_spirit_stag",
  "walk_rogue_cultivators",
  "walk_alliance_demon_hunter",
  "walk_overheard",
  "walk_weather",
]);

/** The newest deed of yours the common people are telling, under three days old and not yet overheard. */
const OVERHEARD_DAYS = 3;
function freshRumour(s: GameState) {
  const r = rumoursOf(s, 1)[0];
  if (!r || Date.now() - r.at > OVERHEARD_DAYS * 86_400_000) return undefined;
  return (s.walkSeen ?? []).includes(`walkhook:rumour:${r.key}`) ? undefined : r;
}

const WEATHER: Record<"winter" | "spring" | "summer" | "autumn", { title: string; text: string; msg: string }> = {
  winter: {
    title: "Hoarfrost on the Road",
    text: "Every needle on every pine has grown a white beard overnight, and the road crunches underfoot like sugar. Your breath hangs in front of you and does not want to leave. Somewhere below, a village is burning pine for warmth, and the smoke stands straight up in the still cold like a column holding up the sky.",
    msg: "The cold sharpened your breathing until every breath was a small cultivation of its own.",
  },
  spring: {
    title: "Rain Mist and New Leaves",
    text: "A fine rain hangs in the air without falling, and the whole slope has gone the green of new tea. Water runs everywhere: in the ruts, down the rocks, out of the moss in threads. The cuckoos are calling across the valley, and the road smells of wet earth and something sweet that might be plum.",
    msg: "The spring Qi in the air was young and quick, and filled you like the streams filled the ruts.",
  },
  summer: {
    title: "The Cicadas’ Noon",
    text: "Noon, and the cicadas are so loud the air itself seems to buzz. Heat shimmers off the stones. Every shadow on the road is full: a carter asleep under his cart, a dog under the carter, a lizard under the dog. A cloud the size of a province builds over the far range, white as a sail, thinking about thunder.",
    msg: "You walked in the heat until the Qi of the high summer sun ran through you like warm wine.",
  },
  autumn: {
    title: "Maple Fire",
    text: "The maples have caught all at once, and the slope is red and gold from the road to the ridge, so bright it seems to give off heat. Leaves come down in slow spirals and pile against the waystones. A farmer is threshing on a flat roof below, and the sound of the flail comes up the valley, steady as a heartbeat.",
    msg: "The autumn Qi was ripe and settling, and you gathered it like a harvest.",
  },
};

const WALK_TEMPLATES: WalkTemplate[] = [
  // ---------------------------------------------------------------------------
  // Companions on the ridge
  // ---------------------------------------------------------------------------
  {
    id: "walk_linyue_trail",
    kind: "companion",
    condition: (s) => canMeet(s, "linyue"),
    build: (s) => {
      const linyue = s.companions.find((c) => c.id === "linyue");
      const recruited = Boolean(linyue?.recruited);
      return {
        kind: "companion",
        title: recruited ? "Lin Yue Gathering Dew" : "A Girl in Green beneath the Pines",
        subtitle: recruited ? "Sect Companion · Ridge Walk" : "Chance Meeting · Lin Yue",
        speakerId: "linyue",
        text: recruited
          ? s.storyFlags.includes("bond_linyue_complete") || s.storyFlags.includes("linyue_anchor_broken")
            ? "Lin Yue kneels beside a dew-heavy fern on the cliff trail, a basket on her arm, humming. She does not look round when you come through the mist; she knew your step before you reached the bend. “I used to think someone was following me,” she says, holding up a sprig of dew-grass to the light. “For years. Every road.” She smiles at the fern. “Now nobody is, and you’re only walking beside me. It’s very different. I like it much better.”"
            : "Lin Yue kneels beside a dew-heavy fern on the cliff trail, a basket on her arm. When she sees you come through the mist her shoulders loosen. “I keep thinking someone is following me,” she admits. “Then you appear, and I stop thinking it.”"
          : "A slender girl in pale green linen shelters beneath an old pine, clutching a healer's satchel and glancing back down the mountain road as if something might be coming up it. Fate Sight shows her thread: a soft red, tied to someone far away, with a small black knot near the end.",
        choices: [
          {
            label: "Share your spirit tea with her",
            tone: "right",
            r: 4,
            qi: 18,
            companionId: "linyue",
            affection: 5,
            trust: 5,
            herbs: { grass: 2 },
            msg: "Lin Yue cupped the tea in both hands, then shyly pointed out two clumps of Spirit Grass you had walked straight past.",
          },
          {
            label: "Tease her for sneaking out",
            tone: "demon",
            d: 3,
            r: 1,
            stones: 20,
            companionId: "linyue",
            affection: 4,
            awe: 3,
            msg: "Lin Yue went scarlet and pressed a pouch of Spirit Stones into your hand. “For your silence… please.”",
          },
          {
            label: "Look over her herbs",
            tone: "neutral",
            qi: 14,
            herbs: { grass: 3 },
            msg: "Her healer’s eye had marked the best patches. You came away with three bundles of wild Spirit Grass.",
          },
        ],
      };
    },
  },
  {
    id: "walk_waner_lantern",
    kind: "companion",
    condition: (s) => canMeet(s, "waner"),
    build: (s) => {
      const waner = s.companions.find((c) => c.id === "waner");
      const recruited = Boolean(waner?.recruited);
      return {
        kind: "companion",
        title: recruited ? "Crimson Silk on the Wind" : "The Fox-Eyed Watcher",
        subtitle: recruited ? "Companion Encounter · Ye Wan'er" : "Fated Trail · Ye Wan'er",
        speakerId: "waner",
        text: recruited
          ? "Ye Wan'er sits on a mossy boulder over the valley, spinning a crimson fan. “Walking alone, wearing that gentle face for no one?” She pats the stone beside her. “Take it off for a while. I like the other one better.”"
          : "A woman in crimson gauze watches Cloudpeak from a ruined ridge pavilion, humming. She looks at you once, and her smile sharpens. “Ah. Everyone down there thinks you're a kind young master. I can see your teeth from here.”",
        choices: [
          {
            label: "Sit close and share the view",
            tone: "demon",
            d: 5,
            qi: 20,
            companionId: "waner",
            affection: 6,
            awe: 3,
            msg: "Ye Wan’er laughed softly against your shoulder. “There it is, my saint~ The face I came up here for.”",
          },
          {
            label: "Swap Crimson Moon gossip",
            tone: "neutral",
            r: 2,
            d: 2,
            stones: 28,
            companionId: "waner",
            affection: 3,
            trust: 4,
            msg: "She tossed you a silver seal and three secrets, and the secrets were worth more than the seal.",
          },
          {
            label: "Warn her of the ridge traps",
            tone: "right",
            r: 4,
            qi: 16,
            companionId: "waner",
            trust: 3,
            msg: "Ye Wan’er tilted her head, delighted. “Such a kind young master,” she purred. “Do go on, I adore this act~”",
          },
        ],
      };
    },
  },
  {
    id: "walk_qingxue_sword",
    kind: "companion",
    condition: (s) => s.realmIndex >= 1 && canMeet(s, "qingxue"),
    build: () => ({
      kind: "companion",
      title: "Frost Sword in the Morning Fog",
      subtitle: "Ridge Pavilion · Su Qingxue",
      speakerId: "qingxue",
      text: "Silver sword-light parts the fog ahead. Su Qingxue, Saintess of Azure Peak, finishes a silent form on a granite slab and lowers her blade. “Everyone says my sword was made for one man's story,” she says. “I would like to know what it does in mine.”",
      choices: [
        {
          label: "Cross training blades with her",
          tone: "right",
          r: 5,
          qi: 28,
          companionId: "qingxue",
          affection: 4,
          trust: 6,
          msg: "Ten crisp exchanges in the fog. “One: your footwork is better than mine,” she said. “Two: I will fix that.”",
        },
        {
          label: "Step in and steady her wrist",
          tone: "demon",
          d: 4,
          qi: 18,
          companionId: "qingxue",
          affection: 6,
          awe: 4,
          msg: "Her breath caught. She sheathed the blade at once, with very red ears and a very straight back.",
        },
        {
          label: "Pry ore from her sword-cut",
          tone: "neutral",
          stones: 25,
          resources: { cold_iron: 2, copper_ore: 3 },
          msg: "Her sword had split the granite clean through, and the frost-cut ore came out of the seam like a gift.",
        },
      ],
    }),
  },
  {
    id: "walk_luchen_wine",
    kind: "companion",
    condition: (s) => isRecruited(s, "luchen"),
    build: () => ({
      kind: "companion",
      title: "Two Gourds under the Crag",
      subtitle: "Sworn Brothers · Lu Chen",
      speakerId: "luchen",
      text: "Lu Chen sits astride a pine root with his greatsword beside him and tosses you a wine jug. “Big Brother! Han Feng says I swing like a farmer. Tell me he's wrong. Or tell me how to make him wrong.”",
      choices: [
        {
          label: "Drink and trade heavy-blade stances",
          tone: "right",
          r: 3,
          qi: 24,
          companionId: "luchen",
          affection: 5,
          trust: 6,
          skillXp: { skill: "hunting", amount: 25 },
          msg: "Lu Chen roared with laughter, drank half the jug and by sundown swung like a swordsman. “Han Feng will weep!”",
        },
        {
          label: "Test his guard with a palm",
          tone: "demon",
          d: 3,
          stones: 30,
          companionId: "luchen",
          awe: 6,
          affection: 3,
          msg: "He blocked it, barely, skidding back a full pace, and grinned with fierce delight. “Again, Big Brother!”",
        },
      ],
    }),
  },
  {
    id: "walk_shenlian_cauldron_herbs",
    kind: "companion",
    condition: (s) => canMeet(s, "shenlian"),
    build: (s) => {
      const sl = s.companions.find((c) => c.id === "shenlian");
      const recruited = Boolean(sl?.recruited);
      return {
        kind: "companion",
        title: recruited ? "Shen Lian among the Fire-Orchids" : "The Exiled Alchemist on the Cliff",
        subtitle: "Ridge Apothecary · Shen Lian",
        speakerId: "shenlian",
        text: recruited
          ? "Shen Lian kneels beside a steaming crevice where crimson Fire-Orchids bloom, sleeves pinned back. “Cinnabar Valley called these too dangerous to harvest,” she says without looking up. “Cinnabar Valley calls a great many things dangerous. Usually the things that work.”"
          : "A woman in emerald robes kneels by a steaming crevice, plucking Fire-Orchids with bare fingers. A Cinnabar Pill Valley badge hangs from her belt, its seal deliberately scratched out. “Don't stand there gawking, boy,” she says. “Hold the basket.”",
        choices: [
          {
            label: "Pick the hottest blossom past her",
            tone: "demon",
            d: 4,
            qi: 26,
            companionId: "shenlian",
            affection: 6,
            awe: 3,
            herbs: { orchid: 2 },
            msg: "She took the orchid from your fingers slowly, watching your face. “Steady pulse,” she murmured. “How disappointing.”",
          },
          {
            label: "Feed Wood Qi into the roots",
            tone: "right",
            r: 5,
            qi: 30,
            companionId: "shenlian",
            affection: 4,
            trust: 6,
            herbs: { lotus: 1, grass: 2 },
            msg: "“Hm. Not a complete idiot,” Shen Lian allowed. From her, that was high praise.",
          },
          {
            label: "Collect crystals from the vent",
            tone: "neutral",
            stones: 35,
            resources: { refining_essence: 2, spirit_quartz: 2 },
            msg: "The vent had crusted its lip with sulphur-yellow crystals, warm to the touch and ready for the cauldron.",
          },
        ],
      };
    },
  },
  {
    id: "walk_ruoxi_glaive_waterfall",
    kind: "companion",
    condition: (s) => canMeet(s, "ruoxi"),
    build: () => ({
      kind: "companion",
      title: "Cleaving the Cataract",
      subtitle: "Ridge Waterfall · Bai Ruoxi",
      speakerId: "ruoxi",
      text: "Beneath a roaring waterfall, Bai Ruoxi swings her heavy Frostveil glaive into the falling torrent, over and over, soaked to the skin. “After my elders sold me, I trained under a fall like this every night, in my head,” she shouts over the roar. “Now I train for real. Join me or get out of the spray.”",
      choices: [
        {
          label: "Match her strike for strike",
          tone: "right",
          r: 5,
          qi: 32,
          companionId: "ruoxi",
          affection: 5,
          awe: 6,
          msg: "Your twin strikes split the falling water in half. Ruoxi laughed, breathless. “Forty-eight. Again.”",
        },
        {
          label: "Throw your cloak round her",
          tone: "demon",
          d: 4,
          qi: 24,
          companionId: "ruoxi",
          affection: 7,
          trust: 4,
          msg: "The fierce northerner went quiet, clutched the cloak shut, and did not give it back.",
        },
        {
          label: "Fish cold iron from the pool",
          tone: "neutral",
          stones: 34,
          resources: { cold_iron: 3 },
          skillXp: { skill: "mining", amount: 30 },
          msg: "The plunge pool had tumbled its iron smooth. You came up with a fistful of dense, river-tempered nuggets.",
        },
      ],
    }),
  },
  {
    id: "walk_qingcheng_pavilion_scroll",
    kind: "companion",
    condition: (s) => canMeet(s, "qingcheng"),
    build: () => ({
      kind: "companion",
      title: "Ciphers under the Red Maples",
      subtitle: "Maple Overlook · Gu Qingcheng",
      speakerId: "qingcheng",
      text: "Gu Qingcheng has claimed a cliffside gazebo, surrounded by falling maple leaves and ledgers written in an Upper Court cipher she was never supposed to take with her. She sips osmanthus wine. “Sit, Sovereign. I've found three people who think they are secretly very important. Let's decide which of them is right.”",
      choices: [
        {
          label: "Take her cup as mountain tax",
          tone: "demon",
          d: 5,
          stones: 48,
          companionId: "qingcheng",
          affection: 7,
          awe: 4,
          msg: "“Paid in full, with interest,” Gu Qingcheng said, sliding a purse across the table. “I shall want a receipt.”",
        },
        {
          label: "Work the caravan routes together",
          tone: "right",
          r: 4,
          stones: 55,
          companionId: "qingcheng",
          trust: 6,
          affection: 4,
          msg: "Between her cipher and your memory, you found a Jade Harbour route nobody else had noticed.",
        },
        {
          label: "Gather the fallen maple timber",
          tone: "neutral",
          resources: { ironwood: 3, spirit_ink: 2 },
          skillXp: { skill: "logging", amount: 32 },
          msg: "Seasoned spirit-maple, and a crust of red resin that would grind into fine ink.",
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
        title: `${fav.name}'s Ridge Picnic`,
        subtitle: "Crowned Favourite · Private Trail",
        speakerId: fav.id,
        text: `Beneath a blossoming peach tree on the cloud-ridge, ${fav.name} waves you over to a silk mat set with warm wine and pastries. The Golden Lotus Hairpin glints in her hair. “No disciples, no petitions, no heavens,” she says. “Just this, for an hour.”`,
        choices: [
          {
            label: "Rest your head in her lap",
            tone: "demon",
            d: 4,
            r: 2,
            qi: 42,
            stones: 30,
            companionId: fav.id,
            affection: 8,
            trust: 5,
            msg: `${fav.name} combed your hair with her fingers and talked about nothing at all, and the hour quietly became two.`,
          },
          {
            label: "Circulate Qi together above the clouds",
            tone: "right",
            r: 6,
            qi: 52,
            companionId: fav.id,
            affection: 6,
            trust: 6,
            msg: `Your Qi and ${fav.name}’s found one rhythm, and peach petals drifted down around you without a sound.`,
          },
        ],
      };
    },
  },
  {
    id: "walk_sutang_terrace",
    kind: "companion",
    condition: (s) => isRecruited(s, "sutang"),
    build: () => ({
      kind: "companion",
      title: "Gossip on the Tea Terrace",
      subtitle: "Ridge Tea Terrace · Su Tang",
      speakerId: "sutang",
      text: "Su Tang is picking tea on the high terrace, though mostly she is watching the road. “Two Alliance disciples came through Qingyun yesterday asking about ‘the demon of Cloudpeak’,” she says brightly. “I told them he was very handsome and very polite. They looked so confused.”",
      choices: [
        {
          label: "Pick tea and ask for more",
          tone: "neutral",
          stones: 30,
          herbs: { grass: 2 },
          companionId: "sutang",
          trust: 5,
          affection: 3,
          msg: "Three names, one rumour and a full basket. “You didn’t hear any of it from me,” she added.",
        },
        {
          label: "“Best scout on the mountain”",
          tone: "right",
          r: 3,
          qi: 20,
          companionId: "sutang",
          affection: 6,
          msg: "Su Tang pretended not to be pleased, and failed completely.",
        },
        {
          label: "Feed the Alliance a better rumour",
          tone: "demon",
          d: 4,
          stones: 40,
          companionId: "sutang",
          awe: 5,
          msg: "By nightfall those Alliance disciples were hunting a demon two provinces away.",
        },
      ],
    }),
  },
  {
    id: "walk_hanfeng_gourd",
    kind: "companion",
    condition: (s) => isRecruited(s, "hanfeng"),
    build: () => ({
      kind: "companion",
      title: "The Old Guard at the Lookout",
      subtitle: "Sworn Brothers · Han Feng",
      speakerId: "hanfeng",
      text: "Han Feng sits on the lookout rock with his wine gourd, stripped to the waist, slapping his own forearms with a bamboo rod the way the Imperial Guard tempers its recruits. “Twenty years I guarded men who didn't deserve it,” he says. “Thought I'd try guarding one who might.”",
      choices: [
        {
          label: "Take up the rod beside him",
          tone: "right",
          r: 3,
          qi: 30,
          companionId: "hanfeng",
          affection: 4,
          trust: 6,
          skillXp: { skill: "tempering", amount: 28 },
          msg: "An hour of bamboo and grit. Han Feng nodded once, which from him is a speech. “Not bad, Sect Master. Heh.”",
        },
        {
          label: "Ask what those men did",
          tone: "neutral",
          stones: 35,
          companionId: "hanfeng",
          trust: 4,
          affection: 3,
          msg: "He told you between swallows. Some of those men still sit in power.",
        },
      ],
    }),
  },
  {
    id: "walk_huaqian_shadow",
    kind: "companion",
    condition: (s) => isRecruited(s, "huaqian"),
    build: () => ({
      kind: "companion",
      title: "A Shadow that Keeps Pace",
      subtitle: "Ridge Path · Hua Qian",
      speakerId: "huaqian",
      text: "For half the walk you have heard a second set of footsteps matching yours exactly. Finally Hua Qian drops out of a pine and falls into step. “Three places on this path where I could have killed you,” she says. “I'm telling you so you'll fix them. Don't make it a habit.”",
      choices: [
        {
          label: "Ask her to show you all three",
          tone: "right",
          r: 4,
          qi: 26,
          companionId: "huaqian",
          trust: 7,
          msg: "She showed you. Then a fourth. “Was saving that one.”",
        },
        {
          label: "“I left them open to bring you”",
          tone: "demon",
          d: 4,
          stones: 30,
          companionId: "huaqian",
          affection: 6,
          awe: 4,
          msg: "Hua Qian stopped walking. Then she laughed, the real laugh, and kept closer to you the rest of the way.",
        },
      ],
    }),
  },

  // ---------------------------------------------------------------------------
  // Steles, ruins and memories of the old Cloudpeak
  // ---------------------------------------------------------------------------
  {
    id: "walk_dao_stele",
    kind: "stele",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(18, Math.round(r.baseGain * 3.5));
      return {
        kind: "stele",
        title: "A Stele of the Old Cloudpeak",
        subtitle: "Ancient Inscription · Ridge Summit",
        text: "Half buried in wild orchids stands a weathered stele from the first Cloudpeak, ten thousand years old. Most of it is a breathing method. The line at the top, where the sect founder signed it, has been scraped away so smoothly the stone shines. You remember writing it.",
        choices: [
          {
            label: "Trace the strokes with your breath",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: "Your hand remembered the strokes before your mind did, and a knot in your meridians came loose.",
          },
          {
            label: "Rip the old sect seal free",
            tone: "demon",
            d: 6,
            qi: Math.round(qiBonus * 1.2),
            stones: 26,
            msg: "The seal knew its old master. It emptied itself into you in one long, hot breath.",
          },
          {
            label: "Copy the seal-runes down",
            tone: "neutral",
            skillXp: { skill: "scribing", amount: 30 },
            resources: { spirit_ink: 3, runic_sand: 2 },
            msg: "Clean talisman geometry, in your own old hand. The Talisman Pavilion will never guess whose.",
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
        title: "Cairn of the Seven Elders",
        subtitle: "Sword Monument · Windswept Pass",
        text: "Seven greatswords stand in a ring of white river stones, humming a chord whenever the wind passes through their hilts. They belonged to your first seven elders. Four of them led the torches up the mountain the night Cloudpeak burned. Three died at your side. You cannot remember which swords are which.",
        choices: [
          {
            label: "Temper your sword-heart among them",
            tone: "right",
            r: 6,
            qi: qiBonus,
            msg: "Seven sword-intents, loyal and traitor alike, rang through you and left your Qi sea finer.",
          },
          {
            label: "Pry the starsteel from the pommels",
            tone: "demon",
            d: 5,
            stones: 48,
            resources: { starsteel: 2, cold_iron: 3 },
            skillXp: { skill: "forging", amount: 30 },
            msg: "They owe you that much. The traitors’ gems came out easiest.",
          },
        ],
      };
    },
  },
  {
    id: "walk_memory_old_courtyard",
    kind: "stele",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(20, Math.round(r.baseGain * 3.8));
      return {
        kind: "stele",
        title: "The Courtyard You Remember",
        subtitle: "Past Life · Fragment of Memory",
        text:
          "Below the ridge, under ten thousand years of moss, lie the foundations of a small courtyard: a well, a stone table, a pine split by old fire. A memory surfaces whole. A disciple once sat at this table and swore she would follow you past the end of the sky. Three months later, the Correction came." +
          (pastRevealed(s)
            ? "\n\nSince the Tribunal, you are not the only one who comes here. Someone has swept the table and left a cup of tea on it, still faintly warm, and a slip of paper weighted with a pebble, in a junior’s careful hand: For the Founder. We know now."
            : ""),
        choices: [
          {
            label: "Sweep the table and sit awhile",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: "The memory hurt less afterwards, and your Dao Heart stood steadier for it.",
          },
          {
            label: "Burn it clean and claim the ground",
            tone: "demon",
            d: 5,
            stones: 40,
            resources: { spirit_quartz: 2 },
            msg: "Nothing is sacred that the Script can turn. You will build something new here, and this time it will stand.",
          },
          {
            label: "Draw up the old well water",
            tone: "neutral",
            qi: Math.round(qiBonus * 0.8),
            herbs: { lotus: 1 },
            msg: "Ten thousand years, and the water is still sweet.",
          },
        ],
      };
    },
  },
  {
    id: "walk_disciple_graves",
    kind: "stele",
    condition: (s) => s.realmIndex >= 2,
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(26, Math.round(r.baseGain * 4));
      return {
        kind: "stele",
        title: "Graves with No Names",
        subtitle: "Past Life · Cloudpeak's Dead",
        text: pastRevealed(s)
          ? "On a terrace that has a path to it now, a hundred grave markers stand in rows. Every name was erased by the Correction: not chipped away, simply gone. But since the Tribunal the sect has come here, and the markers are scrubbed, and incense burns at the head of each row, and on the first stone someone has chalked, in large uneven characters, Cloudpeak’s First Generation. They do not know the names. They are waiting, very politely, for you to tell them."
          : "On a terrace no path leads to, a hundred grave markers stand in rows. Every name has been erased: not chipped away, simply gone, as though the stone had never been carved. Only one marker is untouched, and it is blank by design. You had it made for yourself, before the end, as a joke.",
        choices: [
          {
            label: "Name every grave you remember",
            tone: "right",
            r: 7,
            qi: qiBonus,
            msg: "You remembered thirty-one. That is thirty-one more than Heaven allowed.",
          },
          {
            label: "Carve your name on your marker",
            tone: "demon",
            d: 6,
            qi: Math.round(qiBonus * 1.1),
            stones: 30,
            msg: "The chisel bit deep and the strokes held. Let the Script try to erase you twice.",
          },
          {
            label: "Plant wild orchids between the rows",
            tone: "neutral",
            herbs: { orchid: 2, grass: 1 },
            skillXp: { skill: "foraging", amount: 30 },
            msg: "Next spring the terrace will bloom red between the rows, whether anyone visits or not.",
          },
        ],
      };
    },
  },

  // ---------------------------------------------------------------------------
  // Signs of the Heavenly Script
  // ---------------------------------------------------------------------------
  {
    id: "walk_celestial_crane",
    kind: "omen",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(22, Math.round(r.baseGain * 4));
      return {
        kind: "omen",
        title: "A Crane Drops a Jade Slip",
        subtitle: "Omen · Cloudpeak Ridge",
        text: "A snow-feathered crane glides overhead and drops a warm jade slip at your feet. It holds a breathing diagram and a dedication: “For the young hero who climbs Cloudpeak Ridge.” The crane was aiming for someone else. Fate Sight shows the gold thread on the slip, bent toward the valley road. It landed on you.",
        choices: [
          {
            label: "Study the breathing diagram",
            tone: "right",
            r: 4,
            qi: qiBonus,
            msg: "A borrowed miracle, honestly used. The diagram settled into your breath like an old habit.",
          },
          {
            label: "Crush the slip for its essence",
            tone: "demon",
            d: 4,
            stones: 45,
            resources: { refining_essence: 2 },
            msg: "Some hero will climb the ridge tomorrow and find nothing at all.",
          },
        ],
      };
    },
  },
  {
    id: "walk_script_ink_rain",
    kind: "omen",
    condition: (s) => s.realmIndex >= 1,
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(24, Math.round(r.baseGain * 4.2));
      return {
        kind: "omen",
        title: "Rain that Leaves Ink",
        subtitle: "Heavenly Script · Correction",
        text: "Out of a clear sky, a short shower falls on the ridge path, and only on the ridge path. Where the drops land on your sleeve they leave faint black marks that look almost like characters. Before they fade you read one word: villain.",
        choices: [
          {
            label: "Shield the herbs from the ink",
            tone: "right",
            r: 5,
            qi: qiBonus,
            herbs: { grass: 2 },
            msg: "The plants under your sleeve stayed green. Heaven’s ink can be turned aside.",
          },
          {
            label: "Bottle Heaven’s ink",
            tone: "demon",
            d: 5,
            resources: { spirit_ink: 4 },
            skillXp: { skill: "scribing", amount: 30 },
            msg: "Talismans written in Heaven’s own ink. The Talisman Pavilion will be very interested.",
          },
          {
            label: "Walk on and let it soak in",
            tone: "neutral",
            qi: Math.round(qiBonus * 1.2),
            msg: "The word sank into your skin and was gone. You have been called worse by better.",
          },
        ],
      };
    },
  },
  {
    id: "walk_golden_thread_traveler",
    kind: "omen",
    condition: (s) => s.realmIndex >= 2,
    build: () => ({
      kind: "omen",
      title: "A Lucky Traveller",
      subtitle: "Fate Sight · Minor Son of Fortune",
      text: "A young porter climbing toward Qingyun trips on a root, falls, and lands with his hand on a buried pouch of Spirit Stones. He is the third such accident you have watched him have today. To Fate Sight his thread is a thin, bright gold: not a Son of Destiny, but a minor favourite, something Heaven is practising on.",
      choices: [
        {
          label: "Point him to his next find",
          tone: "right",
          r: 5,
          qi: 24,
          stones: 20,
          msg: "He bowed six times. Some luck is harmless, and deserves a kind word.",
        },
        {
          label: "Walk beside him and steal his luck",
          tone: "demon",
          d: 5,
          stones: 55,
          resources: { spirit_quartz: 2 },
          msg: "The next pouch fell at your feet instead of his. Gold threads bend easily.",
        },
        {
          label: "Hire him as a scout",
          tone: "neutral",
          stones: 35,
          skillXp: { skill: "foraging", amount: 30 },
          msg: "A scout who keeps tripping over treasure is worth any wage the Shadow Intelligence Hall pays.",
        },
      ],
    }),
  },
  {
    id: "walk_hidden_hotspring_grotto",
    kind: "omen",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      const qiBonus = Math.max(28, Math.round(r.baseGain * 4.5));
      return {
        kind: "omen",
        title: "The Jade-Mist Grotto",
        subtitle: "Hidden Spring · Cloudpeak Cliff",
        text: "Behind a curtain of wisteria lies a mineral pool fed by Cloudpeak's deep dragon vein. You built a bathhouse here once. The roof is gone, but the steps you cut into the rock are still worn smooth by feet that have been dust for ten thousand years.",
        choices: [
          {
            label: "Soak until the fatigue lifts",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: "Warm mineral Qi washed through all twelve meridians, and the old steps felt like home under your feet.",
          },
          {
            label: "Ward it for your household alone",
            tone: "demon",
            d: 5,
            qi: Math.round(qiBonus * 0.9),
            stones: 40,
            msg: "A private seal on the wisteria, and a promise of quiet evenings to come.",
          },
          {
            label: "Dredge the pool for quartz",
            tone: "neutral",
            stones: 38,
            resources: { spirit_quartz: 4, refining_essence: 1 },
            skillXp: { skill: "mining", amount: 28 },
            msg: "The spring floor gave up a handful of warm, milky Spirit Quartz.",
          },
        ],
      };
    },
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
        title: "A Star-Core in the Bamboo",
        subtitle: "Heavenly Phenomenon · Fallen Star",
        text: "A fist-sized lump of violet star-metal smokes in a fresh crater beside the path. Treasures fall from the sky for Sons of Destiny all the time. This one landed on the villain's mountain. Either Heaven's aim is slipping, or the Script is shifting around you.",
        choices: [
          {
            label: "Drink in its starlight",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: "Starlight poured through your meridians and widened your dantian.",
          },
          {
            label: "Quench it into Starsteel",
            tone: "neutral",
            stones: 45,
            resources: { starsteel: 3, spirit_quartz: 3 },
            skillXp: { skill: "mining", amount: 40 },
            msg: "Mountain dew hissed on the violet metal, and the fallen star cooled into pure Starsteel.",
          },
        ],
      };
    },
  },

  // ---------------------------------------------------------------------------
  // Gathering finds and beasts
  // ---------------------------------------------------------------------------
  {
    id: "walk_spirit_vein_outcrop",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "A Seam Opened by Landslide",
      subtitle: "Wild Ridge Vein · Gathering Find",
      text: "Last night's landslide tore open the cliffside and exposed a seam of spirit copper threaded with wild Jade Lotus buds and spirit bamboo shoots. The old Cloudpeak mined this vein. Their chisel marks are still in the rock.",
      choices: [
        {
          label: "Mine the seam beside their marks",
          tone: "neutral",
          stones: 32,
          resources: { copper_ore: 5, spirit_quartz: 2 },
          skillXp: { skill: "mining", amount: 32 },
          msg: "Clean ore from the cliff seam, cut beside chisel marks ten thousand years old.",
        },
        {
          label: "Harvest the herbs and shoots gently",
          tone: "right",
          r: 3,
          herbs: { grass: 2, lotus: 1 },
          resources: { spirit_bamboo: 4 },
          skillXp: { skill: "logging", amount: 28 },
          msg: "Not a leaf bruised: mountain herbs, a Jade Lotus bud and an armful of spirit bamboo.",
        },
      ],
    }),
  },
  {
    id: "walk_thunder_struck_pine",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "The Pine that Took Your Lightning",
      subtitle: "Rare Timber · Storm Crag",
      text: "A thousand-year cliff pine, split by violet tribulation lightning, still smoulders with golden sap. The strike came the night of your last breakthrough, and missed you by a hundred paces. The pine was not so lucky.",
      choices: [
        {
          label: "Harvest the charred heartwood",
          tone: "neutral",
          stones: 30,
          resources: { ironwood: 4, spirit_bamboo: 3 },
          skillXp: { skill: "logging", amount: 38 },
          msg: "Thunder-tempered timber, still warm, with golden sap that will sing in the Forge.",
        },
        {
          label: "Swallow the leftover lightning",
          tone: "demon",
          d: 5,
          qi: 46,
          stones: 25,
          msg: "Heaven’s lightning, taken at second hand. It tasted of iron and spite.",
        },
      ],
    }),
  },
  {
    id: "walk_injured_spirit_stag",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "A Stag in the Iron-Vines",
      subtitle: "Beast Trail · Misty Hollow",
      text: "A silver-antlered stag with jade-green eyes is tangled in iron-vine brambles beside a patch of wild Blood Orchids. It stops struggling when it sees you, and simply waits.",
      choices: [
        {
          label: "Cut the stag free",
          tone: "right",
          r: 6,
          qi: 34,
          herbs: { lotus: 1, grass: 2 },
          msg: "It bowed its silver antlers and nudged a cluster of Jade Lotus toward you.",
        },
        {
          label: "Hunt it, orchids and all",
          tone: "demon",
          d: 6,
          stones: 36,
          herbs: { orchid: 2 },
          resources: { beast_core: 2, beast_hide: 4 },
          skillXp: { skill: "hunting", amount: 38 },
          msg: "A swift hunt and a rich one: cores, a silver hide and the orchids it had been lying on.",
        },
      ],
    }),
  },
  {
    id: "walk_wandering_peddler",
    kind: "forage",
    build: (s) => ({
      kind: "forage",
      title: "The Pedlar with the Gourd",
      subtitle: "Mountain Trader · Cloud Bridge",
      text: [
        "A white-browed pedlar with rattling bamboo baskets stops you on the cloud bridge. “They say a gentle young master lives up here now,” he says, squinting at you. “Kind to old men. Pays fair prices.” He waits hopefully.",
        "A white-browed pedlar with rattling bamboo baskets is crossing the cloud bridge toward you, and stops dead halfway. “They say the master up here is a demon,” he blurts, before he can stop himself. Then he sees your face properly, and goes grey to the lips. “Not that I believe it, Sovereign. Not a word. A fine, fair demon.” He waits, shaking slightly, and hopeful in spite of it.",
        "A white-browed pedlar with rattling bamboo baskets sees you on the cloud bridge and goes down on both knees among his wares. “Sovereign,” he says to the planks. “Every pedlar in the Nine Provinces knows that face now. My son made me swear that if I ever met you, I’d sell you my best and say thank you.” He looks up, terrified and proud. “He says the roads are safe since you. I’d like to sell you something.”",
      ][walkStanding(s)],
      choices: [
        {
          label: "Pay fair, find the hidden roots",
          tone: "right",
          r: 4,
          herbs: { lotus: 2, orchid: 1, grass: 2 },
          msg: "Under the common herbs he had tucked Jade Lotus and a Blood Orchid. He sold you those at a fair price too.",
        },
        {
          label: "Let him see behind the smile",
          tone: "demon",
          d: 5,
          stones: 52,
          resources: { beast_core: 2, spirit_ink: 3, refining_essence: 2 },
          msg: walkStanding(s) ? "He decided the rumours had undersold you, and handed over his best wares without haggling once." : "He decided the rumours were wrong and handed over his best wares without haggling once.",
        },
      ],
    }),
  },
  {
    id: "walk_cloud_ape_troop",
    kind: "skirmish",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      return {
        kind: "skirmish",
        title: "Cloud Apes on the Ledge",
        subtitle: "Beast Troop · Upper Crags",
        text: "A troop of white-maned cloud apes blocks the narrow ledge, the old silverback beating his chest. They have nested here since before the first Cloudpeak, and they have never once let a cultivator pass without a fight.",
        choices: [
          {
            label: "Face the silverback bare-handed",
            tone: "right",
            r: 5,
            qi: Math.max(18, Math.round(r.baseGain * 2.5)),
            stones: 20,
            msg: "He yielded the ledge with a grunt of respect. The troop will remember you.",
          },
          {
            label: "Drive them off and take the peaches",
            tone: "demon",
            d: 5,
            stones: 40,
            resources: { beast_hide: 2, spirit_peach: 3 },
            skillXp: { skill: "hunting", amount: 30 },
            msg: "Spirit peaches, a little bruised, and a troop screaming insults from the cliffs above.",
          },
          {
            label: "Toss them fruit and climb round",
            tone: "neutral",
            herbs: { grass: 2 },
            skillXp: { skill: "foraging", amount: 25 },
            msg: "A longer way round, but it ran through good herbs.",
          },
        ],
      };
    },
  },

  // ---------------------------------------------------------------------------
  // Wandering cultivators
  // ---------------------------------------------------------------------------
  {
    id: "walk_rogue_cultivators",
    kind: "skirmish",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      return {
        kind: "skirmish",
        title: "Toll-Bandits at the Stone Arch",
        subtitle: "Ridge Ambush · Rogue Cultivators",
        text: [
          "Three ragged rogue cultivators step out from behind a stone arch, waving stolen sect talismans. “Toll for the path, pretty young master,” their leader sneers. You have read this scene before. In it, the bandits are usually there to make a hero look good.",
          "Three ragged rogue cultivators step out from behind a stone arch, waving stolen sect talismans. “Toll for the path, pretty young ma…” Their leader sees your face and the word dies in his mouth. The talisman in his hand begins, very slightly, to shake. You have read this scene before. In it, the bandits never recognise the villain in time.",
          "Three ragged rogue cultivators step out from behind a stone arch, see who is on the path, and drop their stolen talismans in the dust as one man. Their leader throws himself flat. “Sovereign! We were waiting for a merchant! Any merchant! Not you, never you, we would never!” Behind him the other two are trying to kneel and flee at the same time. The Script wrote these men to make a hero look good. It did not write you.",
        ][walkStanding(s)],
        choices: [
          {
            label: "Snap his blade and lecture them",
            tone: "right",
            r: 6,
            stones: 38,
            qi: Math.max(15, Math.round(r.baseGain * 2)),
            msg: "Their blades clattered into the brush, and they sat through the whole lecture.",
          },
          {
            label: "Strip them and send them kowtowing",
            tone: "demon",
            d: 6,
            stones: 58,
            resources: { beast_hide: 3, spirit_ink: 2 },
            msg: "Everything they had is yours now, and they kowtowed all the way down the ridge.",
          },
          {
            label: "Slip round through the pines",
            tone: "neutral",
            herbs: { orchid: 1, grass: 2 },
            skillXp: { skill: "hunting", amount: 25 },
            msg: "You came out the far side with herbs in your sleeve. They are still waiting at the arch.",
          },
        ],
      };
    },
  },
  {
    id: "walk_rival_sect_spy",
    kind: "skirmish",
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      return {
        kind: "skirmish",
        title: "A Scout Sketching Your Wards",
        subtitle: "Counter-Espionage · Western Cliff",
        text: [
          "High in a watch-pine, a scout with a Righteous Alliance token is sketching the layout of your Spirit Vein onto silk. His notes, in the margin, describe the sect master as “soft, bookish, harmless.” He is going to be so disappointed.",
          "High in a watch-pine, a scout with a Righteous Alliance token is sketching the layout of your Spirit Vein onto silk. His margin notes on the sect master run to half a page and are underlined twice: “Unreadable. Do not approach alone. Do not meet his eyes.” He has not yet noticed that you are reading them over his shoulder.",
          "High in a watch-pine, a scout with a Righteous Alliance token is sketching the layout of your Spirit Vein onto silk with a trembling brush. His orders, pinned to the branch, say that eleven scouts before him did not come back, and that the Alliance would be grateful for any detail at all about the Sovereign’s defences. In the margin, in his own hand, he has written a farewell to his mother.",
        ][walkStanding(s)],
        choices: [
          {
            label: "Bring him down for the Law Hall",
            tone: "right",
            r: 6,
            stones: 42,
            qi: Math.max(18, Math.round(r.baseGain * 2.5)),
            msg: "A clean capture. His notes made the whole Law Hall laugh.",
          },
          {
            label: "Swap his map for a false one",
            tone: "demon",
            d: 7,
            stones: 66,
            resources: { spirit_ink: 3, runic_sand: 3 },
            msg: "He fled with a map that leads straight into your best trap.",
          },
        ],
      };
    },
  },
  {
    id: "walk_alliance_demon_hunter",
    kind: "skirmish",
    condition: (s) => s.realmIndex >= 2,
    build: (s) => {
      const r = REALMS[s.realmIndex] ?? REALMS[0];
      return {
        kind: "skirmish",
        title: "A Demon Hunter Asks for Directions",
        subtitle: "Wandering Cultivator · Ridge Road",
        text: [
          "A young swordsman in Righteous Alliance white stops you on the road. “Brother, I'm hunting the demon of Cloudpeak. They say he's a monster who eats disciples' hearts.” He looks you over: plain robes, gentle face. “You should get home. It's not safe here.”",
          "A young swordsman in Righteous Alliance white stops you on the road. “Brother, I'm hunting the demon of Cloudpeak. They say he’s taken a realm already, and eats…” He looks at you properly, and stops: at the robes, the eyes, the face from the notices pasted on every crossroads shrine. His hand goes to his sword and stays there, white at the knuckles. “You’re…” He swallows. “You’re taller than the portrait.”",
          "A young swordsman in Righteous Alliance white is waiting on the road, alone, and when he sees you he goes down on one knee and lays his sword across his palms. “They sent me to hunt you,” he says, very fast, “because nobody senior would come. Half the Alliance halls pray to be overlooked by you now.” He looks up. “I don’t want to die for men who sent me in their place. I came to ask if Cloudpeak takes swordsmen.”",
        ][walkStanding(s)],
        choices: [
          {
            label: "Tell him the truth about Cloudpeak",
            tone: "right",
            r: 6,
            qi: Math.max(16, Math.round(r.baseGain * 2.2)),
            stones: 25,
            msg: "He did not believe a word until he reached the gate and heard the disciples laughing. He went home thoughtful.",
          },
          {
            label: "Kindly send him down the wrong road",
            tone: "demon",
            d: 5,
            stones: 45,
            resources: { spirit_ink: 2 },
            msg: "He thanked you warmly and walked straight into a bog. His dropped satchel was well stocked.",
          },
          {
            label: "Ask him about the Alliance",
            tone: "neutral",
            qi: Math.max(14, Math.round(r.baseGain * 2)),
            stones: 30,
            msg: "He talked for an hour. The Alliance is more frightened of you than you knew.",
          },
        ],
      };
    },
  },

  // ---------------------------------------------------------------------------
  // The world around the road: what the people say of you, and the season
  // ---------------------------------------------------------------------------
  {
    id: "walk_overheard",
    kind: "omen",
    condition: (s) => Boolean(freshRumour(s)),
    build: (s) => {
      const r = freshRumour(s)!;
      const mate = s.walkWith ? s.companions.find((c) => c.id === s.walkWith && c.recruited) : undefined;
      const aside = mate
        ? mate.gender === "female"
          ? `\n\n${mate.name} has heard it too. She says nothing, but she takes your arm on the way out, in full view of the whole room, and lifts her chin as if daring them to guess.`
          : `\n\n${mate.name} has heard it too. He says nothing, but on the way out he claps a hand on your shoulder in full view of the room, and grins when every head turns.`
        : "";
      return {
        kind: "omen",
        title: "Overheard at the Waystation",
        subtitle: "Word of You · The Road",
        text: `The waystation’s common room is full of porters and carters waiting out the weather, and none of them know your face. They are talking about you anyway.\n\n${r.road}${aside}`,
        seenKey: `walkhook:rumour:${r.key}`,
        choices: [
          { label: "Buy the room a round, unnamed", tone: "right", r: 3, qi: 20, stones: 10, msg: "The carters drank to the Sovereign of Cloudpeak, not knowing he paid. It was the best toast you have ever had." },
          { label: "Let them see who you are", tone: "demon", d: 3, qi: 22, msg: "The room went silent, then rose to its feet as one. You left them talking about it, and by nightfall the tale had grown in the telling." },
          { label: "Listen, and keep walking", tone: "neutral", qi: 26, msg: "You drank your tea and heard yourself become a story. The road felt lighter after." },
        ],
      };
    },
  },
  {
    id: "walk_weather",
    kind: "omen",
    build: () => {
      const w = WEATHER[currentSeason()];
      return {
        kind: "omen",
        title: w.title,
        subtitle: "The Season · Ridge Walk",
        text: w.text,
        choices: [
          { label: "Walk on and breathe it in", tone: "neutral", qi: 30, msg: w.msg },
          { label: "Sit at the roadside and cultivate", tone: "right", r: 1, qi: 24, skillXp: { skill: "meditation", amount: 24 }, msg: "The season moved through you while you sat, and you let it." },
        ],
      };
    },
  },
];

export function generateSpiritWalkEncounter(state: GameState, opts: { road?: string; zoneId?: string } = {}): SpiritWalkEncounter {
  const tag = () => `${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
  // Half the encounters are moments with the one walking beside you (data/walkMoments.ts).
  const mate = state.walkWith ? state.companions.find((c) => c.id === state.walkWith && c.recruited) : undefined;
  const mood = mate ? moodInForce(state, mate) : undefined;
  if (mate && Math.random() < (mood ? WALK_MOMENT_TUNING.moodShare : WALK_MOMENT_TUNING.withShare)) {
    const moment = generateWalkMoment(state, mate, undefined, undefined, { road: opts.road, mood });
    if (moment) return { ...moment, id: `walk_with_${mate.id}_${tag()}` };
  }
  // On a journey's road, only what reads true away from the ridge, told on that road.
  const onRoad = (b: Omit<SpiritWalkEncounter, "id">) =>
    opts.road ? { ...b, subtitle: `${(b.subtitle ?? "").split(" · ")[0]} · ${opts.road}`, ...(opts.zoneId ? { zoneId: opts.zoneId } : {}) } : b;
  // Word of a deed of yours, fresh on the people's lips, is overheard before anything else.
  const heard = WALK_TEMPLATES.find((t) => t.id === "walk_overheard");
  if (heard && heard.condition?.(state) && Math.random() < 0.6) {
    return { ...onRoad(heard.build(state)), id: `walk_${heard.id}_${tag()}`, templateKey: `walk:${heard.id}` };
  }
  // Walking with someone: only they are with you (owner, Dec 2026: “other companions snuck in while I was walking with
  // another”), so no chance meetings with anyone else of the sect.
  const eligible = WALK_TEMPLATES.filter(
    (t) => (!t.condition || t.condition(state)) && (!opts.road || ROAD_SAFE.has(t.id)) && !(mate && t.kind === "companion")
  );
  // The one seen longest ago (GameState.walkSeen): every encounter has its turn before any comes round again.
  const picked =
    pickLeastSeen(eligible, (t) => `walk:${t.id}`, state.walkSeen) ??
    WALK_TEMPLATES.find((t) => t.id === "walk_dao_stele") ??
    WALK_TEMPLATES[0];
  return { ...onRoad(picked.build(state)), id: `walk_${picked.id}_${tag()}`, templateKey: `walk:${picked.id}` };
}
