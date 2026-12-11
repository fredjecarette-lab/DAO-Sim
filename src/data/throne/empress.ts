// The Empress at the throne's left (game/throne.ts): what she says when she stays a grave ruling against her lean
// (once a chapter), by her nature. One line is chosen per case. {name} is the player.
import type { CompanionNature } from "../../types/companionStory";

export const EMPRESS_VETO: Record<CompanionNature, string[]> = {
  pure: [
    "“Wait.” *She lays her hand over yours before the seal can fall.* “Not this one, {name}. Whatever they did, this is not who we are. Hear me first.”",
    "*She rises from the second seat, which she has never done in open court.* “My lord. Seal this, and the valley will remember it longer than any of us live. Choose mercy, and let me be the one who was wrong about them.”",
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
    "*Her nails rest on the seal's edge, holding it from falling.* “Darling. You are kind to everyone. Be kind to me instead, and rule it my way.”",
  ],
};

/** A line for this case (the same one each time the case is heard). */
export function empressVetoLine(nature: CompanionNature, petitionId: string): string {
  const lines = EMPRESS_VETO[nature];
  let h = 0;
  for (const ch of petitionId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return lines[h % lines.length];
}
