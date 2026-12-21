// Moments on the ridge with the companion who walks beside you (GameState.walkWith; owner, Dec 2026: “pick who you
// take on the walk … if it aligns with how far a companion has come, some time a more intimate encounter”).
//
// Three tiers, by how far the two of you have come:
//   everyday   anyone in your sect (a sister's or a brother's version);
//   romance    women, once you have kissed (a painted outfit of hers that suits the scene, when she has one);
//   intimate   women, after her first night (her boudoir portraits: hot spring, red silk, his robe; her night
//              paintings with you: the curtain, dawn, the moon bath), full screen.
// Besides the tiers, two kinds of their own (owner, Dec 2026: “use all the art we have … extra tidbits of personal
// stories for each character”):
//   tidbits    four stories of each companion's own (data/walkTidbits), opened by Affection, each told once first;
//   memories   a talk, a chapter of their tale or a bond scene you have lived together, remembered on the road and
//              shown with its painting (the ones not yet shown on the Walk first).
// Rewards here are the base; the Walk scales them to your realm when you choose (useCultivationActions).
import type { Companion, GameState, SpiritWalkChoice, SpiritWalkEncounter } from "../types/game";
import { artFor } from "./artRegistry";
import { lingerieUnlocked, openLooks } from "./companionIllustrations";
import { COMPANION_TALKS, getCompanionPack } from "./companions";
import { WALK_TIDBITS } from "./walkTidbits";
import type { WalkTidbit } from "./walkTidbits/types";
import { bondRung } from "../game/bondLadder";
import { pickFresh } from "../game/freshPick";

type Built = Omit<SpiritWalkEncounter, "id">;
interface Moment {
  id: string;
  /** A painted outfit of hers that suits the scene (looks/<id>_<outfit>), or a boudoir portrait. */
  look?: string;
  boudoir?: "hotspring" | "redsilk" | "hisrobe";
  /** Or one of her night paintings with you (nights/<id>_<theme>). */
  night?: "curtain" | "dawn" | "moonbath";
  /** Its own painting (walkintimate/<id>_<slot>, companionWardrobe WALK_INTIMATE_THEMES), before the shared one. */
  own?: "moonspring" | "waterfall" | "storm" | "ribbon" | "borrowedrobe";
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
  /** Of the moments that are not intimate: one of their own stories, while some are still untold … */
  tidbit: 0.35,
  /** … and once all are told, now and then one again. */
  tidbitRetold: 0.08,
  /** A memory of something lived together, with its painting, when there is one to remember. */
  memory: 0.3,
};

/** Moment keys the Walk notes as seen (GameState.walkSeen), so untold stories and unshown paintings come first. */
export const isWalkSeenKey = (key: string) => key.startsWith("walktid:") || key.startsWith("walkart:");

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
        { label: "Hold her until she lets go", tone: "demon", d: 2, qi: 20, companionId: c.id, affection: 5, msg: `${c.name} let go eventually, then walked the next li with her shoulder pressed to yours, daring you to mention it.` },
        { label: "Set her down and take her hand", tone: "right", r: 3, qi: 16, companionId: c.id, trust: 5, msg: "She laced her fingers through yours and was still holding on long after the stream had gone quiet behind you." },
        { label: "Fish out the loosened quartz", tone: "neutral", resources: { spirit_quartz: 2 }, companionId: c.id, affection: 2, msg: `You came up with a fistful of glittering quartz and two soaked sleeves, and ${c.name} laughed until she had to sit on a stone.` },
      ],
    }),
  },
  {
    id: "her_wayside_shrine",
    build: (c) => ({
      title: "Tea at the Wayside Shrine",
      text: `A mountain shrine leans against the cliff, its god's face worn smooth by rain. ${c.name} sweeps the step with her sleeve, sets out two cups and brews tea over a fire no bigger than her palm. “Every traveller who passes leaves something,” she says. “What will you leave?”`,
      choices: [
        { label: "Pour Qi into the offering bowl", tone: "right", r: 4, qi: 24, companionId: c.id, trust: 4, msg: `The bowl rang like a struck bell, and ${c.name} looked at you as if you had answered a much harder question.` },
        { label: "Offer up her hairpin instead", tone: "demon", d: 3, qi: 18, companionId: c.id, affection: 5, msg: "She snatched the pin back, scolding you in front of the god, and kept hold of your sleeve all the way down." },
        { label: "Drink and listen to the wind", tone: "neutral", qi: 30, companionId: c.id, affection: 2, trust: 2, msg: "The tea went cold, the wind sang in the shrine’s eaves, and an hour slipped by that neither of you counted." },
      ],
    }),
  },
  {
    id: "her_lame_fox",
    build: (c) => ({
      title: "The Lame Fox",
      text: `A spirit fox limps out of the ferns, one forepaw caught in a rusted snare. ${c.name} kneels before you can stop her, coaxing it closer in a voice you have never heard her use with people.`,
      choices: [
        { label: "Free the paw while she soothes it", tone: "right", r: 5, herbs: { grass: 3 }, companionId: c.id, trust: 5, msg: `The fox bolted, then stopped at the treeline to look back, leaving spirit grass crushed where it had lain. ${c.name} would not stop smiling.` },
        { label: "Hunt down whoever set the snare", tone: "demon", d: 3, resources: { beast_hide: 2 }, companionId: c.id, awe: 3, msg: `The poacher’s camp gave up two good hides and one very frightened poacher. ${c.name} watched you work with a strange, careful look.` },
        { label: "Keep watch while she tends it", tone: "neutral", qi: 18, companionId: c.id, affection: 4, msg: "She bound the paw with a strip torn from her own sleeve, then looked up and thanked you for waiting." },
      ],
    }),
  },
  {
    id: "her_naming_peaks",
    build: (c) => ({
      title: "Naming the Peaks",
      text: `At a bend where the whole range opens out, ${c.name} points at each summit in turn and names it, all of them wrong and most of them rude. “That one is the Elder Who Snores,” she says gravely. “And that one is you.”`,
      choices: [
        { label: "Name the loveliest peak after her", tone: "demon", d: 2, qi: 18, companionId: c.id, affection: 6, msg: `${c.name} pretended to be unimpressed for almost three steps, then asked you to say it again.` },
        { label: "Tell her the true names and legends", tone: "right", r: 3, skillXp: { skill: "rites", amount: 30 }, companionId: c.id, trust: 4, msg: "She listened to every legend on the range and asked for the sad ones twice." },
        { label: "Invent even ruder names", tone: "neutral", qi: 22, companionId: c.id, affection: 3, trust: 2, msg: "By the fourth peak she was bent double, and the ridge rang with her laughter for half a li." },
      ],
    }),
  },
  {
    id: "her_before_the_mountain",
    build: (c) => ({
      title: "Before the Mountain",
      text: `${c.name} walks quietly for a long while, then asks what your life was before the sect, before the mountain, before any of it. Not the version the disciples tell. Yours.`,
      choices: [
        { label: "Tell her the truth, all of it", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 7, msg: "She said nothing clever. She only walked closer, until her sleeve brushed yours with every step." },
        { label: "Spin her a prettier story", tone: "demon", d: 3, qi: 20, companionId: c.id, affection: 3, awe: 3, msg: "“Liar,” she said fondly, poking you in the ribs, and made you promise her the true one another day." },
        { label: "Ask for hers first", tone: "neutral", qi: 16, companionId: c.id, affection: 3, trust: 3, msg: "She told you haltingly, stopping twice to look out at the peaks, and you kept every word of it." },
      ],
    }),
  },
  {
    id: "her_kite_string",
    build: (c) => ({
      title: "A Kite on the Ridge",
      text: `Village children below have lost a kite to the updraught, and it comes skating over the ridge, string trailing. ${c.name} catches the string on the first try and looks very pleased with herself. “I've never flown one,” she admits. “There was never a spare afternoon.” The kite tugs in her hands like something alive.`,
      choices: [
        { label: "Show her how to let it ride", tone: "right", r: 2, qi: 18, companionId: c.id, affection: 3, trust: 3, msg: "She flew it until the light went orange, then carried it down to the children herself, cheeks pink from the wind." },
        { label: "Cut the string and set it free", tone: "demon", d: 2, qi: 22, companionId: c.id, affection: 4, msg: "She gasped as it shot away toward the peaks, then laughed. “That was terrible of you,” she said, plainly delighted." },
        { label: "Fly it together, hands over hers", tone: "neutral", qi: 20, companionId: c.id, affection: 5, msg: "The kite climbed and climbed. Neither of you looked at it much." },
      ],
    }),
  },
  {
    id: "her_rain_umbrella",
    build: (c) => ({
      title: "One Umbrella",
      text: `The rain arrives all at once, the way mountain rain does. ${c.name} has an oiled-paper umbrella, and it is not quite big enough for two. She holds it out over both of you anyway, arm stretched high, her own shoulder getting soaked. “Don't say anything,” she warns. “It's fine. I'm a cultivator.”`,
      choices: [
        { label: "Take the umbrella and shelter her", tone: "right", r: 2, qi: 18, companionId: c.id, trust: 5, msg: "You walked home with one shoulder soaked through, and she kept stealing looks at it as if it were a gift." },
        { label: "Pull her close under it", tone: "demon", d: 1, qi: 20, companionId: c.id, affection: 5, msg: "After that it covered you both perfectly well. She did not complain once, and did not move away either." },
        { label: "Steam her sleeve dry with Qi", tone: "neutral", qi: 22, companionId: c.id, affection: 3, trust: 2, skillXp: { skill: "meditation", amount: 24 }, msg: "A little cloud rose off her sleeve. “Show-off,” she said, smiling into the rain." },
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
        { label: "Fight him holding nothing back", tone: "demon", d: 2, skillXp: { skill: "might", amount: 30 }, companionId: c.id, awe: 4, msg: `Three exchanges, three times on his back. ${c.name} carried the gourd and grumbled the whole way, grinning.` },
        { label: "Show him the opening he leaves", tone: "right", r: 3, skillXp: { skill: "ironbody", amount: 30 }, companionId: c.id, trust: 5, msg: "He drilled the guard until the light went, then bowed to you like a disciple and meant it." },
        { label: "Lose on purpose and let him crow", tone: "neutral", qi: 20, companionId: c.id, affection: 5, msg: "He saw straight through it, laughed so hard he had to sit down, and carried the gourd anyway." },
      ],
    }),
  },
  {
    id: "him_cliff_wine",
    build: (c) => ({
      title: "Wine at the Cliff's Edge",
      text: `${c.name} sits with his legs over a thousand-zhang drop and pours two cups from a jar he has no business owning. “To the ones who aren't here,” he says, and drinks before you can ask who he means.`,
      choices: [
        { label: "Drink to them and ask their names", tone: "right", r: 3, qi: 22, companionId: c.id, trust: 6, msg: "He gave you two names, slowly, as if each one cost him. It was more than he had told anyone." },
        { label: "“And a cup for their killers’ graves”", tone: "demon", d: 4, qi: 22, companionId: c.id, awe: 4, msg: `${c.name} went very still, then lifted his cup again. “To them, then. May they see us coming.”` },
        { label: "Drink and say nothing", tone: "neutral", qi: 28, companionId: c.id, affection: 4, msg: "The jar emptied cup by cup above the drop. It was a good silence, the kind brothers keep." },
      ],
    }),
  },
  {
    id: "him_boar_tracks",
    build: (c) => ({
      title: "Tracking a Ridge Boar",
      text: `Churned earth, broken saplings, a smell like iron. ${c.name} crouches over the tracks. “Spirit boar. Big one. It'll have the whole slope ploughed by spring.” He looks up. “Dinner, or a lesson?”`,
      choices: [
        { label: "“Dinner. I’ll take the charge”", tone: "demon", d: 2, resources: { beast_hide: 2, beast_core: 1 }, companionId: c.id, awe: 3, msg: `The boar charged and did not get up again. ${c.name} roasted the best cut over the fire and handed it to you first.` },
        { label: "Drive it off the farmers’ slope", tone: "right", r: 4, skillXp: { skill: "hunting", amount: 30 }, companionId: c.id, trust: 4, msg: "By dusk the boar was three valleys away, and he had learned more about patience than he cared to admit." },
        { label: "Let him take it and judge", tone: "neutral", qi: 18, companionId: c.id, affection: 4, msg: "He brought it down cleanly, then pretended very hard not to care that you had seen." },
      ],
    }),
  },
  {
    id: "him_old_grudges",
    build: (c) => ({
      title: "Old Grudges",
      text: `A sect banner, torn and sun-bleached, flaps from a dead tree. ${c.name} stops in front of it longer than he means to. “I know whose that was,” he says. “I owe them something. I've never decided what.”`,
      choices: [
        { label: "Urge him to choose mercy", tone: "right", r: 5, qi: 18, companionId: c.id, trust: 5, msg: "He took the banner down, folded it into his pack, and walked lighter for the rest of the day." },
        { label: "“We’ll collect that debt together”", tone: "demon", d: 5, qi: 18, companionId: c.id, awe: 4, affection: 2, msg: `${c.name} smiled like a blade clearing its sheath. “Together, then.”` },
        { label: "Ask him to start from the beginning", tone: "neutral", qi: 16, companionId: c.id, affection: 3, trust: 3, msg: "It was a long story, with a betrayal in the middle of it. You heard every word." },
      ],
    }),
  },
  {
    id: "him_dice_on_a_drum",
    build: (c) => ({
      title: "Dice on a Drum",
      text: `Porters resting at the pass have a dice game going on an upturned drum. ${c.name} watches two throws, then sits down without being asked and puts a copper on the skin. “Watch,” he murmurs to you. “The big one's loaded the bone. I've seen that trick in four provinces.”`,
      choices: [
        { label: "Win the porters’ money back", tone: "right", r: 3, qi: 16, companionId: c.id, trust: 5, stones: 20, msg: `The cheat slunk off lighter, the porters cheered, and ${c.name} spent the winnings on wine for all of them.` },
        { label: "Bait the cheat, then clean him out", tone: "demon", d: 3, qi: 18, companionId: c.id, affection: 4, stones: 30, msg: `${c.name} laughed all the way down the pass about the look on that man’s face.` },
        { label: "Play honestly and lose gracefully", tone: "neutral", qi: 20, companionId: c.id, affection: 3, trust: 2, msg: `You lost four coppers and gained a story ${c.name} now tells at every dinner, a little louder each time.` },
      ],
    }),
  },
  {
    id: "him_broken_strap",
    build: (c) => ({
      title: "A Broken Strap",
      text: `${c.name}'s scabbard strap snaps on the climb, and he swears at it with real feeling. He sits on a rock to mend it, needle and waxed thread from his sleeve, and his hands are surprisingly neat. “My father mended harness,” he says, not looking up. “He'd be ashamed of this knot.”`,
      choices: [
        { label: "Hold the scabbard steady for him", tone: "right", r: 2, qi: 18, companionId: c.id, trust: 5, msg: "He tied off the knot, tested it twice, and declared it the best he had ever made." },
        { label: "Hand him a better strap of yours", tone: "demon", d: 1, qi: 18, companionId: c.id, affection: 4, msg: "He refused twice, took it on the third offer, and has worn it like a medal ever since." },
        { label: "Ask him to teach you the knot", tone: "neutral", qi: 16, companionId: c.id, affection: 2, trust: 3, skillXp: { skill: "tempering", amount: 24 }, msg: "Your knot came out lumpier than his. He looked deeply satisfied about that." },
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
        { label: "Open your cloak and draw her in", tone: "demon", d: 2, qi: 26, companionId: c.id, affection: 6, msg: "The snow kept settling on the plum branches. Neither of you noticed how deep it got." },
        { label: "Brush the snow from her hair", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 5, trust: 3, msg: "You kissed her with your fingers still in her hair. Her lips were cold, and then they were not." },
        { label: "Walk on, her hand in your sleeve", tone: "neutral", qi: 22, herbs: { lotus: 1 }, companionId: c.id, affection: 3, trust: 3, msg: "Under the fresh snow beside the trail lay a single frost lotus. She tucked it into your sash." },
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
        { label: "Wade in after her", tone: "demon", d: 2, qi: 24, companionId: c.id, affection: 6, msg: "You caught her by the waist in the middle of the pool, and every frog went quiet at once." },
        { label: "Weave lotus into her hair", tone: "right", r: 2, herbs: { lotus: 2 }, companionId: c.id, affection: 4, trust: 3, msg: "She wore them all the way home and refused to tell anyone who had put them there." },
        { label: "“The frogs and I have a truce”", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 2, msg: "She came up the bank laughing and dripping, and kissed you first, frogs or no frogs." },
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
        { label: "Write her name, then show her", tone: "demon", d: 2, qi: 24, companionId: c.id, affection: 7, msg: "She read it, said nothing at all, and kissed you while the lantern rose." },
        { label: "Wish the village below well", tone: "right", r: 5, qi: 20, companionId: c.id, trust: 5, msg: "“That is why,” she said softly, watching it climb, and would not tell you what she meant." },
        { label: "Send the lantern up blank", tone: "neutral", qi: 22, companionId: c.id, affection: 3, trust: 3, msg: "“You already have everything you want?” she asked. You looked at her. She understood, and went pink." },
      ],
    }),
  },
  {
    id: "her_old_road_rain",
    look: "travel",
    build: (c) => ({
      title: "Rain on the Old Road",
      text: `A cloudburst catches you on the old road. ${c.name} pulls you under her wide bamboo hat, which fits two people only if they stand very close, and you run together for an abandoned road pavilion while she laughs the whole way.`,
      choices: [
        { label: "Keep her close under the hat", tone: "demon", d: 2, qi: 24, companionId: c.id, affection: 6, msg: "The rain stopped at some point. Neither of you mentioned it, or stepped out from under the hat." },
        { label: "Light a fire and dry her hair", tone: "right", r: 3, qi: 20, companionId: c.id, affection: 3, trust: 5, msg: "She fell asleep against your shoulder before her hair was dry, still smelling of rain." },
        { label: "Count the leaks in the roof", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 2, msg: "You reached nine before she stopped your counting with a kiss that tasted of rain. The roof leaked on you both." },
      ],
    }),
  },
  {
    id: "her_crooked_hairpin",
    build: (c) => ({
      title: "The Crooked Hairpin",
      text: `${c.name}'s hairpin has worked itself loose on the climb. She lifts her hands to fix it, then stops, and turns her back to you instead. “Well?” she says, over her shoulder. “Your hands are steadier.”`,
      choices: [
        { label: "Take the pin out entirely", tone: "demon", d: 3, qi: 22, companionId: c.id, affection: 6, msg: "Her hair tumbled over her shoulders. She did not ask for the pin back for quite some time." },
        { label: "Fix it and kiss her nape", tone: "right", r: 2, qi: 22, companionId: c.id, affection: 5, trust: 3, msg: "She shivered, laughed under her breath, and walked on with her ears burning red." },
        { label: "Fix it slowly, saying nothing", tone: "neutral", qi: 18, companionId: c.id, affection: 3, trust: 4, msg: "When you were done she leaned back against your chest, just for a moment, then walked on humming." },
      ],
    }),
  },
  {
    id: "her_after_the_skirmish",
    look: "battle",
    build: (c) => ({
      title: "After the Skirmish",
      text: `Bandits on the ridge, a short fight, and then quiet. ${c.name} is still in her battle gear, breathing hard, a bright scratch along her cheek. She wipes her blade, sheathes it, and only then turns and kisses you, hard, as if she had been saving it through every exchange. “Don't you dare get hurt,” she says against your mouth.`,
      choices: [
        { label: "Kiss her back twice as hard", tone: "demon", d: 2, qi: 30, companionId: c.id, affection: 6, msg: "The bandits’ fire burned down to embers beside you. Neither of you noticed when." },
        { label: "Tend the scratch on her cheek", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 3, trust: 5, msg: "She let you, scowling, then leaned her cheek into your palm when you were done." },
        { label: "“You fought beautifully”", tone: "neutral", qi: 28, companionId: c.id, affection: 4, trust: 3, skillXp: { skill: "might", amount: 28 }, msg: "She pretended not to care, then made you describe it again, slowly, from the first exchange." },
      ],
    }),
  },
  {
    id: "her_fireflies",
    look: "summer",
    build: (c) => ({
      title: "Fireflies",
      text: `Summer dusk, and the meadow below the ridge fills with fireflies until it looks like the stars have come down to graze. ${c.name} wades into them barefoot, arms out, and they settle on her sleeves and in her hair. She turns, lit up gold, and holds out a hand to you without a word.`,
      choices: [
        { label: "Take her hand into the light", tone: "right", r: 1, qi: 28, companionId: c.id, affection: 5, trust: 3, msg: "You stood among the fireflies until they went to sleep, and so, very nearly, did she." },
        { label: "Tuck a firefly behind her ear", tone: "demon", d: 1, qi: 26, companionId: c.id, affection: 6, msg: "It glowed there all the way home. She would not let you take it out." },
        { label: "Watch her from the meadow’s edge", tone: "neutral", qi: 24, companionId: c.id, affection: 4, trust: 3, msg: "She caught you watching and came back through the glow to ask why, lit gold to her fingertips." },
      ],
    }),
  },
  {
    id: "her_first_snow",
    look: "winter",
    build: (c) => ({
      title: "First Snow",
      text: `The first snow of the year starts while you are halfway up the ridge. ${c.name} stops, face tipped up, and catches a flake on her tongue like a child. Then she sees you looking. “There's a custom,” she says. “Whoever you're with at the first snow, you stay with all year.” She is very obviously making this up.`,
      choices: [
        { label: "“Then I’ll keep the custom”", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 4, trust: 5, msg: "She held you to it, and checked, now and then, all year long." },
        { label: "“A year isn’t nearly long enough”", tone: "demon", d: 2, qi: 28, companionId: c.id, affection: 6, msg: "She went red to the ears and walked into you twice on the way down." },
        { label: "Ask which book it’s from", tone: "neutral", qi: 24, companionId: c.id, affection: 4, trust: 2, msg: "“A very old book,” she said. “Lost. Burnt. Don’t look for it.”" },
      ],
    }),
  },
  {
    id: "her_lantern_wish",
    look: "festival",
    build: (c) => ({
      title: "A Wish on Paper",
      text: `On the festival night the villages below send sky lanterns up past the ridge, hundreds of them. ${c.name} has brought one of her own, with a wish written inside that she will not let you read. She lights it and lets it go. “If you guess it,” she says, watching it rise, “I'll tell you whether you're right.”`,
      choices: [
        { label: "“It’s about us, isn’t it?”", tone: "demon", d: 1, qi: 28, companionId: c.id, affection: 6, msg: "She would not say whether you were right. The way she looked at you said it for her." },
        { label: "Tell her to keep it secret", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 4, trust: 5, msg: "She squeezed your hand and kept her wish, and you watched it rise until it was one more star." },
        { label: "Light your own beside hers", tone: "neutral", qi: 26, companionId: c.id, affection: 5, trust: 3, msg: "The two lanterns drifted up side by side, and she declared it a very good omen." },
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
        { label: "Join her in the water", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 6, trust: 3, msg: "The steam closed over the grotto. Your Qi and hers turned in one slow circle until the light went gold." },
        { label: "Wait at the edge for her", tone: "neutral", qi: 50, companionId: c.id, affection: 5, trust: 4, msg: "She came to you through the steam, unhurried. The spring kept its secrets after that." },
        { label: "Keep watch on the trail", tone: "right", r: 3, qi: 36, companionId: c.id, trust: 6, msg: "She came out with her robe damp and her hair down, and kissed you for standing guard." },
      ],
    }),
  },
  {
    id: "her_moon_spring",
    own: "moonspring",
    boudoir: "hotspring",
    build: (c) => ({
      title: "Moonlight on the Water",
      text: `You make camp late beside a spring that steams under the full moon. ${c.name} sits at its edge in a thin bathing robe, feet in the water, and when you sit beside her she lets the robe slip from one shoulder and does not fix it. “Cultivate with me,” she says softly. “Properly, this time.”`,
      choices: [
        { label: "Draw her into the water", tone: "demon", d: 2, qi: 64, companionId: c.id, affection: 6, trust: 3, msg: "Moon, water, breath: two meridians, one current. Dawn found you both still in it." },
        { label: "Guide her Qi, palm to her back", tone: "right", r: 3, qi: 58, companionId: c.id, affection: 4, trust: 5, msg: "Her breathing matched yours, then her heartbeat. She whispered your name, and the moon slipped behind a cloud." },
        { label: "Kiss her bare shoulder", tone: "neutral", qi: 54, companionId: c.id, affection: 5, trust: 4, msg: "You let the night decide. It did, and the spring never told." },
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
        { label: "Let the silk fall closed", tone: "demon", d: 3, qi: 60, companionId: c.id, affection: 7, msg: "The silk fell. The candles burned down. Nobody on the ridge saw anything at all." },
        { label: "Ask what she wants tonight", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 4, trust: 6, msg: "She told you in a whisper. Then she showed you." },
        { label: "Pour the wine and take your time", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: "The wine went warm, forgotten on the floor. The night did not hurry, and neither did you." },
      ],
    }),
  },
  {
    id: "her_storm_shelter",
    own: "storm",
    boudoir: "redsilk",
    build: (c) => ({
      title: "Shelter from the Storm",
      text: `A storm drives you both into a hunter's lodge on the ridge, all low beams and an old red-curtained bed. ${c.name} wrings the rain from her hair by the fire, looks at the single bed, then at you, and does not pretend to be troubled. “We'll have to share the warmth,” she says. “Cultivators' custom.”`,
      choices: [
        { label: "Draw the red curtain", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 6, trust: 3, msg: "Outside, the storm raged all night. Inside, nobody heard a thing." },
        { label: "Warm her hands first", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 5, trust: 5, msg: "She laughed at that, and then she didn’t, and the fire burned low." },
        { label: "Offer to take the floor", tone: "neutral", qi: 50, companionId: c.id, affection: 6, trust: 2, msg: "The argument lasted three sentences. The floor stayed empty." },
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
        { label: "Cross the room and reclaim it", tone: "demon", d: 2, qi: 52, companionId: c.id, affection: 6, trust: 2, msg: "You did not get the robe back. You did not mind in the least." },
        { label: "“It suits you better”", tone: "right", r: 2, qi: 46, companionId: c.id, affection: 4, trust: 6, msg: "She wore it down the mountain with the sleeves rolled four times, and dared any disciple to say a word." },
        { label: "Watch the sunrise, arms around her", tone: "neutral", qi: 48, companionId: c.id, affection: 5, trust: 4, msg: "The sun came up over Cloudpeak. She said it was the first sunrise she had ever liked." },
      ],
    }),
  },
  {
    id: "her_drawn_curtain",
    night: "curtain",
    build: (c) => ({
      title: "The Drawn Curtain",
      text: `You take a room at the inn below the ridge, the last one, with a bed hung in heavy curtains. ${c.name} closes the shutters on the rain and turns down the lamp until only its bead of flame is left. Then she takes the curtain's edge in one hand and holds it open for you. “Well?” she says. “I'm not drawing it alone.”`,
      choices: [
        { label: "Step inside and draw it shut", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 6, trust: 3, msg: "The curtain fell closed. The lamp burned out on its own, unwatched." },
        { label: "Blow out the lamp first", tone: "neutral", qi: 52, companionId: c.id, affection: 5, trust: 4, msg: "In the dark she found you before you found the bed. Neither of you minded." },
        { label: "Kiss the hand on the curtain", tone: "right", r: 2, qi: 50, companionId: c.id, affection: 4, trust: 6, msg: "She laughed softly at your manners, then pulled you in by the collar." },
      ],
    }),
  },
  {
    id: "her_ridge_dawn",
    night: "dawn",
    build: (c) => ({
      title: "Dawn on the Ridge",
      text: `You sleep in the open, wrapped in one cloak, because there was only one and neither of you argued. You wake before the sun. ${c.name} is already awake, chin on your chest, watching the light climb the peaks. “Don't move,” she whispers. “If you move it's morning, and I want it to be last night a little longer.”`,
      choices: [
        { label: "Hold her and keep the night", tone: "demon", d: 2, qi: 52, companionId: c.id, affection: 6, trust: 2, msg: "Morning waited. On the ridge, for once, it had no choice." },
        { label: "Lie still and watch the light", tone: "neutral", qi: 48, companionId: c.id, affection: 5, trust: 4, msg: "The sun came up gold over the peaks, and she watched it as if it belonged to her." },
        { label: "Promise her many more nights", tone: "right", r: 2, qi: 46, companionId: c.id, affection: 4, trust: 6, msg: "She made you swear it. You did, and she sealed it with a kiss." },
      ],
    }),
  },
  {
    id: "her_moon_bath",
    night: "moonbath",
    build: (c) => ({
      title: "The Moon Bath",
      text: `Late on the ridge you find a still pool that holds the whole full moon. ${c.name} steps out of her robe without a word and wades in until the moon breaks into silver around her waist. She looks back over her shoulder. “They say the moon's light is pure yin,” she says. “Come and balance it.”`,
      choices: [
        { label: "Step into the moon after her", tone: "demon", d: 2, qi: 64, companionId: c.id, affection: 6, trust: 3, msg: "The moon broke into a thousand pieces around you both, and mended slowly by dawn." },
        { label: "Join her and guide the moonlight", tone: "right", r: 3, qi: 60, companionId: c.id, affection: 4, trust: 5, msg: "Yin and yang turned slow circles in the water until she whispered your name." },
        { label: "Wait on the bank for her", tone: "neutral", qi: 54, companionId: c.id, affection: 5, trust: 4, msg: "She came back dripping silver, and the bank turned out to be soft enough." },
      ],
    }),
  },
  {
    id: "her_waterfall_pool",
    own: "waterfall",
    boudoir: "hotspring",
    build: (c) => ({
      title: "Behind the Waterfall",
      text: `A thin waterfall falls past a ledge, and behind it is a warm pool, steaming, hidden from the trail. ${c.name} found it on a walk without you and has been waiting to show you. She is already in the water when you duck through the falls, hair loose, bare shoulders beaded with spray. “My secret,” she says. “Now it's ours.”`,
      choices: [
        { label: "Duck through and join her", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 6, trust: 3, msg: "The falls kept the world out. Whatever happened behind them, they kept too." },
        { label: "“I’ll tell no one. Ever”", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 4, trust: 6, msg: "She sealed the promise with a kiss, and then with rather more than that." },
        { label: "Sit on the ledge and wait", tone: "neutral", qi: 52, companionId: c.id, affection: 5, trust: 4, msg: "She swam over slowly, smiling, and pulled you in by the ankle." },
      ],
    }),
  },
  {
    id: "her_red_ribbon",
    own: "ribbon",
    boudoir: "redsilk",
    build: (c) => ({
      title: "The Red Ribbon",
      text: `At the ridge pavilion that night there is a length of red silk ribbon tied to your door handle, and another on the bed curtain, and another on the lamp. ${c.name} sits among the cushions in red silk of her own, the last ribbon looped loosely around her wrist. “I thought,” she says, “you might like to untie something.”`,
      choices: [
        { label: "Untie the ribbon at her wrist", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 7, msg: "It came loose easily. So, in time, did everything else." },
        { label: "Gather every ribbon first", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: "She laughed at your patience, then stopped laughing, and the lamp burned low." },
        { label: "Tie one round your own wrist", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 5, trust: 5, msg: "She kissed the knot, and wore hers long after the night was over." },
      ],
    }),
  },
  {
    id: "her_borrowed_robe",
    own: "borrowedrobe",
    boudoir: "hisrobe",
    build: (c) => ({
      title: "The Borrowed Robe",
      text: `You come back from washing at the spring to find your camp robe missing, and ${c.name} sitting by the fire in it, knees drawn up, the hem far too long, nothing else in sight. She sips her tea. “It was cold,” she says innocently. “You weren't using it.” She makes no move at all to give it back.`,
      choices: [
        { label: "Claim your robe back", tone: "demon", d: 2, qi: 54, companionId: c.id, affection: 6, trust: 2, msg: "You claimed it. She made sure it took you a very long time." },
        { label: "Share the warmth beside her", tone: "right", r: 2, qi: 50, companionId: c.id, affection: 5, trust: 5, msg: "She opened the robe wide enough for two. The fire was hardly needed." },
        { label: "“It looks better on you”", tone: "neutral", qi: 50, companionId: c.id, affection: 5, trust: 4, msg: "“I know,” she said, and let it slip from one shoulder to prove it." },
      ],
    }),
  },
];

/** The art a moment shows for her, if painted (and, for an outfit, one she is seen in). */
function momentArt(m: Moment, c: Companion): SpiritWalkEncounter["art"] {
  if (m.own && artFor("walkintimate", `${c.id}_${m.own}`)) return { category: "walkintimate", id: `${c.id}_${m.own}` };
  if (m.boudoir) return artFor("boudoir", `${c.id}_${m.boudoir}`) ? { category: "boudoir", id: `${c.id}_${m.boudoir}` } : undefined;
  if (m.night) return artFor("nights", `${c.id}_${m.night}`) ? { category: "nights", id: `${c.id}_${m.night}` } : undefined;
  if (m.look && artFor("looks", `${c.id}_${m.look}`) && openLooks(c).length > 0) return { category: "looks", id: `${c.id}_${m.look}` };
  return undefined;
}

// ---------------------------------------------------------------------------------------------------------------
// Memories: something you lived together, remembered on the road, with its painting.
// ---------------------------------------------------------------------------------------------------------------
export interface Memory {
  category: "talks" | "tale" | "milestones";
  id: string;
  /** Its title (a talk, a tale chapter, a bond scene), when known. */
  label?: string;
}

/** Everything you have lived with them that has a painting: talks heard, tale chapters done, bond scenes. */
export function walkMemories(state: GameState, c: Companion): Memory[] {
  const out: Memory[] = [];
  const titles = new Map((COMPANION_TALKS[c.id] ?? []).map((t) => [t.id, t.title]));
  for (const tid of state.companionStoryProgress?.[c.id]?.completedEpisodes ?? []) {
    if (artFor("talks", tid)) out.push({ category: "talks", id: tid, label: titles.get(tid) });
  }
  const pack = getCompanionPack(c.id);
  const steps = pack?.bondQuest?.steps ?? [];
  const chapters = Math.min(4, state.companionQuests?.[c.id] ?? 0);
  for (let n = 1; n <= chapters; n += 1) {
    if (artFor("tale", `${c.id}_${n}`)) out.push({ category: "tale", id: `${c.id}_${n}`, label: steps[n - 1]?.title });
  }
  for (const m of pack?.milestones ?? []) {
    if (c.completedMilestones?.includes(m.id) && artFor("milestones", m.id)) out.push({ category: "milestones", id: m.id, label: m.title });
  }
  return out;
}

type Words = { she: string; She: string; her: string; hers: string; him: string };
const words = (c: Companion): Words =>
  c.gender === "female" ? { she: "she", She: "She", her: "her", hers: "her", him: "her" } : { she: "he", She: "He", her: "his", hers: "his", him: "him" };

/**
 * How a memory is brought up on the road, always in their own voice; `ref` is a spoken phrase ("the first time you took
 * my side"), never a chapter's title: the painting shows which day it was (playtest, Dec 2026: “I remember ‘I. …’” read
 * like a menu).
 */
const MEMORY_FRAMES: { title: string; text: (c: Companion, w: Words, ref: string) => string }[] = [
  {
    title: "Remembered on the Road",
    text: (c, w, ref) => `The trail climbs past a cairn of grey stones, and ${c.name} stops to set one more on top. “Do you remember ${ref}?” ${w.she} asks. You do. It comes back whole: the light, the words, the way ${w.she} looked at you then. ${w.She} smiles as if ${w.she} can see it on your face.`,
  },
  {
    title: "An Old Day Returns",
    text: (c, w, ref) => `Mist fills the valley below until only the peaks show, like islands. ${c.name} watches it a long while. “It feels like ${ref},” ${w.she} says. “Not the weather. The feeling.” The memory rises between you, clear as a painting.`,
  },
  {
    title: "Word for Word",
    text: (c, w, ref) => `${c.name} is quiet for half a li, then laughs out loud at nothing. When you ask, ${w.she} shakes ${w.her} head. “I was thinking of ${ref}. Of what you said.” ${w.She} repeats it word for word, and you realise ${w.she} has kept it all this time.`,
  },
  {
    title: "Told Better Than It Happened",
    text: (c, w, ref) => `A shepherd boy on the trail asks where you two are going. ${c.name} answers with a story instead, and tells it better than it happened. The boy listens open-mouthed. When he has gone, ${c.name} glances at you. “You know which one. ${cap(ref)}. It's mine to embellish.”`,
  },
  {
    title: "A Keepsake",
    text: (c, w, ref) =>
      c.gender === "female"
        ? `At a rest stop ${c.name} opens a small book and a pressed flower slips out of it. “From ${ref},” she says, a little embarrassed, tucking it back. “I keep things. Don't look at me like that.”`
        : `At a rest stop ${c.name} runs a thumb along a small notch cut into his scabbard. “That one's for ${ref},” he says. “I mark the days worth keeping. There aren't many.”`,
  },
  {
    title: "The Same Pine",
    text: (c, w, ref) => `An old pine leans over the trail, half its roots in the air. ${c.name} pats its bark as you pass. “I sat under a tree like this after ${ref},” ${w.she} says, “and decided you were worth the trouble.” ${w.She} walks on before you can answer.`,
  },
];

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** Spoken phrases for a memory, by kind; a tale's by its chapter (they run in order: the start, the turn, the worst, the end). */
const TALE_REFS = ["the night all my trouble began", "the first time you took my side", "the hour it nearly all went wrong", "the day it was finally over"];
const MILESTONE_REFS = ["the day everything changed between us", "the day I stopped pretending", "that day, just the two of us"];
const TALK_REFS = ["the night we talked till the lamp went out", "that evening we sat up talking", "the first time you really listened", "that long talk of ours"];
const LIFE_REFS = ["that plain, ordinary day of ours", "that lazy morning at the Abode", "that quiet afternoon with nothing in it"];

const hashOf = (t: string) => [...t].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

/** The phrase they use for it: the same memory is always called the same thing. */
export function memoryRef(m: Memory): string {
  if (m.category === "tale") {
    const n = Number(m.id.split("_").pop());
    return TALE_REFS[Math.min(TALE_REFS.length, Math.max(1, Number.isFinite(n) ? n : 1)) - 1];
  }
  const pool = m.category === "milestones" ? MILESTONE_REFS : m.id.includes("_life") ? LIFE_REFS : TALK_REFS;
  return pool[hashOf(m.id) % pool.length];
}

/** A memory came up a moment ago (one per stretch of road; a walk is not a slideshow of old days). */
const MEMORY_GAP = 8;
export const memoryLately = (recent: string[] | undefined) => (recent ?? []).slice(-MEMORY_GAP).some((k) => k.startsWith("walkart:"));

const MEMORY_CHOICES = (c: Companion, w: Words): SpiritWalkChoice[][] => [
  [
    { label: `Tell ${w.him} what you remember most`, tone: "right", r: 1, qi: 22, companionId: c.id, trust: 4, msg: `You told ${w.him} the part you had kept, and ${w.she} listened as if hearing it for the first time.` },
    { label: "“The best part is still to come”", tone: "demon", d: 1, qi: 24, companionId: c.id, affection: 5, msg: `${w.She} laughed and walked closer for the rest of the climb, as if to make sure of it.` },
    { label: "Walk on in easy silence", tone: "neutral", qi: 20, companionId: c.id, affection: 2, trust: 2, msg: "Neither of you spoke for half a li, and neither of you needed to." },
  ],
  [
    { label: `Thank ${w.him} for that day`, tone: "right", r: 2, qi: 20, companionId: c.id, trust: 5, msg: `${w.She} waved the thanks away, but ${w.she} was still smiling a li later.` },
    { label: "“That’s not how it went”", tone: "demon", d: 1, qi: 22, companionId: c.id, affection: 4, trust: 1, msg: "The argument over who said what lasted to the next ridge, and was the best part of the walk." },
    { label: `Ask what it meant to ${w.him}`, tone: "neutral", qi: 22, companionId: c.id, affection: 2, trust: 3, msg: `${w.She} took the question seriously, and answered with more than you had hoped for.` },
  ],
];

/** A memory moment: one not yet shown on the Walk first. */
function memoryMoment(state: GameState, c: Companion, list: Memory[]): Built | null {
  const seen = new Set(state.walkSeen ?? []);
  const key = (m: Memory) => `walkart:${m.category}/${m.id}`;
  const fresh = list.filter((m) => !seen.has(key(m)));
  const m = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : pickFresh(list, key, state.recentEventIds, Math.min(8, list.length - 1));
  if (!m) return null;
  const w = words(c);
  const ref = memoryRef(m);
  const frame = MEMORY_FRAMES[Math.floor(Math.random() * MEMORY_FRAMES.length)];
  const sets = MEMORY_CHOICES(c, w);
  return {
    kind: "companion",
    title: frame.title,
    subtitle: `${c.name} · Remembering`,
    speakerId: c.id,
    text: frame.text(c, w, ref),
    choices: sets[Math.floor(Math.random() * sets.length)],
    withId: c.id,
    art: { category: m.category, id: m.id, wide: m.category !== "talks" || undefined },
    moment: "memory",
    templateKey: key(m),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Tidbits: their own stories (data/walkTidbits), the untold ones first.
// ---------------------------------------------------------------------------------------------------------------
export const walkTidbitsFor = (c: Companion): WalkTidbit[] => (WALK_TIDBITS[c.id] ?? []).filter((t) => (c.affection ?? 0) >= t.minAffection);

function tidbitMoment(c: Companion, t: WalkTidbit): Built {
  // Its own painting if there is one, else the outfit it is told in, once they have been seen in it.
  const art = artFor("walkstories", t.id)
    ? { category: "walkstories", id: t.id, wide: true }
    : t.look && artFor("looks", `${c.id}_${t.look}`) && openLooks(c).length > 0
      ? { category: "looks", id: `${c.id}_${t.look}` }
      : undefined;
  return {
    kind: "companion",
    title: t.title,
    subtitle: `${c.name} · ${c.gender === "female" ? "Her" : "His"} story`,
    speakerId: c.id,
    text: t.text,
    choices: t.choices.map((ch) => ({ ...ch, companionId: c.id })),
    withId: c.id,
    art,
    moment: "story",
    templateKey: `walktid:${t.id}`,
  };
}

/** Her private picture shown longest ago on the Walk (never shown first), then a scene for it not seen lately. */
function intimateTurn(state: GameState, c: Companion): Moment | undefined {
  const seen = state.walkSeen ?? [];
  const keyOf = (m: Moment) => {
    const a = momentArt(m, c);
    return a ? `walkart:${a.category}/${a.id}` : `walkwith:${m.id}`;
  };
  const order = (m: Moment) => seen.indexOf(keyOf(m));
  const next = Math.min(...INTIMATE.map(order));
  const turn = INTIMATE.filter((m) => order(m) === next);
  return pickFresh(turn, (x) => `walkwith:${x.id}`, state.recentEventIds, Math.max(0, turn.length - 1));
}

/**
 * A moment with the companion beside you, by how far you have come; null if they have none to give.
 * `roll` picks the tier (intimate, romance, everyday); `kindRoll` whether it is a story of theirs or a memory instead.
 */
export function generateWalkMoment(state: GameState, c: Companion, roll = Math.random(), kindRoll = Math.random(), opts: { noMemory?: boolean } = {}): Built | null {
  const female = c.gender === "female";
  const T = WALK_MOMENT_TUNING;
  const seen = new Set(state.walkSeen ?? []);
  // The deepest tier she has reached sometimes.
  const intimate = female && walkIntimate(c) && roll < T.intimate;
  if (!intimate) {
    const tidbits = walkTidbitsFor(c);
    const untold = tidbits.filter((t) => !seen.has(`walktid:${t.id}`));
    if (untold.length && kindRoll < T.tidbit) return tidbitMoment(c, untold[Math.floor(Math.random() * untold.length)]);
    if (!untold.length && tidbits.length && kindRoll < T.tidbitRetold) {
      const t = pickFresh(tidbits, (x) => `walktid:${x.id}`, state.recentEventIds, Math.min(4, tidbits.length - 1));
      if (t) return tidbitMoment(c, t);
    }
    if (kindRoll >= 1 - T.memory && !opts.noMemory && !memoryLately(state.recentEventIds)) {
      const memories = walkMemories(state, c);
      const m = memories.length ? memoryMoment(state, c, memories) : null;
      if (m) return m;
    }
  }
  let pool: Moment[];
  let tier: "everyday" | "romance" | "intimate";
  if (intimate) {
    pool = INTIMATE;
    tier = "intimate";
  } else if (female && walkKissed(c) && roll < T.intimate + (1 - T.intimate) * T.romance) {
    pool = ROMANCE;
    tier = "romance";
  } else {
    pool = female ? HER_EVERYDAY : HIM_EVERYDAY;
    tier = "everyday";
  }
  const m = intimate ? intimateTurn(state, c) : pickFresh(pool, (x) => `walkwith:${x.id}`, state.recentEventIds, Math.min(4, pool.length - 1));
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
    moment: tier,
    templateKey: `walkwith:${m.id}`,
    // Her private pictures take turns: the one shown longest ago (or never) comes next.
    seenKey: intimate && art ? `walkart:${art.category}/${art.id}` : undefined,
  };
}

/** Every moment id (tests: each tier has moments, every choice is well formed). */
export const WALK_MOMENTS = { herEveryday: HER_EVERYDAY, himEveryday: HIM_EVERYDAY, romance: ROMANCE, intimate: INTIMATE };
export const WALK_MEMORY_FRAMES = MEMORY_FRAMES;
