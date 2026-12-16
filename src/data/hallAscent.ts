// The later looks of each sect hall (game/hallStages.ts): stage 3 at Lv.7, stage 4 at Lv.10. Each has a name, the
// line its moment reads (stage 2, the grand look at Lv.4, has one too) and what Gemini paints for it
// (`halls/<id>_3`, `halls/<id>_4`, 16:9: docs/gemini-content/HALLS_BRIEF.md, from scripts/halls-brief.ts). Until a
// look is painted, its hall shows the grand painting in a warmer light.

export interface HallAscent {
  /** Names of stage 3 (Lv.7) and stage 4 (Lv.10). */
  label3: string;
  label4: string;
  /** The moment's line for stages 2, 3 and 4. */
  moment2: string;
  moment3: string;
  moment4: string;
  /** What to paint for stages 3 and 4 (the same place as its grand painting, grown further). */
  paint3: string;
  paint4: string;
}

export const HALL_ASCENT: Record<string, HallAscent> = {
  spirit_vein: {
    label3: "Twin-Dragon Vein Terraces",
    label4: "Heart of the Dragon Vein",
    moment2: "The dragon vein wakes under Cloudpeak. Stones rise from the spring like fish, and the air tastes of rain.",
    moment3: "A second vein answers the first. Two rivers of qi braid down the terraces, and your disciples meditate with their sleeves wet.",
    moment4: "The vein's heart surfaces at last: a crystal the size of a house, beating slow as a sleeping dragon. Cloudpeak breathes with it.",
    paint3: "The Spirit Vein grown into stepped jade terraces: two glowing streams of liquid qi braid down them into a pool, with disciples meditating on stone platforms between waterfalls.",
    paint4: "The dragon vein's heart laid bare: a huge glowing crystal set in the mountain, rivers of light running from it, small stone isles floating in the mist around it, a shrine roof at its foot.",
  },
  spirit_kitchen: {
    label3: "Lantern Koi Banquet Court",
    label4: "Hall of the Thousand Feasts",
    moment2: "The koi pond fills again, and the kitchen's smoke climbs the mountain like an invitation.",
    moment3: "Lanterns ring the pond now. Guests from three valleys come for the steamed fish and stay for the songs.",
    moment4: "A thousand dishes in one night and not one cold. They say in the lowlands that Cloudpeak's kitchen can feed an army and seduce a saint.",
    paint3: "The Spirit Kitchen opened into a banquet court around a large koi pond: rows of red lanterns, low tables, steam from many stoves, cooks in white carrying platters across a zigzag bridge.",
    paint4: "A grand banquet hall on the water at dusk: tiered roofs hung with hundreds of lanterns, golden koi leaping, long tables of dishes under a painted ceiling, a great hearth with a dragon-shaped flue.",
  },
  herb_terrace: {
    label3: "Cloud-Mist Herb Gardens",
    label4: "Garden of the Immortal Peach",
    moment2: "The lotus sanctuary opens its first flowers. Herbs that refused to grow for a hundred years grow overnight.",
    moment3: "The terraces climb into the clouds now, and mist waters them every morning without being asked.",
    moment4: "At the top of the gardens an old peach tree blossoms, the kind the legends put in Heaven's own orchard. Its fruit ripens once in a long while. You will wait.",
    paint3: "The herb terraces climbing high into the clouds: dozens of mist-watered green steps with glowing herbs, small bridges and waterwheels, gardeners with baskets, a pavilion at the top.",
    paint4: "A celestial garden at the summit: an ancient blossoming peach tree with golden fruit at the centre, terraces of luminous herbs and lotus pools around it, cranes in the air, soft spirit light.",
  },
  alchemy_hall: {
    label3: "Nine-Dragon Cauldron Court",
    label4: "Palace of the Undying Furnace",
    moment2: "The earth-fire roars back into the great tripods. For the first time in an age the hall smells of medicine, not ash.",
    moment3: "Nine bronze dragons coil round the great cauldron now, and each one breathes a different flame.",
    moment4: "The furnace at the heart of the palace has not gone out since it was lit, and the alchemists swear it never will.",
    paint3: "The alchemy hall's courtyard ringed with nine large bronze cauldrons, a bronze dragon coiled round each, flames of different colours, alchemists in red and gold tending them through coloured smoke.",
    paint4: "A palace of alchemy built around one colossal furnace of black bronze with a white-gold flame that rises through the roof, shelves of glowing pill jars, balconies on every level, sparks like stars.",
  },
  scripture_tower: {
    label3: "Nine-Storey Jade Slip Pagoda",
    label4: "Pagoda Among the Stars",
    moment2: "The celestial library is whole again. Somewhere on the seventh floor a book you have never read is waiting for you.",
    moment3: "Two more storeys of jade slips, and a reading room where the lamps never need oil.",
    moment4: "The pagoda's top floor opens onto the night sky. The scholars say the stars up there are the oldest library of all.",
    paint3: "A tall nine-storey pagoda of jade and dark wood packed with shelves of jade slips and scrolls, scholars on every balcony, floating lanterns, mountains in the evening behind.",
    paint4: "The pagoda reaching above the clouds at night, its top floor an open observatory under a sky full of stars and constellations drawn in gold, glowing scrolls drifting round it.",
  },
  martial_arena: {
    label3: "Sword-Rain Proving Grounds",
    label4: "Arena of the Heavenly Court",
    moment2: "The array beneath the colosseum lights up. Your disciples fight harder when the ground itself is watching.",
    moment3: "Flying swords drill in formation over the grounds now, and the dummies have learned to strike back.",
    moment4: "Envoys come from other sects just to watch your companions spar. Most of them leave quieter than they came.",
    paint3: "Wide training grounds on a mountain shelf: rows of wooden training posts, an array circle glowing in the stone, flying swords in formation overhead, companions sparring in pairs.",
    paint4: "A heavenly arena among the clouds: a vast circular stone floor ringed with banners and tiered seats, a golden array burning in the centre, two cultivators clashing in light, spectators in the stands.",
  },
  jade_pavilion: {
    label3: "Moonlit Lotus Inner Court",
    label4: "Pavilion of Endless Spring",
    moment2: "The lotus sanctuary blooms. The inner pavilion is warm now, and the incense lingers longer than it should.",
    moment3: "A courtyard of moonlit lotus pools behind the pavilion, and paper screens that keep secrets well.",
    moment4: "It is always spring in the inner pavilion now. The blossoms do not fall unless someone asks them to.",
    paint3: "A secluded inner court at night: moonlit lotus pools, a pavilion with paper screens glowing warm from inside, incense smoke, silk curtains, blossoms on the water.",
    paint4: "A pavilion in eternal spring: cherry and peach blossoms in full bloom around a jade pavilion with flowing silk, warm hot-spring mist, lanterns, petals drifting, soft golden light.",
  },
  shadow_hall: {
    label3: "Thousand-Eyes Night Citadel",
    label4: "Sanctum of the Eclipsed Moon",
    moment2: "The obsidian sanctum opens. Messages that used to take a week take a night.",
    moment3: "A citadel of watchtowers and silent couriers. There is no rumour in the nine provinces you hear second.",
    moment4: "Under the eclipsed moon your shadows meet. Kings would pay a fortune to know what they say there. You hear it for free.",
    paint3: "A dark citadel on a cliff at night: many watchtowers with single lit windows, rope bridges, figures in black running along the walls, messenger crows, mist below.",
    paint4: "An obsidian sanctum under an eclipsed moon with a red-gold ring: a round hall of black stone, a great map table lit by candles, hooded figures around it, crows on the beams.",
  },
  grand_gate: {
    label3: "Cloud-Bridge Gate of Nine Pillars",
    label4: "Heaven-Piercing Sovereign Gate",
    moment2: "The imperial gate stands again. Travellers stop at its foot just to look up.",
    moment3: "Nine pillars hold the gate now, and a bridge of cloud carries visitors over the gorge to it.",
    moment4: "The new gate pierces the clouds, carved with your name in letters a man could stand inside. Heaven, they say, has taken notice.",
    paint3: "A grand mountain gate of nine stone pillars with tiered roofs, a long bridge of cloud and stone across a gorge leading to it, banners, crowds of visitors and disciples on the steps.",
    paint4: "A colossal sovereign gate rising above the clouds: towering gold-trimmed roofs, giant carved characters, a stair climbing through the mist, a dragon circling the top, small figures for scale.",
  },
  artifact_forge: {
    label3: "Thunder-Anvil Foundry",
    label4: "Forge of the Fallen Star",
    moment2: "The dragon-kiln wakes. Every hammer blow in the hall rings like a bell.",
    moment3: "Lightning comes down a copper spire into the great anvil now. Blades quenched here remember the storm.",
    moment4: "A fallen star burns at the heart of the forge, caught and kept. What it touches, it makes legendary.",
    paint3: "A huge foundry built into the mountain: a copper lightning spire above a great anvil, smiths in leather aprons, glowing blades in quench troughs, sparks and storm clouds through an open roof.",
    paint4: "A forge built around a captured fallen star: a white-hot celestial stone in a ring of black iron, molten rivers, a master smith hammering a glowing sword, star-sparks drifting upward.",
  },
  talisman_pavilion: {
    label3: "Hall of a Thousand Wards",
    label4: "Sanctum of the Living Script",
    moment2: "The ward sanctum is whole. The talismans drying on the lines hum faintly in the wind.",
    moment3: "A thousand finished wards hang from the rafters, and the hall is so quiet you can hear the ink dry.",
    moment4: "The characters on the walls move now, slowly, rewriting themselves into better wards. Your scribes have learned not to argue with them.",
    paint3: "A tall hall hung with hundreds of yellow talismans on red strings from the rafters, scribes at long desks with brushes and cinnabar, faint glowing runes, warm lamplight.",
    paint4: "A sanctum where the script is alive: golden calligraphy floating and flowing across the walls and air, a single scribe at the centre with a brush trailing light, paper talismans circling like birds.",
  },
};
