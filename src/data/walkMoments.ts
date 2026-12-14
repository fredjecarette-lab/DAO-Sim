// Moments on the ridge with the companion who walks beside you (GameState.walkWith; owner, Dec 2026: “pick who you
// take on the walk … if it aligns with how far a companion has come, some time a more intimate encounter”).
//
// Three tiers, by how far the two of you have come:
//   everyday   anyone in your sect (a sister's or a brother's version);
//   romance    women, once you have kissed (a painted outfit of hers that suits the scene, when she has one);
//   intimate   women, after her first night (her boudoir portraits: hot spring, red silk, his robe), full screen.
// Rewards here are the base; the Walk scales them to your realm when you choose (useCultivationActions).
import type { Companion, GameState, SpiritWalkChoice, SpiritWalkEncounter } from "../types/game";
import { artFor } from "./artRegistry";
import { lingerieUnlocked, openLooks } from "./companionIllustrations";
import { bondRung } from "../game/bondLadder";
import { pickFresh } from "../game/freshPick";

type Built = Omit<SpiritWalkEncounter, "id">;
interface Moment {
  id: string;
  /** A painted outfit of hers that suits the scene (looks/<id>_<outfit>), or a boudoir portrait. */
  look?: string;
  boudoir?: "hotspring" | "redsilk" | "hisrobe";
  build: (c: Companion) => { title: string; text: string; choices: SpiritWalkChoice[] };
}

/** Kissed: crowned, her second bond scene, or a kiss shared (as the romance stages count it). */
export const walkKissed = (c: Companion) => Boolean(c.formalRank) || bondRung(c) >= 2 || (c.kissCount ?? 0) > 0;
/** After her first night (her boudoir portraits are hers to show from then: companionIllustrations.ts). */
export const walkIntimate = (c: Companion) => c.gender === "female" && lingerieUnlocked(c);

/** How often a moment of each tier comes, among the moments with her. */
export const WALK_MOMENT_TUNING = {
  /** Share of ridge encounters that are moments with the one walking beside you. */
  withShare: 0.5,
  /** Of those, an intimate one once she has shared a night with you. */
  intimate: 0.25,
  /** Of the rest, a romantic one once you have kissed. */
  romance: 0.45,
};

// ---------------------------------------------------------------------------------------------------------------
// Everyday, a sister of the sect
// ---------------------------------------------------------------------------------------------------------------
const HER_EVERYDAY: Moment[] = [
  {
    id: "her_stepping_stones",
    build: (c) => ({
      title: "Stepping Stones",
      text: `A snow-fed stream cuts the trail, crossed by a line of slick black stones. ${c.name} goes first, arms out, counting each stone aloud, and on the last one her foot slides. You are there before she can fall. She stays in your arms a breath longer than balance needs. “I had it,” she says, not moving.`,
      choices: [
        { label: "Hold her until she lets go first", tone: "demon", d: 2, qi: 20, companionId: c.id, affection: 5, msg: `${c.name} let go eventually, and walked the next li with her shoulder against yours.` },
        { label: "Set her down and offer your hand for the rest", tone: "right", r: 3, qi: 16, companionId: c.id, trust: 5, msg: `She took your hand and did not give it back until the stream was far behind.` },
        { label: "Fish out the spirit pebbles she knocked loose", tone: "neutral", resources: { spirit_quartz: 2 }, companionId: c.id, affection: 2, msg: `The stream bed glittered with quartz, and ${c.name} laughed at you for getting your sleeves wet.` },
      ],
    }),
  },
  {
    id: "her_wayside_shrine",
    build: (c) => ({
      title: "Tea at the Wayside Shrine",
      text: `A mountain shrine leans against the cliff, its god's face worn smooth by rain. ${c.name} sweeps the step with her sleeve, sets out two cups and brews tea over a fire no bigger than her palm. “Every traveller who passes leaves something,” she says. “What will you leave?”`,
      choices: [
        { label: "Leave a pinch of Qi in the offering bowl", tone: "right", r: 4, qi: 24, companionId: c.id, trust: 4, msg: `The bowl rang faintly, and ${c.name} looked at you as if you had answered a harder question.` },
        { label: "Leave her hairpin, and keep her", tone: "demon", d: 3, qi: 18, companionId: c.id, affection: 5, msg: `She snatched the pin back, scolding, and kept hold of your sleeve all the way down.` },
        { label: "Drink, rest and listen to the wind", tone: "neutral", qi: 30, companionId: c.id, affection: 2, trust: 2, msg: `An hour went by in the shrine's shade and neither of you counted it.` },
      ],
    }),
  },
  {
    id: "her_lame_fox",
    build: (c) => ({
      title: "The Lame Fox",
      text: `A spirit fox limps out of the ferns, one forepaw caught in a rusted snare. ${c.name} kneels before you can stop her, coaxing it closer in a voice you have never heard her use with people.`,
      choices: [
        { label: "Free the paw while she holds it", tone: "right", r: 5, herbs: { grass: 3 }, companionId: c.id, trust: 5, msg: `The fox bolted, then stopped at the treeline to look back, and ${c.name} would not stop smiling.` },
        { label: "Take the snare and hunt whoever set it", tone: "demon", d: 3, resources: { beast_hide: 2 }, companionId: c.id, awe: 3, msg: `The poacher's camp had hides worth taking. ${c.name} watched you work with a strange, careful look.` },
        { label: "Let her tend it and keep watch", tone: "neutral", qi: 18, companionId: c.id, affection: 4, msg: `She bound the paw with a strip of her own sleeve and thanked you for waiting.` },
      ],
    }),
  },
  {
    id: "her_naming_peaks",
    build: (c) => ({
      title: "Naming the Peaks",
      text: `At a bend where the whole range opens out, ${c.name} points at each summit in turn and names it, all of them wrong and most of them rude. “That one is the Elder Who Snores,” she says gravely. “And that one is you.”`,
      choices: [
        { label: "Name one after her, the loveliest", tone: "demon", d: 2, qi: 18, companionId: c.id, affection: 6, msg: `${c.name} pretended to be unimpressed for almost three steps.` },
        { label: "Tell her the true names and the stories behind them", tone: "right", r: 3, skillXp: { skill: "rites", amount: 30 }, companionId: c.id, trust: 4, msg: `She listened to every legend and asked for the sad ones twice.` },
        { label: "Make up worse ones until she gives in", tone: "neutral", qi: 22, companionId: c.id, affection: 3, trust: 2, msg: `The ridge rang with her laughter for half a li.` },
      ],
    }),
  },
  {
    id: "her_before_the_mountain",
    build: (c) => ({
      title: "Before the Mountain",
      text: `${c.name} walks quietly for a long while, then asks what your life was before the sect, before the mountain, before any of it. Not the version the disciples tell. Yours.`,
      choices: [
        { label: "Tell her the truth, all of it", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 7, msg: `She did not say anything clever. She only walked closer.` },
        { label: "Tell her a prettier story, and watch her see through it", tone: "demon", d: 3, qi: 20, companionId: c.id, affection: 3, awe: 3, msg: `“Liar,” she said fondly, and asked for the true one another day.` },
        { label: "Ask for hers first", tone: "neutral", qi: 16, companionId: c.id, affection: 3, trust: 3, msg: `She told you, haltingly, and you kept every word of it.` },
      ],
    }),
  },
];

// ---------------------------------------------------------------------------------------------------------------
// Everyday, a brother of the sect
// ---------------------------------------------------------------------------------------------------------------
const HIM_EVERYDAY: Moment[] = [
  {
    id: "him_ridge_bout",
    build: (c) => ({
      title: "A Bout on the Ridge",
      text: `${c.name} stops on a flat shelf of rock, rolls his shoulders and grins. “Nobody watching. No face to save.” He sets his weapon down and raises his fists. “Three exchanges. Loser carries the gourd.”`,
      choices: [
        { label: "Fight him properly, holding nothing back", tone: "demon", d: 2, skillXp: { skill: "might", amount: 30 }, companionId: c.id, awe: 4, msg: `${c.name} carried the gourd and complained the whole way, delighted.` },
        { label: "Teach him the opening he keeps leaving", tone: "right", r: 3, skillXp: { skill: "ironbody", amount: 30 }, companionId: c.id, trust: 5, msg: `He drilled it until the light went, and thanked you like a disciple.` },
        { label: "Lose on purpose and let him crow", tone: "neutral", qi: 20, companionId: c.id, affection: 5, msg: `He saw through it, laughed, and carried the gourd anyway.` },
      ],
    }),
  },
  {
    id: "him_cliff_wine",
    build: (c) => ({
      title: "Wine at the Cliff's Edge",
      text: `${c.name} sits with his legs over a thousand-zhang drop and pours two cups from a jar he has no business owning. “To the ones who aren't here,” he says, and drinks before you can ask who he means.`,
      choices: [
        { label: "Drink to them, and ask him their names", tone: "right", r: 3, qi: 22, companionId: c.id, trust: 6, msg: `He told you two names. It was more than he had told anyone.` },
        { label: "Drink to the ones who put them in the ground", tone: "demon", d: 4, qi: 22, companionId: c.id, awe: 4, msg: `${c.name} went still, then raised his cup again. “To them, then. May they see us coming.”` },
        { label: "Drink and say nothing", tone: "neutral", qi: 28, companionId: c.id, affection: 4, msg: `The jar emptied. The silence was a good one.` },
      ],
    }),
  },
  {
    id: "him_boar_tracks",
    build: (c) => ({
      title: "Tracking a Ridge Boar",
      text: `Churned earth, broken saplings, a smell like iron. ${c.name} crouches over the tracks. “Spirit boar. Big one. It'll have the whole slope ploughed by spring.” He looks up. “Dinner, or a lesson?”`,
      choices: [
        { label: "Dinner, and you take the charge", tone: "demon", d: 2, resources: { beast_hide: 2, beast_core: 1 }, companionId: c.id, awe: 3, msg: `The boar came, and did not leave. ${c.name} roasted the best cut for you.` },
        { label: "A lesson: drive it off the farmers' slope", tone: "right", r: 4, skillXp: { skill: "hunting", amount: 30 }, companionId: c.id, trust: 4, msg: `By dusk the boar was three valleys away and ${c.name} had a new respect for patience.` },
        { label: "Let him take it alone and judge", tone: "neutral", qi: 18, companionId: c.id, affection: 4, msg: `He did it cleanly, and pretended not to care that you saw.` },
      ],
    }),
  },
  {
    id: "him_old_grudges",
    build: (c) => ({
      title: "Old Grudges",
      text: `A sect banner, torn and sun-bleached, flaps from a dead tree. ${c.name} stops in front of it longer than he means to. “I know whose that was,” he says. “I owe them something. I've never decided what.”`,
      choices: [
        { label: "Tell him to decide on mercy", tone: "right", r: 5, qi: 18, companionId: c.id, trust: 5, msg: `He took the banner down and folded it, and walked lighter after.` },
        { label: "Tell him you'll collect it together", tone: "demon", d: 5, qi: 18, companionId: c.id, awe: 4, affection: 2, msg: `${c.name} smiled like a drawn blade. “Together, then.”` },
        { label: "Ask him to tell it from the start", tone: "neutral", qi: 16, companionId: c.id, affection: 3, trust: 3, msg: `It was a long story. You heard all of it.` },
      ],
    }),
  },
];

// ---------------------------------------------------------------------------------------------------------------
// Romance (women, once you have kissed)
// ---------------------------------------------------------------------------------------------------------------
const ROMANCE: Moment[] = [
  {
    id: "her_plum_snow",
    look: "winter",
    build: (c) => ({
      title: "Plum Snow",
      text: `Snow begins on the high ridge, fat and slow, settling on the plum branches without knocking a single blossom loose. ${c.name} turns her face up to it, eyes closed. When she opens them you are closer than you were, and she does not step back.`,
      choices: [
        { label: "Open your cloak and draw her in", tone: "demon", d: 2, qi: 26, companionId: c.id, affection: 6, msg: `The snow kept falling. Neither of you noticed how much.` },
        { label: "Brush the snow from her hair and kiss her", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 5, trust: 3, msg: `Her lips were cold and then they were not.` },
        { label: "Walk on through it, her hand in your sleeve", tone: "neutral", qi: 22, herbs: { lotus: 1 }, companionId: c.id, affection: 3, trust: 3, msg: `Under the snow, by the trail, a single frost lotus. She tucked it in your sash.` },
      ],
    }),
  },
  {
    id: "her_lotus_pool",
    look: "summer",
    build: (c) => ({
      title: "The Lotus Pool",
      text: `A hidden pool below the trail, ringed with lotus and loud with frogs. ${c.name} kicks off her shoes, wades in to the knee and flicks water at you. “Come in, or I'll tell the whole sect the Sovereign is afraid of frogs.”`,
      choices: [
        { label: "Wade in after her", tone: "demon", d: 2, qi: 24, companionId: c.id, affection: 6, msg: `You caught her by the waist in the middle of the pool. The frogs went quiet.` },
        { label: "Sit on the bank and gather lotus for her hair", tone: "right", r: 2, herbs: { lotus: 2 }, companionId: c.id, affection: 4, trust: 3, msg: `She wore them all the way home and refused to say who put them there.` },
        { label: "Pull her out by the hand and into a kiss", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 2, msg: `She came up the bank laughing, dripping, and kissed you first.` },
      ],
    }),
  },
  {
    id: "her_valley_lanterns",
    look: "festival",
    build: (c) => ({
      title: "Lanterns over the Valley",
      text: `Far below, a village is keeping a festival: the whole valley floor glows. ${c.name} has brought a paper lantern up the mountain in secret, and a brush. “Write a wish,” she says. “Don't let me see it.”`,
      choices: [
        { label: "Write her name, and let her see it", tone: "demon", d: 2, qi: 24, companionId: c.id, affection: 7, msg: `She read it, said nothing, and kissed you while the lantern rose.` },
        { label: "Write a wish for the village below", tone: "right", r: 5, qi: 20, companionId: c.id, trust: 5, msg: `“That is why,” she said quietly, watching it climb. She did not say why what.` },
        { label: "Write nothing and send it up blank", tone: "neutral", qi: 22, companionId: c.id, affection: 3, trust: 3, msg: `“You already have everything you want?” she asked. You looked at her. She understood.` },
      ],
    }),
  },
  {
    id: "her_old_road_rain",
    look: "travel",
    build: (c) => ({
      title: "Rain on the Old Road",
      text: `The rain comes all at once. ${c.name} pulls you under her wide bamboo hat, which fits two people only if they stand very close, and you run together for an abandoned road pavilion, her laughing the whole way.`,
      choices: [
        { label: "Stay pressed close long after you reach shelter", tone: "demon", d: 2, qi: 24, companionId: c.id, affection: 6, msg: `The rain stopped at some point. Neither of you mentioned it.` },
        { label: "Light a fire and dry her hair by it", tone: "right", r: 3, qi: 20, companionId: c.id, affection: 3, trust: 5, msg: `She fell asleep against your shoulder before her hair was dry.` },
        { label: "Kiss her while the roof drums", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 2, msg: `She tasted of rain. The pavilion roof leaked on you both. It did not matter.` },
      ],
    }),
  },
  {
    id: "her_crooked_hairpin",
    build: (c) => ({
      title: "The Crooked Hairpin",
      text: `${c.name}'s hairpin has worked itself loose on the climb. She lifts her hands to fix it, then stops, and turns her back to you instead. “Well?” she says, over her shoulder. “Your hands are steadier.”`,
      choices: [
        { label: "Take the pin out entirely", tone: "demon", d: 3, qi: 22, companionId: c.id, affection: 6, msg: `Her hair came down over her shoulders. She did not ask for the pin back for some time.` },
        { label: "Set it straight, and kiss the nape of her neck", tone: "right", r: 2, qi: 22, companionId: c.id, affection: 5, trust: 3, msg: `She shivered, laughed, and walked on with her ears red.` },
        { label: "Fix it slowly, and say nothing at all", tone: "neutral", qi: 18, companionId: c.id, affection: 3, trust: 4, msg: `When you were done she leaned back against you, just for a moment.` },
      ],
    }),
  },
];

// ---------------------------------------------------------------------------------------------------------------
// Intimate (women, after her first night): her boudoir portraits, full screen. Suggestion, never explicit.
// ---------------------------------------------------------------------------------------------------------------
const INTIMATE: Moment[] = [
  {
    id: "her_grotto_spring",
    boudoir: "hotspring",
    build: (c) => ({
      title: "The Grotto Spring",
      text: `Steam curls from a cleft in the rock off the trail: a hot spring, hidden, the water milky and warm. By the time you have tested it with a hand, ${c.name} has already slipped behind the rocks. Her robe lands on the stone beside you. “The water's perfect,” she calls. A pause. “It would be better with you in it.”`,
      choices: [
        { label: "Join her in the water", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 6, trust: 3, msg: `The steam closed over the grotto. Your Qi and hers turned in one slow circle until the light went gold.` },
        { label: "Sit at the edge and let her come to you", tone: "neutral", qi: 50, companionId: c.id, affection: 5, trust: 4, msg: `She came to you. The spring kept its secrets after that.` },
        { label: "Keep watch on the trail while she bathes", tone: "right", r: 3, qi: 36, companionId: c.id, trust: 6, msg: `When she came out, robe damp and hair down, she kissed you for standing guard.` },
      ],
    }),
  },
  {
    id: "her_moon_spring",
    boudoir: "hotspring",
    build: (c) => ({
      title: "Moonlight on the Water",
      text: `You make camp late beside a spring that steams under the full moon. ${c.name} sits at its edge in a thin bathing robe, feet in the water, and when you sit beside her she lets the robe slip from one shoulder and does not fix it. “Cultivate with me,” she says softly. “Properly, this time.”`,
      choices: [
        { label: "Draw her into your arms and the water", tone: "demon", d: 2, qi: 64, companionId: c.id, affection: 6, trust: 3, msg: `Moon, water, breath. Two meridians, one current. Dawn found you both still in it.` },
        { label: "Guide her Qi with your palm at her back", tone: "right", r: 3, qi: 58, companionId: c.id, affection: 4, trust: 5, msg: `Her breathing matched yours, then her heartbeat. She whispered your name and the moon went behind a cloud.` },
        { label: "Kiss her shoulder and let the night decide", tone: "neutral", qi: 54, companionId: c.id, affection: 5, trust: 4, msg: `The night decided. The spring did not tell.` },
      ],
    }),
  },
  {
    id: "her_red_pavilion",
    boudoir: "redsilk",
    build: (c) => ({
      title: "The Red Pavilion",
      text: `At dusk the trail ends at a ridge pavilion you do not remember. Someone has hung its open sides with red silk and lit candles inside. ${c.name} is waiting on the low bed within, robe loosely tied, and she smiles at your face. “I had it readied this morning,” she says. “You walk so slowly, I was afraid the candles wouldn't last.”`,
      choices: [
        { label: "Let the silk fall closed behind you", tone: "demon", d: 3, qi: 60, companionId: c.id, affection: 7, msg: `The silk fell. The candles burned down. Nobody on the ridge saw anything at all.` },
        { label: "Sit beside her and ask what she wants tonight", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 4, trust: 6, msg: `She told you, in a whisper. Then she showed you.` },
        { label: "Pour the wine first, and take your time", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: `The wine went warm, forgotten. The night did not hurry, and neither did you.` },
      ],
    }),
  },
  {
    id: "her_storm_shelter",
    boudoir: "redsilk",
    build: (c) => ({
      title: "Shelter from the Storm",
      text: `A storm drives you both into a hunter's lodge on the ridge, all low beams and an old red-curtained bed. ${c.name} wrings the rain from her hair by the fire, looks at the single bed, then at you, and does not pretend to be troubled. “We'll have to share the warmth,” she says. “Cultivators' custom.”`,
      choices: [
        { label: "Draw the red curtain", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 6, trust: 3, msg: `Outside the storm raged all night. Inside, nobody heard it.` },
        { label: "Warm her hands first, then the rest", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 5, trust: 5, msg: `She laughed at that, and then she didn't, and the fire burned low.` },
        { label: "Insist on the floor, and lose the argument", tone: "neutral", qi: 50, companionId: c.id, affection: 6, trust: 2, msg: `The argument lasted three sentences. The floor stayed empty.` },
      ],
    }),
  },
  {
    id: "her_dawn_robe",
    boudoir: "hisrobe",
    build: (c) => ({
      title: "Dawn in Your Robe",
      text: `You wake in the ridge pavilion to grey light and an empty space beside you. ${c.name} is at the window, wrapped in your outer robe, the black and gold far too big for her, sleeves swallowing her hands. She hears you stir and turns, hair everywhere, smiling. “I'm keeping it,” she says. “You can have it back when I'm done with it.”`,
      choices: [
        { label: "Come and take it back", tone: "demon", d: 2, qi: 52, companionId: c.id, affection: 6, trust: 2, msg: `You did not get the robe back. You did not mind.` },
        { label: "Tell her it suits her better", tone: "right", r: 2, qi: 46, companionId: c.id, affection: 4, trust: 6, msg: `She wore it down the mountain, and dared any disciple to say a word.` },
        { label: "Watch the sunrise with her, arms around her", tone: "neutral", qi: 48, companionId: c.id, affection: 5, trust: 4, msg: `The sun came up over Cloudpeak. She said it was the first sunrise she had ever liked.` },
      ],
    }),
  },
];

/** The art a moment shows for her, if painted (and, for an outfit, one she is seen in). */
function momentArt(m: Moment, c: Companion): SpiritWalkEncounter["art"] {
  if (m.boudoir) return artFor("boudoir", `${c.id}_${m.boudoir}`) ? { category: "boudoir", id: `${c.id}_${m.boudoir}` } : undefined;
  if (m.look && artFor("looks", `${c.id}_${m.look}`) && openLooks(c).length > 0) return { category: "looks", id: `${c.id}_${m.look}` };
  return undefined;
}

/** A moment with the companion beside you, by how far you have come; null if she has none to give. */
export function generateWalkMoment(state: GameState, c: Companion, roll = Math.random()): Built | null {
  const female = c.gender === "female";
  const T = WALK_MOMENT_TUNING;
  // The deepest tier she has reached sometimes; otherwise the one below it, and so on.
  let pool: Moment[];
  let tier: "everyday" | "romance" | "intimate";
  if (female && walkIntimate(c) && roll < T.intimate) {
    pool = INTIMATE;
    tier = "intimate";
  } else if (female && walkKissed(c) && roll < T.intimate + (1 - T.intimate) * T.romance) {
    pool = ROMANCE;
    tier = "romance";
  } else {
    pool = female ? HER_EVERYDAY : HIM_EVERYDAY;
    tier = "everyday";
  }
  const m = pickFresh(pool, (x) => `walkwith:${x.id}`, state.recentEventIds, Math.min(4, pool.length - 1));
  if (!m) return null;
  const b = m.build(c);
  const art = momentArt(m, c);
  return {
    kind: "companion",
    title: b.title,
    subtitle: tier === "intimate" ? `${c.name} · Alone on the ridge` : tier === "romance" ? `${c.name} · Walking together` : `${c.name} · On the ridge`,
    speakerId: c.id,
    text: b.text,
    choices: b.choices,
    withId: c.id,
    art,
    intimate: tier === "intimate" || undefined,
    templateKey: `walkwith:${m.id}`,
  };
}

/** Every moment id (tests: each tier has moments, every choice is well formed). */
export const WALK_MOMENTS = { herEveryday: HER_EVERYDAY, himEveryday: HIM_EVERYDAY, romance: ROMANCE, intimate: INTIMATE };
