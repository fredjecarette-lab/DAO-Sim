// The Empress at the throne's left (game/throne.ts): what she says when she stays a grave ruling against her lean
// (once a chapter), by her nature. One line is chosen per case. {name} is the player.
import type { CompanionNature } from "../../types/companionStory";

export const EMPRESS_VETO: Record<CompanionNature, string[]> = {
  pure: [
    "“Wait.” *She lays her hand over yours before the seal can fall.* “Not this one, {name}. Whatever they did, this is not who we are. Hear me first.”",
    "*She rises from the second seat, which she has never done in open court.* “My lord. Seal this, and the provinces will remember it longer than any of us live. Choose mercy, and let me be the one who was wrong about them.”",
    "“Please.” *Quietly, for you alone.* “You asked me to sit beside you so that someone would tell you when you were wrong. I am telling you.”",
  ],
  grey: [
    "*Her fan closes with a click that silences the hall.* “A moment, my lord. That ruling is honest, and honesty is expensive. I know a cheaper road to the same place.”",
    "“Before you seal it.” *She leans close, smiling for the court, murmuring for you.* “There is a better bargain on the table. Let me show you, and then do as you like.”",
    "*She taps the arm of her chair twice, an old signal between you.* “Not yet, {name}. Everyone in this hall will pay for that ruling, and none of them will thank you for it. I would rather we were the ones paid.”",
  ],
  wicked: [
    "*She laughs, softly, and the hall goes still.* “Oh, my lord. So gentle. They came here to kneel before a throne, not a temple. Let me remind them which.”",
    "“No.” *She does not rise; she does not need to.* “Not this one. Give them that and they will be back for more by spring. Give them to me instead.”",
    "*Her nails rest on the seal’s edge, holding it from falling.* “Darling. You are kind to everyone. Be kind to me instead, and rule it my way.”",
  ],
};

/**
 * Each realm maiden's own stay, in her voice, for when she sits at the throne's left as Empress (she came home to
 * Cloudpeak after the wedding). Shown in place of her nature's lines; the same one each time a case is heard.
 */
export const EMPRESS_VETO_BY_MAIDEN: Record<string, string[]> = {
  yunxi: [
    "*The mist at her sleeves goes cold and still before she speaks.* “No, {name}.” *Gently, for you alone.* “I have kept a valley for a century by never deciding in a hurry what could not be undone. Hear the other road first.”",
    "“A guardian’s first duty is to the ones who cannot stand at the gate.” *She lays her hand on the seal.* “They are standing in front of you now. Look again.”",
  ],
  chilian: [
    "*She plants her bare feet on the step below the throne, which no Empress has ever done.* “Boy. Look at me, not them.” *Very low:* “I know what you are about to do and I know you’ll regret it by supper. Rule it again. Kinder. You can afford it.”",
    "“Truth Spring rules, {name}.” *She smiles for the court and murmurs for you.* “Say what you actually want out loud. If it still sounds like that, seal it. It won’t.”",
  ],
  lengshuang: [
    "“Hold.” *Her gauntlet closes over the seal, and frost runs along its edge.* “We have signed rulings in haste and read the crews’ names after. Do not make Us read these.” *Quietly:* “That is all. Choose again.”",
    "*She does not raise her voice; the hall cools by a degree.* “In Frostveil a ruling that cannot be undone is read three times before it is sealed. This is the second reading, Sovereign. Listen to it.”",
  ],
  fengzhi: [
    "*Her fan stops the seal a finger’s width above the wax.* “We have priced this ruling, darling, and it is ruinous. Not in stones. In what the provinces will say we are.” *Sweetly:* “Let Us find you a better bargain.”",
    "“Linyu would mark this in red.” *She taps the petition.* “Three errors in one seal. We will not let you sign it until you have corrected at least two.”",
  ],
  xuanji: [
    "“Mm. Not that one, young man.” *She sets a cup of tea beside the seal, which is how the Sanctuary stops a ruling.* “Drink first. Nobody is judged before tea. Then judge them as you would want to be.”",
    "*She lays two fingers on your wrist, as if taking your pulse.* “Too fast.” *Quietly:* “You are angry, and they are frightened, and neither is a reason. Let it cool by one cup.”",
  ],
  fengling: [
    "“Oi.” *She grabs your wrist, seal and all, in front of the whole court.* “I’ve seen that ruling made in a war tent. I’ve buried what came after.” *Gruff:* “Do it the long way, villain. I’ll march it with you.”",
    "*She drums twice on the arm of her seat, the camp signal to halt.* “Camp law: you don’t hang a man for the cook’s crime.” *Lower:* “Find the cook. Then decide.”",
  ],
  yemo: [
    "*Her gilded nail rests on the seal, and does not let it fall.* “Darling. In the Abyss We would do exactly that.” *A slow smile.* “That is why you must not. You did not climb out of a grave to rule like Us.”",
    "“A moment.” *She does not rise; she never needs to.* “Twelve hundred years I made rulings like that one, and every one of them is still on the market tablet, with the odds.” *Softly:* “Make a better one. We will watch.”",
  ],
  huaqing: [
    "*One finger lifts. The hall stops.* “Not yet.” *To you, perfectly level:* “I have read three thousand years of verdicts sealed in a hurry, and buried a husband under one. The throne shall not be hurried. Read it again.”",
    "“In the Upper Heavens nothing that matters is sealed before it is written twice.” *She slides a blank page across to you.* “Write the other ruling. Then choose between them. I shall wait.”",
  ],
  xinglan: [
    "“I’ve read how this goes.” *She closes her hand over the seal.* “Not in any chart: in every history I ever had to copy out. It ends worse than you think.” *Quietly:* “Surprise me instead. You always can.”",
    "*She lays a slip of paper on the petition: one line in her neat hand.* ‘You are about to do what the Script would have written for you.’ *She does not look up.* “Don’t give it the satisfaction.”",
  ],
  chiyue: [
    "*She laughs, low, and every candle in the hall leans towards her.* “Boy. I tore the sky over a ruling like that, and it was the wrong one.” *Her crimson nail taps the seal.* “Learn from your elders. Once.”",
    "“No.” *She does not bother to rise.* “I’ve buried three Monarchs who sealed things like that. They were all very sure of themselves.” *A slow sip.* “Try again, and I’ll pretend I didn’t see the first one.”",
  ],
};

/** A line for this case (the same one each time the case is heard): the Empress's own when she has lines here, else her nature's. */
export function empressVetoLine(nature: CompanionNature, petitionId: string, companionId?: string): string {
  const lines = (companionId && EMPRESS_VETO_BY_MAIDEN[companionId]) || EMPRESS_VETO[nature];
  let h = 0;
  for (const ch of petitionId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return lines[h % lines.length];
}
