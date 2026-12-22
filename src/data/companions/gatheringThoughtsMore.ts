// More Pavilion gathering thoughts and scene narration (written with Gemini, Nov 2026).

import type { GatheringOccasion } from "../../types/game";

export const MORE_THOUGHTS: Record<
  GatheringOccasion,
  { neutral: string[]; dislikes: string[]; fav: string[]; male?: string[] }
> = {
  banquet: {
    neutral: [
      "The osmanthus wine tastes twice as sweet when he pours it himself.",
      "Half the table is pretending not to watch his hands, and I am failing worse than anyone.",
      "I meant to leave after the second course, yet my feet refuse to budge.",
      "He laughed softly at a quiet remark down the table, and my whole chest went warm.",
      "Even the lanterns seem to burn steadier when the whole courtyard sits under one roof.",
      "If I reach for the plum dish at the exact same moment he does, I can blame coincidence.",
      "Someone slipped a fresh peach onto my saucer, and I know perfectly well whose sleeve brushed mine.",
      "Outside this pavilion the Nine Provinces are full of knives, which makes tonight feel almost stolen.",
    ],
    dislikes: [
      "If {other} leans one inch closer to his shoulder, I am going to sneeze directly into her sleeve.",
      "{other} acts as though pouring a single cup of wine grants her ownership of the table.",
      "My smile is immaculate, my posture is poised, and I am silently counting how many skewers {other} stole.",
      "Honestly, {other} could praise the colour of salt and make it sound like a territorial claim.",
      "Let {other} chatter through the main course while I quietly claim the last word.",
      "The wine is vintage, the music is lovely, and {other} sitting across from me is a test of my cultivation.",
    ],
    fav: [
      "Every time he turns my way without looking at the others, the whole hall feels wonderfully small.",
      "He filled my cup before the musicians even finished tuning, and everyone saw it.",
      "Wearing his favour tonight feels less like a crown and more like coming home.",
      "I caught two jealous glances across the roast platter and merely raised my glass to both.",
      "He leaned in just to ask if the night breeze was cold, and now my ears will not cool down.",
    ],
    male: [
      "A full table, honest liquor and blades left by the door: worth fighting a whole campaign for.",
      "Sworn brothers rarely get an evening this quiet, so I intend to drain every drop in the jar.",
      "Look at him holding the whole room together without raising his voice once.",
      "The cook outdid himself tonight; tomorrow I am asking for the broth recipe.",
      "Let the rival courts plot in the dark while we drink under our own lanterns.",
    ],
  },

  hotspring: {
    neutral: [
      "The mineral mist hides a blush wonderfully, provided nobody leans any closer.",
      "My shoulders have not felt this light since before I ever climbed Cloudpeak.",
      "Every ripple from across the pool seems to find its way straight to my collar.",
      "The bamboo rustles overhead while warm stone holds the chill cleanly at bay.",
      "I ought to say something clever, yet the steam has melted half my vocabulary.",
      "Floating lotus petals keep drifting between us like tiny polite excuses to edge nearer.",
      "He looks unguarded with his hair damp and loose, and my heart is behaving terribly.",
      "If anyone tells the outer disciples how peaceful it is up here, I will bar the gate myself.",
    ],
    dislikes: [
      "{other} is splashing far too gracefully for someone pretending not to show off.",
      "The spring is enormous, yet somehow {other} keeps floating directly into my line of sight.",
      "I refuse to be driven out of the hot water first just because {other} thinks she owns the steam.",
      "Watch {other} sigh about the moonlight as though she invented the sky.",
      "If {other} sends one more smug glance through the mist, I am sending a wave right over her hairpins.",
      "Warm water ought to soothe the temper, yet {other} is testing every drop of mineral magic in this pool.",
    ],
    fav: [
      "His arm settled along the warm stone behind my shoulders as if that spot belonged solely to me.",
      "Through the silver steam his gaze found mine before anyone else even spoke.",
      "Being his Crowned Favourite means I do not have to pretend the water is the only thing warming me.",
      "He nudged a floating cup of plum wine straight to my fingertips without saying a word.",
      "Let the others linger by the lanterns while he stays right here beside my knee.",
    ],
    male: [
      "Nothing irons out a week of sword-drills like boiling mountain water up to the chin.",
      "The Sect Master finally stopped frowning over the sect ledgers. About time he soaked his bones.",
      "Hot stone, cold plum wine and no assassins on the roof; a man could get spoiled.",
      "My old frontier ribs haven't felt this quiet in ten winters.",
      "Good to sit shoulder to shoulder without armour for once.",
    ],
  },

  council: {
    neutral: [
      "Every piece on that map clicks into place the instant he lays a stone down.",
      "I brought three pages of contingencies, and he already anticipated two of them.",
      "Watching his mind work in lamplight is far more intoxicating than banquet wine.",
      "Nobody in this room wastes breath on empty flattery, which is why we keep winning.",
      "He paused to read my margin note before answering the envoy, and that alone made my week.",
      "The ink on these borders is barely dry, yet it already feels like history.",
      "Half the orthodox elders would pale if they knew how calmly we dismantle their schemes.",
      "I am supposed to be studying the supply routes, not the angle of his jaw in candlelight.",
    ],
    dislikes: [
      "{other} just restated my exact flank movement in louder words and expects applause.",
      "If {other} moves my wooden tally one more time without asking, I am nailing her sleeve to the map.",
      "Listen to {other} lecturing on caution when she has never once checked the granary figures.",
      "I will keep my expression scholarly while {other} walks straight into the flaw I spotted ten minutes ago.",
      "{other} clearly thinks sounding stern is the same thing as having a plan.",
      "One day I will agree with {other} on principle, purely to watch her lose her balance.",
    ],
    fav: [
      "He slid the master seal across the chart straight to my hand without hesitation.",
      "Even surrounded by sharp minds, he waited for my nod before closing the ledger.",
      "Standing at his right hand in council feels better than any gilded banquet seat.",
      "When our eyes met over the northern passes, neither of us needed to speak a word.",
      "Let the whole table hear him cite my strategy as the cornerstone of the campaign.",
    ],
    male: [
      "Give me the vanguard line and a clear target, and I will hold it till dawn.",
      "A clean campaign map and honest officers: this is how you win without bleeding your men dry.",
      "The Sect Master's instincts haven't missed a beat yet; I'll back this move with my blade.",
      "Let the rival courts trade flowery edicts while we take the passes under their noses.",
      "Good council tonight; everyone spoke plain and nobody hid behind rank.",
    ],
  },

  tryst: {
    neutral: [
      "The silk curtains feel impossibly close, and every small breath sounds ten times louder.",
      "I told myself I would stay composed tonight, and that vow lasted less than a heartbeat.",
      "Warm candlelight turns even a fleeting touch along my wrist into something dizzying.",
      "Nobody outside these screens exists right now, only the steady warmth of his hand.",
      "My pulse is racing so wildly he must feel it straight through my sleeve.",
      "I never imagined sharing a night like this without a trace of fear or hurry.",
      "Every time his voice drops to a murmur, I forget what I meant to tease him about.",
      "If dawn dares arrive early tonight, I am personally pulling the curtains tighter.",
    ],
    dislikes: [
      "{other} can pretend to be coy all evening, yet I was the one who loosened his sash first.",
      "I am willing to share the candlelight with {other}, provided she remembers whose name he sighed last.",
      "Watch {other} tilt her chin like a stage siren; two can play that game far better.",
      "If {other} thinks a bold glance will make me blush and retreat, she barely knows me.",
      "Fine, {other} may pour the wine, so long as I get to decide where he sits afterwards.",
      "Even rival sparks with {other} feel strangely thrilling when he is right between us laughing softly.",
    ],
    fav: [
      "His fingers found mine in the low glow first, and every other voice faded to velvet.",
      "Wearing his highest favour behind closed silk makes my heart beat with delicious pride.",
      "He drew me against his chest before the candles even burned past the first notch.",
      "No title in the Nine Provinces compares to the way he whispers my name in the dark.",
      "Tonight every glance across the pillows belongs to me first, and he knows it.",
    ],
  },
};

export const MORE_NARRATION: Record<GatheringOccasion, string[]> = {
  banquet: [
    "Warm ginger steam rises from fresh porcelain bowls as golden moths circle the eaves.",
    "A servant slips quietly along the screen wall, trimming wicks until the hall glows honey-bright.",
    "Night wind carries the scent of mountain pines through the carved lattice, cooling flushed cheeks.",
    "Jade cups clink in ragged unison down the table while the zither shifts into a playful folk air.",
    "Wax pools beneath the crimson lanterns, casting long, lazy shadows across the lacquered floor.",
    "From the outer terrace, a distant temple bell marks the deep watch without hurrying a single guest.",
  ],
  hotspring: [
    "Silver mist coils slowly across the water's surface, softening lantern light into pale pearls.",
    "A stray blossom drifts from the overhanging plum branch and settles gently among the ripples.",
    "Warm mineral water laps softly against mossy jade ledges while mountain silence wraps the terrace.",
    "Drops of condensation fall from the pavilion eaves, ringing clear notes across the quiet pool.",
    "Clouds part briefly above the ridge, spilling cool moonlight straight through the rising steam.",
    "The cedar brazier near the drying rack crackles once, filling the damp air with crisp resin.",
  ],
  council: [
    "Brass weights hold curling provincial maps flat while charcoal glows low in the floor brazier.",
    "Fresh pine-soot ink glistens along newly drawn supply lines as moth wings tap the paper window.",
    "A watchman's distant rattle passes outside the hall, leaving only steady breathing and rustling parchment.",
    "Candlelight catches carved wooden troop tallies lined neatly along the northern ridge.",
    "Steam curls faintly from a fresh pot of bitter mountain tea set beside the cipher scrolls.",
    "Wind rattles the eaves once before settling, as though the mountain itself waits on the verdict.",
  ],
  tryst: [
    "Embroidered crimson curtains stir lightly in the draught, letting golden candlelight paint the silk.",
    "Sweet lotus incense curls slowly towards the rafters as the outer courtyard sinks into velvet silence.",
    "Warm shadows lengthen across low cushions and spilled wine cups beside the lacquered screen.",
    "Rain begins a soft, unhurried tapping along the bamboo eaves, sealing the chamber from the world.",
    "A single candle wick pops gently in the hush, casting amber light over loosened ribbons and warm skin.",
    "The mountain wind drops to a whisper outside the lattice, leaving only hushed laughter and slow breath.",
  ],
};
