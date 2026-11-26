// A story moment that happens on its own: a region's gathering moment (data/gatheringLore.ts) or a masterwork
// just forged (data/masterworks.ts). Shown once; closing it pays any reward (game/gatheringLore.ts).
import React from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { GATHERING_MOMENTS } from "../../data/gatheringLore";
import { MOMENT_BLESSING } from "../../game/gatheringLore";
import { GATHERING_NODES, RESOURCES } from "../../data/craftingData";
import { ZONES } from "../../data/martial/zones";
import { artFor } from "../../data/artRegistry";
import { personalize } from "../../game/playerName";
import { DaoImg } from "../DaoImg";
import { Button, ItemIcon, Seal } from "../ui";

export const MomentDialog: React.FC<{ game: GameState; open: boolean; onClose: () => void }> = ({ game, open, onClose }) => {
  const p = game.pendingMoment;
  if (!p) return null;

  if (p.kind === "masterwork") {
    const g = game.inventoryGear.find((x) => x.uid === p.gearUid);
    if (!g) return null;
    return (
      <ParchmentDialog
        open={open}
        onClose={onClose}
        placement="center"
        closeLabel="Take it"
        title={g.name}
        subtitle={`A masterwork · ${g.baseName ?? ""}`}
        leading={<ItemIcon kind="gear" itemKey={g.slot} artKey={g.recipeId} rarity={g.rarity} size={52} />}
        footer={
          <Button variant="gold" block fx="shimmer" onClick={onClose}>
            Take it
          </Button>
        }
      >
        <p className="text-[14px] italic leading-relaxed text-ink-2">{personalize(g.masterLore ?? "")}</p>
        <p className="mt-2 text-[12px] text-ink-3">Immortal quality · +{g.stats.power} Power. It keeps this name for good.</p>
      </ParchmentDialog>
    );
  }

  const m = GATHERING_MOMENTS[p.region];
  if (!m) return null;
  const node = GATHERING_NODES.find((n) => n.id === p.nodeId);
  const comp = m.companionId ? game.companions.find((c) => c.id === m.companionId && c.recruited) : undefined;
  const key = node?.primaryDrop.key;
  const reward = [key ? `+5 ${RESOURCES[key]?.name ?? key}` : "", `+${Math.round(MOMENT_BLESSING.skillXp * 100)}% skill XP for ${MOMENT_BLESSING.minutes} min`, comp ? `+3 Affection with ${comp.name}` : ""]
    .filter(Boolean)
    .join(" · ");
  const figure = comp ? artFor("figures/companions", comp.id) : undefined;
  return (
    <ParchmentDialog
      open={open}
      onClose={onClose}
      placement="center"
      closeLabel="Go on"
      title={m.title}
      subtitle={`${node?.name ?? "Gathering"} · ${ZONES[p.region]?.name ?? ""}`}
      leading={
        comp ? (
          <span className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60">
            <DaoImg src={comp.portraitUrl} alt={comp.name} className="h-full w-full object-cover object-top" />
          </span>
        ) : (
          <Seal glyph="緣" tone="gold" size={40} />
        )
      }
      footer={
        <Button variant="primary" block onClick={onClose}>
          Go on
        </Button>
      }
    >
      <div className="flex gap-3">
        {figure && <img src={figure} alt="" decoding="async" className="-ml-1 h-36 w-28 shrink-0 object-contain object-bottom" />}
        <div className="min-w-0 space-y-2.5 text-[13.5px] leading-relaxed text-ink">
          <p>{personalize(m.text)}</p>
          {comp && m.withCompanion ? <p>{personalize(m.withCompanion)}</p> : m.alone ? <p className="italic text-ink-2">{personalize(m.alone)}</p> : null}
        </div>
      </div>
      <p className="mt-3 border-t border-[color:var(--hairline)] pt-2 text-[12px] font-semibold text-jade">{reward}</p>
    </ParchmentDialog>
  );
};
