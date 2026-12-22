// Under your shadow (game/shadow.ts, shadowEcho): one line added to the word of a threat, setting it beside your life.
// The game picks at most one: your wife is the one in danger; a wedding this week ({bride}); a realm you took in the
// last days ({realm}); a companion who has just turned from the Script's part ({freed}); else, now and then, the
// season's weather. Every placeholder of the threat ({who}, {they}, {region}, {foe}) works here too.
import type { Season } from "../seasons/types";

export const SHADOW_ECHOES: { wife: string[]; wedding: string[]; conquest: string[]; unwritten: string[] } & Record<Season, string[]> = {
  wife: [
    "{who} is your wife. Whoever sent {foe} knows it; that is why they came.",
    "They looked for the ring on {their} hand before they drew. They mean to reach you through {them}. They have chosen badly which of you to fear.",
    "Somewhere in the Script there is still a page on which {who} never married you. Someone has come to {region} to write it.",
  ],
  wedding: [
    "It is not seven days since you wed {bride}. Whoever sent {foe} counted on a mountain still drunk on the feast.",
    "The wedding lanterns for {bride} still hang along the Cloudpeak steps. Someone wanted this week remembered for something else.",
    "{bride} hears the word over your shoulder and hands you your sword before you ask for it.",
  ],
  conquest: [
    "{realm} opened its gates to you days ago. The Script keeps its accounts quickly; it seems it means to collect in {region}.",
    "Since {realm} fell, every enemy you have left has been looking for somewhere softer to strike.",
    "The ink of your seal over {realm} is barely dry. This is the answer.",
  ],
  unwritten: [
    "Since {freed} stepped off the page Heaven wrote, its margins have been restless. This has the same cold hand in it.",
    "The word comes days after {freed} refused the part the Script gave. You have never believed in coincidence.",
  ],
  winter: [
    "Snow lies on the passes into {region}. It will slow you. It is slowing them too.",
    "The first hard frost has come. Whoever chose this night chose it so the cold would do half their work.",
  ],
  spring: [
    "The spring rains have flooded the low roads of {region}; the word took twice as long as it should.",
    "The plum trees are in flower all along the way. It seems wrong. It is.",
  ],
  summer: [
    "The heat lies heavy on {region}. The cicadas have gone quiet, and in that country that means blood.",
    "It is high summer and the nights are short. They will want it done before dawn.",
  ],
  autumn: [
    "The harvest is half in across {region}. Whatever happens, it happens among the stubble and the drying racks.",
    "The leaves are turning on the roads into {region}, and the wind carries smoke that is not from the harvest fires.",
  ],
};
