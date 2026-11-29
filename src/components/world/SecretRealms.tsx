import React from "react";
import { formatNum } from "../../utils/formatNum";
import type { GameState } from "../../types/game";
import { EXPEDITIONS } from "../../data/expeditions";
import { RESOURCES, FORGE_RECIPES } from "../../data/craftingData";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import {
  bestSquad,
  expeditionCost,
  expeditionDef,
  expeditionDurationMs,
  expeditionPrizes,
  getExpeditions,
  squadFit,
} from "../../game/expeditions";
import { formatDuration } from "../../data/timedActions";
import { REALMS } from "../../data/gameData";
import { Button, InkIcon, ItemIcon, Panel, ProgressBar, ScrollHeader, Seal, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { About, PlaceBanner } from "./parts";
import { Lock } from "lucide-react";
import { artFor } from "../../data/artRegistry";
import { sceneText } from "../ui/SceneText";

export interface ExpeditionActions {
  start: (id: string) => void;
  claim: () => void;
  dismiss: () => void;
}

const fitWord = (f: number) => (f >= 0.6 ? "Ideal squad" : f >= 0.35 ? "Good squad" : f > 0.1 ? "Fair squad" : "Any squad");

/**
 * Secret-Realm Expeditions (World › Expeditions): one journey at a time, paid in Spirit Stones, with
 * a squad picked for the realm. The source of rare materials, blueprints, legendary pieces and pets.
 */
export const SecretRealms: React.FC<{ game: GameState; now: number; missionTimeMult: number; actions: ExpeditionActions }> = ({
  game,
  now,
  missionTimeMult,
  actions,
}) => {
  const ex = getExpeditions(game);
  const comps = new Map(game.companions.map((c) => [c.id, c]));
  const active = ex.active ? expeditionDef(ex.active.id) : undefined;
  const open = EXPEDITIONS.filter((e) => e.minRealm <= game.realmIndex);
  const nextLocked = EXPEDITIONS.find((e) => e.minRealm > game.realmIndex);
  // Newest realms first: the ones that matter most now.
  const list = [...open].reverse();

  return (
    <div className="space-y-4">
      {ex.report && (
        <Panel animate className="ring-2 ring-gold/60">
          <ScrollHeader title="The squad returns" meta={expeditionDef(ex.report.id)?.name} />
          <p className="text-[13px] leading-relaxed text-ink-2">{sceneText(ex.report.tale)}</p>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {Object.entries(ex.report.loot).map(([k, n]) => (
              <span key={k} className="inline-flex items-center gap-1 rounded-full bg-paper-4 px-2 py-0.5 text-[11.5px] font-semibold text-ink-2">
                <ItemIcon kind="resource" itemKey={k} size={18} />
                {RESOURCES[k as keyof typeof RESOURCES]?.name ?? k} ×{formatNum(Number(n))}
              </span>
            ))}
          </div>
          {(ex.report.blueprint || ex.report.legendary || ex.report.pet) && (
            <ul className="mt-2 space-y-1 text-[12.5px] font-semibold">
              {ex.report.blueprint && (
                <li className="text-[#8a6418]">Blueprint learned: {FORGE_RECIPES.find((r) => r.id === ex.report!.blueprint)?.name} (see the Forge)</li>
              )}
              {ex.report.legendary && (
                <li className="text-vermilion">Legendary found: {FORGE_RECIPES.find((r) => r.id === ex.report!.legendary)?.name} (in your Bag)</li>
              )}
              {ex.report.pet && <li className="text-jade">A spirit pet followed them home: {SPIRIT_PETS.find((p) => p.id === ex.report!.pet)?.name}</li>}
            </ul>
          )}
          <Button variant="ghost" size="sm" block className="mt-3" onClick={actions.dismiss}>
            Put it in the records
          </Button>
        </Panel>
      )}

      {ex.active && active && (
        <Panel animate>
          <ScrollHeader title="Away in a secret realm" />
          <PlaceBanner src={artFor("expeditions", ex.active.id)} className="mb-3 h-28" />
          <div className="flex items-start gap-3">
            <Seal glyph={now >= ex.active.endsAt ? "歸" : "秘"} tone={now >= ex.active.endsAt ? "gold" : "ink"} size={34} stamp={now >= ex.active.endsAt} />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold leading-snug text-ink">{active.name}</div>
              <div className="text-[11.5px] text-ink-3">
                {ex.active.squad.map((id) => comps.get(id)?.name).filter(Boolean).join(", ") || "No squad"}
              </div>
              {now < ex.active.endsAt ? (
                <div className="mt-1.5 flex items-center gap-2">
                  <ProgressBar
                    className="flex-1"
                    size="sm"
                    value={(now - ex.active.startedAt) / Math.max(1, ex.active.endsAt - ex.active.startedAt)}
                    label="Expedition progress"
                  />
                  <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-jade">{formatDuration(ex.active.endsAt - now)}</span>
                </div>
              ) : (
                <Button variant="gold" fx="shimmer" size="sm" className="mt-2" onClick={actions.claim}>
                  Welcome them home
                </Button>
              )}
            </div>
          </div>
        </Panel>
      )}

      <Panel>
        <ScrollHeader title="Secret realms" meta={`${open.length}/${EXPEDITIONS.length}`} />
        <About label="How it works" className="-mt-2">
          <p>One expedition at a time. Pay its way in Spirit Stones; a squad that suits the realm brings home more, and the rarer finds.</p>
        </About>
        <ul className="divide-y divide-[color:var(--hairline)]">
          {list.map((e) => {
            const cost = expeditionCost(e);
            const squad = bestSquad(game, e);
            const fit = squadFit(e, squad);
            const prizes = expeditionPrizes(game, e);
            const runs = ex.runs[e.id] ?? 0;
            const busy = Boolean(ex.active);
            const afford = game.stones >= cost;
            return (
              <li key={e.id} className="py-3 first:pt-1 last:pb-0">
                <PlaceBanner src={artFor("expeditions", e.id)} className="mb-2.5 h-28" />
                <div className="flex items-baseline justify-between gap-2">
                  <span className="min-w-0 text-[14px] font-bold leading-snug text-ink">{e.name}</span>
                  <span className="shrink-0 text-[11.5px] font-semibold tabular-nums text-ink-3">
                    {formatDuration(expeditionDurationMs(e, missionTimeMult))}
                  </span>
                </div>
                <div className="text-[11px] font-semibold text-[#8a6418]">
                  {e.location}
                  {runs > 0 ? ` · ${runs}× explored` : ""}
                </div>
                <p className="mt-0.5 text-[12px] leading-snug text-ink-2">{e.desc}</p>
                <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                  {e.loot.slice(0, 4).map((l) => (
                    <span key={l.key} title={RESOURCES[l.key as keyof typeof RESOURCES]?.name} className={cx(l.weight === "rare" && "ring-1 ring-gold/70 rounded-md")}>
                      <ItemIcon kind="resource" itemKey={l.key} size={24} />
                    </span>
                  ))}
                  {prizes.learnable && (
                    <span className="rounded-full bg-gold/15 px-2 py-0.5 text-[11px] font-bold text-[#8a6418]">Blueprint: {prizes.learnable.name}</span>
                  )}
                  {!prizes.learnable && prizes.legendary && (
                    <span className="rounded-full bg-vermilion/10 px-2 py-0.5 text-[11px] font-bold text-vermilion">Legendary: rare</span>
                  )}
                  {prizes.pet && (
                    <span className="rounded-full bg-jade/12 px-2 py-0.5 text-[11px] font-bold text-jade">Spirit pet: {prizes.pet.name}</span>
                  )}
                </div>
                <div className="mt-1.5 flex items-center gap-2">
                  <div className="flex min-w-0 flex-1 items-center gap-1.5">
                    {squad.map((c) => (
                      <span key={c.id} className="h-7 w-7 shrink-0 overflow-hidden rounded-full ring-1 ring-gold/60" title={c.name}>
                        <DaoImg src={c.portraitUrl} alt={c.name} className="h-full w-full object-cover object-top" />
                      </span>
                    ))}
                    <span className={cx("truncate text-[11px] font-semibold", fit >= 0.35 ? "text-jade" : "text-ink-3")}>
                      {squad.length ? fitWord(fit) : "No one free: you go alone"}
                    </span>
                  </div>
                  <Button variant={afford && !busy ? "primary" : "ghost"} size="sm" disabled={busy || !afford} onClick={() => actions.start(e.id)} className="shrink-0">
                    {busy ? "Squad away" : (
                      <>
                        <InkIcon name="stones" size={12} />
                        {formatNum(cost)}
                      </>
                    )}
                  </Button>
                </div>
                <p className="mt-1 text-[11px] italic leading-snug text-ink-3">{e.squadHint}</p>
              </li>
            );
          })}
        </ul>
        {nextLocked && (
          <p className="mt-3 flex items-center gap-1.5 border-t border-[color:var(--hairline)] pt-2 text-[11.5px] text-ink-3">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Next realm opens at {REALMS[nextLocked.minRealm]?.name}: {nextLocked.name}.
          </p>
        )}
      </Panel>
    </div>
  );
};
