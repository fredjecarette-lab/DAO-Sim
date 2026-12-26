import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { unwrittenNightBlock, unwrittenNightFor, unwrittenNightSeen, UNWRITTEN_NIGHT_TUNING } from "../../game/unwrittenNights";
import { unwrittenProgress } from "../../game/unwritten";
import { lingerieUnlocked } from "../../data/companionIllustrations";
import { shortName } from "../../data/domains";
import { Button, Panel, ScrollHeader, Seal } from "../ui";
import { ReqChip } from "./shared";
import { nightLook } from "./maidenLook";
import { NightScene } from "./NightScene";

/** Her two oil paintings (unwrittennights/<id>_front|back): the original full screen, a smaller copy on her page. */
export const unwrittenNightArt = (id: string, side: "front" | "back" | "dawn", tile = false) => artFor("unwrittennights", `${id}_${side}`, tile ? "mid" : false);

/**
 * Her Unwritten night on her page (game/unwrittenNights.ts): what it waits for, then her painting as its door; spent,
 * a memory to replay. Played full screen over her two paintings (NightScene), in her ink on the night's page.
 */
export const UnwrittenNightCard: React.FC<{ c: Companion; game: GameState; onSpend?: (companionId: string, answer: number) => void }> = ({ c, game, onSpend }) => {
  const [open, setOpen] = useState(false);
  const night = unwrittenNightFor(c);
  if (!night) return null;
  const block = unwrittenNightBlock(game, c);
  const seen = unwrittenNightSeen(game, c.id);
  const short = shortName(c.name);

  if (block) {
    const step = unwrittenProgress(game, c.id).step;
    return (
      <Panel>
        <ScrollHeader title="Unwritten night" />
        <div className="flex items-center gap-2.5">
          <Seal glyph="夜" tone="muted" size={26} />
          <div className="flex flex-wrap gap-1.5">
            <ReqChip label="First night" met={lingerieUnlocked(c)} />
            <ReqChip label={`Unwritten ${Math.min(step, 4)}/4`} met={step >= 4} />
          </div>
        </div>
      </Panel>
    );
  }

  // The door shows her portrait, not the night's painting: that is seen only once the night is entered (owner, Dec 2026).
  const tile = c.portraitUrl;
  return (
    <Panel padding="none" className="overflow-hidden">
      <button type="button" onClick={() => setOpen(true)} className="pressable relative block aspect-[16/9] w-full overflow-hidden text-left" aria-label={`${night.title}: ${seen ? "replay" : "spend the night"}`}>
        {tile && <img src={tile} alt="" decoding="async" className="absolute inset-0 h-full w-full object-cover object-[50%_16%]" />}
        <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
        <span className="cs-dark absolute inset-x-0 bottom-0 flex items-end gap-2.5 p-3">
          <Seal glyph="夜" tone={seen ? "vermilion" : "gold"} size={34} stamp={seen} />
          <span className="min-w-0 flex-1">
            <span className="block text-[10.5px] font-bold uppercase tracking-[0.22em] text-white/75">Unwritten night</span>
            <span className="block font-heading text-[19px] leading-tight text-white">{night.title}</span>
          </span>
        </span>
        {!seen && <span aria-hidden className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-vermilion shadow-[0_0_0_3px_rgba(0,0,0,0.25)]" />}
      </button>
      <div className="p-3">
        <Button variant={seen ? "quiet" : "gold"} fx={seen ? undefined : "shimmer"} block onClick={() => setOpen(true)}>
          {seen ? "Again" : `A night with ${short}`}
        </Button>
      </div>
      {open && (
        <NightScene
          night={{ id: `${c.id}_unwritten`, ...night }}
          front={unwrittenNightArt(c.id, "front")}
          back={unwrittenNightArt(c.id, "back")}
          dawn={unwrittenNightArt(c.id, "dawn")}
          look={nightLook(c.id)}
          portrait={c.portraitUrl}
          herName={c.name}
          eyebrow={`A night with ${short}`}
          reward={seen ? undefined : `+${UNWRITTEN_NIGHT_TUNING.affection} Affection · +${UNWRITTEN_NIGHT_TUNING.trust} Trust`}
          onDone={(answer) => onSpend?.(c.id, answer)}
          onClose={() => setOpen(false)}
        />
      )}
    </Panel>
  );
};

