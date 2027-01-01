// The Sovereign’s Handbook: the in-game reference for how every system works and what it is for.
// Shown in the Guide (☰ menu › Guide › Chapters), GameplayGuideModal.tsx.
// Numbers follow the code (sources noted per chapter); update them here when tuning changes.
//
// Markup: **bold** inside any string. Each section has optional paragraphs, bullet items and a tip.

export interface HandbookSection {
  heading?: string;
  paras?: string[];
  items?: string[];
  tip?: string;
}

export interface HandbookChapter {
  id: string;
  /** One seal character for the chapter row. */
  glyph: string;
  title: string;
  /** One line under the title: what the chapter answers. */
  summary: string;
  sections: HandbookSection[];
}

export const HANDBOOK: HandbookChapter[] = [
  {
    id: "script",
    glyph: "天",
    title: "The Heavenly Script",
    summary: "Why you are the villain, what your threads mean, and how your path is chosen",
    sections: [
      {
        paras: [
          "Heaven writes a story for every era: the **Heavenly Script** (天書). Ten thousand years ago you were the first cultivator to see it: the Sovereign who founded Cloudpeak on this ridge, and who read the page that cast him as a villain.",
        ],
      },
      {
        heading: "Sons of Destiny",
        paras: [
          "In each era the Script chooses its heroes, the **Sons of Destiny** (天命之子): young geniuses showered with luck, from ancient spirits in rings to hidden bloodlines and treasures that fall from the sky. Their rise is fed by **villains**, people written to humiliate them, oppose them and finally die at their feet.",
        ],
      },
      {
        heading: "Why you are the villain",
        paras: [
          "You refused your role. The Script answered with a **Correction**: your disciples were turned against you, Cloudpeak burned and your name was scraped from every record. Now you wake again among the ruins in a weak mortal body, and this era’s Script has cast you as the villain once more.",
          "You are not a bad man. The Script feeds its heroes on other people’s lives, and the sects and rumour mills repeat what it writes, so the one man who refuses to pay its bills is painted as the villain. You let them say it; your companions know better.",
          "Whenever you stray from it, Heaven pushes back: strange coincidences, envoys, “accidents”. Breakthroughs are where it pushes hardest, which is why your tribulations strike harder than they should and why your **Heart Demons** sound like someone reading aloud.",
        ],
      },
      {
        heading: "Fate Sight and the threads",
        paras: ["Your one gift from the old life: you see a **fate thread** trailing from every person, and its colour tells you what Heaven intends for them."],
        items: [
          "**Gold:** favoured by Heaven, usually a Son of Destiny himself.",
          "**Red:** bound to a Son of Destiny’s story, as his prize, his helper or his stepping stone.",
          "**Grey:** ordinary, free and unwritten.",
          "**Black:** marked for Correction. Someone the Script means to remove.",
        ],
        tip: "Many of the people who come to your gate arrive with a red or black thread. Taking them in pulls them out of someone else’s story.",
      },
      {
        heading: "The three paths",
        paras: ["What will you do with the Script? Every story choice and many words to your companions lean one way or the other: the **Immortal** and **Heavenly Demon** bars on Character › Hero keep count."],
        items: [
          "**Immortal Path** (Immortal 15 or more ahead): mercy. Release stolen luck, spare the heroes and heal what the Script broke.",
          "**Heavenly Demon** (Heavenly Demon 15 or more ahead): ruthless justice. Take back what the Script stole, crush the corrupt and be feared by those who deserve it.",
          "**Fated Villain** (both at 25 or more): the trickster. Play the villain on purpose, better than its author wrote it, until the Script gives itself away.",
          "**Unaligned:** neither side has pulled ahead yet (or you have only just begun). Your path is still being written.",
        ],
        tip: "All three are worthy paths. Your path changes how scenes play out and how companions react, never whether the story makes sense; some companions warm to one path more than another.",
      },
      {
        heading: "Fate Harvest",
        paras: [
          "When a Son of Destiny is defeated, outwitted or redeemed, part of the luck Heaven lent him snaps free. You decide where it goes: **harvest** it into yourself (Heavenly Demon), **release** it back to the world (Immortal), or **redirect** it to an ally (Fated Villain). It is why the sect’s fortunes leap after a campaign.",
        ],
      },
      {
        heading: "Entwined fates",
        paras: [
          "Your companions’ threads also cross each other’s. **Entwined fates** are the small stories that weave between two of them: rivalries, friendships and romances. They open as you grow close to both, move on a step at a time, and are shown on each companion’s page and in the Inner Court. A woven story may leave a painting of the two, kept in the Gallery under **Entwined**.",
          "Some pairs of women can fall for each other, but never on their own: your choices decide it. A **heart** marks a story where a romance can bloom and each choice that brings them closer; a **broken heart**, a choice that parts them. Courtyard scenes between the two count too. In **Court bonds**, three small hearts show how far they have come: a secret crush, courting, lovers.",
        ],
      },
    ],
  },
  {
    id: "start",
    glyph: "始",
    title: "Start here: how to play well",
    summary: "The loop, and what to do first in a session",
    sections: [
      {
        paras: [
          "Everything grows from two things: **Qi** (your cultivation, which raises your realm) and **Spirit Stones** (the money that builds your sect and buys almost everything). Both trickle in every second, even while the game is closed (up to 12 hours away).",
        ],
      },
      {
        heading: "The story leads",
        paras: [
          "In a new game the tale opens the game: the Sect, the World, the halls and the other tabs appear as the main story reaches them. Each scene that brings something new says so (**Opened**), gives you one thing to do there, and its **Go** takes you to it. The tab it opened glows until you have done it. Until a hall stands, nothing asks for what it makes: campaigns, tales and mandates leave out dishes, pills or talismans until the Kitchen, Alchemy Hall or Talisman Workshop is open. Everything is open by **Chapter V** (the Samsara Wheel, rebirth, in Chapter VIII); tapping something still shut says which chapter opens it. The Pulse (your court's whispers) opens with your first companion.",
          "Scenes that teach something never wait; the others rest a while after the last (20 minutes in Chapters II and III, an hour after).",
        ],
      },
      {
        heading: "A good session",
        items: [
          "**Collect and restart work.** Finished brews, forges and builds wait for you; queue the next ones so the stations never sit idle.",
          "**Keep your one activity running.** You can gather or hunt one thing at a time, live and offline. Never leave it empty. While it runs, its picture sits in the top bar (the resource you gather, or the creature you hunt) and pops a “+1” with each yield; tap it to go there.",
          "**Spend stones.** Stones sitting in the counter do nothing. The Spirit Vein (more stones and Qi) and the halls your next goal needs come first.",
          "**Talk to your companions.** Each has a new part of their own story every 10 hours, and between them you can always go and see what they are up to; two gifts per sect day.",
          "**Claim the daily Mandates** in the Dao Journal (scroll button, top bar). Four a day, stones that grow with your income, plus Qi and Renown.",
          "**Hand in Sect Bounties** (Sect screen, below the map) and **welcome your expedition home** (World › Expeditions) when they are ready.",
          "**Break through** when the Qi bar is full and you have the items.",
          "**Read on in the main story.** The story tile on the Abode (Cultivate) glows gold when the next scene is ready: tap it to read it and choose your stance.",
          "**Two looks** (Settings › Interface): **Classic** keeps the paper, gold thread and brush lettering; **Sleek** is flat and quiet, with facts as small pills and explanations left to this guide. In Sleek a recipe shows what the whole order needs (the ×5 you picked), marks in red only what you are short of, and says how many you can make; tap a name for its description.",
        ],
      },
      {
        heading: "Early priorities",
        items: [
          "Raise the **Spirit Vein**: every level adds 0.45 stones per second and +15% idle Qi. It is the best early investment.",
          "Choose your **spirit root** (Cultivate › Path). One root is the strongest; it also speeds up its life skills.",
          "Greet **visitors at the Grand Gate** (Sect map › Gate) and recruit them. Name a **Hall Master** for each hall you rebuild: the work goes faster under a companion (40% slower without one), and they add their own bonus.",
          "Start **hunting** in the Bamboo Hollows (World › Hunt) with food packed: it gives stones, materials, gear and combat levels.",
          "Put your first **Dao Insight** into the Dao Tree (Character › Dao Tree), and reach 8 total ranks for the third party slot.",
        ],
        tip: "If you are unsure what to do next, the slip on the Cultivate screen always points at the next useful step: the story, a breakthrough, a hunting ground you have outgrown or an elite and guardian waiting, a campaign's Combat Level or gear, a venture you can fund, a companion ready to wed. Not now? Swipe it sideways to set it aside for a few hours, and the next hint takes its place.",
      },
    ],
  },
  {
    id: "stones",
    glyph: "石",
    title: "Spirit Stones",
    summary: "What stones are for, and every way to earn them",
    sections: [
      {
        paras: [
          "Spirit Stones are the sect’s money (the counter in the top bar). They pay for buildings, seeds, crafting, acupoints, absorbing Qi, recruiting visitors and much more. A new game starts with 60. **Tap the counter** for every place to spend them, with what you can afford right now.",
        ],
      },
      {
        heading: "Steady income (every second, also offline)",
        items: [
          "**Spirit Vein**: 0.45 stones/s per level (Lv 15 ≈ 6.75/s).",
          "**Realms you took over** in a campaign pay tribute forever: 0.45/s for the first realm, rising to 8.5/s for the tenth.",
          "**Domain pacts and weddings** add to that realm’s tribute (+50% and +150%).",
          "**Imperial Concubines** +0.6/s each; a **Crowned Favourite** +0.8/s.",
          "**Hall Masters** in the Spirit Vein, Shadow Hall, Mountain Gate or Inner Pavilion add stones/s.",
          "The Dao Tree node **Subterranean Vein Mastery** multiplies all of it (+18% per rank).",
        ],
      },
      {
        heading: "Earned by playing",
        items: [
          "**Daily Mandates**: four a day, paid in step with your income.",
          "**Hunting**: every kill pays stones (more in later zones and from tougher creatures); guardians pay much more per kill.",
          "**Life-skill milestones**: the first time any skill reaches level 2, 3, 4… you get stones (Lv 10: 80, Lv 20: 220, Lv 50: 1,400, Lv 99: 20,000), plus Insight at some levels. With 19 skills this adds up.",
          "**Dao Seals**: a skill at level 99 earns its seal (that skill faster, plus a small bonus for everything). Collect 5, 10 and 17 of the 19 for set rewards: +5% skill XP; +10% Qi and +5% power; then +15% Qi and +10% power, gathering and crafting.",
          "**Campaigns** (the Realms tab) and **Quick patrols** (World › Expeditions: a third of what the sect earns meanwhile).",
          "**Selling** materials, dishes, pills and talismans to city merchants.",
          "**Domains you won**: Reap Benefit (a tribute every 4 h, sooner with Vassalage) and Hold Court (tribute piles up for 24 h).",
          "Story beats, Fate Encounters (Seek Fate holds three draws, one returning every 4 hours), rumours, court events and hall petitions (all grown to your income), and gathering spots such as the Spirit-Stone Vein (mining).",
          "Meditate taps (25% chance of +2), Spirit Walk strides (35% chance of +3) and its encounters, paid in step with your income.",
        ],
      },
      {
        heading: "Where they go",
        items: [
          "**Buildings**: each level costs more (from Lv 2 also materials). Maxing a hall costs roughly 10,000 (Kitchen) to 184,000 (Training Grounds).",
          "**Absorb Spirit Stones** (Cultivate): instantly gain 10 minutes of idle Qi. The price grows each use and resets daily. It rests while your Qi and your dantian reserve are both full.",
          "**Acupoints**, **spirit-root purifying** (200 / 600 / 1,800 / 5,400), seeds, tools, gear, tempering and re-forging, Body Tempering sessions, recruiting stipends, city blueprints and techniques.",
          "**Refine Dao Insight**: buy Insight with stones (110, then 42% more each time).",
          "**Patronage**: 60,000 / 250,000 / 900,000 per companion venture, about 50 million for all forty-one, the deepest sink in the game (see Bonds › Ventures).",
        ],
        tip: "Absorbing stones is best early, when it is cheap and a realm is small. Later, stones are worth more in buildings and acupoints.",
      },
    ],
  },
  {
    id: "qi",
    glyph: "氣",
    title: "Qi, realms and layers",
    summary: "What the Qi bar means and how to fill it faster",
    sections: [
      {
        paras: [
          "Qi is your cultivation. The thin green bar under the top bar is your Qi out of your current realm’s total. Fill it, then break through to the next realm. There are **18 realms**: fourteen from Mortal Body to Eternal Dao Monarch, where the story ends, and four past it.",
          "The realms fall into five great **stages**: **Mortal** (Mortal Body to Qi Condensation III), **Spirit** (Foundation Establishment to Soul Transformation), **Saint** (Void Tribulation to Mahayana Ascension), **Immortal** (Half-Step Immortal to Eternal Dao Monarch) and **Beyond** (Unbound Heaven to Nameless Dao). Your Path shows the stage you are in and the next realm; tap it (**Ascent ›**) for the whole climb: every realm in its stage with what it means, your own seal glowing, and the nine layers of your realm.",
          "“Mortal Body · Early · Layer 1 · 10 / 170 Qi” means: you are in the first layer of the first realm, which needs 170 Qi in all. Your Path › “What do these mean?” explains every number on that screen.",
        ],
      },
      {
        heading: "Layers",
        items: [
          "Each realm has **9 layers** that rise by themselves as Qi fills (Early 1–3, Middle 4–6, Late 7–8, Peak 9).",
          "Every layer above the first gives **+3% Qi** and **+2.5% of the realm’s base Power**.",
          "Layers **3, 6 and 9** each give **+1 Dao Insight**.",
          "Realm sizes jump: Mortal Body 170 Qi, Qi Condensation I 9,100, Foundation Establishment 13 million, Golden Core 160 million. The first realms are quick on purpose; later ones take days.",
        ],
      },
      {
        heading: "What raises idle Qi",
        items: [
          "**Your technique** (Character › Arts): ×1 for the starting art up to ×4.8. The biggest single factor; switch to a better art as soon as one unlocks.",
          "**Technique mastery**: +3% per mastery level, earned just by cultivating with it.",
          "**Spirit Vein**: +15% per level.",
          "**Acupoints**: +4% each (Cultivate › Meridians).",
          "**Meditation spot**: up to ×3.4 (unlocked by Meditation level); each new spot is a little denser than the last (up to about 15%).",
          "**Spirit root** matching your technique’s element.",
          "**Companions**: the Inner Pavilion aura (+8% per level), formal ranks, a Crowned Favourite (×1.16) and dual cultivation (90 min of Qi at once, then +25% for 45 min).",
          "**Dao Tree** Qi nodes and keystones, won domains (+8% each), the Compendium, Dao Rites blessings and the Meditation skill (+0.4% per level).",
        ],
      },
      {
        heading: "Active Qi",
        items: [
          "**Meditate** and **Breathe** (Cultivate): small minigames for a burst of Qi; a good result is worth +50% or more. However large your court’s idle Qi grows, a meditation keeps up with it (about a second of it), and so does a stride on the Walk.",
          "**Absorb Spirit Stones**: 10 minutes of idle Qi for stones.",
          "**Pills**: give a share of the realm, capped by strength: a Spirit Qi Pill never skips more than about 90 minutes of idle Qi, the strongest elixir a little over three hours.",
          "**Seclusion**: ×2 to ×3 Qi for hours (see Spirit roots, spots and seclusion).",
        ],
        tip: "Qi past the realm’s peak is not wasted: it goes into your dantian reserve and pours into the next realm after a breakthrough.",
      },
      {
        heading: "The Spirit Walk",
        items: [
          "**Stride** along the ridge (Cultivate › Walk), or turn on **Auto** to keep walking while you watch. Each stride gives a little Qi and sometimes a few seconds of your stone income.",
          "Every **six to ten strides** something waits on the road: a stele, a herb patch, a skirmish, a wanderer, a companion met by chance. Your choice decides what you take away. No encounter comes round again until every other has had its turn.",
          "**On Auto and while away** the small things settle themselves (the kinder choice) and go into **Along the road** under the controls, with what they gave; the walk goes on. The li together, a road’s setting out and its end wait for you. A companion’s moment opens as it comes on Auto; the rest, and all that come while you are away, are kept in **Tales of the road** (up to twenty, new scenes first) to read whenever you like. By hand, a moment stops you until you read it.",
          "What it pays grows with you: Qi and stones in step with your income, skill XP with the skill’s level, herbs and materials with your realm. Bonds stay as written.",
          "**Walking with**: take one companion along (or walk alone). Half the encounters are then moments with them, and nobody else of the sect wanders in. A woman you have kissed may walk with you as a lover; after her first night, now and then the road leads somewhere private, with her boudoir portrait or a painting of a night together. A brother walks as a brother: bouts, wine and old grudges.",
          "**The mood of the walk**: under Walking with, lean toward their Stories, Memories or Romance, or let the road Surprise you. While scenes of that kind are still unseen, they come first and more often. The numbers show how many you have seen; **Scenes with** them shows each one, dark until you find it, with the Affection a story opens at. Romance there is the tender hours since your first kiss; Intimate, those after her first night. Leaning toward Romance brings both. A scene without a painting keeps a seal: tap it for its title.",
          "**A fork in the road**: walking by hand or on Auto with someone who still has something to show you, the road now and then parts in two. What you can see of each path hints at the scene it leads to.",
          "**Their stories**: each companion has eight stories of their own to tell on the road, two from the start and one more as Affection (or Brotherhood) reaches 15, 35, 45, 60, 75 and 90. Untold ones come first.",
          "**Memories**: now and then they bring up a talk, a chapter of their tale or a bond scene you have lived together, and its painting comes with it, the ones not yet seen on the Walk first.",
          "Every moment with them on the ridge is written into **their book** (Archive Pavilion › Books), with the painting it showed.",
          "**Roads**: once a region’s hunting ground is open, a road leads there (The road). It is told as you set out, at two waypoints and on arrival, over the region’s painting; along the way the land around you turns into the region’s own, and its end opens a chest: stones, the region’s materials and a piece of its gear. The first arrival on a road also gives Dao Insight and a sealed trail slip.",
          "On a road you meet what only walking finds: **steles** with words cut into them (Dao Insight the first time you read one), the region’s **creatures** in the wild (their painting and lore, a little Hunting practice or what they shed) and **finds** by the roadside, now and then a sealed slip.",
          "A companion whose craft is the region’s own (a miner to the caverns, an angler to the marshes) **knows the country**: a richer chest and a better piece of gear.",
          "**Li together**: at 100, 300, 1,000, 3,000 and 10,000 li walked with the same companion, a scene of the road you have shared, written into their book. At 1,000 li they give you something to keep.",
          "**Walk while away**: the Walk becomes your one main activity, like gathering or hunting (a li every ten seconds at first, half a stride’s Qi). Finds settle themselves; roads wait for you, and scenes go into Tales of the road.",
          "**Walking rank**: your total li make you a Pilgrim, then a Wayfarer (1,000 li), Roadwise (3,000), Far-walker (10,000) and Cloud-strider (30,000): each walks faster while you are away (down to a li every six seconds) and gives more Qi a stride (up to +50%).",
          "**Roads known**: a road you have arrived at, with both its steles read and every creature of its region seen, is known end to end (通): +2 Dao Insight once, and for good +1.5% Qi and +1% gathering speed for each road known. The Road journal shows how far along each road is.",
          "The **Road journal** keeps your walking rank, each road’s progress, the steles you have read, the creatures you have seen and what your companions gave you. Mandates and Sect Bounties ask for walking too.",
        ],
      },
    ],
  },
  {
    id: "breakthrough",
    glyph: "破",
    title: "Breaking through",
    summary: "What you need, your odds, and what failure costs",
    sections: [
      {
        heading: "What you need",
        items: [
          "A **full Qi bar** for the realm.",
          "**Items**: into Qi Condensation I, nothing; into II, a Qi Pill and 2 Spirit Grass; into III, a Qi Pill and a Jade Lotus; into Foundation Establishment, a Breakthrough Elixir, 2 Jade Lotus and an **equipped artifact**; from Golden Core on, Meridian Pills and Heaven-Stabilising Wards join in, and from Soul Transformation Heaven-Defying Pills, ever stronger artifacts and a garden offering that changes with each realm (Blood Orchid, then Golden Dragon Ginseng, Moonlight Dewflower, Phoenix Flameberry and Golden Spirit Millet). The breakthrough screen lists what is missing.",
          "Items are only used up if you succeed. Gear is only checked, never consumed.",
          "“**Breakthrough Ready**” only lights up when the Qi bar *and* every item are in hand; with a full bar and something missing the ring says “**Peak full**”. Each missing item is a button to the hall that makes it, and so is the slip.",
        ],
      },
      {
        heading: "Your chance",
        items: [
          "Starts at **80%** (never above 95% or below 10%), minus 4 points per realm after the third, and 18 more for each realm past Half-Step Immortal: there your standing bonuses no longer carry you alone, so take a pill or a ward and meet the strikes.",
          "**Raised by**: a good foundation (up to +10), Dao Heart (+1 per 20), golden core grade, breakthrough pills and talismans (a ward gives +16%; all you eat and burn together add at most +50), technique, Dao Tree, gear, Dao Rites “Heaven’s Favour”, and +6 for each failed attempt since your last success (up to +18).",
          "**Lowered by** pill toxicity (up to −12).",
          "**Tribulation**: block the lightning bolts (+6 each, −12 for each miss); letting fate decide costs −10.",
          "**Heart Demon** trials before some realms: a clear win adds +8 and raises your Dao Heart.",
        ],
      },
      {
        heading: "Success and failure",
        items: [
          "**Success**: the next realm, +2 Insight, Renown and Influence, every companion’s Awe rises, and your dantian reserve pours in. Finish 15 points past the 95% cap (a strong start and a clean tribulation) and it is **flawless**: +2 Insight more.",
          "**Failure**: you lose 15% of the realm’s Qi (never below layer 7), you are **injured** for a while (all Qi gain halved) and your foundation drops a point. Items and pill bonuses are kept, and the next attempt is steadier.",
        ],
        tip: "If your chance is low, brew a breakthrough pill or scribe a ward first; a failure costs far more time than the pill.",
      },
    ],
  },
  {
    id: "base",
    glyph: "基",
    title: "Your cultivation base",
    summary: "Foundation, Golden Core, Dao Heart, Comprehension, toxicity",
    sections: [
      {
        items: [
          "**Foundation** (0–100, starts at 40): grows with acupoints and perfect meditations, clean tribulations and some channels. Its grade (Flawed, Common 35, Heavenly 60, Perfect 80) changes every breakthrough chance from −6 to +10.",
          "**Golden Core grade** (1–9): set once when you form your core, from your foundation (+1 for a clean tribulation, +1 for a Heart Demon win). Each grade is +3% Qi, +3% Power and +1 breakthrough chance for the rest of that life, so build your foundation before Golden Core.",
          "**Dao Heart** (0–100): your steadiness. It rises with finished seclusions and won Heart Demon trials and falls with deviations. It raises breakthrough chance and lowers seclusion risk.",
          "**Comprehension**: “Ponder the Dao” every 15 minutes (a constellation minigame). Each point makes technique mastery 1% faster; good rounds can give Insight.",
          "**Toxicity** (0–100): every pill adds some. It fades by 8 per hour (also offline), but while high it weakens pills (50 toxicity ≈ 70% strength) and lowers breakthrough chance. Purification pills clear it.",
          "**Dantian reserve**: Qi beyond the peak is stored (about 20% of the realm, more with acupoints) and added after the next breakthrough. Once the reserve is full too, the Qi you earn **hardens into Spirit Stones**: a tenth of your income on top (Qi from pills and bought Qi does not).",
        ],
        tip: "Space out pills, and purify before an important breakthrough.",
      },
    ],
  },
  {
    id: "roots",
    glyph: "根",
    title: "Spirit roots, spots and seclusion",
    summary: "Long-term Qi boosts and the safest big gains",
    sections: [
      {
        heading: "Spirit root (Cultivate › Path)",
        items: [
          "Chosen once: pick one element, or roll fate for one to three random roots (8% chance of a rare Thunder or Ice root).",
          "**Fewer roots are stronger** (one root ×1.25, three ×0.65).",
          "Each root speeds up its life skills and gives a signature bonus: Metal (mining, forging, +Power), Wood (woodcutting, foraging, toxicity fades faster), Water (fishing, meditation Qi), Fire (alchemy, cooking, stronger pills), Earth (tempering, safer seclusion), Thunder (hunting, mining, breakthrough chance), Ice (scribing, fishing, Comprehension).",
          "**Purify** it with stones and a rare find (Turbid → Common → Refined → Heavenly → Primordial). Roots are kept through Samsara.",
        ],
      },
      {
        heading: "Meditation spots",
        paras: [
          "Where you sit changes your Qi (×1.0 at the Quiet Cave, ×2.3 at the Heart of the Dao, ×3.4 at the Unwritten Page) and how fast the Meditation skill grows. New spots open with Meditation level, and some need a building, an outpost or a one-time offering. Several also give Insight over time or mastery speed.",
        ],
      },
      {
        heading: "Closed-door seclusion (from Qi Condensation I)",
        items: [
          "Shut yourself away for 1–8 hours for **×2 to ×3 Qi**. Sessions chained one after another give less: the bonus shrinks with the hours already secluded in the last day, and comes back in full after a day's rest.",
          "There is a **deviation risk** (about 5% for an hour, 12% for eight), lowered by Dao Heart, Meditation level, foundation, an Earth root, talismans and a companion standing guard.",
          "A deviation costs part of the bonus Qi, a short injury and Dao Heart; a clean run adds +1 Dao Heart.",
          "While secluded you cannot meditate, hunt, travel or fight, and your own gathering and the Spirit Walk pause; crafting queues, overseers, the garden steward, outposts and blessings keep going. Leave early and you keep what you have gained.",
        ],
        tip: "Seclusion is ideal before sleeping or a long break: start an 8-hour session with a guard and a talisman.",
      },
    ],
  },
  {
    id: "meridians",
    glyph: "脈",
    title: "Meridians and techniques",
    summary: "Acupoints, channels, and choosing your art",
    sections: [
      {
        heading: "Meridians (Cultivate › Meridians)",
        items: [
          "**60 acupoints** in 20 channels; more channels open as your realm rises. Tap a line on the jade figure, or step through with the arrows: the channel’s three points are right under him.",
          "On the figure, a channel shines in its element’s colour as it opens; a gold ring is a point you can open now.",
          "Opening one costs stones (30, then 17% more each), a little Qi and some time; from the fourth channel on, every third point also needs an item.",
          "**Open in turn** (with two or more ready): as one acupoint opens, the next ready one starts, paid as a tap on Open would, a channel through before the next. It waits while Qi or stones run short, and at a full peak it pays from the reserve only.",
          "Each acupoint: **+4% Qi, +15 Power**, foundation and reserve.",
          "A **completed channel** gives its own bonus (more Qi, Dao Heart, breakthrough chance, reserve…).",
          "Free acupoints come from the Nine-Star Meridian Pill and from Body Tempering levels 20, 40, 60, 80 and 99.",
        ],
      },
      {
        heading: "Techniques (Character › Arts)",
        items: [
          "Your cultivation art sets your Qi multiplier, meditation strength, Power and breakthrough bonus. New arts unlock with realm and the Archive Pavilion level; ten are taught only in cities (Willow Lantern Ferry opens at Mountain Gate Lv.4, Inkstone Academy at Lv.5, the frontier Ashfall Waystation at Lv.6, the Cloud-Sea Floating Market at Lv.8, the Thousand-Bell Monastery at Lv.9 and the Moonwell Ghost Market at Lv.10).",
          "**Mastery** (1–10) grows while you cultivate with an art (about 5.4 hours to Lv 10): Lv 4 +3% breakthrough, Lv 7 counts as a root of its element, Lv 10 cleaner pills and +5% Power.",
          "**Picking one**: the card on top is the art you cultivate now, with your Qi/s and what your court, its mastery, root and path add. Every other open art shows how your Qi/s would change with it in hand (its own mastery counted), and the best is marked; the card offers it when it beats yours by 3% or more. Mastery stays with each art, so switching back loses nothing. Every art draws a little Qi from your court’s Affection and the Taiyi method five times as much, so with a devoted court it is hard to beat until the arts of the highest realms.",
          "An art on your alignment’s path (righteous or demonic) gives +10% Qi; the opposite path −10%.",
          "Its element also shapes duels: Metal crits, Water drains life, Fire palms, Wood regenerates, Earth blocks.",
        ],
      },
    ],
  },
  {
    id: "power",
    glyph: "力",
    title: "Power, combat and gear",
    summary: "What Power does, hunting, duels and equipment",
    sections: [
      {
        heading: "Power",
        paras: [
          "**Renown** comes from heroic deeds, **Dread** from ruthless raids and rulings, **Influence** from sect diplomacy (it buys court favours on campaign). **Standings** (Character › Hero): at 200, 500 and 1,000 Renown or Dread, a title and a lasting bonus. Renown brings Spirit Stones and Qi (up to +15% and +6%), Dread brings Power and Spirit Stones (up to +15% and +8%).",
          "Power is your overall strength, your party included: it gates quick patrols and missions and shows how far your sect has come. **Fighting runs on your Combat Level and gear** instead (see the Martial Path): the hunt, duels and campaigns. Cultivation helps fighting only through the Dao skill tree's combat arts.",
          "It comes from your realm and layer, acupoints (+15 each), technique, the Training Grounds (+45 per level), equipped gear, your party companions, formal ranks, won domains (+55 each) and many smaller bonuses.",
        ],
      },
      {
        heading: "The Wardrobe",
        items: [
          "Open it from the Wardrobe button on your portrait (Character › Hero) or the menu. **20 outfits**, each in **5 stances**: Sovereign Poise, Sword Stance, Dao Ascension, Tea & Stillness and At Ease. The stance you pick is the portrait the whole game shows.",
          "**Blessed vestments** (5) each carry a blessing: Power, Qi and breakthrough chance. They open with your realm, your path, your renown or your domains.",
          "**Looks** (15) are earned through the life you live: a skill’s level (Farming, Spirit Fishing, Alchemy, Forging), expeditions, bounties, Pavilion gatherings, your Inner Circle, a bond’s fifth rung, a realm, the Fated Villain path or a Samsara. Each shows how far along you are.",
          "Wearing a look never costs power: **the last blessing you wore stays with you**. When a look is ready, the top bar announces it and the Wardrobe button shows a count; tap **Claim & wear**.",
        ],
      },
      {
        heading: "Hunting (World › Hunt)",
        items: [
          "14 zones, one per realm. Each later zone needs its realm **and** the previous zone’s guardian beaten. To press on with the sword before your cultivation catches up, beat the guardian and buy a **hunting writ** for the next ground: about half a day of stones at your realm, doubled for each further realm you are short. A **campaign** won for the first time does the same for free: its new court opens the ground past the campaign's level (the campaign card says which). Each ground's card shows its gear line and a **Forge** button: the line is forged from its spoils.",
          "At your level a creature takes a dozen or so blows; as your style levels up (and above the zone's level) the hunt speeds up, several times faster once you outgrow a zone. Your hunting strength is your own: the party stays home, and only your hunting companion's gifts come along.",
          "**Fighting runs only on fighting.** Four kinds of skill, like RuneScape's: your **style** (Blade Arts, Flying Sword, Spellcraft) is how often your blows land, **Might** how hard they hit (times your weapon: a big step with every better one), **Iron Body** how often foes land on you (with your armour), and **Vitality** your health (50 + 9 a level). Your **stance** (on the Martial Path) decides where a fight's XP goes: Balanced shares it, Precise feeds your style, Fierce Might, Guarded Iron Body; Vitality always gains a share. Every blow rolls to land, yours and theirs: about 72% at an even match, more for every level and gear tier of edge, so a ground is a fair fight when you arrive and quick work once you outgrow it. Your **Combat Level** (offence counts twice defence) is what duels and campaigns ask for. Each fighting skill's page lists the gear tiers it opens and at which level.",
          "**The Ladder of Arms** (a tile at the top of the Artifact Forge, beside its commissions, and under your equipment in Character › Hero): the fourteen hunting grounds' gear lines as one ladder, tier 1 to 14. Each rung shows the line's robe, what it asks to wield (your style), to wear (Iron Body) and to forge (Forging), lit when you have the level, and how many of its pieces you own and wear. Your tier is the line you wear most of, glowing gold; the tiers behind you are greyed. Tap a rung for its eleven pieces, a full set's attack, defence and health beside your tier's, its set bonuses and where it comes from.",
          "**Finding a blueprint** (Artifact Forge): **Set** picks the forge's own blueprints, a hunting ground's line or Tools (the ones not yet yours are listed under them), **Kind** narrows to blades, robes, rings and so on, and **Ready** shows only what you can forge now. **▲ Upgrade** marks a blueprint above what you wear in its place (a weapon: of its own style).",
          "**The Collection Log** (Character › Life; the Hunt links to it): every unique thing you can find, shelf by shelf, with empty slots greyed until you find them. Each hunting ground has a shelf: a keepsake from each of its ten creatures (about one in 250 kills, the elite one in 80, its guardian one in 25), the guardian's artifact and every piece of its gear line (forged or found). The spirit pets and the skilling garb have shelves too. A new keepsake flashes gold in the hunt and the companion beside you has a word about it; one you already have goes to the Treasure Pavilion for stones. Filling the log raises your collector's rank (at 10, 30, 60, 100, 160, 230, 310 and all), each +1% skill XP and +2% hunting spoils for good.",
          "**Guardian marks and cubs**: every guardian counts how often you have felled it (its sheet on the hunting ground). At its 25th, 100th and 500th fall you earn Guardian’s Mark I, II and III: more damage and spoils against that ground’s creatures (+4%/+5%, +4%/+5%, then +6%/+10%), and the companion hunting beside you remembers the fights you shared (and grows closer for it). About once in 150 kills a guardian leaves its cub, a little spirit beast that follows you home: +1% hunting attack each, and a slot in the Collection Log.",
          "**Total level** (Character › Life): every skill's level added up. At 200, 400, 600 and so on to every skill at 99, you earn a title, the court has something to say about it, and +1% Qi and +1% skill XP for good.",
          "**Gear tiers ask a level**, like ores do for a smith: a weapon of tier 2 wants Lv.8 in its style, tier 3 Lv.15, one tier every seven levels; armour wants Iron Body three levels less. A piece above your level waits in the bag (worn ones don't count until you reach it). Older forge pieces and city blueprints fight as a piece of their tier, up to two-fifths stronger.",
          "Each zone has 8 regular creatures, an **elite** (after 80 kills in the zone) and a **guardian** (after 6 elite kills, a few levels above its elite). Guardians are hunted like any creature, idle and offline, but hit far harder (bring food) and take a minute and a half to rise again; each kill pays more stones and XP, a piece of its gear line about one in 8 (about one in twenty of those its legendary). The first kill always drops its artifact and opens the next zone.",
          "Your setup (style, food, hunting companion) sits folded in one line at the top of World › Hunt (“Blade · No food · Alone”): tap it to change any of them. The dish beside it is the food eaten first: tap it to choose another. The campaign prep lists the dishes fit for that fight; tap one to eat it first. Choose a fighting style: **Blade** (steady, strong against beasts), **Flying Sword** (fast, crits, strong against swift creatures) or **Spellcraft** (slow, heavy, strong against spirits and constructs). “Weak ▲” means ×1.5 damage; “Resists ▼” ×0.6.",
          "Each kill gives stones, zone materials, a chance of gear (1 in 260; 1 in 45 from the elite) and combat XP. Your hunting companion and your party companions get 25% of it as levels.",
          "**What you hunt a ground for** (the tray on its card; set once, kept for that ground): **Even**, **Spoils** (stones and drops +25%, XP −20%), **Training** (XP +20%, stones and drops −25%) or **Trophies** (gear, keepsakes and cubs half again as likely, XP and stones −10%). Secret Groves keep their own spoils.",
          "**The week’s hunt**: every open ground asks, each week from Monday, for 300 kills made a certain way: a stance, something to hunt for, or two pieces of its own gear worn. Kills made that way count by themselves, away too, and at 300 the reward goes straight to your stores (Spirit Stones, Refining Essence and 20 of the ground’s spoils). The ask changes every week.",
          "**Groves** (under the hunting grounds): tap a grove to see its alpha, then **Hunt** it like any creature, idle and offline, with your food, companion and stance. It is built like an elite of the grove's level and takes about twelve minutes to show again after it falls (the scene says when), so a grove brings in about the stones an hour of its ground's elite does, with its own materials and a small chance of gear at each kill (5 to 8%, a better rarity than the forge). Its open groves need your Mountain Gate level, not a ground.",
          "You recover 3% health between fights, less than a fight at your level costs, and out of the hunt your health comes back slowly (full in about a quarter of an hour, not the moment you start again), so **food is what keeps a hunt going** (lifesteal heals back at most half of what a fight costs): auto-eat uses dishes below your threshold, and a hunt left running (offline too) lasts as long as your dishes. Each dish heals a fixed amount (a higher dish heals far more), so cook better food as your health grows; the food tile shows each dish’s heal as a share of your health, and left on **Best first** the best healer in the bag is eaten first. Without food, you fall back when health runs low and the hunt stops.",
          "**Timed buffs** (dishes, pills, talismans): one of each kind runs at a time, and its row reads Active with the time left. **Keep up** on a row has the next one used by itself the moment the last lapses, while you are away too, until the bag is empty (a pill still adds its toxicity each time). Qi pills and talismans without a timer follow the amount tray of their hall (×1, ×10, All): several at once, stopping when nothing more would come of them.",
          "Killing 100 and 500 of a creature adds damage against it and reveals its lore.",
          "**A hunting companion**: one companion can hunt beside you (the companion row under your food). Each brings two effects of their own: Vanguards fight with you, Tacticians find openings and slow the foe, Supports mend, shield and stretch your food, and every one adds a second gift from their signature skill (a bane of one kind of creature, a style they fight in step with, spoils, XP…). The row shows what they change in your hunt (kills and XP per hour, how long you last). Their effects grow with their level, which rises as they hunt with you, and your bond. Campaign duels use your party. A companion away on a mission or expedition can't hunt meanwhile.",
          "Each creature's sheet shows its drops with their chances, kills and XP per hour, and an **idle badge**: **Safe to idle** (lasts 12 hours or more on your health and Auto-eat food), **Risky** (1–12 hours) or **Won't last** (under an hour). Turn on Auto-eat so your food counts.",
        ],
      },
      {
        heading: "Duels (campaign bosses)",
        items: [
          "Every duel fights itself, round by round: strikes, a heavy Palm when Spirit allows, and Guard when you are hurt. You choose the speed (1× or 2×) and Auto-heal, or withdraw.",
          "Qi Pills, Shield Talismans and your provision dish are used automatically when health is low.",
          "In a duel you fight with your hunting blows (rolling to land, both sides) and your health is your hunting health, a little more for standing your ground; your companions strike at their own level with the weapon they wear (bare-handed, well under their strength, so arm them); every duel fights itself (at the speed you left the last one, 1× or 2×) after a short breath, and every win teaches your fighting skills (shared as your stance shares hunting XP; a foe you have outgrown teaches less, a tenth less for each Combat Level above it). Duels are much harder than the hunt: at its recommended Combat Level a campaign boss lasts about twelve rounds against a party of three and fells you in two or three clean blows. Gear, companions and supplies decide it: at its level expect to lose a third of your health and now and then a pill; a few levels under it, bring supplies or lose (they can carry it, at a price); far under it, no stock will; a few levels above, it goes much quicker.",
          "A realm's campaign opens when **the Chronicle sends you there** (and your Mountain Gate is high enough); the sealed list says which part of the story opens each.",
          "**Preparing a campaign**: your Combat Level, a full kit of gear (that many worn pieces of the boss's tier or the one below, ones your level lets you wear), provisions (dishes within 15 Cooking levels of the boss: your chosen food is eaten first, then the best in the bag) and supplies (Qi Pills and war pills, fighting and war talismans). Each one you miss costs you on the march (thin armour: −10% health and a stronger foe; short of food: a stronger foe; too few supplies: −15% health); ready on all four, the foe wavers before the duel.",
          "**Duel supplies**, used by **Auto-heal** (it takes the best of each kind you hold). **Food**: the dish you chose (the food tile on the Martial Path, the campaign prep or a duel's controls) is eaten first while you hold it, then the best dish in the bag. It heals a set amount when you fall below your hunting “eat at” (within 35-60%), and a dish's hunting buff starts too. A **Qi Pill** heals 45% when you are still below 42%. **Wards** (Jade Bell, then the Mountain-Bell) block the next blow and heal; one goes up when you are low or before a Heavy Strike. **Strike talismans** (Nine-Lightning, Five-Thunder, the Heaven-Splitting Edict) hit for several of your blows, and **siphons** (Blood-Siphon, Soul-Reaver) heal from the damage; they go in only when the fight goes badly, a siphon when you are hurt. **War pills and seals** (the hunting pills and talismans) start their buff at once: at the start of a campaign duel, in a venture's duel only when losing, and never over a buff of that kind already working. A duel leaves time for **four** meals, four pills and four talismans.",
          "**Campaigns** march in two stages before the last duel. Each stage offers a few ways forward: an item or enough Power, a choice that only that realm offers (what the city rumours hint at), and in the first stage **court favours**: spend **Influence** to turn the Son of Destiny's backers. Each stage is then fought out: your banner loses squad health by how far you stand below the campaign's Combat Level (two points less per level above it, and less with companions marching beside you), and the squad's health carries into the throne duel. The boss is a real fight for a full party near the recommended Combat Level (alone with one companion and no pills you will likely lose); it fights by itself. Losing or leaving the duel breaks the march: you start the campaign again. However strong you are, the Son of Destiny stands at least eight rounds: his taunt, his luck's flare and his fall always play. Once you embark the campaign plays full screen, one window per turn in the realm maiden's own colours, its duel too; ✕ steps out, and her card on the **Realms** tab takes you back.",
        ],
      },
      {
        heading: "Gear (Character › Hero)",
        items: [
          "12 slots for you (weapon, off-hand, crown, pendant, robe, mantle, bracers, sash, greaves, boots, two rings), set around your figure on Character › Hero from the crown down to the boots; tap one to see the piece you wear (its lore and stats) and the others you could wear there. Companions wear a weapon, robe and pendant. Gear only counts while equipped.",
          "Rarity: Common, Spirit, Earth, Heaven, Immortal, Legendary (×1 to ×3.2 stats, more bonus stats).",
          "**Every item wears its rarity as a frame**: plain for Common, then jade (Spirit), blue (Earth), violet (Heaven), crimson (Immortal) and shimmering gold (Legendary); Heaven and up glow. Materials, herbs, pills, talismans, dishes and tools take theirs from how rare and advanced they are; the item's sheet names it.",
          "Wearing pieces from **one zone’s line** gives set bonuses at 2, 4 and 6 pieces; a realm maiden’s **regalia** at 2, 3 and 5.",
          "**Sets** (under your equipment): each set you wear or own pieces of, as pips (filled: worn; pale: owned; empty: missing), what it gives now and at its next step. **Wear** puts on the pieces you own, up to its best bonus within reach; **Hunt** takes you to the grounds where its line drops. The line of the ground you hunt is always listed as the one to chase.",
          "**Fight** shows your Attack, Defence, Health, Crit, Lifesteal and Spoils as the hunt and duels read them (gear, sets, levels). Opening a slot shows, for each piece, what it would change (Atk, Def, HP, in green or red), the set it adds to, and **Best** on the one that fights best there.",
          "**Auto-equip** takes the strongest piece for each slot, then weighs the sets: it keeps a set’s pieces when the bonus fights better than a slightly stronger stray piece (on the ground you hunt, a full set’s extra damage counts).",
          "**The Refinery** (Forge › Refine; it opens with the tale, or by itself once the Forge reaches Lv 3) is where gear is worked after it is made: put a piece on the anvil (tap it on the racks, or **Refine ›** on it in the Bag) and choose an art. **Temper** to +10 (+12% stats per level). **Re-forge** rolls new bonus stats; from Forge Lv 5 you can **hold** one you like (it costs more). **Raise** lifts it a grade. **Fuse** three alike (the **Fuse** list under the anvil lays out every set that is ready: the three that go in, the one they make, what it keeps and what melts away; **Fuse all** makes exactly those). **Pass on** (Forge Lv 3) folds a spare tempered piece into this one, which keeps 80% of its temper. **Smelt** melts it for Essence, **Break down** takes it apart for part of its blueprint's materials. Each Forge level makes tempering 3% cheaper (to 30%) and smelting give 6% more Essence.",
          "**Spare gear** (the Refinery's racks): **smelt** a piece for Refining Essence, its hunting ground’s creature material and a few Spirit Stones, all of which feed Temper and Re-forge. Smelting, breaking down and fusing all teach **Forging** (a quarter of what forging the piece gives for a smelt, more for a finer piece; a fuse as much as forging what it makes). **Fuse** three alike (same piece, same rarity) into one of the next rarity, built on the best of the three with the highest temper among them (three Heaven pieces make an Immortal masterwork); a fused or forged piece of Earth grade (blue) or better gets its moment. Tap any item in the Bag (or a pet), or an item's icon or name wherever it appears (a recipe, a spot, a drop, a stall, a cost or something a companion asks for), to see it large with its lore and **where to get it**: each place it is gathered, made, dropped, sold or brought back, with a button that takes you there (opened from something you are short of, where to get it comes first). **Find an item** in the menu (☰) looks any item up by name, even one you have never seen. Every hunting-ground piece has its own lore. Gather, make or find enough of one and it tells you more: a second note, then a third (a gold dot marks one you have not read). **Clear the racks** smelts or breaks down everything up to a grade at once but leaves your best spare of each slot; its switch **By itself** has the Forge smelt spares of that grade once the racks pass 60 pieces, down to 40, away too, and pieces that fuse now stay. In the Bag, alike pieces (same piece, grade and temper) share one tile with a count (tap it to pick a copy by its bonus stats), the Gear view sorts and narrows by slot and grade, and **Smelt duplicates** melts, after asking, every copy that another copy you hold matches or beats in every stat; a copy better in any one stat stays. **Keep** (鎖) a piece and nothing melts or fuses it; worn pieces are never touched.",
          "Gear found in a fight rolls plainer than the forge's: mostly Common and Spirit, Heaven rare, never Immortal. The forge, with its level, your Forging and a Hall Master, makes the best everyday pieces; the forge never makes **legendaries**: they come from guardians, a Son of Destiny (a realm’s first conquest), rarely an expedition, and a wed sovereign’s regalia. A piece that comes out **Immortal** (forged, or re-forged up to it) is a **masterwork**: it takes a name of its own and a line of lore, and the forge announces it. Guardians' legendaries keep their own names.",
          "A weapon of another style adds nothing to your blows: carry one of your own.",
        ],
      },
    ],
  },
  {
    id: "insight",
    glyph: "悟",
    title: "Dao Insight and the Dao Tree",
    summary: "Your skill points and where to spend them",
    sections: [
      {
        paras: [
          "**Dao Insight** is your skill-point currency, spent in Character › Dao Tree. You earn it from layers 3, 6 and 9 of every realm (+1 each), every breakthrough (+2), life-skill milestones, Comprehension, Archive studies, conquering a realm for the first time (+2), story beats and bond quests, some meditation spots, and by refining stones.",
        ],
      },
      {
        heading: "The Dao Tree",
        items: [
          "Five branches: **Qi, Guile, Martial, Craft, Inner Arts**, 26 nodes. A rank costs rank × (tier + 1) Insight, so first ranks are cheap.",
          "Deeper tiers open with your realm.",
          "Realms are paced for a cultivator who keeps spending: leaving the Qi branch empty makes each realm take about twice as long, and a full Qi branch takes a third off.",
          "**Keystones** reward total ranks: 8 (3rd party slot, +10% Qi), 16 (+15% gathering, rarer forging), 26 (+15% Qi, +20% stones), 40 (4th party slot, +12% breakthrough), 60 (+25% Power and Qi), 85 (+10 foundation, safer seclusion), 115 (+10% life XP, +15% Qi).",
        ],
        tip: "Spreading cheap first ranks reaches the keystones fastest; 8 and 26 total ranks are the big early ones.",
      },
    ],
  },
  {
    id: "life",
    glyph: "藝",
    title: "Life skills and crafting",
    summary: "19 skills, what they make and what levels give",
    sections: [
      {
        paras: [
          "Character › Life keeps the record of your **19 skills**, levelled 1–99: each one's level, what every level opens (as pictures: the next unlock on top with how far it is, opened ones folded below) and its mastery, with a button to the place where it is worked: **Combat** (Blade Arts, Flying Sword, Spellcraft, Might, Iron Body, Vitality) on the hunting grounds, **Inner Arts** (Meditation in your Cave Abode, Body Tempering at the Training Grounds, Dao Rites at the Ancestral Shrine by the Mountain Gate), **Gathering** (Mining, Woodcutting, Herb Foraging and Beast Trapping at the Spirit Vein, Spirit Fishing by the Spirit Kitchen's pond, Farming on the Herb Terrace) and **Production** (Alchemy, Forging, Scribing and Cooking, each in its hall).",
        ],
      },
      {
        heading: "The long road of a craft (levels, lanterns, petitions, gazetteers, garbs)",
        items: [
          "**Level-ups**: if you are watching the work, the moment lands on you in the scene (a pillar of gold light, motes rising and the new level stamped beside you), and the top bar announces each one, with what it opens (“Opens Jade Carp Soup”) and its picture; a mastery perk gets a small card of its own. What a level opened wears a gold **New** mark the next time you open that skill. While you work, the skill shows its pace (“≈ 18K XP/h · Lv.13 in 42m”), every Life card shows when its next level comes (↑ 42m), and each gain rises out of the scene as an XP drop.",
          "**New recipes go wrong**: while a dish, pill or talisman is new to you, some units burn, spoil or smudge (their materials are lost and they teach nothing). Each level makes it rarer, until it never happens: the recipe line says how often and from which level it is sure (“Burns 22% · steady at Lv.25”). A higher hall steadies the hands (3% a level, to 40% less), and a Focused order fails half as often.",
          "**A speciality** (alchemy, forging, scribing and cooking; on the craft’s record in Character › Life): at Lv.25 choose how you work, rounds 12% faster or 12% of rounds giving their materials back; at Lv.60 what you make, a 12% chance of a second pill, talisman or dish (at the forge, of a piece one grade finer) or half the failures and +10% experience (at the forge, no Common pieces). The first pick is free and works by itself from then on, away too; taking the other way instead costs 4,000 Spirit Stones for each realm you have reached. A gold dot on the craft's card marks a choice that waits.",
          "**Insight Lanterns**: light one from your Bag and choose a skill: an Insight Lantern gives a tenth of the experience to that skill's next level, a Great one a third, so they are worth as much late as early. They come from petitions and gazetteers.",
          "**Petitions** (Journal › Mandates): letters from the people of each region you have opened, asking for what only a skilled hand can make or fetch. Each needs some skill levels and some goods; grant it for Insight Lanterns and stones. A region's second letter comes once you grant its first.",
          "**Gazetteers** (on each hunting ground, and on each region of the gathering skills' pages): three chapters per region, Novice, Adept and Master, written from what you do there (its creatures slain, its spots mastered, its gear worn, its guardian beaten, its talisman written). Seal a chapter for lanterns and a lasting perk in that region: faster gathering, then more hunting experience, then rarer finds and richer spoils.",
          "**Skilling outfits**: ten crafts each have a garb of four pieces (the Mist Angler's, the Palace Cook's…), which turn up now and then while you work that craft (about one per twenty hours of work at your level, so a garb takes weeks; outgrown work finds them more rarely). Each piece you own gives +1% experience in its craft, the whole garb +2% more; they count at once. From your first piece on, see them beside the skill bar in the craft's hall (tap for the garb and its mastery perks) and on its record in Character › Life.",
          "**Beside you**: on any craft page (the face by the garb), ask a companion to work beside you at that craft (one for each craft, each companion in one place at a time): +3% experience, or +10% at the craft that is theirs (Lin Yue forages, Han Feng mines, Su Tang cooks…). The hours you share at their own craft add up, offline too: a little closer each hour (up to 3 a day), a scene of the two of you at work after two hours and another after ten, and then something you make together, kept on the Collection Log’s “Made Together” shelf (+2% experience at that craft for good). Both scenes and the keepsake are written into their book.",
          "**Treasure trails**: about once an hour of hunting, gathering or crafting, a sealed slip turns up: Bamboo in the first five regions (and early crafts), Jade in the middle five, Gold-Sealed in the last four. You hold one of each at most. Read it with a companion (Character › Life, Treasure Trails; the Hunt links to it) and it gives riddles one at a time, 3, 4 or 5 of them: a hunting ground to hunt in or a region to gather in (work there for a minute and a half and the next riddle turns up, offline too), a skill you train to raise a few levels (up to Lv.15, 40 or 70) or something to bring. Ask your companion if you are stuck. A slip found at a craft carries it (one riddle asks for that craft); read it with someone who knows the craft (their favoured one, its overseer or Garden Keeper, or beside you at it, marked 匠) and the riddles turn up twice as fast, the casket holds half again as many materials and a treasure is likelier. At the end the two of you open a casket: stones, materials and, often, one of the old wanderer’s treasures for the Collection Log’s “Treasure Trails” shelf (a repeat pays double stones instead).",
          "**The pace of levels**: at Lv.1 the gathering skills and the fighting arts teach about a third as fast and the crafts a little over half, picking up through the first levels. Past Lv.30 gathering, the fighting arts and Meditation (they run day and night, offline too) keep a steady pace: worked full time, a skill reaches about Lv.50 in three days, Lv.70 in a week and Lv.99 in about two weeks (Meditation, always running, in about a month), so spreading your time over the skills is what makes the road long. A spot shows the XP it teaches you now. Levels already reached stay.",
          "**Outgrown work teaches less**: a spot, recipe or creature well below your level gives less and less experience (crafts and gathering after ten levels, creatures after five Combat Levels), down to a tenth. An outgrown spot also brings materials less often (down to about a third; rare finds and overseers are untouched), and a creature you fell far faster than it was built for pays only for the time the fight took. Spots show an **Outgrown** mark with their XP and yield, creatures say so: “outgrown” when they are below your level, “quick kill” when you only fell them too fast. The best experience is always near your level.",
          "**Mastering a creature**: 500 kills master it (+8% damage against it, a **Mastered** mark), and every creature you have mastered adds +1% to all hunting XP (up to +50%). Turn on **Move on when mastered** (hunt setup, off unless you choose it) and an idle hunt moves on by itself once its creature is mastered and gives under half its XP: to the next stronger creature not yet mastered, on that ground and then the next open ones, that it can hold through a night on your food. A ground's guardian comes last on its ground, once its elite has opened it; mastered too, the hunt goes on to the next ground. It never moves on to a grove. A ground still shut by its guardian has a **Hunt the guardian** button on its row.",
          "**Stance arts**: every twelve levels Might opens an art that sharpens your critical blows, and Vitality one that mends you after each kill or makes dishes heal more. Each skill’s record lists them.",
        ],
      },
      {
        heading: "What levels give",
        items: [
          "New locations, recipes, tools and seeds.",
          "**Missing an ingredient?** Tap its red chip on any recipe: a sheet lists the gathering spots and creatures that give it, with a button to go there.",
          "A one-time stone (and sometimes Insight) reward at each milestone level.",
          "Level 99 grants a **Dao Seal**: +10% to that skill and a small bonus to everything.",
          "Rarely (about once per 70 hours of activity) a **spirit pet** joins: +5% speed in its skill (the Abode, Shrine and Training Grounds pets: +3% speed and +2% Qi, breakthrough chance or power). Nothing to equip: its bonus always works, and it keeps watch from the corner of the scene where the skill is worked (the hall, the gathering spot, the garden, your Abode, the Shrine). Secret-Realm Expeditions can also bring one home. **Character › Pets** shows every spirit pet and guardian cub, found or still a “?”, with what each gives and where to look.",
          "**Skill Mastery** (on each skill's record in Character › Life): four permanent perks at Lv 15, 35, 60 and 90. They add to that skill's speed and XP, double and rare finds for gathering, and hunting attack, health or spoils for the combat skills. **Outgrown work teaches less**: a recipe or spot more than 10 levels below your skill gives 7% less XP for each further level, down to a tenth (marked **Outgrown**, with fewer materials too, down to about a third), and finds garb pieces as rarely, so move on to the next fish, ore or recipe.",
          "Each level of a skill’s linked building makes it 3% faster (a craft’s jobs 4%, up to 50%).",
        ],
      },
      {
        heading: "Gathering",
        items: [
          "**One activity at a time** (hunting shares the slot), running offline too.",
          "Every craft has a **main spot in each of the world's 14 regions** (the hunting grounds of World › Hunt), and the land decides the rest: the Cold-Iron Caverns are thick with ore but grow no trees, the Sea of Clouds teems with fish but holds little stone, and the Unwritten Edge has barely been written at all. A region can have up to three spots for a craft, opening a few levels apart. Deeper regions need both skill level and realm; each region's page says what its land holds.",
          "Six regions hide a **rare spot** (marked Hidden): it opens late in the region, works slowly and yields one treasure at a time, and that region's best weapons (or, for the Blood-Lotus Heart, the Bastion Pill) need it.",
          "**Gatherer’s notes**: every region keeps three pieces of its lore, opened by **region mastery** (every spot’s mastery in the region, in any craft, added up: 5, 20 and 45). They show on the region’s panel and in the Archive Pavilion; the third is always a revelation.",
          "Once per region, **something happens** while you gather there (after a little mastery): a short scene, often with a companion whose story belongs to that land. It brings a handful of what you were gathering, +15% skill XP for 30 minutes and, if she has joined you, a little affection.",
          "Only you and the companion **beside you** work in a scene; a craft’s **overseer** shows by their portrait on the craft’s page, with the material they gather.",
          "The extra spots' materials are wanted at home: a region's gems go into its jewellery, its extra woods into wards, greaves and boots, its beast parts into crowns, mantles and bracers, and its herbs and fish into dishes and pills of that level. All of them go into the region's specialty talisman.",
          "Every region has a **specialty**: a talisman written at the Talisman Desk from what all five crafts gather there (every spot) and the region's hunting trophy. Using one gives a strong buff for an hour; the first one you write of each kind adds a small bonus for good (14 to collect).",
          "Working one location builds its **mastery** (1–20): each level gives +1.5% speed and +1% double finds there; Mastery 10 adds one to every main drop and Mastery 20 doubles rare finds.",
          "**Tools** from the Forge add up to +80% speed. A tool you forge yourself works **+5% faster** than the same one bought in a city (and merchants charge well over the forge's cost); a bought tool can still be forged anew. Work by hand (the gathering minigame): a round done well brings 1–3 actions at once.",
          "Each gathering page lists its materials **by region** or as **all materials** (one list, in the order they open, with the level each needs), and shows the tool **in your hand**, your total speed and double-find chance; open **Where your speed comes from** to see every source (tool, spot mastery, the skill’s building, pet and root, meals and blessings, companions, cultivation, and the bonuses shared by all gathering crafts).",
          "Assign a companion as **overseer** of a skill: they gather at 25–50% of your speed alongside you (materials only, no XP). On the Overseer tab, line up to five spots, each with a cap (how much to keep in your bag): they work the first spot below its cap, move on once it is stocked, and go back by themselves when you use some. With the whole queue stocked they turn to whatever else of their craft you hold least of, up to the queue’s highest cap, and rest (“all stocked”) only when nothing is below it. A spot with no cap (∞) is worked for good. The **work-crew steward** (chosen at the Spirit Vein) adds +20% gathering speed and, at the Forge, better odds of rare gear. The Spirit Vein’s Hall Master adds gathering speed too.",
        ],
      },
      {
        heading: "Production (timed jobs that finish offline)",
        items: [
          "**Alchemy**: pills for Qi, breakthroughs, purification and buffs.",
          "**Forging**: gear and gathering tools.",
          "**Scribing**: talismans for duels, breakthroughs and seclusion.",
          "**Cooking**: dishes that heal during hunts and give buffs. Hunting needs food.",
          "**Body Tempering**: +0.6% Power and +1% health per level, shorter injuries, and free acupoints.",
          "Each station has a queue (3 slots, more at building Lv 5 and 10) and makes batches: the Kitchen, Alchemy Hall, Talisman Workshop and Tempering take **All** your materials allow in one order (up to twelve hours of work), the Forge a batch that grows with its level, as every piece rolls its own rarity. Winning a station's minigame speeds the job up. The slider chip beside the batch sizes opens a wheel for any amount: drag or fling it, tap − / +, or type the number; selling and offering have the same wheel between **1** and **All**.",
        ],
      },
      {
        heading: "Farming and the Inner Arts",
        items: [
          "**Farming** (Sect › Herb Terrace): 4 plots in the ruins, one more per Herb Terrace level (9 at Lv 5). Crops take 10 minutes (Spirit Grass) to 16 hours (Chaos Lotus); a won tending minigame raises the harvest one grade. Watering speeds growth; better care and soil give higher grades (more herbs, seeds back). A companion **Garden Keeper** (chosen under the plots in the Garden) harvests and replants, also while you are away. Under **Plants** you choose what goes in the ground: **Lowest stock** (the crop your storeroom holds least of, among the seeds in your bag, plot by plot, so the garden feeds every recipe with no upkeep), a **Seed list** of up to 4 shared among the plots, or the **One seed** selected under Seeds. **Plant** sows the selected seed in every empty plot at once. Later, the **garden mandate**: with a Herb Terrace Hall Master of S fit, 6♥ and the Herb Terrace at Lv 8, the Hall Master keeps the garden without a Keeper and buys the seeds the plan runs out of with your stones.",
          "**Meditation** grows by itself at your spot, adds idle Qi and opens new spots.",
          "**Dao Rites**: offer items at the shrine for Devotion, which keeps **blessings** burning (more Qi, gathering, Power, breakthrough chance…). The shrine holds more Devotion with every Dao Rites level (5,000 at Lv.1, 29,500 at Lv.99, where a full shrine feeds the four dearest blessings for about 39 hours); the Shrine shows how long what you have lasts. If Devotion runs dry, your blessings go **dormant**: they stay chosen, give nothing, and burn again by themselves with your next offering. **Offer surplus** gives every material above the amount you keep (100, 1,000 or 5,000) in one tap; treasures are never touched. **Standing offering** (the switch under it) feeds the shrine from that surplus whenever it falls under a quarter, away too, and lights the strongest blessings you may invoke if none is chosen.",
        ],
      },
    ],
  },
  {
    id: "sect",
    glyph: "宗",
    title: "Your sect: halls and Hall Masters",
    summary: "What each building does and why people matter",
    sections: [
      {
        heading: "Building",
        items: [
          "Halls go from **Ruins** to **Restored** (Lv 1–3), **Grand** (Lv 4–6) and two later looks of their own at **Lv 7** and **Lv 10**. Reaching a new look plays a moment and gives Dao Insight (1, 2, 3). The hall banner shows a pip per level, diamonds at the looks, and the Upgrades tab names what the next level opens; on the Sect map its ring is bronze, then bronze and gold, jade at Lv 7 and jade with a crest at Lv 10. A crew of builders raises one hall at a time; builds finish offline. **Hurry** pays the builders to finish now, at a premium: three hours of your Stone income for each hour still to go, with a floor that grows with the hall's level (higher halls cost far more to rush).",
          "Builds take real time, like any idle game: about **3 minutes** to restore a hall, 12 minutes for Lv 2, 35 minutes for Lv 3, 1½ hours for Lv 4, 4 hours for Lv 5, overnight for Lv 6–7 and up to **2 days** for the grandest levels. A well-suited Hall Master cuts it by up to about a third, and winning the Reinforce minigame speeds up the rest.",
          "Once companions have joined, a hall without a **Hall Master** still rebuilds, but 40% slower; a master who fits the hall makes it faster than ever.",
          "**Crews**: your first crew raises one hall at a time. A **second** (300K stones) and a **third** (1.5M) can be hired for good under the running build, once you hold half the price: each takes a hall of its own.",
          "**The builders’ queue**: while every crew is busy (or a hall’s materials are short), its Upgrades button reads **Queue**: the hall waits its turn and starts by itself when the work before it ends, while you are away too. Each is paid for when it starts, not when you queue it; if the next in line cannot be paid, the queue waits for it (“Short of materials”). The queue shows under the running build, on the Sect map and in every hall; tap a hall there to take it off. A hall under way can be queued for its level after.",
          "**Standing order** (at the cauldron, anvil, desk, stove and tempering chamber): name one recipe and the station makes it by itself whenever its hands are free, while you are away too (up to the usual hours). It works an hour at a time and pays as each hour begins, so the rest of your materials stay in the bag; an order of yours goes first. Set the stock to keep and it rests there, then takes up again when you use some; short of materials, it waits for them.",
          "**Focus** (the gold button on a running job) is offered while the job has five minutes or more left; a study is pondered as a constellation, not brewed.",
          "The **Sect map** marks a hall whose desk stands empty though it could be working (a moon on a dark stone), and the hall list counts them (“2 working · 1 idle”).",
        ],
      },
      {
        heading: "The halls",
        items: [
          "**Spirit Vein**: stones/s and +15% Qi per level, faster Mining and Woodcutting; unlocks the Sect Spirit Vein spot and Qi arrays.",
          "**Herb Terrace**: faster crops, more double harvests, better soil.",
          "**Alchemy Hall**, **Forge**, **Talisman Workshop**, **Spirit Kitchen**: faster jobs, more queue slots, bigger Forge batches, rarer gear (Forge), material refunds (Workshop).",
          "**Shadow Hall**: its informants work by themselves. They post themselves in the regions you can reach with the lowest Order and raise it by 4 a day, away too (at Order 70 a region gives +10% hunt spoils and petition rewards); a threat under your shadow waits 2h longer for you per hall level, and from Lv.3 a foe that would flee at your name is sent off in it when you could not come in time; and you may seek so many rumours a day (one, and one more every second level). One informant, and one more every second level. Each level also adds +15% campaign spoils and +2 Influence per conquest.",
          "**Archive Pavilion**: stronger meditation, new techniques, and **Study**: set an amount and the desk works through it by itself, while you are away too (stopping gives back the rounds not run). Ink, herbs and pills become Dao Insight (a day’s measure that grows fast with the Archive: 3, 8, 13, 20, 27, 36 … 80 at Lv 10), technique mastery (for the technique you cultivate, then the next you know that is not yet mastered) or craft XP (more the higher the craft), and the sect’s records in its **Codex** tab: the Archive (lore), the Bestiary, your Collection of found items and the Gallery (every painting you have seen: bond scenes, talks, tales, shared nights, weddings, dreams, portraits, her boudoir (her lingerie, boudoir portraits and nights, a kind of their own), the Spirit Walk’s, and the paintings found only in the books). In the Archive and the Bestiary each kind folds under its heading; a kind you have found whole starts folded. A book’s or the Walk’s own painting waits to be tapped: one not yet kept wears a faint gold edge and a small 新 seal; tap it to see it whole and it goes into the Gallery. The Gallery opens on your **Collection**: every painting is a card, counted by kind (tap one to see only those), with a collector’s rank that rises as you find more; and every companion you have met has an **album**, a card (gold-edged for a realm maiden, foiled once complete) that opens on all their paintings, the ones still to find shown face down). Its **Books** tab shelves every book you have: the Chronicle of the main story and each companion’s story, each bound in their own ink and seal (the realm maidens’ over a painting of their realm).",
          "**Training Grounds**: +45 Power per level. **Train** drills your companions: choose one, or the **whole sect** (each round goes to whoever is lowest), set how many rounds, and the order runs by itself, while you are away too. A round costs a pill and gives battle experience, the same levels the hunt gives (to Lv.99: stronger beside you on hunts, faster as overseer and Hall Master); each level of the Grounds adds 10% and shortens the round. Stopping an order gives back the rounds not run. **Body** tempers your own body: each Body Tempering level is +0.6% power and +1% battle health. Its focus game is a spar: tap **Parry** as the ring closes on the gold mark.",
          "**Inner Pavilion**: the companion Qi aura (it adds to the Taiyi method), +1 Affection per gift every three levels, and Pavilion Gatherings (two guests), held in its Sanctuary or from Companions › Gatherings: +4% to every bond a gathering builds per level. From **Lv 5** its burners make Lotus Incense by themselves (one a day, and one more every second level, away too), and each level brings a companion’s next talk half an hour sooner (ten hours at first, six at the least).",
          "**Mountain Gate**: opens campaigns, cities, groves and new visitors from distant realms.",
        ],
      },
      {
        heading: "Sect Bounties",
        items: [
          "Three small commissions from the sect and your companions sit on the board below the Sect map: **slay** a number of a creature, **bring** materials, pills, dishes or a forged piece, or **walk** a region’s road (Cultivate › Walk).",
          "Kills and roads count from the moment the bounty appears; goods are handed in from your stores when you claim.",
          "Only bounties within your reach are offered. Each pays about 75 minutes of your Spirit Stone income and Renown (Dao Insight every third). A finished bounty is replaced at once, one left untouched for a day is replaced too, and you can **swap** one a day.",
        ],
      },
      {
        heading: "Hall Masters",
        items: [
          "One companion per hall. Their bonus depends on how well they fit the hall (S, A, B), their level, your bond, the hall’s level and a heart in Light. They also speed up construction.",
          "First comes the **hall’s own work**, up to +45% and always in full: brewing, forging, scribing, cooking and study speed in those halls, drills and tempering at the Training Grounds, crops in the Garden, gathering at the Spirit Vein, sooner talks from the Inner Pavilion, more Order a day from the Shadow Hall’s informants, and guests who reach the Mountain Gate sooner.",
          "**Ask kindly**: a little Qi (+4–6%), and their Affection and Trust rise (you lean Righteous).",
          "**Order by decree**: ×1.2 output and builds 6% faster, but they grow Awed and their heart leans to Shadow (you lean Demonic).",
          "The masters’ **Qi** is summed over every hall and capped at **+150%** (their stones at 12/s). A hall’s Master line names the hall’s own work first; the choice of a Master lists everything the appointment really adds, and reads “Qi at cap (+150%)” once the cap is reached: choose then by the hall’s own work.",
          "Companions sometimes **petition** to run a hall; granting it pays stones and Qi. A new petition comes with each sect day, and you can ask to hear one more each day. A companion's first appointment to a hall pays the bond reward; moving her later only changes what the hall gets.",
        ],
      },
    ],
  },
  {
    id: "throne",
    glyph: "朝",
    title: "The Throne",
    summary: "Offices, the daily audience, the Alliance and the Empress",
    sections: [
      {
        heading: "The Hall of the Sovereign",
        paras: [
          "Cloudpeak's old main hall is restored as the tale reaches it (**Chapter III**; in a new game, once the Spymaster's ledgers arrive in **Chapter IV**): the **Throne** on the Sect map. Its sheet shows the eight offices and their holders, the audience waiting, and the Righteous Alliance's pressure once it rises.",
        ],
      },
      {
        heading: "Offices",
        items: [
          "**Grand Chancellor** (Chapter III): +10% Spirit Stone income, +5% stones from venture parcels.",
          "**Minister of Justice** (Chapter III): +25% Dread from rulings, and a region loses only half the Order a ruling costs it.",
          "**Grand Physician** (Chapter III): 15% shorter breakthrough injuries, pill toxicity fades 15% faster.",
          "**Spymaster** (Chapter IV): some rulings exist only when the Spymaster has found something out.",
          "**Envoy to the Sects** (Chapter IV): +25% Renown from rulings, and the Alliance's pressure falls by 1 each audience day.",
          "**Marshal of Hosts** (Chapter VI): +8% power in a campaign's throne duel.",
          "**Master of Works** (Chapter VI): hall upgrades cost 8% fewer Spirit Stones.",
          "**Court Astrologer** (Chapter IX): +3% breakthrough chance.",
          "Who can serve: a companion living at Cloudpeak, not strained, with at least one bond scene shared and **Trust 30**. One office each. Each office has its best fits (marked 宜 in the picker, listed first): they give the full effect and speak their own lines; anyone else gives **60%**. Taking the seal plays a short scene; dismissing someone costs **5 Trust**.",
          "**The court's heart is its women.** Every office's best fits are women (a man can still hold a seal, at 60%), and the realm maidens, the ten sovereigns who keep their own domains, may hold a seal too: once her realm is won (allied or dominated) or you are wed, she sits at Cloudpeak on audience days. Her realm's cases hear her most pointed lines; following her counsel there warms her (+2 Affection). Her own court lies in her realm: each case you judge there adds **+6 Order** to that region at the Throne, and the hall's **Realm courts** row shows where a case or a session waits.",
        ],
      },
      {
        heading: "The daily audience",
        items: [
          "One audience convenes each real day (local date); up to **two** can wait, so a missed day isn't lost. Seek Fate doesn't hurry it.",
          "A petitioner comes from a region whose hunting ground you have opened. The office holders the case concerns each speak and back a ruling (its number on their seal); the Empress, if you have a Principal Consort, has her say.",
          "Then you rule. Rulings lean to a path like story choices (仙 Immortal, 魔 Heavenly Demon, 衡 Fated Villain); some cost Spirit Stones.",
          "**Grave cases** come before any other and send a letter to Journal › Messages when they arrive (once each).",
          "**Unrest**: when a region's Order falls to **30** or less, an unrest case can come from it; its ruling moves that region's Order.",
        ],
      },
      {
        heading: "The Empress",
        items: [
          "Your Principal Consort sits at the throne's left and speaks in every audience.",
          "**Let the Empress decide**: she gives the ruling her nature leans to (pure: the Immortal one; wicked: the Heavenly Demon; grey: the Fated Villain's or the plain one). +2 Affection, and the case is remembered as hers.",
          "**Her stay**: once a chapter, on a grave case, she may stop a ruling against her lean. Rule as you said (−3 Affection) or yield to her (her ruling, +3 Trust).",
        ],
      },
      {
        heading: "The Righteous Alliance",
        items: [
          "**Pressure** (0-100) rises with Heavenly Demon rulings (+2 unless the ruling says otherwise) and demonic story choices (+3), and falls with conciliatory rulings and the Envoy.",
          "At **30**, **60** and **90** the Alliance sends its own cases: a protest, an ultimatum, and from Chapter IX the Conclave itself. They come by the highest pressure ever reached, so easing it later doesn't take them back.",
        ],
      },
      {
        heading: "What rulings change",
        items: [
          "Renown, Dread, Influence and Spirit Stones, as the ruling says.",
          "**Trust**: a holder whose ruling you chose gains 2, one you overruled loses 1; some rulings move others' Trust too.",
          "**Region Order** (0-100, starting at 50): at **70** or more, that region's petitions pay +10% stones and its hunting grounds +10% spoils. At 30 or less it is in unrest.",
          "Every ruling is remembered: the story, domain courts and epilogue may recall it later, and the epilogue tells what became of your cabinet.",
        ],
      },
      {
        heading: "Court scenes",
        items: [
          "At the climaxes of Chapters X to XII the court gathers before you choose: your office holders and the Empress speak in a full-screen scene. An empty seat is told as narration. It plays once; the story scroll can replay it while the scene is open.",
        ],
      },
    ],
  },
  {
    id: "companions",
    glyph: "緣",
    title: "Visitors and companions",
    summary: "Recruiting, bonds, and what they give you",
    sections: [
      {
        heading: "Visitors at the gate",
        items: [
          "**The main story brings its people.** Each companion it introduces climbs to your gate as soon as you have **read the scene** that brings them in (open the Chronicle tile: it says “A new scene · read it” when one is waiting). Nobody arrives before the story has told you about them.",
          "Lin Yue is the exception: she is the first soul at your ruined gate, before the story's fourth scene names her.",
          "Later visitors come from distant realms as your Mountain Gate grows (or when you win their realm).",
          "Greet them at the **Grand Gate** (Sect map › Gate): open their story and finish their short gate quest, an audience, then a stipend or a small request. Once they join, they appear in Companions.",
        ],
      },
      {
        heading: "Bonds",
        items: [
          "Each companion has **Affection**, **Trust** and **Awe** (and Jealousy, and a **Heart** between Light and Shadow, below). Hearts (0–10) sum them up, capped by how far her personal quest has gone; the first hearts come quickly, the later ones take longer. Her tale (her page › Story) asks for items chapter by chapter; the next chapter opens 8 to 14 hours after you finish one (time away counts), so gather meanwhile. Chapter IV leaves a **keepsake**: a named piece of Heaven-grade gear forged from her story (“Lin Yue’s Jade Hairpin”), a weapon, robe or treasure that you or a companion can wear, made for the level of that chapter. It comes kept, so it is never smelted by accident.",
          "**The heart** (her page › Together › Heart): every companion stands somewhere between **Light** and **Shadow** (100 each way). In Light, the hall they keep gives more (+10% at 25, +20% at 65); in Shadow, they bring more Power to your party (+10% at 25, +20% at 65). A kissed woman past 65 in Shadow is called **Shadow-Sworn**: she keeps everything a Dao Companion has. A realm sovereign's heart in Shadow also opens hidden choices in her court's petitions. Choose **Light**, **Shadow** or **Rest** once: the guidance then happens by itself every day, away too (up to 7 days made up), moving the heart 5 to Light or 7 to Shadow and giving a level, Awe, and Trust (Light) or Affection (Shadow); the day's first session leans you a little the same way. Lotus Incense (+5 Shadow), orders by decree, your rulings and some scenes move it too.",
          "**How companions grow** (her page › Gear): hunting with you in your party earns them XP toward the next level; being **guided** (Together › Heart) gives one level a day; every expedition adds more, a round at the Training Grounds gives battle experience, and a **Dao-Heart Cultivation Manual** (Talisman Workshop) gives 8,000 of it with a little Affection and Trust. Each level brings +28 Power and a stronger Hall Master bonus. Whatever a gift, pastime or training gives shows for a moment under her stats.",
          "**A full heart**: what a gift, a gathering or a shared hour gives past 100 Affection, Trust or Awe becomes battle experience for that companion, 100 for each point.",
          "**Daily**: one new conversation every 10 hours (sooner with the Inner Pavilion from Lv 5), two gifts per sect day (loved gifts count most), and one “spend the day” activity.",
          "Bond scenes (milestones) unlock with Affection, Trust and quest progress; the fifth crowns a **formal rank**. They set the pace of a romance: the first kiss and the first night happen in her bond scenes, and talks, Free talk and quiet days with her follow where they have led. Some women are quick to warm and some are a slow burn (her page says which): their first three scenes open a little sooner or later; the first night and the crown ask the same of everyone. A bond scene also waits for her talks: the first after your first talk, then one more scene for every two talks (the fifth after her ninth), and scenes rest about ten hours apart, so the romance never runs ahead of what you have said to each other (the lock reads “After her next talk” or “In about 6h”). Talks play in their order, and a getting-to-know-you talk she has long outgrown is skipped. Her talks play in order, never one before an earlier one. A talk that brings in someone else comes after they normally join; if they haven't joined (or you haven't held court with a sovereign), it waits a little, and two chapters on it is passed by for good so the rest go on. Her stage (Confidant, Entangled, Dao Companion…) follows the scenes too: Entangled after the first kiss, Dao Companion after the first night.",
          "A strained bond can be mended with gifts, talks and gatherings, then amends.",
          "**The roster** (Companions › Roster) shows as a list or as portraits, two, three or four a row (the button beside the filters). A portrait ringed in slow gold has something waiting: a new conversation, messages, a heart event, or a visitor at your gate.",
          "**The Sovereign's household** (Companions › Roster, inside the folded Inner Court line at the top): a woman who has shared all five bond scenes with you can be asked to be your **Principal Consort**. The wedding is a storyline of its own: her answer, the preparations (stones, Jade Lotus, Lotus Incense, and a few hours for the sect to make ready), the court's reactions, your vow (by your path), the ceremony, the night and the morning. Afterwards others may join as **Imperial Concubines**, with the Principal's blessing, on terms, or over her objection (which costs her goodwill). Principal +10% Qi and +60 Power; each concubine +3% Qi (up to four). A sovereign wed in her own realm counts as part of the household, and each day brings a small household moment.",
          "**Their thread** (her page › Story; a realm sovereign's at her court): your Fate Sight shows each companion's fate thread in the colour the Heavenly Script gave it (red: bound to a Son of Destiny; grey: a bit part; black: written to fall; gold: Heaven's own favourite). As they come to see your side, four steps play as full-screen scenes: **Doubting**, **Seeing**, **Choosing** (for a fated heroine, the day her Son of Destiny comes to claim her and she refuses him in front of everyone) and **Unwritten**, when the thread turns violet, the colour of a thread no Script holds. A step opens with what you share: her tale's chapters and bond scenes (Tale I; Tale II and a bond scene; Tale III and two; Tale IV and three), or for a realm sovereign her realm won and her court oaths. The roster says when a thread stirs; a few hours pass between one companion's steps. Each step deepens the bond; every thread turned violet adds +0.5% Qi, skill XP and power for good, and is written into the Chronicle. Once a woman's thread is violet and you have shared a first night, **her Unwritten night** waits on her page (Bond, above the shared nights): a night read a page at a time over two oil paintings, the Script's ink gone and her own colours in its place, with a question at its heart (+4 Affection, +3 Trust the first time; kept in her book and the Gallery). A realm sovereign has hers in Her Chambers, before her mirror.",
          "**They come to you**: now and then (a few times a day, an hour or more apart) someone at Cloudpeak comes to you with a small card. To take you to a craft you have let lie, theirs (going sets them beside you and that craft gives **+25% XP for two hours**); to walk the Spirit Walk with you, if you never have; with the court’s notes after your breakthrough, if you left them unread; or with a word on your record (creatures fallen, things gathered and made, a craft at Lv.50, 75 or 99, a hunting ground mastered; thanking them adds +1 to the bond and trust). “Later” keeps the card in their history. A Collection Log page complete, a new collector’s rank and a new total level each come with a word from someone close.",
          "**Under your shadow**: once you hunt, word reaches you every few hours that someone under your protection is in danger somewhere in the world: one of your companions on a road, a village, your disciples, a caravan under your seal. The card shows the foe’s level against your combat level and your odds. **Go yourself** and your real strength settles it: far stronger (ten levels or more) and **Send your seal** is enough: they flee at your name; close, and it is a real fight; much weaker, and you are beaten back (they still saw you come). A win brings stones, Renown (and a little Dread: the sects tell it their way), and a companion you saved grows closer. **Let it be** and it happens without you; a threat left waiting passes on its own after ten hours (it waits on the Abode). Threats you answer and win go into the Chronicle.",
          "**Word of you**: every deed of your reign is told twice, in the righteous sects’ halls (正, you are the Fated Villain) and on the common people’s roads (民, you are the one who came). New word shows on the Abode until you hear it; the whole deck is in Character › Hero beside Renown and Dread. Only the newest telling lies open: tap it to turn it over, swipe or step to older word; a telling heard again is one card with its count.",
          "**Her dream** (her page › Story): once a woman's tale is told and you have shared all five bond scenes (a wedding in her realm counts), she tells you what she dreams of building with you. Five chapters follow, about a day apart in real time (the wait starts when you finish one, so leaving her dream alone simply pauses it), each asking something real: Spirit Stones, materials, a sect building raised, your next great realm, or simply your company; a realm sovereign's dream needs you at her court, in person, twice. As it grows, new everyday moments open in your talks and her messages follow it (a sovereign's arrive as letters from her court). When it comes true there is a celebration with its own painting and a lasting gift to the sect (+4% Qi, +40 Power or +4% gathering).",
          "**Ventures** (her page › Story; all of them in the **Ventures** ledger, the gold button on the roster or Menu › Ventures, there once a first venture is within reach: 30,000 Stones in the purse): at 40 Affection (Brotherhood for a man) a companion shares the venture she dreams of. Fund it in three rounds (60,000 / 250,000 / 900,000 Spirit Stones); each plays a scene and adds a lasting bonus that grows about threefold by the third round (+3/6/9% to her craft, or +4/8/12% for hunting and healing perks). A few hours after the first round, **trouble** comes (a rival, an extortionist, a fire…), one venture’s at a time: with several ventures running, the next trouble waits until about six hours after you answered the last, and a venture whose trouble is still waiting its turn can be funded on meanwhile. Face it before that venture’s next round, by paying 40,000 stones, leaning on your Renown or Dread (25 needed), settling it with steel (a real duel, fought by itself in the Hunt, against the trouble-maker's champion a level above your Combat Level: win it for +4% hunting attack and a piece of his gear; lose and nothing is lost, the trouble waits for another answer) or trusting her to handle it (a warmer bond). Your answer is remembered and leaves a small extra of its own. Her painting is an ink sketch of her dream until the first round brings it to life in colour. The third round is a **grand opening** with friends from your court and a keepsake with a bonus of its own. A funded venture sends goods every 8 hours to **Messages** (up to three deliveries wait; more each round): herbs, pills, materials or a share of the takings, well below what it cost, so it is about the story and the bonus, not profit. A delivery with gear or a note from her comes as a small card to collect, one at a time and never over a scene; plain goods wait. Everything waiting is gathered in one **Deliveries** block (Messages and the Ventures ledger) and one chip on the Abode: **Collect all** takes it in one tap, and each venture's parcel folds away beneath.",
          "Conversations show choices by tone only. The numbers each choice changes are hidden; turn on **Show choice effects** in Settings to see them.",
        ],
      },
      {
        heading: "The Bond Ladder",
        items: [
          "Her five bond scenes are the five **rungs** (her page › Bond, where you share and replay them; her page opens on Story, with a “Next up” line for the one thing to do, and Spend the day and gifts under Together). Locked rungs show a hint of what is to come.",
          "From the second rung, each companion gives a **signature gift** that grows with every rung: more Qi, crafting or gathering speed, breakthrough chance, stone income, Renown, hunting strength… The label says exactly what it does.",
          "At the fifth rung she gives you her **keepsake**. Her gifts (her page › Together) hint at what she loves, and loved gifts get her own reply.",
          "**Shared nights**: two women who are close (courting, or friends and sisters) may invite you to join them, once you have shared the first night with each and both love you enough. The invitation comes in Companions › Pulse. Her page › Bond lists them: what each still needs, “ready, watch the Pulse”, and Replay for the ones you have lived; their paintings go to Archive Pavilion › Codex › Gallery.",
          "**Her story** (his, for a sworn brother): the book at the top of her page › Story. Everything you have lived with her, read back like a novel: each talk, bond scene, tale chapter, dream, wedding and shared night as a chapter under its painting, with your own replies; the days you spent together, the first kiss and the nights after; her scenes with the rest of the court and the gatherings she came to, each first scene with someone opening on what that person is to her. Between the chapters, in her book's own prose: how she took each story choice of yours (one that hurt her opens a rift, and the book tells how you made it right), the gifts she loved, and the notes and messages she left you. Each chapter is dated in the world’s seasons with a line carrying you across the days between, and her letters, visits, gift tags and keepsakes are pasted in among the printed plates. Each part opens on a portrait of her in another outfit; every book has its own ink, ornament and seal, and a realm maiden's opens on her realm and is printed on pages of her own (mist and clouds, lotus and flame, frost, stars…), with a night version in the dark theme. Every book also holds full-page paintings of its own, found nowhere else: one opens the book, others stand right after the moment they show (a tale chapter, a bond scene, her first kiss, each of your first nights, the wedding) or close their part; tap one (a new one has a faint gold edge) to see it whole and keep it in the Gallery. It grows as you go; once her tale is complete it closes with an ending. Every book is also on the shelves of Archive Pavilion › Books. A realm maiden keeps her colours outside her book too: her talks are on her paper with her ink and seal, a new talk of hers opens on a title card, and her tale, bond scenes, court, pact and wedding play full screen, one window at a time over the painting.",
          "**Names in the story**: in the main story, the Chronicle, the books, tales, bond scenes and talks, a name in the accent colour opens a card on it: a companion you have met, a realm, a Son of Destiny, a city, a region, a faction or an item (items open their usual sheet, with where to find them). Cards only tell what you have already learned, and grow as the story goes on. Every name met so far is listed in Menu › Names & lore, to look one up again. Turn the taps off in Settings › Tap names for lore.",
        ],
      },
      {
        heading: "The game table",
        items: [
          "**Sit down with them**: a realm maiden at her court's **Game table** (once her realm is yours) or from her page, everyone else from theirs: **Pitch-pot**, a second board game of their own, and something you do together. Play as long as you like: nothing is lost by losing.",
          "**Together**: brewing with Lin Yue, sparring with Lu Chen, a guqin duet with Ming Yue. Everyone's own pastime, the realm maidens' too, is the first tile at their table, with them at your shoulder; it is paid with the day's five rounds, and afterwards they tell you something.",
          "**The games**: Jade Tiles (take free pairs, the better tiles count for more; her face pairs with yours, and is worth the most), Four in a Row, Draughts (6 × 6, a capture must be taken), Shogi (a small board to learn on, or the court board), Crane Flight (tap to rise through the gates) and Pitch-Pot (draw back and let go). Each tile says which game is **their best** (a hard fight) and which **their worst** (a good one to win). Nobody plays alike twice, they ease off after you lose, a little more each time, and warm up when you keep winning. **How to play**: the **?** in the corner of any game shows its rules with the real pieces; the game waits while you read. Shogi and Jade Tiles show theirs by themselves the first time.",
          "**They talk while you play**: answer or let it pass. They ask how you are, and remember what you said the next time you sit down. A realm maiden also has something to say about the move you just made, and thinks aloud when you take your time: some of it is good advice. **Win, and you may ask** something; lose, and they ask you.",
          "**The table is gossip hour**, a maiden's most of all: they talk about the others in your court (what they did together, what they make of them), about the choices you made in the story, about your latest deeds, and about how you fared at someone else's table. They speak only of people you have met, so there is more to hear as your court grows. After a win you may ask her what she thinks of someone.",
          "The first five rounds a day with each give bond, and favour with a realm maiden. After 2, 6 and 12 wins a **wish** of hers slips out: grant it with Spirit Stones for +40 favour, Affection and Trust.",
          "**Win against a maiden** and you may also choose what she wears next time. **When she wins**, every other time she takes a prize of her own. After her first night there is a **late-night table** (the sun and moon in the corner turn day to night: other talk, another dress, and other prizes). Win there, and she offers to show you something, or to put something on for you: you say which. When she wins, she decides.",
        ],
      },
      {
        heading: "Going to them",
        items: [
          "**Talk** opens the next part of their own story when one is ready. The rest of the time it takes you to where they are: often you walk in on something, and then you choose what to bring up. What they say opens the next question, some of it only because of what you answered, and they remember it when you next come. Nothing is said twice; after five things talked over they would sooner do something, and a few hours later there is more to say.",
          "**Something small.** Now and then it comes out that they want something: silk for a dress, a whistle for a kettle. You have a say in how it should be. The main material they want picked out by you: while you gather it yourself, one good enough turns up now and then (a few minutes' work; tap it to see where). The rest comes from your stores. Bring it (Companions › Stories, or their page), and it is made in front of you. Some of them end in a new outfit, which they wear when you next sit down together.",
        ],
      },
      {
        heading: "Whom to go to, and when",
        items: [
          "**There is no round to make.** Talks save up while you are elsewhere: whoever you have not been to for three days has up to three for you, one after the other. The game table's paid rounds keep for two days too. Go to whom you like.",
          "**Waits on you** (at the head of the Roster) names the few who do need you: the main story, somebody waiting on somebody else, something of yours that is ready. They wear the red seal on the Roster. A small green dot only says there is a new talk, and it keeps.",
        ],
      },
      {
        heading: "Between them",
        items: [
          "**Your people need each other, and you go between.** One asks you for something only another can help with, who waits on a third: “Su Tang waits on Ming Yue”. Go to whoever is waited on (Companions › Stories, the Roster, the Abode). Four or five meetings, two stories at once at most, and nothing runs out.",
          "What you answer changes what the next one hears, how it ends, and what is **left standing in your sect** afterwards; now and then, where. Some of these stories grow out of what you made or brought someone earlier. Those who had a part speak of it at their table.",
          "**Made here.** Every finished undertaking, and everything these stories leave, has its place in a hall, at the Abode or in a maiden's own hall. Look in and see who is at it today; tap it to see everything that stands there. Each makes that hall's work 2% faster (10% at most).",
        ],
      },
      {
        heading: "Undertakings",
        items: [
          "**Everyone has one thing they want made and cannot make alone** (Companions › Stories, their page, a maiden's hall, the Abode): a boat for a night shift, a barrow made by a princess. It is a long story of its own: six chapters and an evening with a realm maiden, three chapters with anyone else, some hours apart. Several can run at once.",
          "**A chapter**: hear them out, gather what the work needs, work at a craft with them beside you for a while, then make it together. How well it goes is remembered, but nothing can be spoilt. What you answer comes back later, in the story and at their table.",
          "Finished, it is yours to keep: it lifts one or two crafts for good, has a line in the Chronicle, and can be read again from beginning to end. A chapter gives Affection and Trust, favour with a realm maiden, and craft XP.",
        ],
      },
      {
        heading: "Working together",
        items: [
          "**Work together** (on their page) takes the two of you to any craft; or tap **Beside** on a craft's page. They bring up to +10% XP at their own craft, +3% at others.",
          "**They talk while you work.** A slip under the work shows what they say: tap it to hear it whole and to answer. They have conversations that go on from day to day, things to say about the craft, news and gossip. Nothing is said twice; when they have nothing new, they simply work on.",
        ],
      },
      {
        heading: "Tales of the Reign",
        items: [
          "**Small stories of your own court** (from Chapter III; on the Abode, and in Companions › Stories): two or three of your people and some trouble of theirs, told in three parts with eight hours between them. What you answer turns the next part, and your last answer decides how it ends.",
          "They bring Affection, Trust and Spirit Stones, a line in the Chronicle, and something to talk about: those who were in one speak of it at their table. New ones begin as more people come to you, some only after the main story has ended. A told tale can be read again under **Told**.",
        ],
      },
      {
        heading: "Your Inner Circle, visits and notes",
        items: [
          "**Pin** up to five companions to your **Inner Circle** (the heart button on her page). They come first: most spontaneous visits and notes come from them, and only they raise a badge. Everyone else stays content and still writes now and then, into their history.",
          "When a companion **seeks you out**, her visit arrives as its own card. When a talk with her is ready you can go straight to it (“Talk with her”); when she asks you somewhere, “Go to her” plays the meeting; “Her story” shows when a bond scene, tale chapter or her Unwritten step waits. Either way the visit is kept in her history. What she writes follows where you stand: notes near her present closeness, never back to an earlier stage, and nothing intimate before the kiss or the first night it assumes. Everyone you have recruited takes a turn; whoever you have heard from least lately is likeliest to come by.",
          "Companions notice each other: when someone close to her has a tale told, a first night, a wedding or a romance ended, she may come to you about it (a friend's word, once each).",
          "After big moments (a breakthrough, a failed one, coming home after days away, a guardian beaten) one to three companions write to you, each at most once a day. These notes wait in Dao Journal › Messages; the chat is kept for talks you answer.",
        ],
      },
      {
        heading: "Free talk",
        items: [
          "In a companion's story chat, **Free talk** opens a separate conversation where you type whatever you like and she answers in her own voice. It's answered by Gemini, Google's AI.",
          "She remembers your story so far (where the main story is, her personal quest, the talks and great moments you've shared, the gifts you gave, the court scenes she was in, your days together and your firsts) and keeps to the same romantic pace as the story, but Free talk **never changes anything**: not the story, not your bond, not the chronicle. It's a quiet moment between scenes.",
          "To use it in the app, paste your own **Gemini API key** in Settings › Free talk (free from aistudio.google.com/apikey) and tap Test. The key stays on your phone and is never part of your save file.",
          "Her illustration changes with the mood of her replies, just like in the story chat, and only shows the pictures your bond has already unlocked; tap the arrow (or start typing) to fold it away.",
          "Each companion keeps her own Free talk thread (open it from her story chat or her page); “Start afresh” clears it. Long talks aren't forgotten: older parts are folded into her own short notes of what you said, promised and shared.",
          "**Talk together:** in Free talk, the invite button brings in one more companion from your sect. Each answers in her own voice (or stays quiet), they talk to each other as they really get along, and every picture follows its owner's mood. Each group keeps its own thread; the × on a guest sends them off again.",
          "The same key also turns on **Varied wording** (story chats and gatherings worded a little differently each time, same story) and the woven **Encounter** beside Seek Fate (a fate written just for you).",
        ],
      },
      {
        heading: "What companions give",
        items: [
          "**Party Power** (your party has 2 places, 3 and 4 with Dao Tree keystones); pairs who get along add synergy.",
          "**Formal ranks**: Dao Partner (+6% Qi, +60 Power), Imperial Concubine (+5% Qi, +35 Power, +0.6 stones/s), Sworn Blade (+4% Qi, +85 Power; some carry their own title); sworn brothers +110 Power.",
          "**Crowned Favourite**: +16% Qi, +85 Power, +0.8 stones/s (others may grow jealous).",
          "**Dual cultivation** (close bonds): an hour and a half of idle Qi at once, +1 Dao Heart, then +25% Qi for 45 minutes, every 8 hours per companion. With two or more ready, one button cultivates with them all.",
          "Work: Hall Masters, gathering overseers, the Garden Keeper and work-crew steward, seclusion guard, quick patrols and Secret-Realm Expeditions.",
        ],
      },
    ],
  },
  {
    id: "world",
    glyph: "界",
    title: "The wider world",
    summary: "The main story, campaigns, domains, cities and travel",
    sections: [
      {
        heading: "The main story",
        items: [
          "Twelve chapters against the Sons of Destiny, from the ashes of Cloudpeak to the Pen of Heaven. The **story tile** on the Abode (Cultivate) shows the scene you're in and what it asks of you: a realm, a hall, a companion, a craft. With two goals, the tile and the slip follow the first one still open. What you have reached counts: a realm, layer, acupoint, level or hall you already passed is met at once. Only small deeds (brews, forgings, talks, groves, a bond scene) ask for a fresh one, and say so. Scenes rest 20 minutes in Chapters II and III and an hour after; while you stand past the realm the chapter leads to, the tale catches up with you, one every ten minutes. Its Spirit Stones grow with your realm and income.",
          "When the objective is met the tile glows. Tap it to open the **story scroll**: read the scene, then go on, or choose your stance when the scene asks (Immortal 仙, Demon 魔 or Balance 衡). Choices are remembered by the story and by the people who were there.",
          "Your choices are remembered: later talks, courts and scenes offer answers only the road you took allows (marked **Remembers what you did**). An answer that waits on a choice still ahead shows **Opens with a choice in “…”**; one that belongs to a road you didn’t take is not shown. Three stances run through the story: **Immortal** (Righteous), **Demon**, and the **Fated Villain**, who keeps both high (Righteous and Demon 25 or more each) and plays everyone.",
          "From Chapter II on the story rests after each scene, 20 minutes at first and an hour from Chapter IV (the tile says when it resumes), so the people it brings have time to become known before the next ones come.",
          "Closing a chapter leaves its **heirloom**: a named Immortal piece of gear that chapter put in your hands (the Cloudpeak Ash-Sword, the Circlet of the Frost Crown…), made on the gear line of your furthest open hunting ground, so it is worth wearing when it comes.",
          "A new chapter opens with its own title card. Every scene you've lived, with the choices you made and what came of them, gathers in **the Chronicle** (from the story scroll, Dao Journal › Dao Path, or Archive Pavilion › Books), retold as a book in the voice of the companions' stories. Between its scenes it keeps **the annals of your reign** as they happened: realms conquered, rulings from the throne, who came to you, offices sealed, weddings, breakthroughs. It has paintings of its own too, for the Gallery.",
          "Your choice at the Pen of Heaven writes your **ending**. The **epilogue** follows at once: what became of your court, the ten realms and everyone your choices touched. Read it again from the story scroll or the Chronicle; then the wheel of Samsara waits. A few last talks with your companions open only once the ending is written.",
        ],
      },
      {
        items: [
          "**The Realms tab** (its own tab at the bottom): one card per sovereign, over her realm’s painting in her colours. A realm not yet won opens her **campaign**; a realm that is yours carries you to **her hall** at once (her escort comes for you: no travel), and her card shows what waits there (tribute, a petition, things to ask, a night, new notes, regalia, a message from her). The tab’s badge counts the sovereigns with something new. Her book, tale and gifts open from her hall (Her book · tale · gifts), so the sovereigns no longer sit in the Companions roster. Under her painting: **Reap her gift** and **Patrol**. The fold beside **Sovereigns** turns the cards into slim banners (portrait, name and what waits, a count when there is more), so ten thrones fit on a screen; they start folded once more than three realms are open.",
          "**Campaigns** (Realms tab): ten Outer Realms, each opened when the main story sends you there and your Mountain Gate is high enough. Two stages fought out, then a boss duel. Your verdict matters: **Help** (stones, Renown), **Take over** (stones and permanent tribute per second), **Destroy** (stones, herbs, Dread). The first win of each realm gives +2 Insight and opens a hunting ground early. The preparation sheet has a button for each gap (hunt, forge, cook, brew, scribe). The verdict is final: after that, riding back is a **patrol**, once a sect day, for stones and a small chance at an **echo** of the relic (Heaven grade).",
          "**Spoils of war**: the stones keep pace with your income, and the first win brings a **war chest** (that tier's hunting materials and one piece of its gear, a grade better after a march ready on all four checks) and the Son of Destiny's **Fated Relic**, a legendary at the realm's tier: Help leaves it balanced, Take over claims it with extra Power, Destroy shatters it (a tier lower, plus a stack of rare materials). At half health his luck flares once and mends him, unless your worn gear averages his tier or better.",
          "**Won realms** (Help or Take over) give +8% Qi and +55 Power each, a tribute to reap every 4 hours, an outpost that gathers for you, and a court to visit (Hold Court hourly, then a pact and a wedding for more tribute). A realm you **Destroy** keeps only a slower outpost: no Qi, Power, tribute or court. Its sovereign's own three-stage oath (her page) takes one stage a day, each played as a scene; the third, her vow, ends in her **Sworn** ceremony, leaves an Immortal keepsake of her court and leads you to her court for the pact. Each stage is an offering: stones that keep pace with your income (three to six hours of it), then her realm's own materials, a dish from your kitchen, and pills and talismans of your making. The pact and the wedding ask for stones in step with your income too.",
          "**Her hall** (her card on the Realms tab, or her realm on World › Map): her court as a place to walk through, in her colours. The **Throne Room** holds court, the pact and the wedding. Holding court plays out over her throne, a window at a time: her greeting, the news of her realm, the tribute laid before you (tap Claim and it flies to your stores; left unclaimed, it waits in the Throne Room), then any petition: every choice is a fair one, a few open only through her feelings or your past deeds, and your ruling shows what it changed. In **Her Chambers** you ask her about her realm and herself (two new things at each stage of your bond) and talk with her; the talk opens over her hall and closing it brings you back. **Her Realm** has five places, each with three notes of lore: the first for any visitor, the second once she is sworn to you and you have held court three times, the third after the pact and eight courts. Every three hours you can walk one of them with her, for Affection and a few of her realm's goods. All of it earns her **favour** (恩): holding court, judging a petition, each note read, each new thing she tells you, each walk. At her **Treasury** favour, stones and her realm's own material buy her realm's **regalia**: a weapon and four pieces of armour, one to two gear lines above her realm's Fated Relic, kept safe from smelting. The crown and gauntlets open at once, the armour and mantle once she is sworn, the weapon at the pact; each piece ascends twice, at the pact and at the wedding (the third rank is Legendary), keeping its temper. Wearing two pieces of one realm gives +5% attack, three +6% defence and health, all five +8% attack and health more. Her Chambers also keep **her portraits** (畫), seven secrets of her realm: one for each place, found by walking it with her or reading all three of its notes, one for holding all five pieces of her regalia, and one for reading every note and asking her everything. Tap one to keep it in the Gallery. After your first night together, Her Chambers also hold **her nights** (three, read a page at a time over her paintings, each ending in a question only you can answer): the first once she is sworn to you, the second after the pact, the third after the wedding. The first time each gives +25 favour, Affection and trust; after that you can spend it again. Chi Yue keeps one more, after her first: the night she shows you the face she wore before the grey. After it, **Her face** in her chambers sets which face she wears in her paintings, as she is or as she was. What she tells you there, each walk with her and each night (with the answer you gave) are kept in her book.",
          "**The Concord of Thrones** (合, the card above the sovereigns on the Realms tab, once two of them are sworn to you): the ten realm maidens meeting as one court around you, in scenes read a page at a time over their paintings, each ending in a question with three answers (正 warm, 魔 bold, 中 wry). A **summit** asks each member realm some of her favour (30 for a tie, a couple's scene or three thrones, 35 for the spirit bath, 20 each for the whole court), then the court rests 8 hours; a scene read again costs nothing. **Ties** need both sworn; **spirit baths** both past the pact; the five **couples** the Script never wrote play three scenes (a spark once both are sworn, a courting after the pact, then the kiss that seals them); **trios** need all three past the pact; and **the court** gathers for a banquet once all ten are sworn and five ties are made, an oath before your throne once every couple is sealed, its portrait once all ten are past the pact, and a last scene once all ten are wed. In the hall the ten thrones stand in a ring, a line between two of them for every tie: dotted while within reach, drawn once held, doubled in gold for a couple sealed. Tap a throne for her scenes, a line for its scene. A first summit gives each member +4 Affection and +3 Trust (+3 more to the one your answer won) and adds to the Concord's weight (1 a scene, 2 a kiss or a trio, 3 the court): +0.2% Qi, skill XP and power a point, for good, with ranks from Two Thrones Met to Sovereign of Ten Thrones. Each scene is kept in every member's book and its painting in the Gallery. Her first summit also opens her **portrait at play** in Her Chambers (Queen Leng Shuang has a second once her couple is sealed, and a third after her mirror night), and once she is wed and Unwritten, a **fourth night** waits there, before her mirror.",
          "**Cities**: merchants to buy from and sell to, a unique recipe and technique, and side quests.",
          "**Travel** takes real time; Sword Flight (from Foundation) halves it.",
          "**Secret-Realm Expeditions** (World › Expeditions): one journey at a time into a secret realm, 30 minutes to 4 hours, paid in Spirit Stones. Up to three free companions go: the best squad for the realm is picked for you, and **Change ›** on the realm lets you choose who goes; a squad that suits it brings home more, and everyone who goes returns a level stronger (+2 bond). Rewards: the realm's materials, a chance to learn its city **blueprint** (or, rarely, carry home its **legendary** piece) and a chance at its **spirit pet**. One opens per realm.",
          "**Quick patrols** (same tab): send two companions not in your party for stones, herbs and some battle experience (never more than a level).",
          "**Groves** (World › Hunt, under the hunting grounds): the alpha beasts of the Secret Groves, hunted idly like any creature, for stones, materials and gear.",
        ],
      },
    ],
  },
  {
    id: "paintings",
    glyph: "畫",
    title: "Finding every painting",
    summary: "Where each kind of painting comes from",
    sections: [
      {
        paras: [
          "Every painting you see is kept in Archive Pavilion › Codex › Gallery. Each companion's **album** there shows the ones still to find face down, a line saying how the next ones are found, and **Go ›** to take you there.",
        ],
      },
      {
        heading: "Each companion's",
        items: [
          "**Portraits and looks**: as Affection (Brotherhood for a man) and Trust grow, with the seasons' outfits, and her lingerie and boudoir portraits after your first night.",
          "**Bond scenes**: each step of your bond, on her page.",
          "**Talks**: each new talk with her has its own painting.",
          "**Her tale**: each chapter of her tale (Tale I, II…) on her page.",
          "**Her book**: full-page paintings found only in her book, after the moment they show or closing a part; tap one to keep it.",
          "**The Spirit Walk**: walking together (Cultivate › Walk): her stories on the road, li together, the moments of your bond.",
          "**The Unwritten**: her thread, the turn from the Script's part to your side.",
          "**Her Unwritten night**: two oil paintings, on her page beside the shared nights, once her thread is violet and after your first night.",
          "**The Lantern Festival**: the week the festival is hers.",
          "**Wedding** and **her dream**: once you wed her, and each step of her dream.",
        ],
      },
      {
        heading: "A realm maiden's",
        items: [
          "**Her realm**: her portraits in Her Chambers, one for each of her five places (walk it with her or read its three notes), one for her full regalia, one for reading and asking everything.",
          "**Her nights**: in Her Chambers after your first night: sworn, pact, wedding, and a fourth before her mirror once she is wed and Unwritten. Chi Yue has a fifth after her first, the face from before her grey; then **Her face** chooses which one her paintings show. Some nights end on a painting of their own at dawn.",
          "**The Concord**: each scene the ten thrones share (Realms tab, once two are sworn).",
        ],
      },
      {
        heading: "The world's",
        items: [
          "**The Chronicle**: chapter paintings and its own plates, as the main story goes on.",
          "**Gathering moments**: a rare moment in each region while gathering there.",
          "**The seasons**: the Abode in each season.",
          "**Vistas, halls and items**: places visited, halls raised and restored, treasures found.",
        ],
      },
    ],
  },
  {
    id: "time",
    glyph: "時",
    title: "Time, rest and rebirth",
    summary: "Offline progress, daily resets and Samsara",
    sections: [
      {
        heading: "While you are away",
        items: [
          "Stones, Qi, gathering, hunting, overseers, outposts, meditation and blessings keep running for **up to 12 hours**. Come back at least once every 12 hours to lose nothing.",
          "Timed jobs, builds and travel finish no matter how long you are gone.",
        ],
      },
      {
        heading: "Resets",
        items: [
          "**Story events** (rumours and dispatches): one waits at a time, and at most one arrives by itself each real day; seeking one yourself is always allowed.",
          "**Mandates**: once per real day (Dao Journal › Mandates). Receiving them also moves the **sect day** forward.",
          "**Where things go.** What happens in the story plays as a full-screen scene (chapters and choices, bond scenes, a companion's tale, her dream, weddings, breakthroughs). Her conversation screen holds only what the two of you say (her talks and moments, gift replies, answering when she seeks you out, Free talk). Everything already lived waits to be looked back on: on her page (Story: bond scenes, tale chapters, her dream and weddings to replay; History: her visits, letters and notes), in the Journal (Messages, the Chronicle) and in the gallery.",
          "**Messages** (Dao Journal › Messages): what arrives quietly instead of popping up. Your court's word after a breakthrough, the notes a woman sends as her dream grows (a realm sovereign's come as letters from her court) and news of something newly open to you. Their count joins the journal's badge.",
          "**Waiting** (on the Abode; its count on the Cultivate tab): what asks for you but can wait for your hands to be free. A companion seeking you out, an invitation to walk or work beside them, trouble at a venture, the season's greeting and a found outfit piece sit here as small chips until you tap one. Above it stands **one thing for today**: a tale of the reign that can go on, someone you have not sat with lately, a scene never seen; **Something else** turns up another. Only story moments, visitors at the gate, a threat under your shadow, a rare find and a moment you just earned still open by themselves, one at a time and a few minutes apart; nothing opens while you read what happened while you were away.",
          "**What’s new** (Menu, and the top of Settings): what each update added, how to begin it and a button that takes you there. **Not tried yet** keeps only what is open to you and still untouched.",
          "**Your save** lives on this device alone. Menu › Settings › Save file sends a copy; keep one somewhere safe, and load it there on a new phone.",
          "**Gift quotas** reset when the sect day changes (mandates and breakthroughs advance it), not at midnight.",
          "Conversations every 10 hours (later talks rest up to a day and a half after the one before; the rest only starts when you finish a talk, so nothing piles up while you are away); the absorb-stones price and social events each real day.",
          "Cooldowns: Comprehension 15 min, Reap Benefit 4 h, Hold Court 1 h, dual cultivation 8 h.",
        ],
      },
      {
        heading: "The seasons",
        items: [
          "**Winter, spring, summer and autumn** each last one real week, turning on Monday. The season's seal sits on the Abode's painting; tap it for the week.",
          "When a season turns, the companion closest to you greets it. Each companion has **two outfits a season**, worn only then; the Lantern Festival dress only on its days.",
          "**In-season herbs** (four a season) give **+25%** at every harvest.",
          "**Lantern Festival**, Saturday and Sunday (once the tale has opened Gatherings): a different companion takes you each week. Make a wish (stones for the sect, Qi for your Dao, or the bond) and keep the lantern she gives you.",
          "**Season's Eve**, Monday to Wednesday: see the season in with a woman who has shared her first night with you, in her boudoir sets of the season.",
          "Each lantern night and Season's Eve becomes a chapter of her book; the lanterns fill a **Lanterns** shelf in the Collection Log. The season's sheet shows everyone in the season's dress: tap one to see both outfits whole.",
        ],
      },
      {
        heading: "Samsara (rebirth)",
        items: [
          "From Soul Transformation on, you can be reborn for **Dao Marks**: 1 at Soul Transformation and 1 more per realm beyond, 1 per three story chapters lived, and 5 for each ending you reach for the first time. Each of your first five Marks gives +20% Qi, +15% Power and +12% gathering, permanently; later Marks give half that, and past fifteen a quarter.",
          "You keep life-skill levels, roots, Comprehension, half your Dao Heart, attuned spots, one heirloom gear piece, your discoveries, tamed pets and every look earned. Everything else starts over, and your companions remember the life before in echoes.",
          "From Foundation Establishment, Your Path shows glimpses of the sealed Wheel before it opens. In a new game the Wheel waits in the menu until the tale shows it to you, early in Chapter VIII.",
          "**Past the Script**: once the story’s ending is written, four more realms open above Eternal Dao Monarch: **Unbound Heaven**, **World Bearer**, **Primordial Origin** and **Nameless Dao**. Each takes a week or more, asks two of each pill and ward, a late crop and a stronger artifact, and has its own Heart Demon and its own cultivation method.",
          "**Your laws** (Cultivate › Path): each of those four realms lets you write one law of your own, picked from three (gathering, crafting or the hunt; Qi, Power or experience…). It holds from then on, away too. The first writing is free; writing another over it costs 5M Spirit Stones.",
          "At the peak of **Nameless Dao** no realm is left: the Qi you gather there, and your dantian reserve, write **pages of the Unwritten** instead (Abode › Breakthrough). Each page gives +3% Qi and +2% Power for good, up to twenty pages, and each costs a little more than the last.",
        ],
      },
    ],
  },
];

/** Open the Guide at one Handbook chapter (App listens and opens GameplayGuideModal there). */
export function openGuide(chapter: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("dao:open-guide", { detail: { chapter } }));
}
