import React from "react";
import { LoreLinked } from "./LoreText";

/** An action of the player's own: `*You admit you cannot whistle.*`, `*Your hand finds hers.*` */
const PLAYER_ACTION = /^\*\s*(You|Your)\b/;

/**
 * Story prose in the house style: *actions* in italics, “speech” plain. The player's own beats
 * (actions starting with "You"/"Your") get their own line in jade with a side rule, so it is always
 * clear when the Sovereign acts or speaks and when she answers (Nov 2026 playtest).
 */
export function sceneText(text: string, actionClassName = "text-ink-3"): React.ReactNode[] {
  const parts = text.split(/(\*[^*\n]+\*)/g);
  // What the passage said before this part: a name is linked once per passage, plain or in italics.
  const before = (i: number) => (i ? parts.slice(0, i).join("") : undefined);
  return parts.map((seg, i) => {
    const isAction = seg.length > 2 && seg.startsWith("*") && seg.endsWith("*");
    if (!isAction) {
      // Text right after the player's own line starts on the next line: drop its leading space.
      const afterPlayer = i > 0 && PLAYER_ACTION.test(parts[i - 1]);
      return <LoreLinked key={i} text={afterPlayer ? seg.replace(/^\s+/, "") : seg} before={before(i)} />;
    }
    if (PLAYER_ACTION.test(seg)) {
      return (
        <span key={i} className="my-1 block border-l-2 border-jade/60 pl-2 italic text-jade">
          <LoreLinked text={seg.slice(1, -1).trim()} before={before(i)} />
        </span>
      );
    }
    return (
      <em key={i} className={actionClassName}>
        <LoreLinked text={seg.slice(1, -1)} before={before(i)} />
      </em>
    );
  });
}
