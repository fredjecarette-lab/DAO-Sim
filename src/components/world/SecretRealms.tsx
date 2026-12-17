import React, { useState } from "react";
import { scrollToWork } from "../../utils/scrollToWork";
import { SpoilChips, SpoilsCard } from "./SpoilsCard";
import { showAcquisitions } from "../AcquiredStamp";
import { formatNum } from "../../utils/formatNum";
import type { GameState } from "../../types/game";
import { EXPEDITIONS } from "../../data/expeditions";
import { RESOURCES, FORGE_RECIPES } from "../../data/craftingData";
import { SPIRIT_PETS } from "../../data/skills/milestones";
import {
  SQUAD_MAX,
  bestSquad,
  freeCompanions,
  suit,
  expeditionCost,
  expeditionDef,
  expeditionDurationMs,
  expeditionPrizes,
  getExpeditions,
  squadFit,
} from "../../game/expeditions";
import { formatDuration } from "../../data/timedActions";
import { REALMS } from "../../data/gameData";
import { Button, FoldToggle, InkIcon, ItemIcon, Panel, ScrollHeader, SmoothCollapse, TimedBar, Seal, Sheet, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { About, ArtThumb, PlaceBanner, Tag } from "./parts";
import { useSleek } from "../../utils/uiStyle";
import { Lock } from "lucide-react";
import { artFor } from "../../data/artRegistry";
import { sceneText } from "../ui/SceneText";

export interface ExpeditionActions {
  /** `squadIds`: the squad you chose (omitted: the best free one). */
  start: (id: string, squadIds?: string[]) => void;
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
  const sleek = useSleek();
  const comps = new Map(game.companions.map((c) => [c.id, c]));
  const active = ex.active ? expeditionDef(ex.active.id) : undefined;
  const open = EXPEDITIONS.filter((e) => e.minRealm <= game.realmIndex);
  const nextLocked = EXPEDITIONS.find((e) => e.minRealm > game.realmIndex);
  // Newest realms first: the ones that matter most now.
  const list = [...open].reverse();
  // Who goes: chosen per realm in the squad sheet (until then, the best free squad).
  const free = freeCompanions(game);
  const [squadPick, setSquadPick] = useState<Record<string, string[]>>({});
  const [pickFor, setPickFor] = useState<string | null>(null);
  const [openRealm, setOpenRealm] = useState<string | null>(null);
  const pickDef = pickFor ? expeditionDef(pickFor) : undefined;
  const pickIds = pickDef ? squadPick[pickDef.id] ?? bestSquad(game, pickDef).map((c) => c.id) : [];
  const togglePick = (cid: string) => {
    if (!pickDef) return;
    const cur = pickIds.includes(cid) ? pickIds.filter((x) => x !== cid) : pickIds.length < SQUAD_MAX ? [...pickIds, cid] : pickIds;
    setSquadPick((m) => ({ ...m, [pickDef.id]: cur }));
  };

  // File the report, and let its materials fly into the loot feed like any other find.
  const putAway = () => {
    const r = ex.report;
    actions.dismiss();
    if (r) {
      const items = Object.entries(r.loot)
        .filter(([, n]) => Number(n) > 0)
        .map(([k, n]) => ({ type: "item" as const, kind: "resource" as const, key: k, name: RESOURCES[k as keyof typeof RESOURCES]?.name ?? k, qty: Number(n) }));
      if (items.length) window.setTimeout(() => showAcquisitions(items), 0);
    }
  };

  return (
    <div className="space-y-4">
      {/* The squad's return: the same centred spoils card as a won duel (it used to sit above the list and push it
          down). Closing it files the report; the materials fly into the loot feed. */}
      <SpoilsCard
        open={Boolean(ex.report)}
        onClose={putAway}
        closeLabel="Record it"
        title="The squad returns"
        subtitle={ex.report ? expeditionDef(ex.report.id)?.name : undefined}
        glyph="歸"
        footer={
          <Button variant="jade" block onClick={putAway}>
            Record it
          </Button>
        }
      >
        {ex.report && (
          <>
            <p className="text-[13px] leading-relaxed text-ink-2">{sceneText(ex.report.tale)}</p>
            {ex.report.squad.length > 0 && (
              <p className="text-[12px] font-semibold text-jade">
                {ex.report.squad.map((id) => comps.get(id)?.name).filter(Boolean).join(", ")}: +1 level and +2 {ex.report.squad.length > 1 ? "bond each" : "bond"}
              </p>
            )}
            <SpoilChips resources={Object.entries(ex.report.loot).map(([k, n]) => ({ key: k, qty: Number(n) }))} emptyText="They came back with stories, not stores." />
            {(ex.report.blueprint || ex.report.legendary || ex.report.pet) && (
              <ul className="space-y-1 text-[12.5px] font-semibold">
                {ex.report.blueprint && (
                  <li className="text-[#8a6418]">Blueprint: {FORGE_RECIPES.find((r) => r.id === ex.report!.blueprint)?.name} · Forge</li>
                )}
                {ex.report.legendary && (
                  <li className="text-vermilion">Legendary: {FORGE_RECIPES.find((r) => r.id === ex.report!.legendary)?.name} · in your Bag</li>
                )}
                {ex.report.pet && <li className="text-jade">Spirit pet: {SPIRIT_PETS.find((p) => p.id === ex.report!.pet)?.name}</li>}
              </ul>
            )}
          </>
        )}
      </SpoilsCard>

      {ex.active && active && (
        <Panel data-work-top="" animate>
          <ScrollHeader title="Squad away" />
          <PlaceBanner src={artFor("expeditions", ex.active.id, "mid")} className="mb-3 h-28" />
          <div className="flex items-start gap-3">
            <Seal glyph={now >= ex.active.endsAt ? "歸" : "秘"} tone={now >= ex.active.endsAt ? "gold" : "ink"} size={34} stamp={now >= ex.active.endsAt} />
            <div className="min-w-0 flex-1">
              <div className="text-[14px] font-bold leading-snug text-ink">{active.name}</div>
              <div className="text-[11.5px] text-ink-3">
                {ex.active.squad.map((id) => comps.get(id)?.name).filter(Boolean).join(", ") || "No squad"}
              </div>
              {now < ex.active.endsAt ? (
                <div className="mt-1.5 flex items-center gap-2">
                  <TimedBar className="flex-1" size="sm" startedAt={ex.active.startedAt} endsAt={ex.active.endsAt} label="Expedition progress" />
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
        {!sleek && (
          <About label="How it works" className="-mt-2">
            <p>One at a time · paid in Spirit Stones · a fitting squad brings more and better odds at blueprint, legendary and pet · each goer +1 level, +2 bond</p>
          </About>
        )}
        <ul className="divide-y divide-[color:var(--hairline)]">
          {list.map((e) => {
            const cost = expeditionCost(e);
            const picked = squadPick[e.id];
            const squad = picked ? free.filter((c) => picked.includes(c.id)) : bestSquad(game, e);
            const fit = squadFit(e, squad);
            const prizes = expeditionPrizes(game, e);
            const runs = ex.runs[e.id] ?? 0;
            const busy = Boolean(ex.active);
            const afford = game.stones >= cost;
            return (
              <li key={e.id} className="py-2.5 first:pt-1 last:pb-0">
                {/* A slim row that unfolds (owner, Dec 2026: ten realms, each with its painting and full text, made
                    a long scroll). */}
                <button
                  type="button"
                  aria-expanded={openRealm === e.id}
                  onClick={() => setOpenRealm(openRealm === e.id ? null : e.id)}
                  className="pressable flex w-full items-center gap-3 text-left"
                >
                  <ArtThumb src={artFor("expeditions", e.id, true)} className="h-12 w-12" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-bold leading-snug text-ink">{e.name}</span>
                    {sleek ? (
                      // One chip line: time, price, prize (how often it was explored shows when it unfolds).
                      <span className="mt-1 flex items-center gap-1 overflow-hidden">
                        <Tag>{formatDuration(expeditionDurationMs(e, missionTimeMult))}</Tag>
                        <Tag tone={afford ? "gold" : "vermilion"}>{formatNum(cost)} stones</Tag>
                        {prizes.learnable ? <Tag tone="gold">Blueprint</Tag> : prizes.pet ? <Tag tone="jade">Pet</Tag> : null}
                      </span>
                    ) : (
                    <span className="block truncate text-[11.5px] text-ink-3">
                      <span className="tabular-nums">{formatDuration(expeditionDurationMs(e, missionTimeMult))}</span> ·{" "}
                      <span className={cx("tabular-nums", afford ? "text-ink-2" : "text-vermilion")}>{formatNum(cost)} stones</span>
                      {prizes.learnable ? " · blueprint" : prizes.pet ? " · spirit pet" : ""}
                    </span>
                    )}
                  </span>
                  <FoldToggle open={openRealm === e.id} />
                </button>
                <SmoothCollapse open={openRealm === e.id}>
                {openRealm === e.id && (
                <div className="pt-2.5">
                <PlaceBanner src={artFor("expeditions", e.id, "mid")} className="mb-2.5 h-28" />
                <div className="text-[11px] font-semibold text-[#8a6418]">
                  {e.location}
                  {runs > 0 ? ` · ${runs}× explored` : ""}
                </div>
                <p className={cx("mt-0.5 text-[12px] leading-snug text-ink-2", sleek && "line-clamp-2")}>{e.desc}</p>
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
                      {squad.length ? fitWord(fit) : free.length ? "None chosen · alone" : "None free · alone"}
                    </span>
                    {/* Choose who goes (playtest: the squad was filled in with no say); the best squad is the default. */}
                    {free.length > 0 && !busy && (
                      <button type="button" onClick={() => setPickFor(e.id)} className="pressable shrink-0 text-[11.5px] font-semibold text-vermilion">
                        Change ›
                      </button>
                    )}
                  </div>
                  <Button variant={afford && !busy && !sleek ? "primary" : "ghost"} size="sm" disabled={busy || !afford} onClick={() => { actions.start(e.id, squad.map((c) => c.id)); scrollToWork(); }} className={cx("shrink-0", sleek && afford && !busy && "!text-vermilion")}>
                    {busy ? "Squad away" : (
                      <>
                        <InkIcon name="stones" size={12} />
                        {formatNum(cost)}
                      </>
                    )}
                  </Button>
                </div>
                <p className="mt-1 text-[11px] italic leading-snug text-ink-3">{e.squadHint}</p>
                </div>
                )}
                </SmoothCollapse>
              </li>
            );
          })}
        </ul>
        {nextLocked && (
          <p className="mt-3 flex items-center gap-1.5 border-t border-[color:var(--hairline)] pt-2 text-[11.5px] text-ink-3">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Next at {REALMS[nextLocked.minRealm]?.name} · {nextLocked.name}
          </p>
        )}
      </Panel>

      {/* The squad sheet: up to three of those free (not in your party, on patrol or away), with how well each
          suits this realm. */}
      <Sheet
        open={Boolean(pickDef)}
        onClose={() => setPickFor(null)}
        title={pickDef ? `Squad for ${pickDef.name}` : ""}
        subtitle={`Up to ${SQUAD_MAX} · ${pickIds.length} chosen`}
        footer={
          pickDef ? (
            <div className="flex gap-2">
              <Button variant="ghost" className="flex-1" onClick={() => setSquadPick((m) => ({ ...m, [pickDef.id]: bestSquad(game, pickDef).map((c) => c.id) }))}>
                Best squad
              </Button>
              <Button variant="jade" className="flex-1" onClick={() => setPickFor(null)}>
                Done
              </Button>
            </div>
          ) : undefined
        }
      >
        {pickDef && (
          <>
            <p className="-mt-1 mb-2 text-[12px] italic leading-snug text-ink-3">{pickDef.squadHint}</p>
            <ul className="divide-y divide-[color:var(--hairline)]">
              {free
                .slice()
                .sort((a, b) => suit(pickDef, b) - suit(pickDef, a) || b.level - a.level)
                .map((c) => {
                  const on = pickIds.includes(c.id);
                  const s = suit(pickDef, c);
                  const full = !on && pickIds.length >= SQUAD_MAX;
                  return (
                    <li key={c.id}>
                      <button
                        type="button"
                        aria-pressed={on}
                        disabled={full}
                        onClick={() => togglePick(c.id)}
                        className={cx("pressable flex min-h-[56px] w-full items-center gap-3 py-2 text-left", full && "opacity-50")}
                      >
                        <span className={cx("h-10 w-10 shrink-0 overflow-hidden rounded-full", on ? "ring-2 ring-jade" : "ring-1 ring-ink/15")}>
                          <DaoImg src={c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-[13.5px] font-semibold text-ink">{c.name}</span>
                          <span className="block text-[11.5px] text-ink-3">
                            Lv.{c.level} · {c.combatRole}
                            {s >= 0.25 ? <span className="font-semibold text-jade"> · favoured here</span> : s > 0 ? <span className="text-jade"> · suits here</span> : null}
                          </span>
                        </span>
                        <span className={cx("grid h-6 w-6 shrink-0 place-items-center rounded-full border text-[13px] font-bold", on ? "border-jade bg-jade text-white" : "border-ink/25 text-transparent")}>✓</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
            <p className="mt-2 text-[11.5px] text-ink-3">
              {fitWord(squadFit(pickDef, free.filter((c) => pickIds.includes(c.id))))} · fitting squads bring more and rarer finds · those hunting or on patrol cannot go
            </p>
          </>
        )}
      </Sheet>
    </div>
  );
};
