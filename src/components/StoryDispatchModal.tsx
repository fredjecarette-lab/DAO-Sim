import { walkMessage, walkRewardLine } from "../game/walkRewards";
import React from "react";
import { sceneText } from "./ui/SceneText";
import { Companion, StoryDispatchEvent } from "../types/game";
import { DaoImg } from "./DaoImg";
import { Button, Seal } from "./ui";
import { ChoiceList } from "./cultivate/ChoiceList";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";
import { laterText } from "../data/storyQuests";
import { choiceWords } from "./story/storyShared";
import { smallArt } from "../utils/smallArt";

/** *Actions* in italics (house style). */
const Actions: React.FC<{ text: string }> = ({ text }) => (
  <>
    {sceneText(text)}
  </>
);

interface StoryDispatchModalProps {
  dispatch: StoryDispatchEvent | null;
  companions: Companion[];
  /** For outcomes that read the player's story (msgAfter). */
  storyFlags?: string[];
  /** What a choice pays now (grown to your realm: game/walkRewards.ts). */
  rewardOf: (ch: StoryDispatchEvent["choices"][number]) => { qi?: number; stones?: number };
  onResolve: (dispatchId: string, choiceIndex: number) => void;
  onDefer: () => void;
}

const CATEGORY_GLYPH: Record<StoryDispatchEvent["category"], string> = {
  companion: "緣",
  sect: "宗",
  wilds: "野",
  rival: "敵",
};

/** A story dispatch (side scene) with its decree choices. Closing keeps it in the Journal inbox. */
export const StoryDispatchModal: React.FC<StoryDispatchModalProps> = ({
  dispatch,
  companions,
  storyFlags = [],
  rewardOf,
  onResolve,
  onDefer,
}) => {
  // After a decree the dialog shows how it turned out, until the player closes it (Session 7).
  const [picked, setPicked] = React.useState<{ id: string; idx: number; flags: string[]; paid: string } | null>(null);
  // Keep the last dispatch around while the dialog animates out.
  const lastRef = React.useRef<StoryDispatchEvent | null>(dispatch);
  if (dispatch) lastRef.current = dispatch;
  const d = dispatch ?? lastRef.current;
  const speaker = d?.speakerId ? companions.find((c) => c.id === d.speakerId) : undefined;

  return (
    <ParchmentDialog
      open={Boolean(dispatch)}
      onClose={onDefer}
      // A story event: full screen like every story moment (consistency pass; it was a pull-up sheet).
      fullscreen
      width="lg"
      z={56}
      title={d?.title ?? ""}
      subtitle={d?.subtitle}
      closeLabel="Save dispatch for later"
      leading={
        speaker ? (
          <DaoImg
            src={smallArt(speaker.portraitUrl) ?? speaker.portraitUrl}
            alt={speaker.name}
            className="h-11 w-11 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
          />
        ) : (
          <Seal glyph={d ? CATEGORY_GLYPH[d.category] ?? "訊" : "訊"} tone="vermilion" size={34} stamp="moment" />
        )
      }
      // The ✕ keeps it for later; once decreed, Close ends it.
      footer={
        picked && picked.id === d?.id ? (
          <Button variant="primary" size="sm" block onClick={onDefer}>
            Close
          </Button>
        ) : undefined
      }
      // The text up top, the decree at the foot of the page (no painting here: a short scene left most of the
      // screen as blank paper under its choices).
      bodyClassName="flex min-h-full flex-col"
    >
      {d && (
        <>
          <p className="whitespace-pre-line text-[13.5px] leading-relaxed text-ink-2"><Actions text={d.text} /></p>
          {picked && picked.id === d.id ? (
            <div className="mt-3 border-l-2 border-gold/60 pl-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#8a6418]">{choiceWords(d.choices[picked.idx]?.tag ?? "")}</p>
              <p className="mt-1 text-[13.5px] leading-relaxed text-ink">
                <Actions text={walkMessage(laterText(d.choices[picked.idx]?.msg ?? "", d.choices[picked.idx]?.msgAfter, picked.flags))} />
              </p>
              {picked.paid && <p className="mt-2 text-[12px] font-semibold tabular-nums text-jade">{picked.paid}</p>}
            </div>
          ) : (
            <ChoiceList
              className="mt-auto pt-3"
              prompt="Your decree"
              choices={d.choices.map((c) => ({ label: c.tag, tone: c.type }))}
              onChoose={(idx) => {
                setPicked({ id: d.id, idx, flags: storyFlags, paid: walkRewardLine(rewardOf(d.choices[idx])) });
                onResolve(d.id, idx);
              }}
            />
          )}
        </>
      )}
    </ParchmentDialog>
  );
};
