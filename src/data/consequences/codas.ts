// Story codas: a sentence or three the main story adds to a scene from what the player has built elsewhere (her
// principal consort, the realm queens sworn or wed to him, the threads already turned violet, the realms won, the
// season, who sensed his age before the Tribunal). Assembled by src/game/storyCodas.ts; shown after the scene's
// narration. Names arrive as plain personal names (“Leng Shuang”), lists already joined (“A, B and C”).
import type { Season } from "../seasons/types";

/** Far below at Cloudpeak, in each season. */
export const CODA_SEASON: Record<Season, string> = {
  winter: "it is winter at Cloudpeak, and the old plum by the gate is flowering against the snow",
  spring: "it is spring at Cloudpeak, and the Herb Terrace you raised on your first morning is green to the last step",
  summer: "it is summer at Cloudpeak, and the koi that watched Su Tang burn the rice are basking in a warm pond",
  autumn: "it is autumn at Cloudpeak, and the Spirit Vein hums under the falling leaves, faint and loyal, as it did on your first morning",
};

/** Ch.8 · Dinner with the Empress: Ye Mo has heard who waits for him. */
export const CODA_YEMO = {
  consort: (c: string) =>
    `She glances at the empty chair beside yours. “You came without ${c}. I am told she does not let you out of her sight. Either she trusts you or she trusts me, and I cannot decide which flatters me more.”`,
  queens: (list: string, one: boolean) =>
    `She has heard that ${list} ${one ? "wears" : "wear"} your ring, and she looks you over across the candles like a woman pricing the next one.`,
  realms: (n: string) => `Her spies have counted ${n} realms under your banner. She mentions that she counted them twice.`,
};

/** Ch.9 · Stairs Above the Clouds: who climbs behind him. */
export const CODA_STAIR = {
  consort: (c: string) =>
    `${c} keeps a step closer to you than the Citadel's protocol allows, and looks at the staring crowds as if daring one of them to say the word upstart.`,
  sworn: (list: string, one: boolean) =>
    `${list}, who ${one ? "rules a realm of her own and has" : "rule realms of their own and have"} sworn ${one ? "herself" : "themselves"} to you, ${one ? "climbs" : "climb"} the last hundred steps at your side, and the Citadel does not know whom to bow to first.`,
  realms: (n: string) => `Below the clouds ${n} realms fly your banner. Up here, they are only now hearing of it.`,
};

/** Ch.9 · The First Disciple: those who sensed it first, before anyone said it aloud. */
export const CODA_REVEAL_OPEN = "Not all of them are surprised.";
export const CODA_REVEAL: Record<string, string> = {
  yingxue: "Ying Xue, who watched a dead emperor kneel to you under the glacier, lets out a breath she has been holding since Frostveil.",
  yaoling: "Yao Ling says “Old roots” to nobody in particular, enormously pleased with herself.",
  waner: "Ye Wan'er laughs once, under her breath: so those were the great-grandfather's eyes.",
  meiying: "Mei Ying tilts her head at you, nine hundred years old and for once the younger one in the room, and finds that she likes it.",
  yanming: "Yan Ming hums three notes of her grandmother's grandmother's song about a fold and a burned mountain, and stops.",
  chilian: "Chi Lian mutters that she said so, in her own springs, on the night you met.",
  shuyao: "Shu Yao's lantern burns very steady, as if one old light inside it has just been told it may rest.",
  ruoxi: "Bai Ruoxi, who stood behind Ying Xue in the tomb, only nods, the way she does when a duel goes exactly as she feared.",
  linyue: "Lin Yue holds your sleeve a little tighter, and does not ask anything at all.",
};

/** Ch.10 · The Scribe Answers: the court gathers without being called. */
export const CODA_GATHER = {
  sworn: (list: string, one: boolean) =>
    `Before dawn word comes up from the provinces: ${list} ${one ? "has" : "have"} called ${one ? "her host" : "their hosts"} to arms without being asked, and ${one ? "is" : "are"} marching.`,
  violet: (n: string) =>
    `${n} of the threads around your fire already burn violet. The constellations sweep the camp and do not seem able to find them.`,
};

/** Ch.11 · The Night Before the Last Sentence. */
export const CODA_EVE = {
  consort: (c: string) =>
    `${c} does not pretend to sleep either. She sits with her back against yours, as she has since your wedding night, and keeps the cold off one side of you.`,
  queens: (list: string, one: boolean) =>
    `Along the rim of the Abyss burn the campfires of ${list}, who married you in ${one ? "her own hall" : "their own halls"} and ${one ? "has" : "have"} come to see you home.`,
  season: (s: string) => `Far below, ${s}.`,
};

/** Ch.12 · The Library Beyond the Sky: books the Scribe no longer finishes. */
export const CODA_LIBRARY = {
  consort: (c: string) =>
    `${c}'s book is here too. The Scribe's hand stops at your wedding; every page after it is in hers, and she takes it off the shelf before you can read one.`,
  queens: (list: string) =>
    `The books of ${list} end in the same correction, written across the Scribe's last chapter in a firm hand: married, to a man who was not in the story.`,
  violet: (list: string, one: boolean) =>
    `${one ? "One book" : "A few books"} on the shelves ${one ? "has" : "have"} no ink in ${one ? "it" : "them"} at all: ${list}, whose ${one ? "thread" : "threads"} turned violet, and whose pages the Scribe can no longer see.`,
};

/** Ch.12 · The Final Correction: what the last Correction cannot touch. */
export const CODA_CORRECTION = {
  violet: (list: string, one: boolean) =>
    `${one ? "One thread does" : "Some threads do"} not so much as flicker. ${list}, whose ${one ? "thread" : "threads"} already ${one ? "burns" : "burn"} violet, ${one ? "watches" : "watch"} the black slide off ${one ? "it" : "them"} like rain off lacquer.`,
  consort: (c: string) =>
    `${c} has your sleeve before the black reaches her, and cuts her own thread one-handed so that she will not have to let go.`,
  sworn: (list: string, one: boolean) =>
    `${list}, who swore to you in ${one ? "her own hall" : "their own halls"}, ${one ? "cuts hers" : "cut theirs"} like a ribbon at a festival, without once looking at the pen.`,
};

/** Ch.12 · The Pen of Heaven: everything the player built, standing behind him at the end. */
export const CODA_ENDING = {
  consort: (c: string) => `${c} stands at your left hand, where she has stood since the day you wed; whatever you write, she means to be in the next line.`,
  realms: (n: string, one: boolean, queens: string | null) =>
    `Behind your court stand the banners of ${one ? "the realm" : `the ${n} realms`} you won${queens ? `, and the ${one ? "queen" : "queens"} who ${one ? "rules it" : "rule them"} in your name: ${queens}` : ""}.`,
  violet: (n: string) => `${n} of the threads in the room already burn violet: people who chose you before you ever held the pen.`,
  season: (s: string) => `Far below, ${s}.`,
};
