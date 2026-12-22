import React, { useEffect, useState } from "react";
import type { Companion } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button } from "../ui";
import { sceneText } from "../ui/SceneText";
import { DaoImg } from "../DaoImg";
import { personalize } from "../../game/playerName";
import { visitArrival } from "./storyWaiting";

export interface PendingVisit {
  companionId: string;
  text: string;
  thought: string;
  at: number;
}

/**
 * "Seeks you out": a companion's spontaneous visit arrives as its own card instead of landing in
 * the chat log mid-scene. Either answer files it under her History tab (Companion page), never in the chat.
 * A note that asks you somewhere (“Come to the spring”) offers “Go to her”: her arrival plays on the card and is
 * filed with the note (`arrived`).
 */
export const VisitCard: React.FC<{
  visit: PendingVisit | null;
  companion: Companion | null;
  /** A talk with her is ready: offer to go to it. */
  talkReady?: boolean;
  /** Else a bond scene, a tale chapter or an Unwritten step waits: offer her Story page. Else only “Later”. */
  storyReady?: boolean;
  /** Closed; `arrived` is her arrival when you went to her. */
  onLater: (arrived?: string) => void;
  onGo: () => void;
  onStory: (arrived?: string) => void;
}> = ({ visit, companion, talkReady, storyReady, onLater, onGo, onStory }) => {
  const arrival = visitArrival(visit);
  const [went, setWent] = useState(false);
  useEffect(() => setWent(false), [visit?.at]);
  const he = companion?.gender === "male";
  const arrived = went && arrival ? arrival : undefined;
  const later = () => onLater(arrived);
  // Before you go: a waiting talk first; else her invitation (go to her); else a story beat; else only “Until later”.
  // After you went: her story if one waits, else the card closes (owner, Dec 2026: “Visit her” led to a page with
  // nothing waiting).
  const footer = arrived ? (
    storyReady ? (
      <div className="grid grid-cols-2 gap-2">
        <Button variant="ghost" onClick={later}>
          Until later
        </Button>
        <Button variant="gold" fx="shimmer" onClick={() => onStory(arrived)}>
          {he ? "His story" : "Her story"}
        </Button>
      </div>
    ) : (
      <Button variant="ghost" className="w-full" onClick={later}>
        Until later
      </Button>
    )
  ) : talkReady || arrival || storyReady ? (
    <div className="grid grid-cols-2 gap-2">
      <Button variant="ghost" onClick={later}>
        Later
      </Button>
      {talkReady ? (
        <Button variant="gold" fx="shimmer" onClick={onGo}>
          {he ? "Talk with him" : "Talk with her"}
        </Button>
      ) : arrival ? (
        <Button variant="gold" fx="shimmer" onClick={() => setWent(true)}>
          {he ? "Go to him" : "Go to her"}
        </Button>
      ) : (
        <Button variant="gold" fx="shimmer" onClick={() => onStory()}>
          {he ? "His story" : "Her story"}
        </Button>
      )}
    </div>
  ) : (
    <Button variant="ghost" className="w-full" onClick={later}>
      Until later
    </Button>
  );
  return (
    <ParchmentDialog
      open={Boolean(visit && companion)}
      onClose={later}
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
      footer={footer}
    >
      {visit && (
        <div className="space-y-3 py-1">
          <p className="whitespace-pre-wrap text-[14px] leading-relaxed text-ink">{sceneText(personalize(arrived ?? visit.text))}</p>
          {!arrived && visit.thought && (
            <p className="border-l-2 border-[#593b8b]/50 pl-3 text-[12.5px] italic leading-relaxed text-[#593b8b]">
              {personalize(visit.thought)}
            </p>
          )}
          <p className="text-[11px] text-ink-3">Kept in {companion?.name}’s history</p>
        </div>
      )}
    </ParchmentDialog>
  );
};
