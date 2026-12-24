// A realm's tribute, reaped from her card in the Realms tab: what it brought, on the shared spoils card.
import React from "react";
import type { GameState } from "../../types/game";
import type { DomainTribute } from "../../hooks/useWorldActions";
import { formatNum } from "../../utils/formatNum";
import { smallArt } from "../../utils/smallArt";
import { SpoilChips, SpoilsCard } from "./SpoilsCard";

export const TributeCard: React.FC<{ tribute: DomainTribute | null; game: GameState; onClose: () => void }> = ({ tribute, game, onClose }) => {
  const her = tribute?.companionId ? game.companions.find((c) => c.id === tribute.companionId) : undefined;
  const chip = "flex items-center gap-1.5 rounded-full py-1 px-2.5 text-[12.5px] font-semibold tabular-nums";
  return (
    <SpoilsCard open={Boolean(tribute)} onClose={onClose} title={tribute ? `${tribute.ruler}’s gift` : ""} glyph="賜" tone="gold" closeLabel="Take it">
      {tribute && (
        <>
          {her?.portraitUrl && (
            <div className="flex items-center gap-3">
              <img src={smallArt(her.portraitUrl)} alt="" decoding="async" className="h-14 w-14 shrink-0 rounded-full object-cover object-top shadow-[0_0_0_2px_var(--gold)]" />
              <p className="text-[12.5px] font-semibold text-jade">+3 Affection · +2 Trust</p>
            </div>
          )}
          <SpoilChips
            stones={tribute.stones}
            extra={
              <>
                {tribute.qi > 0 && <li className={`${chip} bg-jade/12 text-jade`}>+{formatNum(tribute.qi)} Qi</li>}
                {tribute.items.map((t) => (
                  <li key={t} className={`${chip} bg-paper-4 text-ink-2`}>
                    {t}
                  </li>
                ))}
              </>
            }
          />
        </>
      )}
    </SpoilsCard>
  );
};
