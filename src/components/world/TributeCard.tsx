// A realm's tribute, reaped from her card in the Realms tab (or every ready one at once, Reap all): what it brought, on
// the shared spoils card.
import React from "react";
import type { GameState } from "../../types/game";
import type { DomainTribute } from "../../game/domainTribute";
import { formatNum } from "../../utils/formatNum";
import { smallArt } from "../../utils/smallArt";
import { shortName } from "../../data/domains";
import { ItemIcon } from "../ui";
import { SpoilChips, SpoilsCard } from "./SpoilsCard";

const CHIP = "flex items-center gap-1.5 rounded-full py-1 px-2.5 text-[12.5px] font-semibold tabular-nums";

/** Her herbs, pills and influence as item chips (icon and pill, like a grove's spoils). */
const GiftChips: React.FC<{ t: DomainTribute }> = ({ t }) => (
  <>
    {(t.gifts ?? []).map((g) => (
      <li key={`${g.kind}:${g.key}`} className="flex items-center gap-1.5 rounded-full bg-paper-3 py-1 pl-1 pr-2.5 text-[12.5px] font-semibold text-ink-2">
        <ItemIcon kind={g.kind} itemKey={g.key} size={22} rarity={null} />
        <span className="tabular-nums">{formatNum(g.qty)}×</span> {g.name}
      </li>
    ))}
    {t.influence ? <li className={`${CHIP} bg-paper-3 text-ink-2`}>+{formatNum(t.influence)} Influence</li> : null}
  </>
);

export const TributeCard: React.FC<{ tribute: DomainTribute | null; game: GameState; onClose: () => void }> = ({ tribute, game, onClose }) => {
  const shares = tribute?.shares;
  const her = tribute?.companionId ? game.companions.find((c) => c.id === tribute.companionId) : undefined;
  const portrait = (id?: string) => game.companions.find((c) => c.id === id);
  return (
    <SpoilsCard
      open={Boolean(tribute)}
      onClose={onClose}
      title={tribute ? (shares ? "Their gifts" : `${tribute.ruler}’s gift`) : ""}
      glyph="賜"
      tone="gold"
      closeLabel="Take it"
      wide={Boolean(shares)}
    >
      {tribute && (
        <>
          {!shares && her?.portraitUrl && (
            <div className="flex items-center gap-3">
              <img src={smallArt(her.portraitUrl)} alt="" decoding="async" className="h-14 w-14 shrink-0 rounded-full object-cover object-top shadow-[0_0_0_2px_var(--gold)]" />
              <p className="text-[12.5px] font-semibold text-jade">+3 Affection · +2 Trust</p>
            </div>
          )}
          <SpoilChips
            stones={tribute.stones}
            extra={
              <>
                {tribute.qi > 0 && <li className={`${CHIP} bg-jade/12 text-jade`}>+{formatNum(tribute.qi)} Qi</li>}
                {!shares && <GiftChips t={tribute} />}
              </>
            }
          />
          {/* Reap all: each sovereign's share under the totals. */}
          {shares && (
            <>
              <ul className="divide-y divide-[color:var(--hairline)] border-t border-[color:var(--hairline)]">
                {shares.map((s) => {
                  const c = portrait(s.companionId);
                  return (
                    <li key={s.realmId} className="flex items-center gap-2.5 py-2">
                      {c?.portraitUrl ? (
                        <img src={smallArt(c.portraitUrl)} alt="" decoding="async" className="h-9 w-9 shrink-0 rounded-full object-cover object-top shadow-[0_0_0_1.5px_var(--gold)]" />
                      ) : (
                        <span className="h-9 w-9 shrink-0 rounded-full bg-paper-3" aria-hidden="true" />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[12.5px] font-bold text-ink">{c ? shortName(c.name) : s.ruler}</div>
                        <ul className="mt-1 flex flex-wrap gap-1.5">
                          <GiftChips t={s} />
                          {!s.gifts?.length && !s.influence && <li className="text-[11.5px] text-ink-3">{formatNum(s.stones)} stones</li>}
                        </ul>
                      </div>
                    </li>
                  );
                })}
              </ul>
              <p className="text-[12px] font-semibold text-jade">+3 Affection · +2 Trust each</p>
            </>
          )}
        </>
      )}
    </SpoilsCard>
  );
};
