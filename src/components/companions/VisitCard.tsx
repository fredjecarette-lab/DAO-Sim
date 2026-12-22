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
  /** A talk with her is ready: offer to go to it. */
  talkReady?: boolean;
  /** Else a bond scene, a tale chapter or an Unwritten step waits: offer her Story page. Else only “Later”. */
  storyReady?: boolean;
  onLater: () => void;
  onGo: () => void;
  onStory: () => void;
}> = ({ visit, companion, talkReady, storyReady, onLater, onGo, onStory }) => (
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
      // A talk waiting with her: go to it; else a story beat: her Story page. With nothing to continue, the
      // card only closes (owner, Dec 2026: “Visit her” led to a page with nothing waiting).
      talkReady || storyReady ? (
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={onLater}>
            Later
          </Button>
          {talkReady ? (
            <Button variant="gold" fx="shimmer" onClick={onGo}>
              {companion?.gender === "male" ? "Talk with him" : "Talk with her"}
            </Button>
          ) : (
            <Button variant="gold" fx="shimmer" onClick={onStory}>
              {companion?.gender === "male" ? "His story" : "Her story"}
            </Button>
          )}
        </div>
      ) : (
        <Button variant="ghost" className="w-full" onClick={onLater}>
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
        <p className="text-[11px] text-ink-3">Kept in {companion?.name}’s history</p>
      </div>
    )}
  </ParchmentDialog>
);
