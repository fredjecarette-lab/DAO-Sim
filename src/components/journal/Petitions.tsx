// Journal › Mandates › Petitions (game/petitions.ts): letters from the regions' people, each asking for what only a
// skilled hand can make or fetch. A petition reads like a sealed letter: who wrote it, what they ask and why, the
// skills it needs (your seal lights when you have the level), the goods (how many you hold), and what they offer.
// Granting it sends the goods, and a small centred card brings back their thanks with the lanterns.
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import type { PetitionDef } from "../../types/petitions";
import { DISHES } from "../../data/skills/recipes";
import { PILLS } from "../../data/gameData";
import { RESOURCES, SCROLL_RECIPES } from "../../data/craftingData";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { ZONES } from "../../data/martial/zones";
import { PETITIONS } from "../../data/petitions";
import { deliverHave, needMet, openPetitions, petitionReady } from "../../game/petitions";
import { skillLevel } from "../../game/skillsEngine";
import { orderBoost } from "../../game/throneBonus";
import { formatNum } from "../../utils/formatNum";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { LanternArt } from "../skills/Lanterns";
import { SkillSeal } from "../skills/skillUi";
import { Button, ItemIcon, Panel, ScrollHeader, Seal, Stagger, cx } from "../ui";

const itemName = (d: PetitionDef["deliver"][number]) =>
  d.kind === "dish"
    ? DISHES.find((x) => x.id === d.key)?.name
    : d.kind === "pill"
    ? PILLS.find((x) => x.key === d.key)?.name
    : d.kind === "scroll"
    ? SCROLL_RECIPES.find((x) => x.key === d.key)?.name
    : RESOURCES[d.key as keyof typeof RESOURCES]?.name;

const Offer: React.FC<{ p: PetitionDef; boost?: number }> = ({ p, boost = 0 }) => (
  <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold text-gold">
    {(p.reward.lanterns ?? 0) > 0 && (
      <span className="flex items-center gap-1">
        <LanternArt size="insight" px={14} lit={false} />×{p.reward.lanterns}
      </span>
    )}
    {(p.reward.greatLanterns ?? 0) > 0 && (
      <span className="flex items-center gap-1">
        <LanternArt size="great" px={15} lit={false} />×{p.reward.greatLanterns}
      </span>
    )}
    {(p.reward.stones ?? 0) > 0 && (
      <span className="tabular-nums">
        ◆ {formatNum(Math.round((p.reward.stones ?? 0) * (1 + boost)))}
        {boost > 0 && <span className="ml-1 text-jade">Order ▲</span>}
      </span>
    )}
  </span>
);

const PetitionCard: React.FC<{ game: GameState; p: PetitionDef; onGrant: () => void }> = ({ game, p, onGrant }) => {
  const ready = petitionReady(game, p);
  return (
    <li className={cx("petition rounded-lg border p-3", ready ? "petition-ready border-gold/60" : "border-ink-2/15")}>
      <div className="flex items-start gap-2.5">
        <Seal glyph="願" tone={ready ? "gold" : "ink"} size={30} stamp={ready} />
        <div className="min-w-0 flex-1">
          <div className="text-[11px] font-semibold text-ink-3">
            {p.from} · {ZONES[p.region]?.name}
          </div>
          <h3 className="font-heading text-[16px] font-bold leading-snug text-ink">{p.title}</h3>
        </div>
      </div>
      <p className="petition-ask mt-1.5 text-[12.5px] italic leading-relaxed text-ink-2">{p.ask}</p>
      {/* The skills it needs: your seal lights when you have the level. */}
      <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Skills it needs">
        {p.needs.map((n) => {
          const ok = needMet(game, n);
          return (
            <li
              key={n.skill}
              className={cx("flex items-center gap-1 rounded-full border py-0.5 pl-0.5 pr-2 text-[11.5px] font-semibold tabular-nums", ok ? "border-jade/40 text-jade" : "border-ink-2/20 text-ink-3")}
              title={`${SKILL_DEFS[n.skill].name}: you have Lv.${skillLevel(game, n.skill)}`}
            >
              <SkillSeal skill={n.skill} size={20} muted={!ok} />
              {SKILL_DEFS[n.skill].name} {n.level}
              {ok && <span aria-label="met">✓</span>}
            </li>
          );
        })}
      </ul>
      {/* What it asks for, and how many you hold. */}
      <ul className="mt-1.5 flex flex-wrap gap-1.5" aria-label="What it asks for">
        {p.deliver.map((d) => {
          const have = deliverHave(game, d);
          const ok = have >= d.qty;
          return (
            <li key={d.key} className="flex items-center gap-1.5 rounded-full bg-paper-4 py-0.5 pl-0.5 pr-2.5 text-[12px] font-semibold text-ink-2">
              <ItemIcon kind={d.kind} itemKey={d.key} size={22} rarity={null} info />
              <span className={cx("tabular-nums", ok ? "text-jade" : "text-ink-3")}>
                {formatNum(Math.min(have, d.qty))}/{formatNum(d.qty)}
              </span>
              {itemName(d) ?? d.key}
            </li>
          );
        })}
      </ul>
      <div className="mt-2.5 flex items-center gap-2 border-t border-[color:var(--hairline)] pt-2">
        <span className="min-w-0 flex-1">
          <span className="block text-[10.5px] uppercase tracking-[0.08em] text-ink-3">They offer</span>
          <Offer p={p} boost={orderBoost(game, p.region)} />
        </span>
        <Button variant={ready ? "gold" : "ghost"} size="sm" disabled={!ready} fx={ready ? "shimmer" : undefined} onClick={onGrant}>
          Grant it
        </Button>
      </div>
    </li>
  );
};

/** The petitions section of Journal › Mandates. */
export const PetitionsPanel: React.FC<{ game: GameState; onGrant: (id: string) => void }> = ({ game, onGrant }) => {
  const open = openPetitions(game);
  const granted = (game.petitionsDone ?? []).length;
  const [thanks, setThanks] = useState<PetitionDef | null>(null);
  if (open.length === 0 && granted === 0) return null;
  return (
    <Panel animate>
      <ScrollHeader title="Petitions" meta={`${granted}/${PETITIONS.length} granted`} />
      <p className="sleek-hide -mt-1 mb-2.5 text-[11.5px] leading-snug text-ink-3">
        Letters from the regions you have opened
      </p>
      {open.length === 0 ? (
        <p className="text-[12.5px] text-ink-3">No letters for now · new hunting grounds bring more</p>
      ) : (
        <Stagger as="ul" className="space-y-2.5">
          {open.map((p) => (
            <PetitionCard
              key={p.id}
              game={game}
              p={p}
              onGrant={() => {
                onGrant(p.id);
                setThanks(p);
              }}
            />
          ))}
        </Stagger>
      )}
      <ParchmentDialog
        open={thanks !== null}
        onClose={() => setThanks(null)}
        placement="center"
        width="md"
        closeLabel="Close"
        title={thanks?.title ?? ""}
        subtitle={thanks?.from}
        leading={<Seal glyph="謝" tone="jade" size={40} stamp="moment" />}
      >
        {thanks && (
          <div className="space-y-3 py-1 text-center">
            <p className="text-[13px] italic leading-relaxed text-ink-2">{thanks.thanks}</p>
            <div className="flex items-end justify-center gap-2" aria-hidden="true">
              {Array.from({ length: thanks.reward.lanterns ?? 0 }, (_, i) => (
                <span key={`i${i}`} className="gz-lantern-in" style={{ animationDelay: `${400 + i * 220}ms` }}>
                  <LanternArt size="insight" px={32} />
                </span>
              ))}
              {Array.from({ length: thanks.reward.greatLanterns ?? 0 }, (_, i) => (
                <span key={`g${i}`} className="gz-lantern-in" style={{ animationDelay: `${600 + i * 220}ms` }}>
                  <LanternArt size="great" px={36} />
                </span>
              ))}
            </div>
            <div className="flex justify-center">
              <Offer p={thanks} />
            </div>
            <p className="text-[11.5px] text-ink-3">Light the lanterns from your Bag.</p>
          </div>
        )}
      </ParchmentDialog>
    </Panel>
  );
};
