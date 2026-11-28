import React from "react";
import type { Companion } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button } from "../ui";
import { sceneText } from "../ui/SceneText";
import { DaoImg } from "../DaoImg";
import { personalize } from "../../game/playerName";

export interface PendingVisit {
  companionId: string;
  text: string;
  thought: string;
  at: number;
}

/**
 * "Seeks you out": a companion's spontaneous visit arrives as its own card instead of landing in
 * the chat log mid-scene. Either answer files it under her History tab (Companion page), never in the chat.
 */
export const VisitCard: React.FC<{
  visit: PendingVisit | null;
  companion: Companion | null;
  /** A talk with her is ready: offer to go to it; otherwise the visit is just a hello with one button. */
  talkReady?: boolean;
  onLater: () => void;
  onGo: () => void;
}> = ({ visit, companion, talkReady, onLater, onGo }) => (
  <ParchmentDialog
    open={Boolean(visit && companion)}
    onClose={onLater}
    placement="center"
    closeLabel="Later"
    title={companion ? `${companion.name} seeks you out` : ""}
    subtitle={companion?.title}
    leading={
      companion ? (
        <span className="block h-11 w-11 overflow-hidden rounded-full ring-2 ring-gold/70">
          <DaoImg src={companion.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
        </span>
      ) : undefined
    }
    footer={
      // A talk waiting with her: go to her or later. Just a hello (playtest: "Go to her" led nowhere new):
      // one button, since there is nothing more to go to.
      talkReady ? (
        <div className="grid grid-cols-2 gap-2.5">
          <Button variant="ghost" onClick={onLater}>
            Later
          </Button>
          <Button variant="gold" fx="shimmer" onClick={onGo}>
            {companion?.gender === "male" ? "Talk with him" : "Talk with her"}
          </Button>
        </div>
      ) : (
        <Button variant="gold" block onClick={onLater}>
          Until later
        </Button>
      )
    }
  >
    {visit && (
      <div className="space-y-3 py-1">
        <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">{sceneText(personalize(visit.text))}</p>
        {visit.thought && (
          <p className="border-l-2 border-[#593b8b]/50 pl-3 text-[12.5px] italic leading-relaxed text-[#593b8b]">
            {personalize(visit.thought)}
          </p>
        )}
        <p className="text-[11px] text-ink-3">This stays in your history with {companion?.name}.</p>
      </div>
    )}
  </ParchmentDialog>
);
