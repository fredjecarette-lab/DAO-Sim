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
  fire: { type: "fire", minigame: "tribFire", name: "Heart-Burning Fire", glyph: "火", intro: "Heavenly fire falls like rain and crawls toward your dantian, hunting the cracks in your foundation.", howTo: "Tap each spark before it reaches your centre.", wardHint: "Frost Lotus Marrow Pill · Heaven-Stabilizing Ward" },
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
  /** Tokens: {name} {deaths} {crushed} {companion}. */
  text: string;
  choices: HeartDemonChoice[];
  win: string;
  shaken: string;
  fall: string;
}

const SCENES: HeartDemonScene[] = [
  {
    id: "right_halo", alignment: "right", title: "The Hollow Halo",
    text: "Your own face smiles at you, wearing a saint's halo. Behind it a village burns — the one you did not save because the sect's name mattered more. \"Admit it,\" it whispers. \"Your righteousness is a costume.\"",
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
    text: "Your first master stands before you, grey and disappointed. \"{deaths} lives, {name}, and still you chase heaven. Did you ever ask whether heaven wants you?\"",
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
    text: "You sit on a throne of bone. Around it kneel the {crushed} you have broken, weeping. \"Was it worth it?\" they ask together.",
    choices: [
      { kind: "embrace", label: "\"Power is my Dao. I regret nothing.\"", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Step down and kneel among them", hint: "Wavering", edge: -0.15 },
      { kind: "sever", label: "Laugh, and devour the illusion", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The weeping becomes silence. The throne is yours, and so is your heart.",
    shaken: "You keep the throne, but one face among them will not stop looking at you.",
    fall: "The bones of the throne crack beneath you, and you fall with them.",
  },
  {
    id: "demon_hunger", alignment: "demon", title: "The Endless Hunger",
    text: "Your demonic Qi takes the shape of a starving beast. \"Feed me more,\" it growls. \"More souls, more blood, or I will feed on you.\"",
    choices: [
      { kind: "embrace", label: "Master it: \"You are mine, not I yours.\"", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Try to starve it out", hint: "Wavering", edge: -0.15 },
      { kind: "sever", label: "Bind it with a seal of will", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The beast lowers its head and curls at your feet.",
    shaken: "It obeys, for now, its eyes still hungry.",
    fall: "It bites. Dark Qi floods your meridians in all the wrong directions.",
  },
  {
    id: "villain_mirror", alignment: "villain", title: "Two Faces in the Mirror",
    text: "Two of you stand in a hall of mirrors: the beloved saint and the hidden demon. Each demands you kill the other. \"Only one of us is real,\" they say.",
    choices: [
      { kind: "embrace", label: "\"Both of you are me.\"", hint: "True to your path", edge: 0.2 },
      { kind: "deny", label: "Choose the saint and break the demon", hint: "Self-deceit", edge: -0.15 },
      { kind: "sever", label: "Shatter every mirror at once", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The two faces merge into one quiet smile. Nothing in you is at war any more.",
    shaken: "The mirrors break, but you catch yourself glancing at your reflection afterwards.",
    fall: "Both faces scream, and you cannot tell which voice is yours.",
  },
  {
    id: "villain_mask", alignment: "villain", title: "The Mask That Will Not Come Off",
    text: "Your noble mask has grown into your skin. Behind it, something knocks. \"Let me out, {name}. Let them see.\"",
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
    text: "A small house, a garden, a quiet mortal life that ends in old age. \"You could still go home,\" says a gentle voice. \"Why climb at all?\"",
    choices: [
      { kind: "embrace", label: "\"Because I choose to.\"", hint: "Knowing your own heart", edge: 0.2 },
      { kind: "deny", label: "Pretend you never wanted it", hint: "Self-deceit", edge: -0.15 },
      { kind: "sever", label: "Bless that life and let it go", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "The house fades with a warm light. You climb without looking back.",
    shaken: "You climb on, but sometimes you still smell that garden.",
    fall: "You linger too long at the gate, and your Qi slips away from you.",
  },
  {
    id: "neutral_rival", alignment: "neutral", title: "The Rival Who Never Was",
    text: "A cultivator with your face but none of your scars stands at the summit already. \"I never wasted a day,\" he sneers. \"What have you been doing?\"",
    choices: [
      { kind: "embrace", label: "\"Living. My path is my own.\"", hint: "Knowing your own heart", edge: 0.2 },
      { kind: "deny", label: "Challenge him to prove you're better", hint: "Envy", edge: -0.15 },
      { kind: "sever", label: "Ignore him and keep climbing", hint: "Relies on Dao Heart", edge: 0 },
    ],
    win: "He was never there. The summit is empty and waiting for you.",
    shaken: "He fades, but the comparison stays with you a while.",
    fall: "You chase him into the mist and lose the path entirely.",
  },
];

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

export function prepareHeartDemon(ctx: HeartDemonContext): PreparedHeartScene {
  const pool = SCENES.filter((s) => s.alignment === ctx.alignment);
  const scene = pool[ctx.targetRealm % pool.length] ?? SCENES[SCENES.length - 1];
  let text = scene.text
    .replace(/\{name\}/g, ctx.name || "Sovereign")
    .replace(/\{deaths\}/g, ctx.samsaraCount > 0 ? `${ctx.samsaraCount + 1}` : "One")
    .replace(/\{crushed\}/g, ctx.crushedCount > 0 ? `${ctx.crushedCount} realm${ctx.crushedCount === 1 ? "" : "s"}` : "rivals");
  const choices: HeartDemonChoice[] = [...scene.choices];
  if (ctx.companion) {
    text += ` Then ${ctx.companion.name} is there too, holding out a hand through the mist.`;
    choices.push({
      kind: "companion",
      label: `Take ${ctx.companion.name}'s hand`,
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
