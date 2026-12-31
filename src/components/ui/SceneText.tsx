import React from "react";
import { LoreLinked } from "./LoreText";

/** An action of the player's own: `*You admit you cannot whistle.*`, `*Your hand finds hers.*` */
const PLAYER_ACTION = /^\*\s*(You|Your)\b/;

/** A word leaned on inside “speech” (`“How did you *know*?”`) is not an action: it stays in the speech, in italics. */
const STRESS = /\uE000([^\uE001]*)\uE001/g;
const markStress = (text: string) => (text.includes("*") ? text.replace(/“[^“”]*”/g, (q) => q.replace(/\*([^*\n]+)\*/g, "\uE000$1\uE001")) : text);
const unmark = (text: string) => text.replace(STRESS, "$1");

/**
 * Story prose in the house style: *actions* in italics, “speech” in full ink and a touch heavier than the
 * narration around it (scene-speech / scene-narr, index.css). The player's own beats
 * (actions starting with "You"/"Your") get their own line in jade with a side rule, so it is always
 * clear when the Sovereign acts or speaks and when she answers (Nov 2026 playtest).
 */
export function sceneText(text: string, actionClassName = "text-ink-3"): React.ReactNode[] {
  const parts = markStress(text).split(/(\*[^*\n]+\*)/g);
  // What the passage said before this part: a name is linked once per passage, plain or in italics.
  const before = (i: number) => (i ? unmark(parts.slice(0, i).join("")) : undefined);
  return parts.map((seg, i) => {
    const isAction = seg.length > 2 && seg.startsWith("*") && seg.endsWith("*");
    if (!isAction) {
      // Text right after the player's own line starts on the next line: drop its leading space.
      const afterPlayer = i > 0 && PLAYER_ACTION.test(parts[i - 1]);
      const body = afterPlayer ? seg.replace(/^\s+/, "") : seg;
      // “Speech” stands out from the narration around it (Dec 2026 playtest: “make it clear when we have dialogue”).
      const bits = body.split(/(“[^“”]*”)/g).filter(Boolean);
      if (bits.length === 1 && !bits[0].startsWith("“")) return <LoreLinked key={i} text={body} before={before(i)} />;
      let lead = before(i) ?? "";
      return (
        <React.Fragment key={i}>
          {bits.map((b, j) => {
            const prior = lead;
            lead += unmark(b);
            return (
              <span key={j} className={b.startsWith("“") ? "scene-speech" : "scene-narr"}>
                {b.split(STRESS).map((x, n) => (n % 2 ? <em key={n}>{x}</em> : x ? <LoreLinked key={n} text={x} before={prior || undefined} /> : null))}
              </span>
            );
          })}
        </React.Fragment>
      );
    }
    if (PLAYER_ACTION.test(seg)) {
      return (
        <span key={i} className="my-1 block border-l-2 border-jade/60 pl-2 italic text-jade">
          <LoreLinked text={unmark(seg.slice(1, -1).trim())} before={before(i)} />
        </span>
      );
    }
    return (
      <em key={i} className={actionClassName}>
        <LoreLinked text={unmark(seg.slice(1, -1))} before={before(i)} />
      </em>
    );
  });
}

/** A passage of story: paragraphs on blank lines, *actions*, “speech” and the player's own beats as sceneText draws them. */
export const StoryText: React.FC<{ text: string; className?: string; paraClassName?: string; actionClassName?: string }> = ({
  text,
  className,
  paraClassName = "text-[13.5px] leading-relaxed text-ink",
  actionClassName,
}) => (
  <div className={["space-y-2", className].filter(Boolean).join(" ")}>
    {text.split(/\n\n+/).map((para, i) => (
      <p key={i} className={paraClassName}>
        {sceneText(para, actionClassName)}
      </p>
    ))}
  </div>
);
