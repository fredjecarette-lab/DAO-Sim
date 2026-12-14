import { getCompanionPack } from "./companions";
import { pickFresh } from "../game/freshPick";
import { GameState, SpiritWalkEncounter } from "../types/game";
import { REALMS } from "./gameData";
import { WALK_MOMENT_TUNING, generateWalkMoment } from "./walkMoments";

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
          ? "Lin Yue kneels beside a dew-heavy fern on the cliff trail, a basket on her arm. When she sees you come through the mist her shoulders loosen. “I keep thinking someone is following me,” she admits. “Then you appear, and I stop thinking it.”"
          : "A slender girl in pale green linen shelters beneath an old pine, clutching a healer's satchel and glancing back down the mountain road as if something might be coming up it. Fate Sight shows her thread: a soft red, tied to someone far away, with a small black knot near the end.",
        choices: [
          {
            label: "Share your gourd of spirit tea and walk together",
            tone: "right",
            r: 4,
            qi: 18,
            companionId: "linyue",
            affection: 5,
            trust: 5,
            herbs: { grass: 2 },
            msg: "Lin Yue smiled over the shared tea and pointed out two clumps of Spirit Grass you had walked past (+5 Affection, +5 Trust, +2 Spirit Grass).",
          },
          {
            label: "Tease her about sneaking out past curfew",
            tone: "demon",
            d: 3,
            r: 1,
            stones: 20,
            companionId: "linyue",
            affection: 4,
            awe: 3,
            msg: "Lin Yue flushed and pressed a pouch of Spirit Stones into your hand 'for your silence' (+4 Affection, +20 Stones).",
          },
          {
            label: "Look over the herbs she found and move on",
            tone: "neutral",
            qi: 14,
            herbs: { grass: 3 },
            msg: "A healer's eye for herbs: three bundles of wild Spirit Grass (+3 Spirit Grass, +14 Qi).",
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
            label: "Sit close and tell her the view is better from here",
            tone: "demon",
            d: 5,
            qi: 20,
            companionId: "waner",
            affection: 6,
            awe: 3,
            msg: "Ye Wan'er laughed softly against your shoulder (+6 Affection, +20 Qi).",
          },
          {
            label: "Trade gossip about the Crimson Moon sect over plum wine",
            tone: "neutral",
            r: 2,
            d: 2,
            stones: 28,
            companionId: "waner",
            affection: 3,
            trust: 4,
            msg: "She tossed you a silver seal and three secrets worth more than the seal (+28 Stones, +4 Trust).",
          },
          {
            label: "Keep a courteous distance and warn her off the sect's traps",
            tone: "right",
            r: 4,
            qi: 16,
            companionId: "waner",
            trust: 3,
            msg: "Ye Wan'er tilted her head, delighted by the performance (+3 Trust, +16 Qi).",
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
          label: "Cross training blades and refine your sword intent together",
          tone: "right",
          r: 5,
          qi: 28,
          companionId: "qingxue",
          affection: 4,
          trust: 6,
          msg: "Ten crisp exchanges, and her form came out sharper for it (+28 Qi, +6 Trust).",
        },
        {
          label: "Step inside her guard and steady her wrist",
          tone: "demon",
          d: 4,
          qi: 18,
          companionId: "qingxue",
          affection: 6,
          awe: 4,
          msg: "Her breath caught. She sheathed her blade with very red ears (+6 Affection).",
        },
        {
          label: "Salute her and pry frost-cut ore from the ridge",
          tone: "neutral",
          stones: 25,
          resources: { cold_iron: 2, copper_ore: 3 },
          msg: "Her sword had split the rock cleanly; the ore came out easily (+2 Cold Iron, +3 Copper Ore).",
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
          label: "Drink and compare heavy-blade stances until the mist clears",
          tone: "right",
          r: 3,
          qi: 24,
          companionId: "luchen",
          affection: 5,
          trust: 6,
          skillXp: { skill: "hunting", amount: 25 },
          msg: "Lu Chen roared with laughter and swung like a swordsman by the end (+5 Brotherhood, +6 Trust, +25 Hunting XP).",
        },
        {
          label: "Test his guard with a sudden palm strike",
          tone: "demon",
          d: 3,
          stones: 30,
          companionId: "luchen",
          awe: 6,
          affection: 3,
          msg: "He blocked it, barely, and grinned with fierce respect (+6 Awe, +30 Stones).",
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
            label: "Reach past her shoulder and pick the hottest blossom",
            tone: "demon",
            d: 4,
            qi: 26,
            companionId: "shenlian",
            affection: 6,
            awe: 3,
            herbs: { orchid: 2 },
            msg: "She took the orchid from your hand slowly, watching your face (+6 Affection, +2 Blood Orchid).",
          },
          {
            label: "Feed steady Wood Qi into the roots to keep their essence",
            tone: "right",
            r: 5,
            qi: 30,
            companionId: "shenlian",
            affection: 4,
            trust: 6,
            herbs: { lotus: 1, grass: 2 },
            msg: "“Hm. Not a complete idiot,” Shen Lian allowed. From her, high praise (+6 Trust, +1 Lotus, +2 Grass).",
          },
          {
            label: "Collect the sulfur crystals around the vent",
            tone: "neutral",
            stones: 35,
            resources: { refining_essence: 2, spirit_quartz: 2 },
            msg: "Alchemical crystals from the geothermal vent (+35 Stones, +2 Essence).",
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
      text: "Beneath a roaring waterfall, Bai Ruoxi swings her heavy Frostveil glaive into the falling torrent, over and over, soaked to the skin. “My elders trained me here in my head every night after they sold me,” she shouts over the water. “Now I train for real. Join me or get out of the spray.”",
      choices: [
        {
          label: "Leap into the spray and match her strike for strike",
          tone: "right",
          r: 5,
          qi: 32,
          companionId: "ruoxi",
          affection: 5,
          awe: 6,
          msg: "Your twin strikes split the waterfall in half. Ruoxi laughed, breathless (+5 Affection, +6 Awe).",
        },
        {
          label: "Wrap your dry cloak around her shoulders",
          tone: "demon",
          d: 4,
          qi: 24,
          companionId: "ruoxi",
          affection: 7,
          trust: 4,
          msg: "Caught off guard, the fierce northerner went quiet and did not give the cloak back (+7 Affection).",
        },
        {
          label: "Fish the cold-iron nuggets out of the plunge pool",
          tone: "neutral",
          stones: 34,
          resources: { cold_iron: 3 },
          skillXp: { skill: "mining", amount: 30 },
          msg: "Dense river-tempered Cold Iron from the pool (+3 Cold Iron, +34 Stones).",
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
          label: "Take the cup from her hand and call it the mountain tax",
          tone: "demon",
          d: 5,
          stones: 48,
          companionId: "qingcheng",
          affection: 7,
          awe: 4,
          msg: "Gu Qingcheng smiled slowly, and paid the tax in full, with interest (+7 Affection, +48 Stones).",
        },
        {
          label: "Work through the caravan routes with her",
          tone: "right",
          r: 4,
          stones: 55,
          companionId: "qingcheng",
          trust: 6,
          affection: 4,
          msg: "Together you found a Jade Harbour route nobody else has noticed (+6 Trust, +55 Stones).",
        },
        {
          label: "Gather fallen spirit-maple timber and resin",
          tone: "neutral",
          resources: { ironwood: 3, spirit_ink: 2 },
          skillXp: { skill: "logging", amount: 32 },
          msg: "Seasoned timber and maple ink-resin (+3 Ironwood, +2 Ink).",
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
            label: "Rest your head in her lap and let the hour run long",
            tone: "demon",
            d: 4,
            r: 2,
            qi: 42,
            stones: 30,
            companionId: fav.id,
            affection: 8,
            trust: 5,
            msg: `${fav.name} combed your hair with her fingers and talked about nothing at all (+8 Affection, +42 Qi).`,
          },
          {
            label: "Circulate Qi together above the Nine Provinces",
            tone: "right",
            r: 6,
            qi: 52,
            companionId: fav.id,
            affection: 6,
            trust: 6,
            msg: `Quiet resonance flowed between you and ${fav.name} (+52 Qi, +6 Affection, +6 Trust).`,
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
      text: "Su Tang is picking tea on the high terrace, though mostly she is watching the road. “Two Alliance disciples came through Qingyun yesterday asking about 'the demon of Cloudpeak,'” she says brightly. “I told them he was very handsome and very polite. They looked so confused.”",
      choices: [
        {
          label: "Help her pick and ask what else she heard",
          tone: "neutral",
          stones: 30,
          herbs: { grass: 2 },
          companionId: "sutang",
          trust: 5,
          affection: 3,
          msg: "Three names, one rumour, and a basket of tea (+30 Stones, +2 Grass, +5 Trust).",
        },
        {
          label: "Tell her she is the best scout on the mountain",
          tone: "right",
          r: 3,
          qi: 20,
          companionId: "sutang",
          affection: 6,
          msg: "Su Tang pretended not to be pleased. She failed (+6 Affection, +20 Qi).",
        },
        {
          label: "Ask her to send the Alliance disciples a better rumour",
          tone: "demon",
          d: 4,
          stones: 40,
          companionId: "sutang",
          awe: 5,
          msg: "By nightfall they were hunting a demon two provinces away (+5 Awe, +40 Stones).",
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
          label: "Take the rod and temper alongside him",
          tone: "right",
          r: 3,
          qi: 30,
          companionId: "hanfeng",
          affection: 4,
          trust: 6,
          skillXp: { skill: "tempering", amount: 28 },
          msg: "An hour of bamboo and grit. Han Feng nodded once, which is a speech from him (+6 Trust, +28 Tempering XP).",
        },
        {
          label: "Ask what the men he guarded actually did",
          tone: "neutral",
          stones: 35,
          companionId: "hanfeng",
          trust: 4,
          affection: 3,
          msg: "He told you, between swallows. Some of those men are still in power (+35 Stones, +4 Trust).",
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
          msg: "She showed you. Then a fourth she had been saving (+7 Trust, +26 Qi).",
        },
        {
          label: "Tell her you left them open so she would come and say so",
          tone: "demon",
          d: 4,
          stones: 30,
          companionId: "huaqian",
          affection: 6,
          awe: 4,
          msg: "Hua Qian stopped walking. Then she laughed, the real laugh, and walked closer the rest of the way (+6 Affection, +4 Awe).",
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
            label: "Trace the strokes with your breath, as you once taught them",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `Your hand remembered before your mind did. A meridian knot came loose (+${qiBonus} Qi, +5 Immortal).`,
          },
          {
            label: "Pull the dormant sect seal out of the stone",
            tone: "demon",
            d: 6,
            qi: Math.round(qiBonus * 1.2),
            stones: 26,
            msg: `The seal answered its old master and emptied itself into you (+${Math.round(qiBonus * 1.2)} Qi, +26 Stones).`,
          },
          {
            label: "Copy the seal-runes for the Talisman Pavilion",
            tone: "neutral",
            skillXp: { skill: "scribing", amount: 30 },
            resources: { spirit_ink: 3, runic_sand: 2 },
            msg: "Clean talisman geometry, in your own old hand (+3 Spirit Ink, +2 Runic Sand, +30 Scribing XP).",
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
        text: "Seven greatswords stand in a ring of white river stones, humming a chord whenever the wind passes through their hilts. They belonged to your first seven elders. Four of them led the disciples up the mountain with torches, the night Cloudpeak burned. Three died at your side. You cannot remember which swords are which.",
        choices: [
          {
            label: "Sit in the centre and temper your sword-heart among them",
            tone: "right",
            r: 6,
            qi: qiBonus,
            msg: `Seven sword-intents, loyal and traitor alike, refined your Qi sea (+${qiBonus} Qi, +6 Immortal).`,
          },
          {
            label: "Pry the starsteel gems from the pommels",
            tone: "demon",
            d: 5,
            stones: 48,
            resources: { starsteel: 2, cold_iron: 3 },
            skillXp: { skill: "forging", amount: 30 },
            msg: "They owe you that much (+2 Starsteel, +3 Cold Iron, +48 Stones).",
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
        text: "Below the ridge, under a thousand years of moss, lie the foundations of a small courtyard: a well, a stone table, a pine split by old fire. A memory surfaces whole. A disciple once sat at this table and swore she would follow you past the end of the sky. Three months later, the Correction came.",
        choices: [
          {
            label: "Sweep the stone table clean and sit with the memory",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `The memory hurt less afterward. Your Dao Heart steadied (+${qiBonus} Qi, +5 Immortal).`,
          },
          {
            label: "Burn the moss from the foundations and claim the ground",
            tone: "demon",
            d: 5,
            stones: 40,
            resources: { spirit_quartz: 2 },
            msg: "Nothing is sacred that the Script can turn. You will build something new here (+40 Stones, +2 Spirit Quartz).",
          },
          {
            label: "Draw up the well water, still faintly spirit-touched",
            tone: "neutral",
            qi: Math.round(qiBonus * 0.8),
            herbs: { lotus: 1 },
            msg: `Ten thousand years, and the water is still sweet (+${Math.round(qiBonus * 0.8)} Qi, +1 Jade Lotus).`,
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
        text: "On a terrace no path leads to, a hundred grave markers stand in rows. Every name has been erased, not chipped, but simply gone, as though the stone had never been carved. Only one marker is untouched, and it is blank by design. You had it made for yourself, before the end, as a joke.",
        choices: [
          {
            label: "Name each grave aloud, as many as you can remember",
            tone: "right",
            r: 7,
            qi: qiBonus,
            msg: `You remembered thirty-one. It is thirty-one more than Heaven allowed (+${qiBonus} Qi, +7 Immortal).`,
          },
          {
            label: "Carve your current name on your own blank marker",
            tone: "demon",
            d: 6,
            qi: Math.round(qiBonus * 1.1),
            stones: 30,
            msg: `The chisel bit deep and the strokes held. Let the Script try to erase you twice (+${Math.round(qiBonus * 1.1)} Qi, +30 Stones).`,
          },
          {
            label: "Plant wild orchids between the rows",
            tone: "neutral",
            herbs: { orchid: 2, grass: 1 },
            skillXp: { skill: "foraging", amount: 30 },
            msg: "The terrace will bloom next spring (+2 Blood Orchid, +1 Grass).",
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
            msg: `A borrowed miracle, honestly used (+${qiBonus} Qi).`,
          },
          {
            label: "Crush the slip and keep the stone essence",
            tone: "demon",
            d: 4,
            stones: 45,
            resources: { refining_essence: 2 },
            msg: "Some hero will climb the ridge tomorrow and find nothing at all (+45 Stones, +2 Refining Essence).",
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
            label: "Shield the herbs along the path from the black rain",
            tone: "right",
            r: 5,
            qi: qiBonus,
            herbs: { grass: 2 },
            msg: `The plants under your sleeve stayed green. Heaven's ink can be turned aside (+${qiBonus} Qi, +2 Spirit Grass).`,
          },
          {
            label: "Catch the ink in a jar before it fades",
            tone: "demon",
            d: 5,
            resources: { spirit_ink: 4 },
            skillXp: { skill: "scribing", amount: 30 },
            msg: "Talismans written in Heaven's own ink. The Talisman Pavilion will be very interested (+4 Spirit Ink, +30 Scribing XP).",
          },
          {
            label: "Walk on and let it soak in",
            tone: "neutral",
            qi: Math.round(qiBonus * 1.2),
            msg: `The word sank into your skin and was gone. You have been called worse by better (+${Math.round(qiBonus * 1.2)} Qi).`,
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
      text: "A young porter climbing toward Qingyun trips on a root, falls, and lands with his hand on a buried pouch of Spirit Stones. He is the third such accident you have watched him have today. To Fate Sight his thread is a thin, bright gold: not a Son of Destiny, but a minor favourite, something Heaven is practicing on.",
      choices: [
        {
          label: "Tell him where the next one is, and wish him well",
          tone: "right",
          r: 5,
          qi: 24,
          stones: 20,
          msg: "He bowed six times. Some luck is harmless, and deserves a kind word (+24 Qi, +20 Stones).",
        },
        {
          label: "Walk beside him for a while and let his luck rub off",
          tone: "demon",
          d: 5,
          stones: 55,
          resources: { spirit_quartz: 2 },
          msg: "The next pouch fell at your feet instead of his. Gold threads are easy to bend (+55 Stones, +2 Spirit Quartz).",
        },
        {
          label: "Hire him for the Shadow Intelligence Hall",
          tone: "neutral",
          stones: 35,
          skillXp: { skill: "foraging", amount: 30 },
          msg: "A scout who keeps finding things is worth any wage (+35 Stones, +30 Foraging XP).",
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
            label: "Soak and circulate your scripture until fatigue washes out",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `Warm mineral Qi washed through all twelve meridians (+${qiBonus} Qi, +5 Immortal).`,
          },
          {
            label: "Ward the wisteria curtain for your household's private use",
            tone: "demon",
            d: 5,
            qi: Math.round(qiBonus * 0.9),
            stones: 40,
            msg: `A private seal, and a promise of quiet evenings (+${Math.round(qiBonus * 0.9)} Qi, +40 Stones).`,
          },
          {
            label: "Dredge the pool bed for Spirit Quartz",
            tone: "neutral",
            stones: 38,
            resources: { spirit_quartz: 4, refining_essence: 1 },
            skillXp: { skill: "mining", amount: 28 },
            msg: "Warm quartz from the spring floor (+4 Spirit Quartz, +38 Stones).",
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
            label: "Refine its cosmic warmth into your meridians",
            tone: "right",
            r: 5,
            qi: qiBonus,
            msg: `Starlight widened your dantian (+${qiBonus} Qi).`,
          },
          {
            label: "Quench it in mountain dew for Starsteel",
            tone: "neutral",
            stones: 45,
            resources: { starsteel: 3, spirit_quartz: 3 },
            skillXp: { skill: "mining", amount: 40 },
            msg: "Pure Starsteel from the fallen star (+3 Starsteel, +3 Quartz, +45 Stones).",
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
          label: "Mine the seam and pocket the loose stones",
          tone: "neutral",
          stones: 32,
          resources: { copper_ore: 5, spirit_quartz: 2 },
          skillXp: { skill: "mining", amount: 32 },
          msg: "Clean ore from the cliff seam (+5 Copper Ore, +2 Spirit Quartz, +32 Mining XP).",
        },
        {
          label: "Harvest the herbs and bamboo shoots with care",
          tone: "right",
          r: 3,
          herbs: { grass: 2, lotus: 1 },
          resources: { spirit_bamboo: 4 },
          skillXp: { skill: "logging", amount: 28 },
          msg: "Unblemished mountain herbs (+2 Grass, +1 Jade Lotus, +4 Spirit Bamboo).",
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
      text: "A thousand-year cliff pine, split by violet tribulation lightning, still smolders with golden sap. The strike came the night of your last breakthrough, and missed you by a hundred paces. The pine was not so lucky.",
      choices: [
        {
          label: "Harvest the lightning-charred heartwood and golden sap",
          tone: "neutral",
          stones: 30,
          resources: { ironwood: 4, spirit_bamboo: 3 },
          skillXp: { skill: "logging", amount: 38 },
          msg: "Thunder-tempered timber for the Forge (+4 Ironwood, +3 Spirit Bamboo, +38 Logging XP).",
        },
        {
          label: "Absorb the leftover tribulation sparks",
          tone: "demon",
          d: 5,
          qi: 46,
          stones: 25,
          msg: "Heaven's lightning, taken at second hand (+46 Qi, +25 Stones).",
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
          label: "Cut it free and accept what it offers",
          tone: "right",
          r: 6,
          qi: 34,
          herbs: { lotus: 1, grass: 2 },
          msg: "The stag bowed its head and nudged a cluster of Jade Lotus toward you (+1 Lotus, +2 Grass, +34 Qi).",
        },
        {
          label: "Hunt it for cores, hide and the orchids",
          tone: "demon",
          d: 6,
          stones: 36,
          herbs: { orchid: 2 },
          resources: { beast_core: 2, beast_hide: 4 },
          skillXp: { skill: "hunting", amount: 38 },
          msg: "A swift hunt and rich materials (+2 Beast Cores, +4 Beast Hide, +2 Blood Orchids).",
        },
      ],
    }),
  },
  {
    id: "walk_wandering_peddler",
    kind: "forage",
    build: () => ({
      kind: "forage",
      title: "The Peddler with the Gourd",
      subtitle: "Mountain Trader · Cloud Bridge",
      text: "A white-browed peddler with rattling bamboo baskets stops you on the cloud bridge. “They say a gentle young master lives up here now,” he says, squinting at you. “Kind to old men. Pays fair prices.” He waits hopefully.",
      choices: [
        {
          label: "Pay fair, and spot the centennial roots at the bottom of his basket",
          tone: "right",
          r: 4,
          herbs: { lotus: 2, orchid: 1, grass: 2 },
          msg: "Jade Lotus and Blood Orchid hidden under the common herbs (+2 Lotus, +1 Orchid, +2 Grass).",
        },
        {
          label: "Smile, and let him see what is behind the smile",
          tone: "demon",
          d: 5,
          stones: 52,
          resources: { beast_core: 2, spirit_ink: 3, refining_essence: 2 },
          msg: "He decided the rumours were wrong and handed over his best wares (+52 Stones, +2 Cores, +3 Ink).",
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
            label: "Face the silverback alone, hand to hand",
            tone: "right",
            r: 5,
            qi: Math.max(18, Math.round(r.baseGain * 2.5)),
            stones: 20,
            msg: "He yielded the ledge with a grunt of respect. The troop will remember you (+5 Immortal).",
          },
          {
            label: "Drive the troop off the ledge and take their fruit hoard",
            tone: "demon",
            d: 5,
            stones: 40,
            resources: { beast_hide: 2, spirit_peach: 3 },
            skillXp: { skill: "hunting", amount: 30 },
            msg: "Spirit peaches, a little bruised (+3 Spirit Peach, +2 Beast Hide, +40 Stones).",
          },
          {
            label: "Toss them spirit fruit and climb around",
            tone: "neutral",
            herbs: { grass: 2 },
            skillXp: { skill: "foraging", amount: 25 },
            msg: "A longer way round, with good herbs on it (+2 Spirit Grass).",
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
        text: "Three ragged rogue cultivators step out from behind a stone arch, waving stolen sect talismans. “Toll for the path, pretty young master,” their leader sneers. You have read this scene too. In it, the bandits are usually there to make a hero look good.",
        choices: [
          {
            label: "Snap the leader's blade and lecture them off the ridge",
            tone: "right",
            r: 6,
            stones: 38,
            qi: Math.max(15, Math.round(r.baseGain * 2)),
            msg: "Their blades clattered into the brush, and they listened to the lecture (+38 Stones, +6 Immortal).",
          },
          {
            label: "Empty their satchels and let them kowtow their way down",
            tone: "demon",
            d: 6,
            stones: 58,
            resources: { beast_hide: 3, spirit_ink: 2 },
            msg: "Everything they had, now yours (+58 Stones, +3 Hide, +2 Ink).",
          },
          {
            label: "Slip past through the cliff pines, picking herbs as you go",
            tone: "neutral",
            herbs: { orchid: 1, grass: 2 },
            skillXp: { skill: "hunting", amount: 25 },
            msg: "They are still waiting at the arch (+1 Blood Orchid, +2 Grass).",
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
        text: "High in a watch-pine, a scout with a Righteous Alliance token is sketching the layout of your Spirit Vein onto silk. His notes, in the margin, describe the sect master as “soft, bookish, harmless.” He is going to be so disappointed.",
        choices: [
          {
            label: "Bring him down with a flicked pebble and hand him to the Law Hall",
            tone: "right",
            r: 6,
            stones: 42,
            qi: Math.max(18, Math.round(r.baseGain * 2.5)),
            msg: "A clean capture. His notes made the Law Hall laugh (+42 Stones, +6 Immortal).",
          },
          {
            label: "Swap his map for a false one and let him go home",
            tone: "demon",
            d: 7,
            stones: 66,
            resources: { spirit_ink: 3, runic_sand: 3 },
            msg: "He fled with a map that leads straight into your best trap (+66 Stones, +3 Ink, +3 Sand).",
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
        text: "A young swordsman in Righteous Alliance white stops you on the road. “Brother, I'm hunting the demon who rules this mountain. They say he's a monster who eats disciples' hearts.” He looks you over: plain robes, gentle face. “You should get home. It's not safe here.”",
        choices: [
          {
            label: "Thank him, and tell him the truth about Cloudpeak",
            tone: "right",
            r: 6,
            qi: Math.max(16, Math.round(r.baseGain * 2.2)),
            stones: 25,
            msg: "He did not believe a word until he reached the gate and saw the disciples laughing. He went home thoughtful (+6 Immortal).",
          },
          {
            label: "Point him down the wrong road, very kindly",
            tone: "demon",
            d: 5,
            stones: 45,
            resources: { spirit_ink: 2 },
            msg: "He thanked you warmly and walked straight into a bog. His dropped satchel was well stocked (+45 Stones, +2 Ink).",
          },
          {
            label: "Walk with him a while and ask about the Alliance",
            tone: "neutral",
            qi: Math.max(14, Math.round(r.baseGain * 2)),
            stones: 30,
            msg: "He talked for an hour. The Alliance is more frightened of you than you knew (+30 Stones).",
          },
        ],
      };
    },
  },
];

export function generateSpiritWalkEncounter(state: GameState): SpiritWalkEncounter {
  const tag = () => `${Date.now()}_${Math.random().toString(36).slice(2, 5)}`;
  // Half the encounters are moments with the one walking beside you (data/walkMoments.ts).
  const mate = state.walkWith ? state.companions.find((c) => c.id === state.walkWith && c.recruited) : undefined;
  if (mate && Math.random() < WALK_MOMENT_TUNING.withShare) {
    const moment = generateWalkMoment(state, mate);
    if (moment) return { ...moment, id: `walk_with_${mate.id}_${tag()}` };
  }
  const eligible = WALK_TEMPLATES.filter((t) => !t.condition || t.condition(state));
  // Not a chance meeting with the one already at your side.
  for (let tries = 0; tries < 4; tries += 1) {
    const picked =
      pickFresh(eligible, (t) => `walk:${t.id}`, state.recentEventIds, 10) ??
      WALK_TEMPLATES.find((t) => t.id === "walk_dao_stele") ??
      WALK_TEMPLATES[0];
    const built = picked.build(state);
    if (mate && built.speakerId === mate.id && tries < 3) continue;
    return { ...built, id: `walk_${picked.id}_${tag()}`, templateKey: `walk:${picked.id}` };
  }
  const stele = WALK_TEMPLATES.find((t) => t.id === "walk_dao_stele") ?? WALK_TEMPLATES[0];
  return { ...stele.build(state), id: `walk_${stele.id}_${tag()}`, templateKey: `walk:${stele.id}` };
}
