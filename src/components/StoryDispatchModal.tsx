import React from "react";
import { Companion, StoryDispatchEvent } from "../types/game";
import { DaoImg } from "./DaoImg";
import { Button, Seal } from "./ui";
import { ChoiceList } from "./cultivate/ChoiceList";
import { ParchmentDialog } from "./cultivate/ParchmentDialog";

interface StoryDispatchModalProps {
  dispatch: StoryDispatchEvent | null;
  companions: Companion[];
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
  onResolve,
  onDefer,
}) => {
  // Keep the last dispatch around while the dialog animates out.
  const lastRef = React.useRef<StoryDispatchEvent | null>(dispatch);
  if (dispatch) lastRef.current = dispatch;
  const d = dispatch ?? lastRef.current;
  const speaker = d?.speakerId ? companions.find((c) => c.id === d.speakerId) : undefined;

  return (
    <ParchmentDialog
      open={Boolean(dispatch)}
      onClose={onDefer}
      z={55}
      title={d?.title ?? ""}
      subtitle={d?.subtitle}
      closeLabel="Save dispatch for later"
      leading={
        speaker ? (
          <DaoImg
            src={speaker.portraitUrl}
            alt={speaker.name}
            className="h-11 w-11 shrink-0 rounded-md object-cover object-top shadow-[0_0_0_1px_var(--thread)]"
          />
        ) : (
          <Seal glyph={d ? CATEGORY_GLYPH[d.category] ?? "訊" : "訊"} tone="vermilion" size={34} stamp />
        )
      }
      footer={
        <Button variant="quiet" size="sm" block onClick={onDefer}>
          Keep it in the Journal for later
        </Button>
      }
    >
      {d && (
        <>
          <p className="text-[13.5px] leading-relaxed text-ink-2">{d.text}</p>
          <ChoiceList
            className="mt-3"
            prompt="Your decree"
            choices={d.choices.map((c) => ({ label: c.tag, tone: c.type }))}
            onChoose={(idx) => onResolve(d.id, idx)}
          />
        </>
      )}
    </ParchmentDialog>
  );
};
