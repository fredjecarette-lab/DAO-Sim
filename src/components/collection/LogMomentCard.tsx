// A Collection Log milestone as a moment: a page complete (its hunting ground's painting, or the Archive Pavilion
// for the crafts' pages) or a new collector's rank, under a slow sunburst with gold motes, and a word from someone
// close (game/callings.ts › nextLogMoment). Waits its turn behind any other card or window.
import { haptic } from "../../utils/haptics";
import React, { useEffect, useState } from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button, Seal } from "../ui";
import { personalize } from "../../game/playerName";
import { markLogMoment, nextLogMoment, type LogMoment } from "../../game/callings";
import { collectionProgress } from "../../game/collectionLog";
import { LOG_PAGES, LOG_RANKS } from "../../data/collection";
import { artFor } from "../../data/artRegistry";
import { getBuildingStageArt } from "../../data/buildingIllustrations";
import { currentSeason } from "../../game/seasons";
import { cardMustWait, claimCardTurn } from "../../utils/windowNav";
import { MomentHero } from "../companions/MomentHero";
import { openCollectionLog } from "./CollectionLog";

export const LogMomentCard: React.FC<{ game: GameState; setGame: React.Dispatch<React.SetStateAction<GameState>>; hold?: boolean }> = ({ game, setGame, hold }) => {
  const next = nextLogMoment(game);
  const key = next ? `${next.kind}:${next.pageId ?? next.rankAt}` : null;
  const [shown, setShown] = useState<LogMoment | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!next || shown || hold) return;
    if (cardMustWait()) {
      const t = window.setTimeout(() => setTick((n) => n + 1), 1500);
      return () => window.clearTimeout(t);
    }
    claimCardTurn();
    setShown(next);
    haptic.fanfare();
    setGame((g) => markLogMoment(g, next));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, hold, tick]);

  const page = shown?.kind === "page" ? LOG_PAGES.find((p) => p.id === shown.pageId) : undefined;
  const rank = shown?.kind === "rank" ? LOG_RANKS.find((r) => r.at === shown.rankAt) : undefined;
  const who = shown?.companionId ? game.companions.find((c) => c.id === shown.companionId) : undefined;
  // The Archive Pavilion once it stands; while it is in ruins, the season.
  const archiveLv = game.buildings?.scripture_tower ?? 0;
  const archive = archiveLv > 0 ? getBuildingStageArt("scripture_tower", archiveLv).imageUrl : artFor("seasons", currentSeason(), "mid");
  const painting = page?.group === "grounds" ? artFor("zones", page.id, "mid") ?? archive : archive;
  const p = collectionProgress(game);
  const close = () => setShown(null);
  return (
    <ParchmentDialog
      open={Boolean(shown && (page || rank))}
      onClose={close}
      placement="center"
      width="md"
      closeLabel="Close"
      title={page ? page.title : rank?.title ?? ""}
      subtitle={page ? "Page complete" : rank ? "Collector’s rank" : undefined}
      leading={<Seal glyph="藏" tone="gold" size={36} stamp="moment" />}
      hero={shown ? <MomentHero painting={painting} figure={who ? artFor("figures/companions", who.id, "mid") : undefined} motes="gold" rays /> : undefined}
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={close}>
            Close
          </Button>
          <Button
            variant="gold"
            fx="shimmer"
            onClick={() => {
              close();
              openCollectionLog(page?.id);
            }}
          >
            Collection Log
          </Button>
        </div>
      }
    >
      {shown && (
        <div className="space-y-3 py-1">
          {who && shown.text && (
            <div>
              <p className="mb-1 text-[12px] font-bold text-ink-3">{who.name}</p>
              <p className="mh-quote whitespace-pre-wrap">“{personalize(shown.text)}”</p>
            </div>
          )}
          <div className="mh-chip-row flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
            {rank && (
              <span className="rounded-full bg-jade/12 px-2.5 py-1 text-jade">
                +{Math.round((rank.effects.skillXp ?? 0) * 100)}% skill XP · +{Math.round((rank.effects.huntSpoils ?? 0) * 100)}% spoils
              </span>
            )}
            <span className="rounded-full bg-gold/15 px-2.5 py-1 text-ink-2">
              {p.got} / {p.total}
            </span>
          </div>
        </div>
      )}
    </ParchmentDialog>
  );
};
