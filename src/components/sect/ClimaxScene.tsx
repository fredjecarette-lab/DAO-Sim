// A chapter climax played as a court scene (game/throne.ts resolveClimax, src/data/throne/climaxes.ts): full screen
// with ✕ over the story scroll, the beat's own painting behind it, one speaker a page. Offices speak through their
// holders, "empress" through the Principal Consort; an empty seat reads its narration instead.
import React, { useMemo, useState } from "react";
import type { GameState } from "../../types/game";
import type { ClimaxScene as ClimaxSceneDef } from "../../types/throne";
import { resolveClimax } from "../../game/throne";
import { personalize } from "../../game/playerName";
import { Button } from "../ui";
import { Portrait } from "../companions/shared";
import { WeddingFrame, WeddingProse } from "../companions/WeddingPages";

export const ClimaxScene: React.FC<{
  game: GameState;
  scene: ClimaxSceneDef;
  /** The beat's painting (16:9). */
  art: string;
  title: string;
  onClose: () => void;
}> = ({ game, scene, art, title, onClose }) => {
  // The cast is fixed as the scene opens.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const pages = useMemo(() => resolveClimax(game, scene), [scene]);
  const [i, setI] = useState(0);
  const page = pages[Math.min(i, pages.length - 1)];
  const last = i >= pages.length - 1;
  if (!page) return null;
  return (
    <WeddingFrame
      stage="proposal"
      art={art}
      wide
      glyph="朝"
      title={title}
      onClose={onClose}
      footer={
        <Button variant="gold" fx={last ? "shimmer" : undefined} block onClick={() => (last ? onClose() : setI(i + 1))}>
          {last ? "Back to the story" : "Continue"}
        </Button>
      }
    >
      <div key={i} className="anim-unroll">
        {page.c && (
          <div className="mb-2 flex items-center gap-2.5">
            <Portrait c={page.c} round className="h-11 w-11 ring-2 ring-gold" />
            <p className="min-w-0 text-[12.5px] font-semibold leading-tight text-ink-2">
              {page.c.name}
              {page.role && <span className="block text-[11.5px] font-normal text-ink-3">{page.role}</span>}
            </p>
          </div>
        )}
        <WeddingProse text={personalize(page.text)} />
        <p className="mt-4 text-center text-[11px] tabular-nums text-ink-3">
          {i + 1} / {pages.length}
        </p>
      </div>
    </WeddingFrame>
  );
};
