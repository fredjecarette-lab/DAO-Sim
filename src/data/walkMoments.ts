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
import type { Companion, GameState, SpiritWalkChoice, SpiritWalkEncounter, WalkMood, WalkPath } from "../types/game";
import { artFor } from "./artRegistry";
import { lingerieUnlocked, openLooks } from "./companionIllustrations";
import { COMPANION_TALKS, getCompanionPack } from "./companions";
import { WALK_TIDBITS } from "./walkTidbits";
import type { WalkTidbit } from "./walkTidbits/types";
import { bondRung } from "../game/bondLadder";
import { pickFresh, pickLeastSeen } from "../game/freshPick";
import { pastRevealed } from "../game/reveal";
import { currentSeason, type Season } from "../game/seasons";
import { getShadow, shadowKind } from "../game/shadow";
import { unwrittenProgress } from "../game/unwritten";
import { ZONES } from "./martial/zones";
import { MENDING, revealCoda, walkKinds, walkSpouse, weaveAside, type WalkKind } from "./walkVoices";
import { LIFE_REFS, MILESTONE_REFS, TALE_REFS_FALLBACK, TALE_WALK_REFS, TALK_REFS, type RefMood } from "./walkRefs";

type Built = Omit<SpiritWalkEncounter, "id">;
/** What a scene may read beyond the companion (optional: tests and old callers pass the companion alone). */
export interface WalkCtx {
  /** After the reveal (ch9_b6): they know who he was. */
  revealed?: boolean;
  /** Married to him: “wife” or “consort”. */
  spouse?: "wife" | "consort" | null;
  /** On a journey: the road you are on. */
  road?: string;
}
export interface Moment {
  id: string;
  /** A painted outfit of hers that suits the scene (looks/<id>_<outfit>; of several, the first she is seen in yet), or a boudoir portrait. */
  look?: string | readonly string[];
  boudoir?: "hotspring" | "redsilk" | "hisrobe";
  /** Or one of her night paintings with you (nights/<id>_<theme>). */
  night?: "curtain" | "dawn" | "moonbath";
  /** Its own painting (walkintimate/<id>_<slot>, companionWardrobe WALK_INTIMATE_THEMES), before the shared one. */
  own?: "moonspring" | "waterfall" | "storm" | "ribbon" | "borrowedrobe";
  /** Not for these sorts of people (data/walkVoices.ts walkKinds): no blind oracle watches dice. */
  not?: WalkKind[];
  /** Only in these seasons of the real year (game/seasons.ts). */
  season?: Season[];
  /** Set on the home ridge above Cloudpeak: not on a journey's road. */
  ridge?: true;
  build: (c: Companion, x?: WalkCtx) => { title: string; text: string; choices: SpiritWalkChoice[] };
}

/** Kissed: crowned, her second bond scene, or a kiss shared (as the romance stages count it). */
export const walkKissed = (c: Companion) => Boolean(c.formalRank) || bondRung(c) >= 2 || (c.kissCount ?? 0) > 0;
/** After her first night (her boudoir portraits are hers to show from then: companionIllustrations.ts). */
export const walkIntimate = (c: Companion) => c.gender === "female" && lingerieUnlocked(c);

/** How often a moment of each tier comes, among the moments with her. */
export const WALK_MOMENT_TUNING = {
  /** Share of ridge encounters that are moments with the one walking beside you. */
  withShare: 0.5,
  /** The same with a mood chosen (GameState.walkMood), while scenes of that kind are still unseen. */
  moodShare: 0.8,
  /** Of those, an intimate one once she has shared a night with you. */
  intimate: 0.25,
  /** Of the rest, a romantic one once you have kissed. */
  romance: 0.45,
  /** Of the moments that are not intimate: one of their own stories, while some are still untold … */
  tidbit: 0.35,
  /** … and once all are told, now and then one again. */
  tidbitRetold: 0.15,
  /** A memory of something lived together, with its painting, when there is one to remember. */
  memory: 0.35,
};

/** Moment keys the Walk notes as seen (GameState.walkSeen), so untold stories and unshown paintings come first. */
export const isWalkSeenKey = (key: string) =>
  key.startsWith("walktid:") || key.startsWith("walkart:") || key.startsWith("walkhook:") || key.startsWith("walk:") || key.startsWith("walkwith:");
/** A moment with this companion, in the Walk's long record (each has its turn before any comes round again). */
const withKey = (c: Companion, id: string) => `walkwith:${c.id}:${id}`;

// ---------------------------------------------------------------------------------------------------------------
// Everyday, a sister of the sect
// ---------------------------------------------------------------------------------------------------------------
const HER_EVERYDAY: Moment[] = [
  {
    id: "her_stepping_stones",
    not: ["ancient", "royal"],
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
    not: ["shy"],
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
    build: (c, x) =>
      x?.revealed
        ? {
            title: "Before the Mountain",
            text: `${c.name} walks quietly beside you, then asks, carefully, as one touches a healed wound to see if it still hurts: “What was it like? Before. The first mountain, the first sect, the disciples you raised.” She knows now. Everyone does. “Not the Chronicle’s version. Not the Tribunal’s. Yours. I want to know the man who built it before they burned it.”`,
            choices: [
              { label: "Tell her the truth, all of it", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 7, msg: "Ten thousand years, the long way round. She did not let go of your hand once, and at the worst of it she held on harder." },
              { label: "Tell her only the good years", tone: "neutral", qi: 20, companionId: c.id, affection: 4, trust: 3, msg: "The first hall, the first spring, the first disciple who made you laugh. She listened as if each one were a gift, and knew what you had left out." },
              { label: "“I like this one better”", tone: "demon", d: 2, qi: 20, companionId: c.id, affection: 5, awe: 3, msg: "“This life?” she asked. You looked at her. She understood, and went pink, and did not ask again that day." },
            ],
          }
        : {
            title: "Before the Mountain",
            text: `${c.name} walks quietly for a while, then asks what your life was before the sect, before the mountain, before any of it. Not the version the disciples tell. Yours.`,
            choices: [
              { label: "Tell her what you can", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 6, msg: "A mountain that burned. Not whose. Not when. She heard the shape of what you did not say, and walked closer, until her sleeve brushed yours with every step." },
              { label: "Spin her a prettier story", tone: "demon", d: 3, qi: 20, companionId: c.id, affection: 3, awe: 3, msg: "“Liar,” she said fondly, poking you in the ribs, and made you promise her the true one another day." },
              { label: "Ask for hers first", tone: "neutral", qi: 16, companionId: c.id, affection: 3, trust: 3, msg: "She told you haltingly, stopping twice to look out at the peaks, and you kept every word of it." },
            ],
          },
  },
  {
    id: "her_kite_string",
    not: ["ancient"],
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
  {
    id: "her_wrong_fork",
    build: (c) => ({
      title: "The Wrong Fork",
      text: `Where the path splits round a lightning-struck cedar, ${c.name} takes the left fork with total confidence. An hour later it ends at a cliff, a goat and a view of four provinces. She looks at the goat. The goat looks at her. “I meant to bring you here,” she says, with enormous dignity. “Obviously.” Then, quieter, looking out: “It’s strange. I’ve never been lost with anyone before. It’s nicer than being lost alone.”`,
      choices: [
        { label: "“Then get us lost more often”", tone: "demon", d: 1, qi: 20, companionId: c.id, affection: 5, msg: `${c.name} made a great show of studying the map on the way back, and took every wrong turning she could find.` },
        { label: "Admire the view she found", tone: "right", r: 2, qi: 22, companionId: c.id, trust: 4, msg: "You sat on the cliff and named the provinces. She claimed the view as her discovery, and you let her." },
        { label: "Ask the goat for directions", tone: "neutral", qi: 18, companionId: c.id, affection: 3, trust: 2, msg: "The goat led you home. She has never forgiven it, or you, and laughs every time she sees a goat." },
      ],
    }),
  },
  {
    id: "her_stray_dog",
    build: (c) => ({
      title: "A Dog Who Chose You",
      text: `A thin yellow dog falls in behind you at the last village and will not be sent home. It ignores ${c.name}’s scolding, and the stones she pretends to throw, and trots at your heel with its ears up as if it has been hired. “Dogs know,” she says at last, watching it. “Who’s safe. Who keeps what follows them.” She glances at you sidelong. “The whole world’s afraid of you, and the first stray on the road knew better in an afternoon.”`,
      choices: [
        { label: "Share your rations with it", tone: "right", r: 3, qi: 18, companionId: c.id, trust: 5, msg: "It ate from your hand and slept across your feet at the next rest. She said nothing, and looked at you a great deal." },
        { label: "“It has good taste. Like you”", tone: "demon", d: 1, qi: 20, companionId: c.id, affection: 5, msg: "She threw a real stone this time, at your shoulder, and laughed, and walked closer the rest of the way." },
        { label: "Find it a home at the next farm", tone: "neutral", qi: 18, stones: 15, companionId: c.id, affection: 3, trust: 3, msg: "A farmer’s widow took it in, and pressed coin on you for the company. The dog howled once when you left. So, nearly, did she." },
      ],
    }),
  },
  {
    id: "her_old_woman_basket",
    build: (c) => ({
      title: "The Old Woman’s Basket",
      text: `An old woman is labouring up the path under a basket of turnips bigger than she is. You take it from her before she can protest. She squints at your robes, then at your face, and her mouth falls open. “You’re him,” she whispers. “From the mountain. The one they tell about.” She clutches ${c.name}’s sleeve. “Child, the sects say he eats hearts.” ${c.name} looks at you, carrying turnips, and bites her lip so hard to keep from laughing that her eyes water. “Only on feast days, grandmother,” she says.`,
      choices: [
        { label: "Carry it all the way to her door", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 5, msg: `The old woman told the whole village before you were out of sight. ${c.name} said you would never be feared properly again, and looked delighted about it.` },
        { label: "“Only very tender hearts”", tone: "demon", d: 2, qi: 20, companionId: c.id, affection: 5, awe: 2, msg: `The old woman shrieked and laughed and slapped your arm. ${c.name} had to sit down by the path until she could breathe.` },
        { label: "Let her bless you for your trouble", tone: "neutral", qi: 24, herbs: { grass: 2 }, companionId: c.id, affection: 3, trust: 3, msg: "She blessed you, and the basket, and your children not yet born. She gave you spirit grass from her garden. She would not hear of anything else." },
      ],
    }),
  },
  {
    id: "her_race_cairn",
    build: (c) => ({
      title: "To the Next Cairn",
      text: `“The next cairn,” ${c.name} says, out of nowhere, already tucking up her skirts. “Loser carries the water for the rest of the day. No Qi.” She is gone before you can answer, and she is fast, and she cheats outrageously, cutting a switchback through the scree. You let her keep the lead until the last few strides. Then you don’t. She arrives a breath behind you, flushed and furious and laughing. “You were holding back,” she accuses. “The whole time. That’s worse than winning.”`,
      choices: [
        { label: "Carry the water anyway", tone: "right", r: 2, qi: 20, companionId: c.id, trust: 4, msg: "She protested that it was charity, and then let you, and walked beside you swinging her empty hands like a queen." },
        { label: "“I wanted to watch you run”", tone: "demon", d: 2, qi: 20, companionId: c.id, affection: 6, msg: `${c.name} went scarlet to the collar and demanded a rematch, at once, and lost that one too, more slowly.` },
        { label: "Demand a rematch, with Qi", tone: "neutral", qi: 26, skillXp: { skill: "might", amount: 26 }, companionId: c.id, affection: 3, trust: 2, msg: "The second race went over two ridges and scared a crane into the sky. She won it, fairly, and has not stopped mentioning it." },
      ],
    }),
  },
  {
    id: "her_old_script",
    build: (c, x) => ({
      title: "Letters Older Than the Sects",
      text: x?.revealed
        ? `A boundary stone by the path is cut with characters no sect has used in ten thousand years. You read it aloud without thinking: a farmer’s field, a dispute, a judge’s fine of three geese. ${c.name} watches you. She knows now what you are, and still it takes her breath. “You read it like a shopping list,” she says softly. “Was it new, when you learned it?” She lays her hand on the stone. “Tell me what the world was like. The plain bits. I want the geese.”`
        : `A boundary stone by the path is cut with characters no one reads any more; scholars argue over them in three academies. You read it aloud without thinking: a farmer’s field, a dispute, a judge’s fine of three geese. ${c.name} stops dead. “How do you read that?” You shrug. “Older than I look.” She does not laugh. She looks at you as if the ground had shifted under the path, and files it away, the way she files away everything about you that does not quite add up.`,
      choices: x?.revealed
        ? [
            { label: "Tell her about the geese", tone: "right", r: 3, qi: 22, companionId: c.id, trust: 6, msg: "The geese, the judge, the farmer’s wife who was the real power in the valley. She laughed until she cried, and then just held your hand." },
            { label: "“It was quieter. It was lonelier”", tone: "neutral", qi: 22, companionId: c.id, affection: 4, trust: 4, msg: "She did not answer. She only walked closer, as if she could make up for ten thousand years from one side." },
            { label: "Read her the next stone too", tone: "demon", d: 1, qi: 24, skillXp: { skill: "scribing", amount: 30 }, companionId: c.id, affection: 4, msg: "The next stone was a love poem, rather rude. She made you read it twice." },
          ]
        : [
            { label: "“A teacher who liked old stones”", tone: "neutral", qi: 22, skillXp: { skill: "scribing", amount: 30 }, companionId: c.id, affection: 3, trust: 2, msg: "She nodded as if she believed it, and did not, and liked you better for the kindness of the lie." },
            { label: "Translate the whole stone for her", tone: "right", r: 2, qi: 22, companionId: c.id, trust: 5, msg: "The geese, the judge, the farmer’s wife. She laughed, and kept glancing at you all the way down, as if counting something." },
            { label: "Change the subject, smiling", tone: "demon", d: 2, qi: 20, companionId: c.id, affection: 4, awe: 3, msg: "“Mysterious,” she said, half annoyed, half something else entirely. “You know that only makes it worse.”" },
          ],
    }),
  },
  {
    id: "her_children_ford",
    build: (c) => ({
      title: "Children at the Ford",
      text: `Village children are playing at the ford, and they go silent as you come down the bank. Then the boldest, a girl of seven with a stick for a sword, plants herself in the water. “Are you the Fated Villain?” she demands. “My uncle says you’re the Fated Villain and you ate a mountain.” Behind her, the others are ready to run. ${c.name} folds her arms and waits, very interested in what you will say.`,
      choices: [
        { label: "Kneel and let her win a duel", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 6, msg: `You fell in the ford with tremendous drama. The children shrieked. ${c.name} said, on the way home, that she had never seen anything so dangerous to her heart.` },
        { label: "“Only a small mountain”", tone: "demon", d: 2, qi: 22, companionId: c.id, affection: 5, awe: 2, msg: `The children fled screaming with joy, then crept back for more. ${c.name} laughed so hard she slipped on a stone, and you caught her.` },
        { label: "Teach her a real guard", tone: "neutral", qi: 20, skillXp: { skill: "might", amount: 24 }, companionId: c.id, affection: 3, trust: 3, msg: `The girl held it perfectly. “She’ll come to the sect one day,” ${c.name} said. “And she’ll tell everyone the villain taught her.”` },
      ],
    }),
  },
  {
    id: "her_last_rice_ball",
    build: (c) => ({
      title: "The Last Rice Ball",
      text: `There is one rice ball left in the bundle, and the next inn is a day away. ${c.name} holds it up between you like evidence. “Before you say anything noble,” she says, “I know you don’t need to eat. I know you’d give it to me. I’m telling you now: if you do, I’ll throw it in the river.” She breaks it, not quite in half, and gives you the bigger piece without looking. “There. Now neither of us is noble. Eat.”`,
      choices: [
        { label: "Eat it, slowly, to please her", tone: "right", r: 2, qi: 20, companionId: c.id, trust: 5, msg: "She watched you finish every grain, satisfied, as if she had won something far larger than a rice ball." },
        { label: "Swap the halves when she blinks", tone: "demon", d: 1, qi: 20, companionId: c.id, affection: 5, msg: "She caught you, of course. The argument lasted half a li and ended with you both eating out of each other’s hands." },
        { label: "Catch a fish to settle it", tone: "neutral", qi: 18, skillXp: { skill: "cooking", amount: 26 }, companionId: c.id, affection: 3, trust: 3, msg: "The fish was small and the fire smoky and she declared it the best meal of the year." },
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
    not: ["blind", "scholar"],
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
        { label: "“And a cup for their killers’ graves”", tone: "demon", d: 4, qi: 22, companionId: c.id, awe: 4, msg: `${c.name} set the cup down, then lifted it again. “To them, then. May they see us coming.”` },
        { label: "Drink and say nothing", tone: "neutral", qi: 28, companionId: c.id, affection: 4, msg: "The jar emptied cup by cup above the drop. It was a good silence, the kind brothers keep." },
      ],
    }),
  },
  {
    id: "him_boar_tracks",
    not: ["blind"],
    build: (c) => ({
      title: "Tracking a Spirit Boar",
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
      text: walkKinds(c).has("blind")
        ? `Porters resting at the pass have a dice game going on an upturned drum. ${c.name} listens to two throws, head tilted, then sits down without being asked and puts a copper on the skin. “Listen,” he murmurs to you. “The big one's loaded the bone. It lands a half-beat heavy. I've heard that trick in four provinces.”`
        : `Porters resting at the pass have a dice game going on an upturned drum. ${c.name} watches two throws, then sits down without being asked and puts a copper on the skin. “Watch,” he murmurs to you. “The big one's loaded the bone. I've seen that trick in four provinces.”`,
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
      text: `${c.name}'s pack strap snaps on the climb, and he swears at it with real feeling. He sits on a rock to mend it, needle and waxed thread from his sleeve, and his hands are surprisingly neat. ${MENDING[c.id] ?? "“My father mended harness,” he says, not looking up. “He'd be ashamed of this knot.”"}`,
      choices: [
        { label: "Hold the scabbard steady for him", tone: "right", r: 2, qi: 18, companionId: c.id, trust: 5, msg: "He tied off the knot, tested it twice, and declared it the best he had ever made." },
        { label: "Hand him a better strap of yours", tone: "demon", d: 1, qi: 18, companionId: c.id, affection: 4, msg: "He refused twice, took it on the third offer, and has worn it like a medal ever since." },
        { label: "Ask him to teach you the knot", tone: "neutral", qi: 16, companionId: c.id, affection: 2, trust: 3, skillXp: { skill: "tempering", amount: 24 }, msg: "Your knot came out lumpier than his. He looked deeply satisfied about that." },
      ],
    }),
  },
  {
    id: "him_arm_wrestle",
    build: (c) => ({
      title: "On the Waystation Table",
      text: `The waystation’s common room has a table scarred by a hundred arm-wrestling bouts, and a carter the size of a door who has won all of them. He looks at ${c.name}, then at you, and laughs. ${c.name} sits down across from him without a word, rolls up a sleeve and plants an elbow. Then he glances back at you. “If I lose,” he says, “you’re next, and you’re not allowed to hold back. I want to see his face.”`,
      choices: [
        { label: "Cheer him on like a brother", tone: "right", r: 2, qi: 20, companionId: c.id, trust: 5, msg: `${c.name} won by a hair and roared like a boy. The carter bought the wine. You were all three friends by the second jar.` },
        { label: "Beat the carter with one finger", tone: "demon", d: 3, qi: 22, stones: 25, companionId: c.id, awe: 5, msg: `The table split in two. The room went silent, then erupted. ${c.name} has told the story in every tavern since, louder each time.` },
        { label: "Take the losing side’s bets", tone: "neutral", qi: 18, stones: 30, companionId: c.id, affection: 4, msg: `${c.name} lost on purpose, split the winnings with you outside, and laughed about the carter’s face all the way up the next ridge.` },
      ],
    }),
  },
  {
    id: "him_night_watch",
    build: (c) => ({
      title: "Night Watch",
      text: `You camp in the open, and ${c.name} takes the first watch without asking, sitting with his back to yours so that between you nothing can come unseen. Near midnight he speaks without turning round. “Do you know why I stay? It isn’t the mountain. It isn’t the pay.” A log shifts in the fire. “Everyone I followed before wanted something from me. You’re the first who ever asked what I wanted.” He is quiet a moment. “Don’t answer. Just sleep. I’ve got the dark.”`,
      choices: [
        { label: "Sleep, trusting him with it", tone: "right", r: 3, qi: 24, companionId: c.id, trust: 7, msg: `You slept. In the morning ${c.name} said it was the quietest watch he had ever kept, and he sounded proud of it.` },
        { label: "Stay up and share the watch", tone: "neutral", qi: 22, companionId: c.id, affection: 4, trust: 3, msg: "Back to back until dawn, saying almost nothing. It was the best night’s rest neither of you had." },
        { label: "“Then want something bigger”", tone: "demon", d: 2, qi: 22, companionId: c.id, awe: 4, affection: 2, msg: `He laughed into the dark. “Careful. I might.” By dawn he had told you what, and it was very big indeed.` },
      ],
    }),
  },
  {
    id: "him_runaway_junior",
    ridge: true,
    build: (c) => ({
      title: "The Runaway",
      text: `Huddled under a pine at the bend is an outer disciple of Cloudpeak, a boy of fourteen with a bundle and a black eye. He leaps up when he sees you and goes white. ${c.name} has him by the collar before he can bolt. “Running,” he says flatly. “From the Sect Master’s own mountain.” The boy is shaking. “They said I’d never be anything,” he blurts. “The senior brothers. They said I should go home to the farm.” ${c.name} looks at you, waiting for the verdict.`,
      choices: [
        { label: "Ask who gave him the black eye", tone: "demon", d: 3, qi: 20, companionId: c.id, awe: 4, msg: `You learned three names. By evening the three senior brothers were scrubbing the outer courtyard, and the boy was back in the ranks, walking taller. ${c.name} grinned all week.` },
        { label: "Take him home to the mountain", tone: "right", r: 4, qi: 20, companionId: c.id, trust: 6, msg: `You walked the boy back yourself. ${c.name} said nothing, but at the gate he clapped the boy’s shoulder, and the boy looked at you both like you were heaven.` },
        { label: "Let him choose, and mean it", tone: "neutral", qi: 22, companionId: c.id, affection: 3, trust: 3, msg: `He chose the mountain. “You could have ordered him,” ${c.name} said after. “That’s why he’ll stay.”` },
      ],
    }),
  },
  {
    id: "him_oath_tree",
    build: (c) => ({
      title: "The Oath Tree",
      text: `An old camphor by the road is hung with faded cords, hundreds of them, each tied by two hands: sworn brothers stop here to bind their oath, the carters say. ${c.name} reads a few of the names knotted into the cords, then pulls a length of red cord from his pack. He holds it out, not quite looking at you, gruff with embarrassment. “Don’t make anything of it,” he says. “It’s only a tree. Everyone does it.”`,
      choices: [
        { label: "Tie it with him, and swear", tone: "right", r: 3, qi: 24, companionId: c.id, trust: 6, affection: 2, msg: `Your knot, his knot, two names. ${c.name} cleared his throat several times on the way down and could not stop grinning.` },
        { label: "“It isn’t only a tree”", tone: "demon", d: 1, qi: 22, companionId: c.id, affection: 4, awe: 2, msg: `He went red to the ears, swore at you warmly, and tied the knot three times over to be sure.` },
        { label: "Read him the oldest names", tone: "neutral", qi: 22, skillXp: { skill: "rites", amount: 26 }, companionId: c.id, affection: 3, trust: 3, msg: "Some of the brothers on that tree founded sects. Some died the same day. He listened to every story, and tied your cord at the top." },
      ],
    }),
  },
  {
    id: "him_fishing",
    not: ["blind"],
    build: (c) => ({
      title: "Fishing the Stream",
      text: `${c.name} cuts two rods from a willow at a slow bend in the stream and hands you one as if you had agreed to this. “Sect Masters don’t fish,” he says, settling on the bank. “Which is why nobody will look for you here.” For an hour there is nothing but the water and the willows. Then, idly, watching his line: “You know what they say about you down in the valleys? That you never rest.” He snorts. “If they could see you now. Terrible fisherman.”`,
      choices: [
        { label: "Out-fish him, out of pride", tone: "demon", d: 1, qi: 20, skillXp: { skill: "cooking", amount: 24 }, companionId: c.id, awe: 3, affection: 2, msg: `Seven fish to his two. ${c.name} accused you of using Qi, which you had, and cooked them anyway, complaining happily.` },
        { label: "Fall asleep on the bank", tone: "neutral", qi: 28, companionId: c.id, affection: 4, trust: 3, msg: "You woke at dusk to a fire, three grilled fish and a brother who swore he had not been watching over you." },
        { label: "Ask what he’d be, without the sect", tone: "right", r: 2, qi: 22, companionId: c.id, trust: 6, msg: "He answered honestly, which surprised him more than you. Then he said: “Doesn’t matter. I’d come and find you anyway.”" },
      ],
    }),
  },
  {
    id: "him_wanted_notice",
    build: (c) => ({
      title: "Your Face on the Wall",
      text: `At the crossroads shrine the righteous sects have pasted a notice: a crude portrait, a list of crimes in red, and a price for the head of the Fated Villain of Cloudpeak. ${c.name} studies the portrait, then you, then the portrait. “The nose is wrong,” he says. “And the price is an insult. I’ve seen more for a horse thief.” He peels it off the wall, folds it carefully, and tucks it into his robe. “I’m keeping this. When they double it, I’ll frame them side by side.”`,
      choices: [
        { label: "Sign the portrait for him", tone: "demon", d: 3, qi: 22, companionId: c.id, awe: 5, msg: `You signed it with a flourish. ${c.name} laughed so hard he had to lean on the shrine. He has it pinned above his bed now.` },
        { label: "Leave a better likeness behind", tone: "neutral", qi: 20, skillXp: { skill: "scribing", amount: 24 }, companionId: c.id, affection: 4, msg: "Your self-portrait went up beside the shrine. It was very flattering. The next notice, a month later, copied it." },
        { label: "“Let them come. I’ll be kind”", tone: "right", r: 2, qi: 22, companionId: c.id, trust: 5, awe: 2, msg: `${c.name} shook his head, grinning. “That’s the part they’ll never put on a notice.”` },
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
    season: ["winter"],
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
    season: ["summer"],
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
    look: "spring",
    build: (c) => ({
      title: "The Crooked Hairpin",
      text: `${c.name}'s hairpin has worked itself loose on the climb. She lifts her hands to fix it, then stops, and turns her back to you instead. “Well?” she says, over her shoulder. “Your hands are steadier.”`,
      choices: [
        { label: "Take the pin out entirely", tone: "demon", d: 3, qi: 22, companionId: c.id, affection: 6, msg: "Her hair tumbled over her shoulders. She did not ask for the pin back for quite some time." },
        { label: "Fix it and kiss her nape", tone: "right", r: 2, qi: 22, companionId: c.id, affection: 5, trust: 3, msg: "She shivered, laughed under her breath, and walked on with her ears burning red." },
        { label: "Fix it slowly, saying nothing", tone: "neutral", qi: 18, companionId: c.id, affection: 3, trust: 4, msg: "When you were done she leaned back against your chest for the space of three breaths, then walked on humming." },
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
    season: ["summer"],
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
    season: ["winter", "autumn"],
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
  {
    id: "her_jealous_mile",
    look: "summer2",
    build: (c) => ({
      title: "The Jealous Mile",
      text: `The innkeeper’s daughter at the ford brings your tea herself, and lingers, and laughs at something you did not say, and touches your sleeve to ask if the Sect Master would care for anything else. ${c.name} watches this with a pleasant smile that does not reach her eyes. For a li after, she says nothing. Then, without breaking stride, she takes your arm, firmly, the way one takes back a thing left on a market stall. “She was very pretty,” she says to the road. “I want you to know that I noticed, and that I minded, and that I am not sorry for minding.”`,
      choices: [
        { label: "“I didn’t notice anyone but you”", tone: "demon", d: 2, qi: 26, companionId: c.id, affection: 7, msg: "“Liar,” she said, delighted, and kissed you at the next bend to make sure of it." },
        { label: "Let her keep your arm, and say nothing", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 3, msg: "She kept it all the way home, through two villages, and lifted her chin at every girl who looked." },
        { label: "“Mind all you like. I’m yours”", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 5, trust: 5, msg: "She stopped dead in the road and looked at you, and then laughed, and then could not stop smiling for a li." },
      ],
    }),
  },
  {
    id: "her_teahouse",
    look: "autumn",
    build: (c, x) => ({
      title: "The Teahouse Keeper",
      text: x?.spouse
        ? `The teahouse keeper at the pass seats you in the best corner and asks, beaming, whether the young couple are newly wed. ${c.name} pours your tea before you can reach for it, as a ${x.spouse} does, without asking how you take it. “Not newly,” she tells the woman. “Only still.” The keeper sighs as if she has been given a present. Under the table ${c.name}’s foot finds yours and stays there, and she drinks her tea looking at you over the rim.`
        : `The teahouse keeper at the pass seats you in the best corner and asks, beaming, what her husband will have. ${c.name} opens her mouth to correct her. Then she closes it again. “He’ll have the spring tea,” she says. “He always has the spring tea.” When the woman has gone she does not look at you. Her ears are pink. “It was quicker than explaining,” she says to the teapot. “Drink your tea, husband.”`,
      choices: [
        { label: "“Yes, wife”", tone: "demon", d: 1, qi: 26, companionId: c.id, affection: 7, msg: "She choked on her tea. The keeper brought you sweets on the house. Neither of you corrected anyone all afternoon." },
        { label: "Pour her cup in return", tone: "right", r: 2, qi: 24, companionId: c.id, affection: 4, trust: 5, msg: "She watched you pour as if it were a vow, and paid the keeper twice what the tea was worth." },
        { label: "Tip the keeper for the good luck", tone: "neutral", qi: 22, companionId: c.id, affection: 4, trust: 3, msg: "The keeper blessed you both loudly. Outside, she took your hand and did not say a word about it." },
      ],
    }),
  },
  {
    id: "her_wedding_below",
    look: ["court", "spring2"],
    build: (c, x) => ({
      title: "A Wedding Below",
      text: x?.spouse
        ? `In the valley below a village wedding is under way: drums, red paper, a bride being carried across a muddy yard in a borrowed chair. ${c.name} stops to watch, and you see her lips move: she is saying the vows along with them, under her breath, the way she said them to you. “I keep wanting to tell people,” she says. “Strangers. The woman at the well. That I’m yours. That you’re mine.” She laughs at herself. “Is that foolish, for the Sovereign’s ${x.spouse}?”`
        : `In the valley below a village wedding is under way: drums, red paper, a bride being carried across a muddy yard in a borrowed chair. ${c.name} stops to watch with a look you have not seen on her before. “When I was a girl I was sure I would never have that,” she says. “Not the chair. Not the drums.” She is quiet a moment. “The part where someone looks at you as if you’re the only one in the yard.” She glances at you, and away. “He’s looking at her the way you look at me. Did you know you do that?”`,
      choices: [
        { label: "“I know. I don’t mean to stop”", tone: "demon", d: 2, qi: 28, companionId: c.id, affection: 7, msg: "She caught your hand and pulled you down the slope to dance at a stranger’s wedding, and the whole village cheered." },
        { label: "Send the couple a gift", tone: "right", r: 4, qi: 24, companionId: c.id, trust: 5, msg: `A purse of spirit stones and no name. ${c.name} watched the bride open it and squeezed your fingers until they ached.` },
        { label: "Watch the wedding with her", tone: "neutral", qi: 24, companionId: c.id, affection: 4, trust: 4, msg: "You stayed until the lanterns went up. Her head was on your shoulder before the drums stopped." },
      ],
    }),
  },
  {
    id: "her_watching_you_fight",
    look: "battle",
    build: (c) => ({
      title: "Watching You Fight",
      text: `Five highwaymen step out of the pines with drawn blades and a speech prepared. You do not let them finish it. It takes a single breath, and you do not draw your sword; when it is over they are lying in the ferns, alive and very sorry, and you have not stepped off the path. You turn back. ${c.name} has not moved. She is looking at you in a way that makes the back of your neck warm. “Do that again,” she says, low. “No. Don’t. I wouldn’t be able to walk straight.”`,
      choices: [
        { label: "Walk back to her slowly", tone: "demon", d: 2, qi: 30, companionId: c.id, affection: 7, msg: "She met you halfway and kissed you over the groaning highwaymen, and did not care at all who saw." },
        { label: "Make them apologise to her", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 3, trust: 5, awe: 3, msg: "Five grown men knelt in the ferns and begged her pardon. She granted it graciously, and walked home on your arm like an empress." },
        { label: "“You’re still looking at me”", tone: "neutral", qi: 28, skillXp: { skill: "might", amount: 26 }, companionId: c.id, affection: 5, trust: 2, msg: "“Yes,” she said, without the least shame. “I’m going to keep doing it, too.”" },
      ],
    }),
  },
  {
    id: "her_road_painter",
    look: "summer",
    build: (c) => ({
      title: "The Road Painter",
      text: `A wandering painter at the waystation offers to paint the two of you for a copper. ${c.name} insists, and sits very straight, and then forgets to; by the time the painter turns his board round she has been looking at you, not at him, for the whole sitting, and he has painted exactly that. You, gazing at the road. Her, gazing at you. She goes crimson. “Paint it again,” she orders. The painter, wiser than he looks, says the light has gone.`,
      choices: [
        { label: "Buy it at ten times the price", tone: "demon", d: 1, qi: 24, companionId: c.id, affection: 6, msg: "The painter went home rich. The painting hangs in your rooms now. She pretends to hate it and looks at it every day." },
        { label: "Ask him to paint you looking at her", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 5, trust: 4, msg: "He did, in the last of the light. She took that one, and hid it somewhere she will not tell you." },
        { label: "Let her keep it", tone: "neutral", qi: 24, companionId: c.id, affection: 4, trust: 4, msg: "She rolled it up and kept it in her sleeve all the way home, touching it now and then as if to check it was real." },
      ],
    }),
  },
  {
    id: "her_echo_valley",
    look: "travel",
    build: (c) => ({
      title: "The Echo Valley",
      text: `There is a gorge on the old road where a shout comes back seven times, each fainter than the last. ${c.name} tries her own name first, then yours, then laughs at how small it sounds the seventh time. Then she cups her hands and shouts something else, too fast to catch. The gorge catches it. Seven times it tells you, each one softer, until the last is barely a breath. She does not look at you. “Well,” she says, very red, “the valley’s said it now. I can’t take it back.”`,
      choices: [
        { label: "Shout it back into the gorge", tone: "demon", d: 2, qi: 28, companionId: c.id, affection: 7, msg: "Seven times. By the fourth she was laughing and by the seventh she was in your arms, and the valley went on saying it to no one." },
        { label: "Say it once, quietly, to her", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 5, trust: 5, msg: "No echo. Only her, hearing it, and the way her eyes went bright." },
        { label: "“I didn’t hear. Say it again”", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 2, msg: "She hit your arm, hard, and then said it again, much closer, where no valley could steal it." },
      ],
    }),
  },
  {
    id: "her_cloak",
    look: "winter2",
    build: (c) => ({
      title: "Her Cloak",
      text: `The wind on the high pass turns bitter, and before you can reach for your own cloak ${c.name} has swung hers off and round your shoulders. It is far too small. It smells of her. She ties it at your throat with brisk, decided fingers, and stands back to judge. “I know,” she says. “You don’t feel the cold. You could walk through a blizzard in your underrobe.” She tugs the knot straight. “I don’t care. Let somebody look after you for once. It won’t kill you.”`,
      choices: [
        { label: "Wear it home, proudly", tone: "right", r: 2, qi: 24, companionId: c.id, affection: 4, trust: 6, msg: "The whole sect saw the Sovereign come home in a cloak a size too small. Not one disciple dared mention it. She was radiant." },
        { label: "Open it and pull her in too", tone: "demon", d: 2, qi: 26, companionId: c.id, affection: 7, msg: "It did not fit two at all. You managed anyway, the whole way down the pass, and neither of you felt the wind." },
        { label: "Warm her hands with Qi in return", tone: "neutral", qi: 24, skillXp: { skill: "meditation", amount: 24 }, companionId: c.id, affection: 5, trust: 3, msg: "She let you, and then said that was cheating, and then did not let go of your hands until the inn." },
      ],
    }),
  },
  {
    id: "her_names_in_dust",
    look: "spring2",
    build: (c) => ({
      title: "Two Names on the Wall",
      text: `At a roadside shrine where lovers leave their names, the walls are written over a hundred times in charcoal and knife. ${c.name} pretends not to read them. Then, while you are watering the horses, you hear a scratching, and when you come round the corner she is standing in front of a patch of wall with her hands behind her back and a guilty, defiant face. Behind her, small and careful, are two names. One is yours. One is hers. “The wall had space,” she says. “That’s all.”`,
      choices: [
        { label: "Cut a ring round them with your blade", tone: "demon", d: 1, qi: 26, companionId: c.id, affection: 7, msg: "Deep enough to outlast the shrine. She touched it with her fingertips and kissed you there, in front of a hundred strangers’ names." },
        { label: "Write the date beneath", tone: "right", r: 2, qi: 24, companionId: c.id, affection: 4, trust: 5, msg: "She watched you write it as if you were signing a treaty, and checked it twice before you left." },
        { label: "Pretend you didn’t see", tone: "neutral", qi: 24, companionId: c.id, affection: 5, trust: 3, msg: "You pretended all the way home. She knew. She held your hand the whole way, which told you she knew you knew." },
      ],
    }),
  },
  {
    id: "her_last_light",
    look: "autumn2",
    build: (c) => ({
      title: "The Last Light",
      text: `The sun goes down behind the range in long gold bars, and ${c.name} sits on a boulder to watch it, knees drawn up. You sit beside her. When it is almost gone she says, without turning, “I’m afraid of how much. That’s all. I used to be afraid of you, a little, the way everyone is.” She laughs under her breath. “Now I’m only afraid of how much I want to be where you are. All the time. It’s ridiculous.” The last of the light goes out. She leans into you as it does.`,
      choices: [
        { label: "“Then be where I am. Always”", tone: "demon", d: 2, qi: 28, companionId: c.id, affection: 7, msg: "“That’s not an answer,” she said. “That’s worse.” She did not move from your side until the stars were all out." },
        { label: "Tell her you feel the same", tone: "right", r: 2, qi: 26, companionId: c.id, affection: 5, trust: 5, msg: "She looked at you in the dark as if to be sure. Then she laughed, relieved and shaky, and held on." },
        { label: "Hold her until it’s dark", tone: "neutral", qi: 26, companionId: c.id, affection: 5, trust: 4, msg: "No words. The range went blue, then black. She fell asleep against you, and you carried her home." },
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
      text: `Steam curls from a cleft in the rock off the trail: a hot spring, hidden, the water milky and warm. By the time you have tested it with a hand, ${c.name} has already slipped behind the rocks. Her robe lands on the stone beside you. “The water's perfect,” she calls, and then, after a lazy splash: “It would be better with you in it.”`,
      choices: [
        { label: "Join her in the water", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 6, trust: 3, msg: "The steam closed over the grotto. Your Qi and hers turned in one slow circle until the light went gold." },
        { label: "Wait at the edge for her", tone: "neutral", qi: 50, companionId: c.id, affection: 5, trust: 4, msg: "She came to you through the steam, unhurried, and took your wrist to lead you in." },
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
        { label: "Kiss her bare shoulder", tone: "neutral", qi: 54, companionId: c.id, affection: 5, trust: 4, msg: "You let the night decide. It decided slowly, and very much in your favour." },
      ],
    }),
  },
  {
    id: "her_red_pavilion",
    ridge: true,
    boudoir: "redsilk",
    build: (c) => ({
      title: "The Red Pavilion",
      text: `At dusk the trail ends at a ridge pavilion you do not remember. Someone has hung its open sides with red silk and lit candles inside. ${c.name} is waiting on the low bed within, robe loosely tied, and she smiles at your face. “I had it readied this morning,” she says. “You walk so slowly, I was afraid the candles wouldn't last.”`,
      choices: [
        { label: "Let the silk fall closed", tone: "demon", d: 3, qi: 60, companionId: c.id, affection: 7, msg: "The silk fell closed. By morning the candles were stubs, and neither of you had seen them go." },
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
      text: `A storm drives you both into a hunter's lodge above the trail, all low beams and an old red-curtained bed. ${c.name} wrings the rain from her hair by the fire, looks at the single bed, then at you, and does not pretend to be troubled. “We'll have to share the warmth,” she says. “Cultivators' custom.”`,
      choices: [
        { label: "Draw the red curtain", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 6, trust: 3, msg: "The storm raged all night. Neither of you noticed when it stopped." },
        { label: "Warm her hands first", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 5, trust: 5, msg: "You chafed her cold fingers between your palms until she took them back to unfasten your collar." },
        { label: "Offer to take the floor", tone: "neutral", qi: 50, companionId: c.id, affection: 6, trust: 2, msg: "The argument lasted three sentences. The floor stayed empty." },
      ],
    }),
  },
  {
    id: "her_dawn_robe",
    ridge: true,
    boudoir: "hisrobe",
    build: (c) => ({
      title: "Dawn in Your Robe",
      text: `You wake in the ridge pavilion to grey light and an empty space beside you. ${c.name} is at the window, wrapped in your outer robe, the black and gold far too big for her, sleeves swallowing her hands. She hears you stir and turns, hair everywhere, smiling. “I'm keeping it,” she says. “You can have it back when I'm done with it.”`,
      choices: [
        { label: "Cross the room and reclaim it", tone: "demon", d: 2, qi: 52, companionId: c.id, affection: 6, trust: 2, msg: "You did not get the robe back. You did not mind in the least." },
        { label: "“It suits you better”", tone: "right", r: 2, qi: 46, companionId: c.id, affection: 4, trust: 6, msg: "She wore it down the mountain with the sleeves rolled four times, and dared any disciple to say a word." },
        { label: "Watch the sunrise, arms around her", tone: "neutral", qi: 48, companionId: c.id, affection: 5, trust: 4, msg: "The sun came up over the peaks. She said she had never cared for sunrises, and watched this one to the end." },
      ],
    }),
  },
  {
    id: "her_drawn_curtain",
    ridge: true,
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
    ridge: true,
    season: ["spring", "summer", "autumn"],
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
    ridge: true,
    season: ["spring", "summer", "autumn"],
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
    ridge: true,
    not: ["shy"],
    own: "ribbon",
    boudoir: "redsilk",
    build: (c) => ({
      title: "The Red Ribbon",
      text: `At the ridge pavilion that night there is a length of red silk ribbon tied to your door handle, and another on the bed curtain, and another on the lamp. ${c.name} sits among the cushions in red silk of her own, the last ribbon looped loosely around her wrist. “I thought,” she says, “you might like to untie something.”`,
      choices: [
        { label: "Untie the ribbon at her wrist", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 7, msg: "It came loose easily. So, in time, did everything else." },
        { label: "Gather every ribbon first", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: "She counted the ribbons aloud with you, very solemnly, and lost count at the fifth." },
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
  {
    id: "her_thin_walls",
    night: "curtain",
    build: (c) => ({
      title: "An Inn with Thin Walls",
      text: `The inn at the crossroads has one room left and walls like rice paper; through them you can hear a merchant snoring and a couple arguing about a mule. ${c.name} sits on the bed, listens, and begins to laugh silently into her sleeve. Then she stops laughing. She draws the bed curtain halfway and looks at you over it, eyes bright in the lamplight. “We’ll have to be very quiet,” she whispers. “I don’t think you can.”`,
      choices: [
        { label: "“Shall we find out?”", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 7, msg: "In the morning the merchant complained about the mule couple. The mule couple complained about you. She paid the bill with a perfectly straight face." },
        { label: "Seal the room with a ward first", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 4, trust: 6, msg: "“Clever,” she breathed, as the ward settled. After that, nobody heard anything, and she did not have to be quiet at all." },
        { label: "Draw the curtain the rest of the way", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: "The lamp burned down behind the curtain. Whatever the walls heard, they kept to themselves." },
      ],
    }),
  },
  {
    id: "her_turn_bath",
    boudoir: "hotspring",
    build: (c) => ({
      title: "Her Turn to Draw the Bath",
      text: `At the hot spring below the pass ${c.name} will not let you so much as loosen your sash. “Sit,” she says, and you sit, on the warm stone at the water’s edge, while she unties your robe herself with slow, deliberate hands, as if unwrapping something she has waited all day for. “Everyone serves the Sovereign,” she murmurs. “I wanted to see what it was like.” Her palms smooth over your shoulders. “It’s very nice. I may never give it back.”`,
      choices: [
        { label: "Let her have her way entirely", tone: "demon", d: 2, qi: 62, companionId: c.id, affection: 7, msg: "She took her time. All of it. The steam hid the rest, and the spring has never told." },
        { label: "Pull her into the water with you", tone: "neutral", qi: 58, companionId: c.id, affection: 5, trust: 4, msg: "She came in with a shriek and a splash and her robe still on, and did not stay in it long." },
        { label: "“Then it’s yours to keep”", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 4, trust: 6, msg: "She went quiet at that, and kissed your shoulder, and was very gentle for the rest of the evening." },
      ],
    }),
  },
  {
    id: "her_his_colours",
    not: ["shy"],
    boudoir: "hisrobe",
    build: (c) => ({
      title: "Wearing Your Colours",
      text: `You come back to the camp to find ${c.name} in your robe again: black and gold, sleeves past her fingertips, sash knotted twice round her waist. This time she has not stolen it to keep warm. She stands as you stand, chin high, and does a very good impression of your voice. “Kneel,” she says, and ruins it by laughing. Then she stops laughing, and steps close, and the robe slips a little at her collar. “I like wearing you,” she says. “It feels like being claimed. I wanted you to see.”`,
      choices: [
        { label: "“Then you’re claimed”", tone: "demon", d: 2, qi: 56, companionId: c.id, affection: 7, msg: "She did not give the robe back that night, and wore it to breakfast besides, daring the whole camp to say a word." },
        { label: "Retie the sash properly for her", tone: "right", r: 2, qi: 50, companionId: c.id, affection: 4, trust: 6, msg: "You retied it slowly. She watched your hands, and then your face, and stopped pretending to be anyone but herself." },
        { label: "Kneel, as ordered", tone: "neutral", qi: 52, companionId: c.id, affection: 6, trust: 3, msg: "She had clearly not expected you to. The Sovereign’s robe stood over you with no idea what to do, and then, all at once, knew exactly." },
      ],
    }),
  },
  {
    id: "her_waking_kiss",
    night: "dawn",
    build: (c) => ({
      title: "The Waking Kiss",
      text: `You wake because someone is kissing you, very lightly, at the corner of your mouth, then your jaw, then your eyelid, as if counting. ${c.name} is propped on one elbow, hair loose over both of you, grey dawn at the window behind her. “I was trying to see,” she whispers, “how many it took to wake the most dangerous man alive.” She kisses you again. “Eleven. That’s far too many. Anyone could have walked in.” She does not sound worried. She sounds as if she would like to try for twelve.`,
      choices: [
        { label: "Pretend to sleep through twelve", tone: "demon", d: 2, qi: 52, companionId: c.id, affection: 7, msg: "She caught you at fifteen. She was not angry. The sun was well up before either of you remembered it." },
        { label: "“I only sleep that well with you”", tone: "right", r: 2, qi: 48, companionId: c.id, affection: 4, trust: 6, msg: "She went quiet, and laid her head on your chest, and listened to your heart until it was full morning." },
        { label: "Return all eleven, in order", tone: "neutral", qi: 50, companionId: c.id, affection: 6, trust: 3, msg: "You remembered every one. She said that was cheating, and kept count anyway, and lost it somewhere around seven." },
      ],
    }),
  },
  {
    id: "her_silk_lamplight",
    not: ["royal"],
    boudoir: "redsilk",
    build: (c) => ({
      title: "Silk and Lamplight",
      text: `In the guest pavilion of a lord who is very anxious to please you, the lamps are shaded red and the bed is hung with silk. ${c.name} looks round at it with frank amusement. “He thinks you’ll be easier to bargain with in the morning,” she says. “He thinks I’m part of the hospitality.” She sits on the edge of the bed and kicks off her slippers. “He has no idea who’s been bargaining with whom.” She holds out her hand. “Come here. I want something from you, and I mean to get it before the lord does.”`,
      choices: [
        { label: "“Name your price”", tone: "demon", d: 2, qi: 60, companionId: c.id, affection: 7, msg: "She named it in a whisper. You paid it in full. In the morning the lord got a very generous treaty, and never knew why." },
        { label: "Let her set the terms", tone: "right", r: 2, qi: 54, companionId: c.id, affection: 4, trust: 6, msg: "She set them slowly, and kept every one, and the red lamps burned down to nothing." },
        { label: "Draw the silk closed", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: "The silk fell. The lord, listening at the door, heard nothing whatsoever, and lay awake all night wondering." },
      ],
    }),
  },
  {
    id: "her_river_night",
    season: ["spring", "summer", "autumn"],
    night: "moonbath",
    build: (c) => ({
      title: "The River at Night",
      text: `The river below the camp runs shallow and silver over flat stones, and ${c.name} goes down to it when the fire is low. You follow her because you cannot not. She is standing in the current to her knees, robe left on a rock, the moon laid over her shoulders like a shawl. She hears you on the stones and does not turn round. “I knew you’d come,” she says. “You always come.” She holds one hand out behind her, waiting. “The water’s cold. Come and fix that.”`,
      choices: [
        { label: "Take her hand and step in", tone: "demon", d: 2, qi: 62, companionId: c.id, affection: 7, msg: "The river was bitterly cold, and then, quite suddenly, not cold at all. The moon went down before you came back up the bank." },
        { label: "Warm the river around her with Qi", tone: "right", r: 3, qi: 60, companionId: c.id, affection: 4, trust: 5, msg: "Steam rose off the current in a ring around you both. She laughed, and leaned back against you, and the river kept the rest." },
        { label: "Watch her from the bank a while", tone: "neutral", qi: 54, companionId: c.id, affection: 5, trust: 4, msg: "She let you look. Then she came up out of the water, slowly, and made very sure you had seen enough." },
      ],
    }),
  },
  {
    id: "her_roof_rain",
    not: ["shy"],
    night: "curtain",
    build: (c) => ({
      title: "Rain on the Roof",
      text: `Rain has kept you indoors at the waystation for two days, and the road is a river. ${c.name} has given up pretending to mind. She lies across the bed with her head in your lap, reading aloud from a terrible romance she bought from a pedlar, doing all the voices. At the part where the hero confesses she stops, and reads it again, slowly, looking up at you instead of the page. Then she closes the book and reaches up to draw the curtain. “I think we can do better than the book,” she says.`,
      choices: [
        { label: "“Much better”", tone: "demon", d: 2, qi: 56, companionId: c.id, affection: 7, msg: "You did. The rain went on for a third day. Neither of you complained about it at all." },
        { label: "Read her the ending first", tone: "neutral", qi: 52, companionId: c.id, affection: 5, trust: 4, msg: "You did all the voices. She laughed so hard she cried, and then the book went under the bed, and stayed there." },
        { label: "Tell her your own confession", tone: "right", r: 2, qi: 50, companionId: c.id, affection: 4, trust: 6, msg: "It was plainer than the book’s, and far better. She drew the curtain shut with a shaking hand." },
      ],
    }),
  },
  {
    id: "her_mountain_hut",
    season: ["autumn", "winter"],
    boudoir: "redsilk",
    build: (c) => ({
      title: "The Mountain Hut",
      text: `Snow shuts the high pass and you take shelter in a herders’ hut with one fire and a pile of furs. ${c.name} has packed, it turns out, a length of red silk to hang over the door against the draught, and, it also turns out, very little else to sleep in. She kneels by the fire to feed it, and the firelight does the rest. “I didn’t plan the snow,” she says, without looking round. “I want that clear. I only planned for the possibility.”`,
      choices: [
        { label: "“A careful woman”", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 7, msg: "“Very,” she agreed, and came to the furs, and the snow piled up against the door all night unheeded." },
        { label: "Build up the fire for her", tone: "right", r: 2, qi: 52, companionId: c.id, affection: 4, trust: 6, msg: "She watched you work with her chin on her knees, and when you turned round she was waiting with the furs held open." },
        { label: "Admire the planning", tone: "neutral", qi: 54, companionId: c.id, affection: 6, trust: 3, msg: "She preened. The red silk stirred over the door. It was a long, warm, snowbound night." },
      ],
    }),
  },
  {
    id: "her_let_me_look",
    boudoir: "hisrobe",
    build: (c) => ({
      title: "Let Me Look at You",
      text: `You have taken off your outer robe by the fire, and ${c.name}, wrapped in it, sits across from you with her knees drawn up and does nothing at all but look. At your hands. Your throat. The old scars no one else has seen. When you raise an eyebrow she does not look away. “Everyone looks at you,” she says. “Afraid, or hungry, or calculating. I wanted to look at you because I can.” Her eyes come back to yours. “The whole world wants you. I’m the one who gets to sit here.”`,
      choices: [
        { label: "Hold still and let her look", tone: "right", r: 2, qi: 50, companionId: c.id, affection: 5, trust: 6, msg: "She looked her fill. Then she came round the fire and traced each scar with a fingertip, slowly, as if learning them by heart." },
        { label: "“Your turn to be looked at”", tone: "demon", d: 2, qi: 54, companionId: c.id, affection: 7, msg: "She laughed, and let the robe fall from her shoulders, and lifted her chin, and let you." },
        { label: "Tell her about one of the scars", tone: "neutral", qi: 52, companionId: c.id, affection: 4, trust: 5, msg: "You told her the oldest one. She kissed it when you had finished, as if it were still new." },
      ],
    }),
  },
  {
    id: "her_warm_stone",
    season: ["spring", "summer", "autumn"],
    boudoir: "hotspring",
    build: (c) => ({
      title: "The Warm Stone",
      text: `A spring wells up through a flat black stone in the high meadow, so the stone itself is warm as skin. ${c.name} lies on it on her front, chin on her folded arms, robe pooled at her waist, sunning her back like a cat. She hears you come and does not move. “There’s a knot,” she says, “just here,” and reaches back to touch a place between her shoulder blades. “You’re the strongest man in the Nine Provinces. I think you can manage one knot.”`,
      choices: [
        { label: "Work the knot out slowly", tone: "right", r: 2, qi: 54, skillXp: { skill: "vitality", amount: 30 }, companionId: c.id, affection: 5, trust: 5, msg: "It took a long, patient while. She made small contented sounds the whole time, and then turned over." },
        { label: "Find several more knots", tone: "demon", d: 2, qi: 58, companionId: c.id, affection: 7, msg: "“There isn’t one there,” she said. Then: “Oh. Perhaps there is.” The stone stayed warm until dusk." },
        { label: "Lie down on the stone beside her", tone: "neutral", qi: 56, companionId: c.id, affection: 5, trust: 4, msg: "She shifted over to make room, and then made rather less room, until there was hardly any between you." },
      ],
    }),
  },
  {
    id: "her_before_waking",
    night: "dawn",
    build: (c) => ({
      title: "Before the Others Wake",
      text: `The camp is still asleep: the porters under their carts, the guard nodding at his post. ${c.name} slips under your blanket in the blue hour before dawn, cold from the night air, and presses her cold feet against you without mercy. “Don’t you dare make a sound,” she breathes in your ear. “I want one hour that nobody else gets. Not your sect, not your court, not the whole waiting world. One.” She settles against your chest. “Mine. Before they all wake up and want you back.”`,
      choices: [
        { label: "Give her the whole hour", tone: "right", r: 2, qi: 48, companionId: c.id, affection: 5, trust: 6, msg: "No one woke. The sky went from blue to gold. She spent every minute of it, and stole a few more besides." },
        { label: "Make it an hour she remembers", tone: "demon", d: 2, qi: 54, companionId: c.id, affection: 7, msg: "Quietly. Very quietly. The guard slept on. She was flushed and smug at breakfast and would not say why." },
        { label: "Warm her cold feet first", tone: "neutral", qi: 50, companionId: c.id, affection: 5, trust: 4, msg: "She sighed like a cat by a fire and was asleep again inside a minute, holding on to you as if you might be stolen." },
      ],
    }),
  },
];

/** The art a moment shows for her, if painted (and, for an outfit, one she is seen in). */
function momentArt(m: Moment, c: Companion): SpiritWalkEncounter["art"] {
  if (m.own && artFor("walkintimate", `${c.id}_${m.own}`)) return { category: "walkintimate", id: `${c.id}_${m.own}` };
  if (m.boudoir) return artFor("boudoir", `${c.id}_${m.boudoir}`) ? { category: "boudoir", id: `${c.id}_${m.boudoir}` } : undefined;
  if (m.night) return artFor("nights", `${c.id}_${m.night}`) ? { category: "nights", id: `${c.id}_${m.night}` } : undefined;
  // Court dress only once she is raised in your court (openLooks).
  const open = openLooks(c).map((p) => p.slot);
  const look = [m.look ?? []].flat().find((l) => open.includes(l));
  return look ? { category: "looks", id: `${c.id}_${look}` } : undefined;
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
export interface MemoryFrame {
  title: string;
  /** The memories it fits, by the mood of the day (data/walkRefs.ts); every mood when unset. */
  moods?: RefMood[];
  text: (c: Companion, w: Words, ref: string) => string;
}
const MEMORY_FRAMES: MemoryFrame[] = [
  {
    title: "Remembered on the Road",
    text: (c, w, ref) => `The trail climbs past a cairn of grey stones, and ${c.name} stops to set one more on top. “Do you remember ${ref}?” ${w.she} asks. You do. It comes back whole: the light, the words, the way ${w.she} looked at you then. ${w.She} smiles as if ${w.she} can see it on your face.`,
  },
  {
    title: "An Old Day Returns",
    text: (c, w, ref) => `Mist fills the valley below until only the peaks show, like islands. ${c.name} watches it in silence. “It feels like ${ref},” ${w.she} says. “Not the weather. The feeling.” The memory rises between you, clear as a painting.`,
  },
  {
    title: "Word for Word",
    moods: ["early", "won", "tender"],
    text: (c, w, ref) => `${c.name} is quiet for half a li, then laughs out loud at nothing. When you ask, ${w.she} shakes ${w.her} head. “I was thinking of ${ref}. Of what you said.” ${w.She} repeats it word for word, and you realise ${w.she} has kept it all this time.`,
  },
  {
    title: "Told Better Than It Happened",
    moods: ["early", "won"],
    text: (c, w, ref) => `A shepherd boy on the trail asks where you two are going. ${c.name} answers with a story instead, and tells it better than it happened. The boy listens open-mouthed. When he has gone, ${c.name} glances at you. “You know which one. ${cap(ref)}. It's mine to embellish.”`,
  },
  {
    title: "A Keepsake",
    moods: ["early", "won", "tender"],
    text: (c, w, ref) =>
      c.gender === "female"
        ? `At a rest stop ${c.name} opens a small book and a pressed flower slips out of it. “From ${ref},” she says, a little embarrassed, tucking it back. “I keep things. My teacher called it a magpie’s habit. Magpies, I told her, are never short of anything.”`
        : `At a rest stop ${c.name} runs a thumb along a small notch cut into his scabbard. “That one's for ${ref},” he says. “I mark the days worth keeping. There aren't many.”`,
  },
  {
    title: "The Same Pine",
    moods: ["early"],
    text: (c, w, ref) => `An old pine leans over the trail, half its roots in the air. ${c.name} pats its bark as you pass. “I sat under a tree like this after ${ref},” ${w.she} says, “and decided you were worth the trouble.” ${w.She} walks on before you can answer.`,
  },
  {
    title: "The Narrow Place",
    moods: ["hard"],
    text: (c, w, ref) => `Where the path narrows between two rocks, ${c.name} stops and puts a hand on the stone, as if steadying ${w.him}self. “I still dream about ${ref},” ${w.she} says, low. “Less than I did. And when I wake, you’re there, and it’s over, and it stays over.” ${w.She} lets go of the rock and walks on through. “I wanted you to know that. That’s all.”`,
  },
  {
    title: "What It Cost",
    moods: ["hard", "won"],
    text: (c, w, ref) => `At the top of a long climb ${c.name} sits down on the waystone, breathing hard, and laughs at ${w.him}self. “It always comes back on hills,” ${w.she} says. “${cap(ref)}. How heavy it was, and how you carried the other end without being asked.” ${w.She} looks down the way you came. “I never thanked you properly. I don’t think I knew how.”`,
  },
  {
    title: "Retold by the Fire",
    moods: ["tender", "won"],
    text: (c, w, ref) => `At the evening fire a carter asks ${c.name} how the two of you met, and ${w.she} does not tell him that. ${w.She} tells him about ${ref} instead, quietly, looking into the flames, and the carter stops eating to listen. When he has gone to his blankets, ${c.name} says, still to the fire: “That’s where it really began. Whatever anyone else thinks.”`,
  },
];

/** A memory brought up by the Sovereign's wife or consort: the same day, seen from the far side of the wedding. */
const MARRIED_FRAMES: ((c: Companion, w: Words, ref: string, role: "wife" | "consort") => string)[] = [
  (c, _w, ref, role) => `${c.name} walks with her arm through yours, the way a ${role} may on any road in the Nine Provinces. “Do you know what I think about, some days?” she says. “${cap(ref)}. If someone had told me then that I’d be your ${role}, I’d have thrown them off the mountain.” She laughs, and leans in. “And then I’d have gone and found you.”`,
  (c, _w, ref, role) => `At the waystation the innkeeper’s wife asks how long you have been married, and ${c.name} tells her. Then, when you are alone, she says: “I didn’t count from the wedding, you know. I counted from ${ref}.” She touches the knot at your collar, as a ${role} does. “That’s when I was yours. The rest was paperwork.”`,
];

/** After their thread turned (game/unwritten.ts, step 4): the fortune-teller's palm, read again. */
const UNWRITTEN_FRAME = (c: Companion, w: Words, ref: string) =>
  `In a market town on the road a fortune-teller beckons ${c.name} to her stool, and ${w.she} sits, to your surprise, and holds out ${w.her} hand. The old woman frowns over it a long while, tracing a line with her nail, and then pushes the hand away. “Your line walks off the hand,” she says crossly. “I can’t read what isn’t written.” ${c.name} gets up, smiling, and takes your arm. “Since ${ref},” ${w.she} says, “it never has been. Not since you.”`;
const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

const hashOf = (t: string) => [...t].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 7);

/** The phrase they use for it and the mood of that day: the same memory is always called the same thing. A tale's
 *  chapter in their own words (data/walkRefs.ts), else the start, the turn, the worst, the end. */
export function memoryRefOf(m: Memory): { ref: string; mood: RefMood } {
  if (m.category === "tale") {
    const cut = m.id.lastIndexOf("_");
    const n = Number(m.id.slice(cut + 1));
    const list = TALE_WALK_REFS[m.id.slice(0, cut)] ?? TALE_REFS_FALLBACK;
    return list[Math.min(list.length, Math.max(1, Number.isFinite(n) ? n : 1)) - 1];
  }
  const pool = m.category === "milestones" ? MILESTONE_REFS : m.id.includes("_life") ? LIFE_REFS : TALK_REFS;
  return pool[hashOf(m.id) % pool.length];
}
export const memoryRef = (m: Memory): string => memoryRefOf(m).ref;

/** A memory came up a moment ago (one per stretch of road; a walk is not a slideshow of old days). */
const MEMORY_GAP = 8;
export const memoryLately = (recent: string[] | undefined) => (recent ?? []).slice(-MEMORY_GAP).some((k) => k.startsWith("walkart:"));

const MEMORY_CHOICES = (c: Companion, w: Words): SpiritWalkChoice[][] => [
  [
    { label: `Tell ${w.him} what you remember most`, tone: "right", r: 1, qi: 22, companionId: c.id, trust: 4, msg: `You told ${w.him} the part you had kept, and ${w.she} listened without a word, the way one listens to a story about oneself told by someone else.` },
    { label: "“The best part is still to come”", tone: "demon", d: 1, qi: 24, companionId: c.id, affection: 5, msg: `${w.She} laughed and walked closer for the rest of the climb, as if to make sure of it.` },
    { label: "Walk on in easy silence", tone: "neutral", qi: 20, companionId: c.id, affection: 2, trust: 2, msg: "Half a li went by in a silence that asked nothing of either of you." },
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
  const m = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : pickLeastSeen(list, key, state.walkSeen);
  if (!m) return null;
  const w = words(c);
  const { ref, mood } = memoryRefOf(m);
  const fits = MEMORY_FRAMES.filter((f) => !f.moods || f.moods.includes(mood));
  const frame = fits[Math.floor(Math.random() * fits.length)] ?? MEMORY_FRAMES[0];
  const sets = MEMORY_CHOICES(c, w);
  // Once wed, now and then the day is remembered as the start of it; once their thread has turned, the palm read again.
  const role = c.gender === "female" ? walkSpouse(state, c.id) : null;
  const turned = unwrittenProgress(state, c.id).step >= 4 && mood !== "hard" && !seen.has(`walkhook:unwritten:${c.id}`);
  const roll = Math.random();
  const text =
    turned && roll < 0.25
      ? UNWRITTEN_FRAME(c, w, ref)
      : role && mood !== "hard" && roll < 0.5
        ? MARRIED_FRAMES[Math.floor(Math.random() * MARRIED_FRAMES.length)](c, w, ref, role)
        : frame.text(c, w, ref);
  const title = text === frame.text(c, w, ref) ? frame.title : turned && roll < 0.25 ? "The Line Walks Off the Hand" : "From the Far Side";
  return {
    kind: "companion",
    title,
    subtitle: `${c.name} · Remembering`,
    speakerId: c.id,
    text,
    choices: sets[Math.floor(Math.random() * sets.length)],
    withId: c.id,
    art: { category: m.category, id: m.id, wide: m.category !== "talks" || undefined },
    moment: "memory",
    templateKey: key(m),
    ...(turned && roll < 0.25 ? { seenKey: `walkhook:unwritten:${c.id}` } : {}),
  };
}

// ---------------------------------------------------------------------------------------------------------------
// Tidbits: their own stories (data/walkTidbits), the untold ones first.
// ---------------------------------------------------------------------------------------------------------------
export const walkTidbitsFor = (c: Companion): WalkTidbit[] => (WALK_TIDBITS[c.id] ?? []).filter((t) => (c.affection ?? 0) >= t.minAffection);

/** Its own painting if there is one, else the outfit it is told in, once they have been seen in it. */
const tidbitArt = (c: Companion, t: WalkTidbit): SpiritWalkEncounter["art"] =>
  artFor("walkstories", t.id)
    ? { category: "walkstories", id: t.id, wide: true }
    : t.look && artFor("looks", `${c.id}_${t.look}`) && openLooks(c).length > 0
      ? { category: "looks", id: `${c.id}_${t.look}` }
      : undefined;

function tidbitMoment(state: GameState, c: Companion, t: WalkTidbit): Built {
  const art = tidbitArt(c, t);
  return {
    kind: "companion",
    title: t.title,
    subtitle: `${c.name} · ${c.gender === "female" ? "Her" : "His"} story`,
    speakerId: c.id,
    text: revealCoda(state, c.id, t.text),
    choices: t.choices.map((ch) => ({ ...ch, companionId: c.id })),
    withId: c.id,
    art,
    moment: "story",
    templateKey: `walktid:${t.id}`,
  };
}

/** Does a scene fit who they are, the season, and the road you are on? */
const fits = (m: Moment, kinds: Set<WalkKind>, season: Season, road?: string) =>
  !(m.not ?? []).some((k) => kinds.has(k)) && (!m.season || m.season.includes(season)) && !(road && m.ridge);

/** The intimate scenes that fit her now (no royal mistaken for the hospitality, no snowbound hut in summer); all of
 *  them if none would. The rotation below takes turns among these. */
export function walkIntimatePool(c: Companion, opts: { road?: string; season?: Season } = {}): readonly Moment[] {
  const kinds = walkKinds(c);
  const season = opts.season ?? currentSeason();
  const fit = INTIMATE.filter((m) => fits(m, kinds, season, opts.road));
  return fit.length ? fit : INTIMATE;
}

// ---------------------------------------------------------------------------------------------------------------
// The scenes there are to find with someone (owner, Dec 2026: “a bit annoying to try to get all scenes for a
// character”): what has been seen, what is left, and what opens later.
// ---------------------------------------------------------------------------------------------------------------
export interface WalkScene {
  /** Its key in GameState.walkSeen. */
  key: string;
  title?: string;
  art?: SpiritWalkEncounter["art"];
  seen: boolean;
  /** Kept for you but not read yet (the tales of the road, or waiting on it). */
  waiting: boolean;
  /** Opens at this Affection (or Brotherhood). */
  opensAt?: number;
  /** After her first night: listed apart from the tender hours of a kiss (the same mood asks for both). */
  intimate?: true;
}
/** An intimate scene's key: her private pictures take turns by picture. */
const intimateKey = (m: Moment, c: Companion) => {
  const a = momentArt(m, c);
  return a ? `walkart:${a.category}/${a.id}` : `walkwith:${m.id}`;
};
/** Her romantic scenes that fit who she is and the season (once kissed). */
function romancePool(c: Companion, road?: string): Moment[] {
  if (c.gender !== "female" || !walkKissed(c)) return [];
  const kinds = walkKinds(c);
  const season = currentSeason();
  return ROMANCE.filter((m) => fits(m, kinds, season, road));
}

export function walkScenes(state: GameState, c: Companion): Record<WalkMood, WalkScene[]> {
  const told = new Set(state.walkSeen ?? []);
  const kept = new Set(
    [state.activeWalkEvent, ...(state.walkQueue ?? []), ...(state.walkTales ?? [])].flatMap((e) => (e?.withId === c.id ? [e.seenKey ?? e.templateKey ?? ""] : []))
  );
  const scene = (key: string, x: Partial<WalkScene>): WalkScene => ({ key, seen: told.has(key) && !kept.has(key), waiting: kept.has(key), ...x });
  const once = (list: WalkScene[]) => [...new Map(list.map((s) => [s.key, s])).values()];
  const bond = c.affection ?? 0;
  return {
    stories: [...(WALK_TIDBITS[c.id] ?? [])]
      .sort((a, b) => a.minAffection - b.minAffection)
      .map((t) => scene(`walktid:${t.id}`, { title: t.title, art: tidbitArt(c, t), ...(bond < t.minAffection ? { opensAt: t.minAffection } : {}) })),
    memories: walkMemories(state, c).map((m) => scene(`walkart:${m.category}/${m.id}`, { title: m.label, art: { category: m.category, id: m.id, wide: m.category !== "talks" || undefined } })),
    romance: once([
      ...romancePool(c).map((m) => scene(withKey(c, m.id), { title: m.build(c).title, art: momentArt(m, c) })),
      ...(walkIntimate(c) ? walkIntimatePool(c).map((m) => scene(intimateKey(m, c), { title: m.build(c).title, art: momentArt(m, c), intimate: true })) : []),
    ]),
  };
}

/** Kinds of scene that still hold something unseen and open with this companion. */
export function unseenKinds(state: GameState, c: Companion): WalkMood[] {
  const all = walkScenes(state, c);
  return (["stories", "memories", "romance"] as const).filter((k) => all[k].some((s) => !s.seen && !s.waiting && s.opensAt === undefined));
}
/** The mood in force: the one you chose, while it still has something new to show with them. */
export const moodInForce = (state: GameState, c: Companion): WalkMood | undefined =>
  state.walkMood && unseenKinds(state, c).includes(state.walkMood) ? state.walkMood : undefined;

/** Her private picture shown longest ago on the Walk (never shown first), then a scene for it not seen lately. */
function intimateTurn(state: GameState, c: Companion, road?: string): Moment | undefined {
  const seen = state.walkSeen ?? [];
  const pool = walkIntimatePool(c, { road });
  const order = (m: Moment) => seen.indexOf(intimateKey(m, c));
  const next = Math.min(...pool.map(order));
  const turn = pool.filter((m) => order(m) === next);
  return pickFresh(turn, (x) => `walkwith:${x.id}`, state.recentEventIds, Math.max(0, turn.length - 1));
}

// ---------------------------------------------------------------------------------------------------------------
// A threat answered for them (game/shadow.ts): the next walk together, within a week, begins with it.
// ---------------------------------------------------------------------------------------------------------------
const SHADOW_THANKS_DAYS = 7;
function shadowThanks(state: GameState, c: Companion, seen: Set<string>): Built | null {
  const now = Date.now();
  const r = [...(getShadow(state).records ?? [])]
    .reverse()
    .find((x) => x.ward === c.id && (x.outcome === "won" || x.outcome === "fled") && now - x.at < SHADOW_THANKS_DAYS * 86_400_000);
  if (!r) return null;
  const key = `walkhook:shadow:${r.at}`;
  if (seen.has(key)) return null;
  const w = words(c);
  const place = (ZONES[r.zi]?.name ?? "the road").replace(/^The /, "the ");
  const what = shadowKind(r.kind)?.title?.toLowerCase();
  const she = c.gender === "female";
  const fight =
    r.outcome === "fled"
      ? `${r.foe} heard your name on the wind and ran before you reached ${place}. ${c.name} saw the dust of it.`
      : `You came for ${w.him} in ${place}, and ${r.foe} did not walk away from it.`;
  const text = she
    ? `${fight} ${c.name} has not spoken of it since. Today, a li out from the gate, she stops and takes your sleeve in both hands. “Everyone tells me what you did,” she says. “The porters. The kitchen girls. A man in the market who wasn’t even there.” Her grip tightens. “No one has to tell me. I watched you come.” She lets go, and does not step back. “I wanted to say it on the road, where it’s only us. Thank you. And I would very much like you to do it again, never.”`
    : `${fight} ${c.name} has not spoken of it since. Today, a li out from the gate, he falls into step beside you and says, gruffly, to the road ahead: “About ${place}.” A dozen steps. “I’ve fought beside a lot of men who said they had my back. You’re the first who came when there was nothing in it for you.” He clears his throat. “That’s all. I owe you one. Don’t collect it soon.”`;
  return {
    kind: "companion",
    title: what ? `After ${cap(what)}` : "After the Fight",
    subtitle: `${c.name} · On the road`,
    speakerId: c.id,
    text,
    choices: [
      { label: she ? "“I’ll always come”" : "“You’d have done the same”", tone: "right", r: 2, qi: 26, companionId: c.id, trust: 7, msg: she ? `${c.name} held you to it with a look, and walked the rest of the way so close her shoulder touched yours.` : `“Yes,” ${c.name} said. “I would.” It sounded like an oath, and he meant it as one.` },
      { label: "“Anyone who touches what’s mine pays”", tone: "demon", d: 2, qi: 28, companionId: c.id, ...(she ? { affection: 7 } : { awe: 5, affection: 2 }), msg: she ? `${c.name} caught her breath at “mine”, and did not argue with a word of it.` : `${c.name} laughed, short and fierce. “Good. Then they’ll learn.”` },
      { label: `Ask how ${w.she} is, truly`, tone: "neutral", qi: 24, companionId: c.id, affection: 4, trust: 4, msg: `${c.name} told you the truth: the nights after, the way it still came back. Telling it seemed to lighten it.` },
    ],
    withId: c.id,
    moment: "everyday",
    templateKey: key,
    seenKey: key,
  };
}

/**
 * A moment with the companion beside you, by how far you have come; null if they have none to give.
 * `roll` picks the tier (intimate, romance, everyday); `kindRoll` whether it is a story of theirs or a memory instead.
 */
export function generateWalkMoment(
  state: GameState,
  c: Companion,
  roll = Math.random(),
  kindRoll = Math.random(),
  opts: { noMemory?: boolean; road?: string; mood?: WalkPath } = {}
): Built | null {
  const female = c.gender === "female";
  const T = WALK_MOMENT_TUNING;
  const seen = new Set(state.walkSeen ?? []);
  // A threat you answered for them, still fresh: the next walk together begins there.
  const owed = shadowThanks(state, c, seen);
  if (owed) return owed;
  // A mood chosen, or a path taken at a fork: a scene of that kind not seen yet, while there is one.
  if (opts.mood === "stories") {
    const untold = walkTidbitsFor(c).filter((t) => !seen.has(`walktid:${t.id}`));
    if (untold.length) return tidbitMoment(state, c, untold[Math.floor(Math.random() * untold.length)]);
  }
  if (opts.mood === "memories") {
    const fresh = walkMemories(state, c).filter((m) => !seen.has(`walkart:${m.category}/${m.id}`));
    const m = fresh.length ? memoryMoment(state, c, fresh) : null;
    if (m) return m;
  }
  let led: "everyday" | "romance" | "intimate" | undefined = opts.mood === "everyday" ? "everyday" : undefined;
  if (opts.mood === "romance") {
    const soft = romancePool(c, opts.road).filter((m) => !seen.has(withKey(c, m.id))).length;
    const close = walkIntimate(c) ? new Set(walkIntimatePool(c, { road: opts.road }).map((m) => intimateKey(m, c)).filter((k) => !seen.has(k))).size : 0;
    if (soft + close) led = roll * (soft + close) < close ? "intimate" : "romance";
  }
  // The deepest tier she has reached sometimes.
  const intimate = led ? led === "intimate" : female && walkIntimate(c) && roll < T.intimate;
  if (!intimate && !led) {
    const tidbits = walkTidbitsFor(c);
    const untold = tidbits.filter((t) => !seen.has(`walktid:${t.id}`));
    if (untold.length && kindRoll < T.tidbit) return tidbitMoment(state, c, untold[Math.floor(Math.random() * untold.length)]);
    if (!untold.length && tidbits.length && kindRoll < T.tidbitRetold) {
      const t = pickLeastSeen(tidbits, (x) => `walktid:${x.id}`, state.walkSeen);
      if (t) return tidbitMoment(state, c, t);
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
  } else if (led ? led === "romance" : female && walkKissed(c) && roll < T.intimate + (1 - T.intimate) * T.romance) {
    pool = ROMANCE;
    tier = "romance";
  } else {
    pool = female ? HER_EVERYDAY : HIM_EVERYDAY;
    tier = "everyday";
  }
  // Only the scenes that fit who they are, the season, and the road you are on (intimate ones take turns by picture,
  // among the ones that fit: walkIntimatePool).
  if (!intimate) {
    const kinds = walkKinds(c);
    const season = currentSeason();
    const fit = pool.filter((x) => fits(x, kinds, season, opts.road));
    if (fit.length) pool = fit;
  }
  const m = intimate ? intimateTurn(state, c, opts.road) : pickLeastSeen(pool, (x) => withKey(c, x.id), state.walkSeen);
  if (!m) return null;
  const spouse = female ? walkSpouse(state, c.id) : null;
  const b = m.build(c, { revealed: pastRevealed(state), spouse, road: opts.road });
  const art = momentArt(m, c);
  // Her own voice woven into the shared romantic and intimate scenes (data/walkVoices.ts).
  const text = tier === "everyday" ? b.text : weaveAside(state, c, tier, b.text, Math.random());
  const where = opts.road ?? (tier === "intimate" ? "Alone on the ridge" : tier === "romance" ? "Walking together" : "On the ridge");
  const subtitle = tier === "romance" && spouse && !opts.road ? `${c.name} · With your ${spouse}` : `${c.name} · ${where}`;
  return {
    kind: "companion",
    title: b.title,
    subtitle,
    speakerId: c.id,
    text,
    choices: b.choices,
    withId: c.id,
    art,
    intimate: tier === "intimate" || undefined,
    moment: tier,
    templateKey: `walkwith:${m.id}`,
    // Her private pictures take turns: the one shown longest ago (or never) comes next.
    seenKey: intimate && art ? `walkart:${art.category}/${art.id}` : intimate ? undefined : withKey(c, m.id),
  };
}

/** Every moment id (tests: each tier has moments, every choice is well formed). */
export const WALK_MOMENTS = { herEveryday: HER_EVERYDAY, himEveryday: HIM_EVERYDAY, romance: ROMANCE, intimate: INTIMATE };
export const WALK_MEMORY_FRAMES = MEMORY_FRAMES;
