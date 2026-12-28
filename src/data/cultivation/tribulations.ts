// Tribulation types (by target realm and spirit root) and Heart Demon trials.

import type { AlignmentType } from "../../types/game";
import type { SpiritRoot } from "../../types/cultivation";
import { CULTIVATION_TUNING as T } from "./tuning";

export type TribulationType = "lightning" | "fire" | "wind";

export interface TribulationDef {
  type: TribulationType;
  /** MinigameHost id. */
  minigame: "tribulation" | "tribFire" | "tribWind";
  name: string;
  glyph: string;
  intro: string;
  howTo: string;
  /** Blessing / item that softens this tribulation (shown in the prep step). */
  wardHint: string;
}

export const TRIBULATIONS: Record<TribulationType, TribulationDef> = {
  lightning: { type: "lightning", minigame: "tribulation", name: "Heavenly Lightning", glyph: "雷", intro: "Tribulation clouds coil above the peak. Heaven tests you with lightning, and the Script watches how you fall.", howTo: "Hold to raise your Qi shield as each bolt lands.", wardHint: "Thunder-Warding Seal · Thunder Ward blessing" },
  fire: { type: "fire", minigame: "tribFire", name: "Heart-Burning Fire", glyph: "火", intro: "Heavenly fire falls like rain and crawls toward your dantian, hunting the cracks in your foundation.", howTo: "Tap each spark before it reaches your centre.", wardHint: "Frost Lotus Marrow Pill · Heaven-Stabilising Ward" },
  wind: { type: "wind", minigame: "tribWind", name: "Bone-Scouring Wind", glyph: "風", intro: "A black wind howls from every direction, trying to strip the Qi from your bones.", howTo: "Swipe toward each gust (or tap its arrow) to brace.", wardHint: "Heaven's Favour blessing · Snow-Lotus Foundation Pill" },
};

/**
 * Which tribulation a breakthrough into `targetRealm` brings.
 * Early realms: lightning. From Foundation on your strongest root decides; every third realm
 * heaven picks the element that overcomes it, so you meet every kind.
 */
export function tribulationFor(targetRealm: number, roots: SpiritRoot[]): TribulationDef {
  if (targetRealm <= 3) return TRIBULATIONS.lightning;
  const main = [...roots].sort((a, b) => b.purity - a.purity)[0]?.element ?? "earth";
  const byRoot: Record<string, TribulationType> = { metal: "lightning", thunder: "lightning", earth: "wind", fire: "fire", wood: "fire", water: "wind", ice: "wind" };
  const cycle: TribulationType[] = ["lightning", "fire", "wind"];
  const own = byRoot[main] ?? "lightning";
  if (targetRealm % 3 === 0) return TRIBULATIONS[cycle[(cycle.indexOf(own) + 1) % 3]];
  return TRIBULATIONS[own];
}

export function hasHeartDemon(targetRealm: number): boolean {
  return T.heartDemonRealms.includes(targetRealm);
}

// --- Heart Demon trials ----------------------------------------------------------------

export type HeartChoiceKind = "embrace" | "deny" | "sever" | "companion";

export interface HeartDemonChoice {
  kind: HeartChoiceKind;
  label: string;
  hint: string;
  /** Added to the clear-win chance. */
  edge: number;
}

export interface HeartDemonScene {
  id: string;
  alignment: AlignmentType;
  title: string;
  /** Tokens: {name}, {deaths} (“One life”, “Three lives”), {crushed} (“rivals”, “three realms”), {companion}. */
  text: string;
  choices: HeartDemonChoice[];
  win: string;
  shaken: string;
  fall: string;
}

const SCENES: HeartDemonScene[] = [
  {
    id: "right_halo", alignment: "right", title: "The Hollow Halo",
    text: "Your own face smiles at you, wearing a saint's halo. Behind it a village burns: the one you did not save because the sect's name mattered more. “Admit it,” it whispers. “Your righteousness is a costume.”",
    choices: [
      { kind: "embrace", label: "Admit the stain and keep walking", hint: "Honest to your path", edge: 0.2 },
      { kind: "deny", label: "Insist you were blameless", hint: "Pride", edge: -0.15 },
      { kind: "sever", label: "Cut the vision with your sword intent", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The halo cracks and falls away. What remains is smaller, and true. Your heart is clear.",
    shaken: "You walk on, but the smell of smoke lingers in your memory.",
    fall: "You argue with your own reflection until your Qi tangles. The vision laughs as you stagger.",
  },
  {
    id: "right_teacher", alignment: "right", title: "The Teacher's Ghost",
    text: "Your first master stands before you, grey and disappointed. “{deaths}, {name}, and still you chase heaven. Did you ever ask whether heaven wants you?”",
    choices: [
      { kind: "embrace", label: "Bow, and thank him for every lesson", hint: "Gratitude", edge: 0.2 },
      { kind: "deny", label: "Tell him heaven owes you", hint: "Arrogance", edge: -0.15 },
      { kind: "sever", label: "Let the memory pass like a cloud", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "He smiles for the first time and fades into light.",
    shaken: "He turns away without a word. You are not sure what he meant.",
    fall: "His words become a thousand voices, and your breath breaks.",
  },
  {
    id: "demon_throne", alignment: "demon", title: "The Weeping Throne",
    text: "You sit on a throne of bone. Around it kneel the {crushed} you have broken, weeping. “Was it worth it?” they ask together.",
    choices: [
      { kind: "embrace", label: "“Power is my Dao. I regret nothing.”", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Step down and kneel among them", hint: "Wavering", edge: -0.15 },
      { kind: "sever", label: "Laugh, and devour the illusion", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The weeping becomes silence. The throne is yours, and so is your heart.",
    shaken: "You keep the throne, but one face among them will not stop looking at you.",
    fall: "The bones of the throne crack beneath you, and you fall with them.",
  },
  {
    id: "demon_hunger", alignment: "demon", title: "The Endless Hunger",
    text: "Your demonic Qi takes the shape of a starving beast. “Feed me more,” it growls. “More souls, more blood, or I will feed on you.”",
    choices: [
      { kind: "embrace", label: "Master it: “You are mine, not I yours.”", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Try to starve it out", hint: "Wavering", edge: -0.15 },
      { kind: "sever", label: "Bind it with a seal of will", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The beast lowers its head and curls at your feet.",
    shaken: "It obeys, for now, its eyes still hungry.",
    fall: "It bites. Dark Qi floods your meridians in all the wrong directions.",
  },
  {
    id: "villain_mirror", alignment: "villain", title: "Two Faces in the Mirror",
    text: "Two of you stand in a hall of mirrors: the beloved saint and the hidden demon. Each demands you kill the other. “Only one of us is real,” they say.",
    choices: [
      { kind: "embrace", label: "“Both of you are me.”", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Choose the saint and break the demon", hint: "Self-deceit", edge: -0.15 },
      { kind: "sever", label: "Shatter every mirror at once", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The two faces merge into one quiet smile. Nothing in you is at war any more.",
    shaken: "The mirrors break, but you catch yourself glancing at your reflection afterwards.",
    fall: "Both faces scream, and you cannot tell which voice is yours.",
  },
  {
    id: "villain_mask", alignment: "villain", title: "The Mask That Will Not Come Off",
    text: "Your noble mask has grown into your skin. Behind it, something knocks. “Let me out, {name}. Let them see.”",
    choices: [
      { kind: "embrace", label: "Wear the mask by choice, not by fear", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Claw at the mask", hint: "Panic", edge: -0.15 },
      { kind: "sever", label: "Breathe until the knocking stops", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The mask settles like silk. You decide who sees what.",
    shaken: "The knocking quiets, but does not stop.",
    fall: "The mask cracks down the middle and your Qi spills through.",
  },
  {
    id: "neutral_road", alignment: "neutral", title: "The Road Not Taken",
    text: "A small house, a garden, a quiet mortal life that ends in old age. “You could still go home,” says a gentle voice. “Why climb at all?”",
    choices: [
      { kind: "embrace", label: "“Because I choose to.”", hint: "Knowing your own heart", edge: 0.2 },
      { kind: "deny", label: "Pretend you never wanted it", hint: "Self-deceit", edge: -0.15 },
      { kind: "sever", label: "Bless that life and let it go", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The house fades with a warm light. You climb without looking back.",
    shaken: "You climb on, but sometimes you still smell that garden.",
    fall: "You linger too long at the gate, and your Qi slips away from you.",
  },
  {
    id: "neutral_rival", alignment: "neutral", title: "The Rival Who Never Was",
    text: "A cultivator with your face but none of your scars stands at the summit already. “I never wasted a day,” he sneers. “What have you been doing?”",
    choices: [
      { kind: "embrace", label: "“Living. My path is my own.”", hint: "Knowing your own heart", edge: 0.2 },
      { kind: "deny", label: "Challenge him to prove you're better", hint: "Envy", edge: -0.15 },
      { kind: "sever", label: "Ignore him and keep climbing", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "He was never there. The summit is empty and waiting for you.",
    shaken: "He fades, but the comparison stays with you a while.",
    fall: "You chase him into the mist and lose the path entirely.",
  },
];

/**
 * One vision per Heart Demon threshold, keyed to where the story stands (review: one vision repeated five
 * times and ignored the canon). The Script pushes hardest at a breakthrough, so each vision is a page of
 * the life it wrote for you. The answer true to your path changes with your path.
 */
interface RealmVision {
  title: string;
  text: string;
  /** "True to your path", by path. */
  embrace: Record<AlignmentType, string>;
  deny: string;
  sever: string;
  win: string;
  shaken: string;
  fall: string;
}

const REALM_VISIONS: Record<number, RealmVision> = {
  4: {
    title: "The Night Cloudpeak Burned",
    text: "You stand on the old stair again, ten thousand years ago. Torches climb toward you, carried by disciples you taught to hold a sword. The roofs of Cloudpeak are already burning. “You could have played your part,” says the Script, in your own voice. “Look what refusing cost them.”",
    embrace: {
      right: "“I refused so no one else would burn for a story.”",
      demon: "“Then I will take back every flame, with interest.”",
      villain: "“A good villain learns from his first ending.”",
      neutral: "“It cost me. I would still refuse.”",
    },
    deny: "Tell yourself it was all their fault",
    sever: "Close your eyes until the smoke clears",
    win: "The torches gutter one by one. What is left is the stair, and you, climbing it again by choice.",
    shaken: "The fire goes out, but you can still hear the roof beams falling.",
    fall: "You run down the stair to stop them, and the stair has no end.",
  },
  5: {
    title: "Every Thread You Cut",
    text: "Every black thread you have cut from someone's fate drifts down around you, and each one ties itself to your wrist. “A life saved from the Script is a debt,” the Script says mildly. “Someone pays it. Shall it be you, or her?” Through the mist you see the girl from the broken stair, laughing on a herb terrace.",
    embrace: {
      right: "“Then put it on my account. All of it.”",
      demon: "“Debts are for those who can't devour their creditor.”",
      villain: "“Send the bill to the hero. He can afford it.”",
      neutral: "“I cut them. I'll carry them.”",
    },
    deny: "Pretend you never cut a single thread",
    sever: "Burn the threads with Fate Sight",
    win: "The threads loosen and fall away, grey and harmless. She keeps laughing; she never knew.",
    shaken: "Most of the threads fall away. One stays knotted at your wrist, and you let it.",
    fall: "The threads pull tight, and for a heartbeat you cannot tell which life is yours.",
  },
  6: {
    title: "The Name on the Stele",
    text: "A stone stele rises from the dark with your name carved on it, and a patient chisel is scraping it away, stroke by stroke. As each stroke goes, faces you love look through you as if you were mist. “No one remembers a villain,” the Script says. “Why should they remember you?”",
    embrace: {
      right: "“Let them forget me. Let them live.”",
      demon: "“Then I will carve it into Heaven instead.”",
      villain: "“A name no one knows is the best mask there is.”",
      neutral: "“I know my name. That is enough.”",
    },
    deny: "Shout your name until they hear it",
    sever: "Let the chisel work and breathe through it",
    win: "The chisel stops. Your name is still there, crooked and plain, and someone has written it back in by hand.",
    shaken: "Your name stays, though a few strokes of it look fainter than before.",
    fall: "You forget, for a moment, what your name was, and your Qi forgets with you.",
  },
  8: {
    title: "The Boy with the Torch",
    text: "A boy of fourteen kneels at your feet with an unlit torch in his hands and an old man's eyes. He is your first disciple, on the night before. “Master,” he whispers, “the Script has offered me a long life if I light this. Tell me what to do.” You know what he did. You know what he became.",
    embrace: {
      right: "Tell him to choose freely, and that you will forgive him either way",
      demon: "Take the torch, and the long life with it",
      villain: "Tell him to light it, and remember who taught him how",
      neutral: "Tell him the truth: that you would rather he didn't",
    },
    deny: "Tell him you never loved him as a son",
    sever: "Turn away before he answers",
    win: "The boy looks at you for a long time, then sets the torch down unlit. The vision ends before you learn whether that changes anything.",
    shaken: "He lights it anyway. This time you watch without looking away.",
    fall: "The torch catches, and so does something in your chest.",
  },
  10: {
    title: "The Court of Empty Chairs",
    text: "Your court's hall is laid for a feast, every chair carved with a name you love, every chair empty. On each plate lies a single page of the Script, and every page ends the same way: “…and died, as was written, for the villain's sake.” “This is what your court is for,” the Script says. “I only finish what you started.”",
    embrace: {
      right: "Tear the pages up: “They died for no one. They live.”",
      demon: "“Then let Heaven try to take them from me.”",
      villain: "Rewrite each last line in your own hand",
      neutral: "Sit down, and wait for them to come home",
    },
    deny: "Tell yourself you never needed them",
    sever: "Blow out the lanterns one by one",
    win: "Someone pulls out a chair beside you, laughing at how serious you look. Then another, and another.",
    shaken: "The chairs fill, slowly. One stays empty a while longer than you like.",
    fall: "You read every page, and every page is true until you finish it.",
  },
  12: {
    title: "The Scribe's Kindest Offer",
    text: "A quiet scholar sets a fresh page before you, the ink still wet. On it is a life where you never refused: a beloved hero, a sect that never burned, disciples who wept at your funeral. “I can write it now,” says the Scribe gently. “Every life after yours would be smaller. You would never know.”",
    embrace: {
      right: "“A kindness that costs everyone else is no kindness.”",
      demon: "“I don't take gifts from my prey.”",
      villain: "“Lovely work. I'll keep the draft, and decline the ending.”",
      neutral: "“That isn't me. Write it for someone who wants it.”",
    },
    deny: "Take the page, just to read it",
    sever: "Let the ink dry until it means nothing",
    win: "The Scribe nods, almost relieved, and lets the page blow away into the stacks.",
    shaken: "You decline, but your eyes stay on the page a moment too long.",
    fall: "You read the first line, and the second, and lose your place in your own life.",
  },
  13: {
    title: "The Hand That Reached",
    text: "Ten thousand years ago a younger you reaches for the Script's last page, hungry and certain, and you can see everything that will follow from it. You could catch his wrist. You could let him reach. “Choose,” says no one at all. For the first time, the Script has nothing to say.",
    embrace: {
      right: "Let him reach: every life you saved began there",
      demon: "Reach with him, and pull harder",
      villain: "Smile, and guide his hand to the right line",
      neutral: "Let him go, and keep your own hand empty",
    },
    deny: "Catch his wrist and undo it all",
    sever: "Close the book between you",
    win: "He reaches, and you reach, and for a moment the two hands are the same hand. Then there is only one of you.",
    shaken: "He reaches. You are not sure, afterwards, whether you nodded.",
    fall: "You catch his wrist, and the whole long road tears like paper.",
  },
  // Past the Script: no author tempts you any more, only yourself.
  14: {
    title: "The Empty Sky",
    text: "You rise past the last star, and nothing is there. No Script, no Scribe, no eye that hates you. For two lives something above you cared how you fell. A small, tired voice, entirely your own, says: “Without it, who is going to notice?”",
    embrace: {
      right: "“The people at my table.”",
      demon: "“I will. That was always enough.”",
      villain: "“How restful. Nobody to perform for.”",
      neutral: "“Nobody. Look how much sky there is.”",
    },
    deny: "Call for the Script to answer",
    sever: "Stop listening, and climb",
    win: "The sky goes on being empty, and it is the kindest thing it has ever done for you.",
    shaken: "You climb. Now and then you catch yourself looking up for the ink.",
    fall: "You call and call, until you would have thanked it for a tribulation.",
  },
  15: {
    title: "The World in Your Hands",
    text: "A small world turns in your dantian: one river, one mountain, a village with smoke at the eaves. A woman there kneels at a shrine that has your face. “Sovereign,” she prays, “my boy is ill. Is it written that he lives?” There is a brush in your hand. You do not remember picking it up.",
    embrace: {
      right: "Put the brush down and send a physician",
      demon: "Break the shrine, and tell her to ask a healer",
      villain: "Leave a herb on her step, and no note",
      neutral: "Send rain to the herb field, and let her find it",
    },
    deny: "Write that he lives, and then the rest of his life",
    sever: "Close your hand on the world until it is quiet",
    win: "The boy sits up and asks for soup. No line anywhere says he would. You find you are weeping, and let the brush fall.",
    shaken: "The boy lives. You are careful, afterwards, not to look at what you wrote.",
    fall: "You write him a good life, and then his mother’s, and then the village’s, in a hand you have seen before.",
  },
  16: {
    title: "Before the First Word",
    text: "Dark water, perfectly still. Nothing has been written yet: no Script, no villains, no burning stair. One word will fall here and everything will follow from it. You could catch it. No one would ever suffer. No one would ever have been, either. The word is already falling.",
    embrace: {
      right: "Let it fall, for all of their sakes",
      demon: "Let it fall. You would fight every day of it again",
      villain: "Let it fall, and hold your breath for the good parts",
      neutral: "Let it fall. It was never yours to catch",
    },
    deny: "Catch the word, and spare everyone",
    sever: "Look away from the water",
    win: "The word touches the water. Ten thousand years away, a boy climbs a mountain stair two steps at a time.",
    shaken: "It falls. Your hand was half out, and you will never be sure why it stopped.",
    fall: "You close your fingers, and for one heartbeat there is no one anywhere, not even you.",
  },
  17: {
    title: "Supper at Cloudpeak",
    text: "Lamps in the hall at Cloudpeak, and everyone you love at one table. They are laughing. There is no empty seat and no one is sad, and when you say your name they look up kindly, as at a traveller. “Come in out of the cold,” someone says. They do not know you. They are happy.",
    embrace: {
      right: "Come in, sit at the end, and pass the rice",
      demon: "Laugh, pull up a stool, and start again",
      villain: "Bow, and introduce yourself for the first time",
      neutral: "Stand a while in the doorway, and be glad",
    },
    deny: "Tell them everything they owe you",
    sever: "Close the door before it hurts",
    win: "You were ready to be no one. Then a hand finds yours under the table, without looking, as it has a thousand times.",
    shaken: "You smile, and sit, and your own name is loud in your ears all through supper.",
    fall: "You say your name again, louder, and the lamps go out one by one.",
  },
};

export interface HeartDemonContext {
  alignment: AlignmentType;
  targetRealm: number;
  name: string;
  samsaraCount: number;
  crushedCount: number;
  daoHeart: number;
  /** Extra clear-win chance from prep (dishes, blessings…). */
  wardBonus: number;
  /** The closest companion, if the bond is deep enough to appear in the vision. */
  companion?: { id: string; name: string; affection: number };
}

export interface PreparedHeartScene {
  scene: HeartDemonScene;
  text: string;
  choices: (HeartDemonChoice & { winChance: number })[];
}

const rotate = <T,>(xs: T[], n: number): T[] => xs.map((_, i) => xs[(i + n) % xs.length]);

/** Small counts read as words inside a vision (“three realms”, not “3 realms”). */
const COUNT_WORDS = ["no", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];
const countWord = (n: number) => COUNT_WORDS[n] ?? String(n);
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function prepareHeartDemon(ctx: HeartDemonContext): PreparedHeartScene {
  const pool = SCENES.filter((s) => s.alignment === ctx.alignment);
  const v = REALM_VISIONS[ctx.targetRealm];
  const scene: HeartDemonScene = v
    ? {
        id: `realm_${ctx.targetRealm}`,
        alignment: ctx.alignment,
        title: v.title,
        text: v.text,
        // No labels that give the answer away, and not always in the same order: listen to the vision.
        choices: rotate(
          [
            { kind: "embrace", label: v.embrace[ctx.alignment], hint: "", edge: 0.2 },
            { kind: "deny", label: v.deny, hint: "", edge: -0.15 },
            { kind: "sever", label: v.sever, hint: "Relies on your Dao Heart", edge: 0 },
          ],
          ctx.targetRealm
        ),
        win: v.win,
        shaken: v.shaken,
        fall: v.fall,
      }
    : pool[ctx.targetRealm % pool.length] ?? SCENES[SCENES.length - 1];
  let text = scene.text
    .replace(/\{name\}/g, ctx.name || "Sovereign")
    .replace(/\{deaths\}/g, ctx.samsaraCount > 0 ? `${capital(countWord(ctx.samsaraCount + 1))} lives` : "One life")
    .replace(/\{crushed\}/g, ctx.crushedCount > 0 ? `${countWord(ctx.crushedCount)} realm${ctx.crushedCount === 1 ? "" : "s"}` : "rivals");
  const choices: HeartDemonChoice[] = [...scene.choices];
  if (ctx.companion) {
    text += ` Then ${ctx.companion.name} is there too, holding out a hand through the mist.`;
    choices.push({
      kind: "companion",
      label: `Take ${ctx.companion.name}’s hand`,
      hint: "Your bond guides you",
      edge: 0.12 + ctx.companion.affection / 600,
    });
  }
  const base = 0.35 + ctx.daoHeart / 200 + ctx.wardBonus;
  return {
    scene,
    text,
    choices: choices.map((c) => ({ ...c, winChance: Math.max(0.1, Math.min(0.95, base + c.edge)) })),
  };
}

export type HeartOutcome = "win" | "shaken" | "fall";

export function rollHeartOutcome(winChance: number, rand: () => number = Math.random): HeartOutcome {
  const r = rand();
  if (r < winChance) return "win";
  if (r < winChance + 0.25) return "shaken";
  return "fall";
}

export function heartOutcomeChance(o: HeartOutcome): number {
  return o === "win" ? T.heartDemonWin : o === "shaken" ? T.heartDemonShaken : T.heartDemonFall;
}
