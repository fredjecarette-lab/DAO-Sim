// What's new (Settings › What's new, and the Menu): each update's additions, newest first, with how to begin each and a
// button to it (owner, 31 Dec 2026: “a rundown of all what is new and how to activate … handy to have in game”).
// A new system gets a line here with the release it comes in; whether it is open and tried is read in game/whatsNew.ts.
// `**bold**` inside any string, as in the handbook.
import type { JumpTarget } from "../types/game";

export type NewsId =
  | "onestyle" | "workshops" | "garden" | "chamber" | "drills" | "tempest" | "cool" | "soft" | "sealed" | "stations" | "calm" | "grounds" | "level-bar" | "hearths" | "brew" | "breath" | "figure" | "liquid" | "nightmaps" | "hands" | "mien" | "ascending" | "gates" | "covers" | "carved" | "seated" | "rules" | "between" | "standing" | "keeps" | "visits" | "favours" | "undertakings" | "beside" | "tales" | "pastimes" | "today" | "ahead" | "glide"
  | "table" | "plays" | "late" | "racks" | "shrine" | "reserve" | "pieces"
  | "walk" | "heart" | "fuse" | "orders" | "crews" | "masters" | "speciality" | "week" | "focus" | "beyond" | "odds" | "look";

export interface NewsItem {
  id: NewsId;
  glyph: string;
  title: string;
  /** What it is, in a sentence or two. */
  what: string;
  /** How to begin, step by step. None: it works by itself. */
  how?: string[];
  /** What it asks before it opens. */
  needs?: string;
  /** Where its button leads, unless game/whatsNew.ts knows someone in particular to go to. */
  go?: { label: string; tab: JumpTarget; sub?: string };
}

export interface NewsUpdate {
  /** Newest first; the first one's id is what the “new” dot remembers. */
  id: string;
  date: string;
  title: string;
  items: NewsItem[];
}

export const WHATS_NEW: NewsUpdate[] = [
  {
    id: "2027-01-04",
    date: "4 January",
    title: "Jade, gold and living Qi",
    items: [
      {
        id: "workshops",
        glyph: "坊",
        title: "Four workshops",
        what: "The kitchen, the apothecary, the smithy and the scribe’s room are drawn in ink now, boards, beams and all, and your station stands in the middle of its own. Its fire lights the floor and the walls while you work, and goes out when you rest.",
        how: ["Start any work at the **Spirit Kitchen**, the **Alchemy Hall**, the **Forge** or the **Talisman Workshop**."],
      },
      {
        id: "onestyle",
        glyph: "一",
        title: "One style throughout",
        what: "Every button, tab, switch, list and frame has been laid side by side and drawn alike. Gold always leads somewhere or marks your choice, red is only for what needs you, and the coloured buttons are an ink wash. Each realm keeps its own colours.",
      },
      {
        id: "sealed",
        glyph: "閉",
        title: "Behind a sealed door",
        what: "Shut yourself away and the Abode goes dark round you: Qi drawn in slowly, a thread of gold closing as the hours pass, and the face of whoever keeps the door. Choosing the hours and the guard is simpler too.",
        how: ["**Cultivate › Seclusion**: pick the hours, tap a face for the door.", "Tap **Deviation** to see what the risk is made of."],
        needs: "Qi Condensation",
        go: { label: "To the Abode", tab: "cultivate", sub: "abode" },
      },
      {
        id: "calm",
        glyph: "靜",
        title: "Room to breathe",
        what: "More space between things, less shine and fewer frames on every screen. On the Abode, all that waits for you stands in one place: letters, callers, a threat, and the next step.",
        how: ["Open the **Abode** and look under **Waiting**."],
      },
      {
        id: "grounds",
        glyph: "山",
        title: "Peaks by day, stars by night",
        what: "Behind every page now: peaks standing in mist by day, a clear sky of stars over one dark range by night. Cards are cut from stone with a few hairs of gold in it, pale jade or blue-black marble.",
        how: ["Change between them in **Settings** › **Theme**."],
      },
      {
        id: "garden",
        glyph: "苗",
        title: "The Herb Terraces, in full leaf",
        what: "The garden is one painting now, and its beds are what you tap. Every crop stands in its own shape and colour, from seed to ripe; richer soil has a finer curb, from field stones to jade; and a small cloud goes from bed to bed and rains. Wind crosses the terraces, with butterflies by day and fireflies by night. Its game is played in the same beds, and every cauldron, forge, desk and bath is now painted in the same ink.",
        how: ["Open **Sect › Herb Terrace**. Tap a bed to plant, tend or harvest it."],
      },
      {
        id: "chamber",
        glyph: "煉",
        title: "The Tempering Chamber",
        what: "You sit in the trial now: a wide bronze-bound bath that steams in the colour of its brew, iron sand to the chest, a ring of fire, the frozen lake, silver needles, the void closing round you, the Thunder-Kui’s drum.",
        how: ["Open **Sect › Training Grounds › Body** and start a session."],
      },
      {
        id: "drills",
        glyph: "武",
        title: "Drills and studies you can watch",
        what: "In the Training Grounds your people trade blows with one another, work the training post or draw Qi up through their channels. In the Archive you sit at the low desk, and the words lift off the slips. The training post and the fishing water are new in their games too.",
        how: ["Begin a drill under **Train**, or a study in the **Archive Pavilion**."],
      },
      {
        id: "tempest",
        glyph: "劫",
        title: "Heaven’s own fire",
        what: "The tribulations are storms now: lightning forks out of turning cloud and breaks on your shield, falling fire streams in with its tail torn behind it, and the gale parts round you where you sit.",
        how: ["Begin your next **breakthrough**. The cloud gathers before the trial starts."],
      },
      {
        id: "cool",
        glyph: "涼",
        title: "A cooler phone",
        what: "Motion goes on for two minutes after your last touch, and then the page rests completely. If your phone grows warm, or its battery saver is on, it rests sooner.",
        how: ["Nothing to set. A touch wakes it."],
      },
      {
        id: "soft",
        glyph: "輕",
        title: "A softer touch",
        what: "Vibration has three strengths now. Soft keeps every feeling as it is, only lighter: made for playing at night.",
        how: ["Open the **Menu** and set **Vibration** to **Soft**."],
      },
      {
        id: "level-bar",
        glyph: "級",
        title: "Tap a level bar",
        what: "A skill’s bar stands alone now. Tap it for what is left to the next level, your pace, and how long it will take. A green dot by the level means you are learning as you work.",
        how: ["Tap the bar under any **craft**, or under your style on the **Hunt**."],
      },
      {
        id: "stations",
        glyph: "工",
        title: "Every craft, one hand",
        what: "The stove, the forge, the writing desk and the trials of the Tempering Chamber are carved like the cauldron now, in bronze, clay and wood that have seen years of use. What you put in is what you see go in: ingredients fly into the pan, sparks skip off the anvil, the talisman is written stroke by stroke.",
        how: ["Start any **craft**, or go **fishing**: the water is live too."],
      },
      {
        id: "hearths",
        glyph: "灶",
        title: "The First Hearths",
        what: "The old brick stove, the lidded cauldron, the fieldstone forge and the low desk were not thrown away. Each has its story.",
        how: ["**Archive › Relics**, under **First Hearths**."],
      },
      {
        id: "brew",
        glyph: "丹",
        title: "An open cauldron",
        what: "The alchemy cauldron stands open over its embers, and the brew turns in the colour of the pill. Brew by hand and it changes with every ingredient you drop in.",
        how: ["Start a pill at the **Alchemy Hall** and watch the pot."],
      },
      {
        id: "breath",
        glyph: "息",
        title: "Breathing, in glass",
        what: "The breathing exercise is a glass ball of Qi now: jade rising as you draw in, gold sinking as you let go.",
        how: ["**Cultivate › Breathe**: hold while it fills, release while it sinks."],
      },
      {
        id: "figure",
        glyph: "脈",
        title: "The jade figure",
        what: "Your meridians are laid in gold on a figure of jade, like the old bronze teaching men. Each channel lights in its element’s colour as it opens, and Qi runs through those that are whole.",
        how: ["**Cultivate › Meridians**: tap a line on him, or use the arrows. Its three points are right under him.", "A gold ring is a point you can open now."],
        go: { label: "To the meridians", tab: "cultivate", sub: "meridians" },
      },
      {
        id: "liquid",
        glyph: "氣",
        title: "Qi that flows",
        what: "The Qi under the top bar is a liquid now, folding into itself as it rises. It fills the dish of nine layers on the Abode too, and your dantian reserve.",
        how: ["Nothing to do: watch it rise. It rests when you leave the phone alone."],
      },
      {
        id: "nightmaps",
        glyph: "圖",
        title: "The maps by night",
        what: "In the dark theme the world and the sect are painted in gold on indigo silk. Names stand on lacquer plates, and each hall wears a ring for what it has grown to: bronze, gold, jade, and jade with a crest.",
        how: ["**Settings › Theme › Dark** to see the night paintings.", "On the sect map, green arrows mean a hall can be raised, a moon that a desk stands idle."],
      },
    ],
  },
  {
    id: "2027-01-03",
    date: "3 January",
    title: "Fairer games",
    items: [
      {
        id: "hands",
        glyph: "弈",
        title: "Their best and their worst",
        what: "Everyone at the game table now has games they are good or bad at, and the tile says which. They have sharp rounds and dreamy ones, and ease off while you are losing. Draughts and Pitch-Pot are kinder than they were.",
        how: ["For a hard fight, pick **their best**; to win, **their worst**."],
      },
    ],
  },
  {
    id: "2027-01-02",
    date: "2 January",
    title: "Fourteen more of each maiden",
    items: [
      {
        id: "mien",
        glyph: "顔",
        title: "She takes it as she would",
        what: "The realm maidens sit at the game table in many more paintings: new dresses by day, new ones late at night, her regalia, the festival’s and one for every season. In some of them her face tells you how she takes a win or a loss.",
        how: ["Sit down with any of them at the **game table**: each sitting, another painting.", "Win by day and choose **her dress**: most of them she now wears at the table itself."],
        needs: "Her realm won",
      },
    ],
  },
  {
    id: "2027-01-01",
    date: "1 January",
    title: "Gates, covers and the breakthrough",
    items: [
      {
        id: "gates",
        glyph: "門",
        title: "A gate for every realm",
        what: "Each realm now opens in its own way as you arrive: ridges in cloud, a lotus, bamboo, black glass, an eclipse, and five more.",
        how: ["Visit a maiden’s realm from the **Realms** tab. A tap opens the gate at once.", "It opens again after half an hour away from that realm."],
      },
      {
        id: "ascending",
        glyph: "破",
        title: "The breakthrough",
        what: "Qi gathers round you inside a ring of jade and the bronze dial, and the realm you reach opens in a lotus. Your nine layers are beads in a lacquer dish on the Abode, Spirit Stones are cut jade, and the game has a carved lotus for its icon.",
        needs: "Peak layer, Qi full",
        go: { label: "To the Path", tab: "cultivate", sub: "path" },
      },
      {
        id: "covers",
        glyph: "冊",
        title: "Bound books",
        what: "The Archive’s books are bound in cloth and brass now, and each comes off its shelf and opens in your hands. A new chapter of the story unrolls as a scroll, and a campaign begins at the realm’s own gate.",
        go: { label: "To the Books", tab: "sect", sub: "library:books" },
      },
      {
        id: "carved",
        glyph: "道",
        title: "Buttons in the realm’s colour",
        what: "In a maiden’s realm and at her table the round buttons take her realm’s colour, and a carved jade ring turns wherever the game waits.",
      },
    ],
  },
  {
    id: "2026-12-31b",
    date: "31 December",
    title: "At her table",
    items: [
      {
        id: "seated",
        glyph: "倚",
        title: "Painted for the table",
        what: "The realm maidens now lean on the game table itself, their hands, sleeves and hair over its edge: in paintings made for it, by day and late at night.",
        how: ["Sit down with any of them at the **game table**. The sun and moon in the corner turn day to late night.", "By day, a dress you chose for her still comes first."],
        needs: "Her realm won",
      },
      {
        id: "rules",
        glyph: "則",
        title: "How to play",
        what: "Every game at the table shows its rules with its own pieces: what a shogi piece’s dots mean, which jade tiles are free, what each pair is worth.",
        how: ["Tap the **?** in the corner of any game. It waits while you read.", "Shogi and Jade Tiles show theirs the first time you play."],
      },
    ],
  },
  {
    id: "2026-12-31",
    date: "31 December",
    title: "Your people",
    items: [
      {
        id: "between",
        glyph: "間",
        title: "Between them",
        what: "Stories that go from one of your people to the next, with you in between. Each waits on another: “Su Tang waits on Ming Yue”. What you answer changes what the next one hears and how it ends.",
        how: [
          "Companions › **Roster**: “Waits on you” names who is waited on. Tap to go to them.",
          "All of them are under Companions › **Stories** › Between them. Two at once at most, and nothing runs out.",
        ],
        needs: "Chapter II",
        go: { label: "To Stories", tab: "companions", sub: "stories" },
      },
      {
        id: "standing",
        glyph: "留",
        title: "What stands in your sect",
        what: "Whatever you finish with someone gets its place: Bai Ruoxi's goose at the gate, for one. Look in and see who is at it today. Each makes the work of its hall 2% faster, 10% at most.",
        how: ["Finish an undertaking or a story between them, then open the hall it stands in. Tap **what stands there** to see it whole."],
        needs: "One finished undertaking or story",
      },
      {
        id: "keeps",
        glyph: "緩",
        title: "No round to make",
        what: "Talks save up: whoever you have not seen for three days has up to three for you, one after the other. The red seal on the Roster now marks only those who need you; a small green dot is a talk that keeps.",
      },
      {
        id: "visits",
        glyph: "訪",
        title: "Going to see them",
        what: "Go to anyone and you find them in the middle of something. You choose what to bring up; what they say opens the next question, and nothing is said twice.",
        how: [
          "Companions › tap someone › **Talk**. If part of their own story is ready, that comes first.",
          "Answer, or pick a topic. After five they would sooner do something; a few hours later there is more.",
        ],
      },
      {
        id: "favours",
        glyph: "託",
        title: "Small requests",
        what: "While you talk it may come out that they want something: silk for a dress, a whistle for a kettle. You have a say in how it turns out, and some become an outfit they wear.",
        how: [
          "**Talk** with people until one of them asks.",
          "Gather the main material yourself: a good enough piece turns up now and then while you work.",
          "Bring it from Companions › Stories, or from their page.",
        ],
        go: { label: "To Stories", tab: "companions", sub: "stories" },
      },
      {
        id: "undertakings",
        glyph: "造",
        title: "Undertakings",
        what: "Everyone has one thing they want made and cannot make alone. These are long stories: six chapters and an evening with a realm maiden, three chapters with anyone else. A finished one leaves its own **painting**, and more XP in a craft or two for good.",
        how: [
          "Companions › **Stories** › pick one and hear them out.",
          "Bring what the work needs, work at a craft beside them, then make it together.",
          "Chapters are some hours apart, so several can run at once.",
        ],
        needs: "40 Affection or Brotherhood · a realm maiden once she is sworn to you",
        go: { label: "To Stories", tab: "companions", sub: "stories" },
      },
      {
        id: "beside",
        glyph: "伴",
        title: "They talk while you work",
        what: "Whoever works beside you has conversations that go on from day to day, thoughts on the craft, and gossip.",
        how: [
          "On their page, tap **Work together** and pick a craft. Or tap **Beside** on a craft’s own page.",
          "A slip under the work shows what they say. Tap it to hear it whole and to answer.",
        ],
      },
      {
        id: "tales",
        glyph: "話",
        title: "Tales of the Reign",
        what: "Forty small stories of two or three of your people, in three parts. Your answers turn the next part, and the last one decides how it ends.",
        how: ["Companions › **Stories** › Tales of the Reign. Parts are eight hours apart, one tale at a time."],
        needs: "Chapter III",
        go: { label: "To Stories", tab: "companions", sub: "stories" },
      },
      {
        id: "pastimes",
        glyph: "樂",
        title: "Time together",
        what: "Everyone has a pastime you share (brewing with Lin Yue, sparring with Lu Chen, a duet with Ming Yue) and a board game of their own.",
        how: ["On their page, tap **Time together**. Their pastime is the first tile."],
      },
      {
        id: "today",
        glyph: "今",
        title: "One thing for today",
        what: "The painted card on the Abode picks one thing worth doing now: a story that can go on, or someone you have not sat with lately.",
        how: ["Tap the card to go there, or **Something else** for another."],
        go: { label: "To the Abode", tab: "cultivate", sub: "abode" },
      },
      {
        id: "ahead",
        glyph: "途",
        title: "What still lies ahead",
        what: "How much of the game you have yet to see, counted and never told. A breakthrough brings you no nearer to running out.",
        how: ["Cultivate › **Path** › Still to come. The breakthrough shows it too."],
        go: { label: "To the Path", tab: "cultivate", sub: "path" },
      },
      {
        id: "glide",
        glyph: "滑",
        title: "Smoother windows",
        what: "Folds, windows and page changes open and close in one movement, without the flicker.",
      },
    ],
  },
  {
    id: "2026-12-30",
    date: "30 December",
    title: "The game table",
    items: [
      {
        id: "table",
        glyph: "棋",
        title: "The game table",
        what: "Six games with each realm maiden: Jade Tiles, Four in a Row, Draughts, Shogi, Crane Flight and Pitch-Pot. She asks how you are, remembers it, and gossips about your court and your deeds.",
        how: [
          "**Game table** in her hall, or on her page.",
          "Play as long as you like. The first five rounds a day with each bring you closer, and nothing is lost by losing.",
          "After 2, 6 and 12 wins a **wish** of hers slips out.",
        ],
        needs: "Her realm won",
      },
      {
        id: "plays",
        glyph: "評",
        title: "She plays, too",
        what: "She teases you about the move you just made, and thinks aloud when you take your time. Some of it is good advice.",
        how: ["Win, and you may ask her something. Lose, and she asks you."],
      },
      {
        id: "late",
        glyph: "夜",
        title: "The late-night table",
        what: "Other talk, another dress and other prizes. Win, and she offers to show you something or put something on for you, and you say which. When she wins, she decides.",
        how: ["Tap the **sun and moon** in the corner of the table to turn day into night, at any hour."],
        needs: "A first night with her",
      },
      {
        id: "racks",
        glyph: "熔",
        title: "The Forge clears itself",
        what: "Once the racks pass 60 pieces, the Forge smelts your spares by itself, away too. Never anything worn, kept or ready to fuse.",
        how: ["Forge › Refine › **Clear the racks**. Pick the highest grade to melt, then turn on **By itself**."],
        go: { label: "To the Refinery", tab: "sect", sub: "forge:refine" },
      },
      {
        id: "shrine",
        glyph: "香",
        title: "The Shrine feeds itself",
        what: "Whenever Devotion runs low, the Shrine takes from your surplus, so your blessings stay lit.",
        how: ["At the Shrine by the Mountain Gate, choose how many of each material to keep under **Surplus**, then turn on **Standing offering**."],
        go: { label: "To the Shrine", tab: "sect", sub: "gate:offer" },
      },
      {
        id: "reserve",
        glyph: "溢",
        title: "Nothing spills over",
        what: "Qi past a full reserve hardens into Spirit Stones, so you can wait with a breakthrough as long as you like.",
      },
      {
        id: "pieces",
        glyph: "玉",
        title: "Jade, lacquer and gold",
        what: "Carved pieces in every minigame, brushed strikes in the hunt, and one clear tablet for every answer you can give.",
      },
    ],
  },
  {
    id: "2026-12-28",
    date: "28 and 29 December",
    title: "Sect, Walk and path",
    items: [
      {
        id: "walk",
        glyph: "行",
        title: "The Walk is yours to steer",
        what: "Lean toward the scenes you have not seen yet, and choose at a fork in the road. What comes while you are away is kept to read later.",
        how: [
          "Cultivate › **Walk**: pick someone under Walking with, then Stories, Memories or Romance.",
          "**Scenes with** them shows how many you have found. What was kept waits in **Tales of the road**.",
        ],
        go: { label: "To the Walk", tab: "cultivate", sub: "walk" },
      },
      {
        id: "heart",
        glyph: "心",
        title: "Light and Shadow",
        what: "This was Corruption. A heart in Light makes the hall they keep give more; in Shadow, they bring more Power to your party. Each day’s guidance also gives them a level.",
        how: ["Their page › Together › **Heart**. Choose Light, Shadow or Rest once; it goes on by itself."],
        go: { label: "To Companions", tab: "companions", sub: "roster" },
      },
      {
        id: "fuse",
        glyph: "合",
        title: "Fusing at a glance",
        what: "Every set of three that is ready, with the piece it makes, what it keeps and what melts away.",
        how: ["Forge › Refine › **Fuse**. **Fuse all** makes exactly what the list shows."],
        go: { label: "To the Refinery", tab: "sect", sub: "forge:refine" },
      },
      {
        id: "orders",
        glyph: "常",
        title: "Standing orders",
        what: "A station makes one recipe by itself whenever its hands are free, away too, until you hold what you asked for.",
        how: [
          "At the cauldron, anvil, desk, stove or tempering chamber, turn on **Standing order**.",
          "Pick the recipe and the stock to stop at. It takes up again when you use some.",
        ],
        go: { label: "To the Alchemy Hall", tab: "sect", sub: "alchemy" },
      },
      {
        id: "crews",
        glyph: "匠",
        title: "More builders",
        what: "A second and a third crew, hired once and for good. Each raises a hall of its own.",
        how: ["On the Sect map, **Hire** shows under the building work once you hold half the price (300K, then 1.5M)."],
        go: { label: "To the Sect", tab: "sect", sub: "city" },
      },
      {
        id: "masters",
        glyph: "主",
        title: "Hall Masters speed their hall",
        what: "Each makes the work of their own hall quicker, up to 45%, beside the Qi they bring.",
        how: ["Open a hall and choose its **Hall Master**. The list puts whoever does the most there first."],
        go: { label: "To the Sect", tab: "sect", sub: "city" },
      },
      {
        id: "speciality",
        glyph: "專",
        title: "A speciality in each craft",
        what: "Alchemy, forging, scribing and cooking each take one of two ways at Lv.25, and again at Lv.60. The first pick is free.",
        how: ["Character › Life › the craft › **Speciality**. A gold dot on its card marks a choice that waits."],
        needs: "Lv.25 in the craft",
        go: { label: "To Life", tab: "character", sub: "life" },
      },
      {
        id: "focus",
        glyph: "的",
        title: "What a hunt is for",
        what: "Set each hunting ground to spoils, training or trophies. Each gives up some of the rest.",
        how: ["World › Hunt › open a ground and choose its focus."],
        go: { label: "To the Hunt", tab: "expeditions", sub: "groves" },
      },
      {
        id: "week",
        glyph: "週",
        title: "The week’s hunt",
        what: "Each open ground asks for 300 kills made a certain way. They count by themselves, away too, and the reward goes straight to your stores.",
        how: ["World › Hunt: the ground’s card says what it asks. It changes every Monday."],
        go: { label: "To the Hunt", tab: "expeditions", sub: "groves" },
      },
      {
        id: "beyond",
        glyph: "越",
        title: "Four realms past the Script",
        what: "Unbound Heaven, World Bearer, Primordial Origin and Nameless Dao, each with a Heart Demon, a method and a **law** of your own to write.",
        how: ["Break through past Eternal Dao Monarch, then choose the realm’s law on Cultivate › **Path**."],
        needs: "The main story’s ending",
        go: { label: "To the Path", tab: "cultivate", sub: "path" },
      },
      {
        id: "odds",
        glyph: "備",
        title: "Later breakthroughs ask more",
        what: "Past Half-Step Immortal the chance falls with each realm, so pills and strikes matter again. The breakthrough lists every part of the chance.",
        go: { label: "To the Abode", tab: "cultivate", sub: "abode" },
      },
      {
        id: "look",
        glyph: "貌",
        title: "Su Tang and Yao Ling",
        what: "Both have a new look, right across their paintings.",
      },
    ],
  },
];
