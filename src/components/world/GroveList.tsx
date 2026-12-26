// World › Hunt › Groves: each grove's alpha is hunted idly like a ground's creature (it runs offline, every kill pays
// what a won fight does: martialEngine.rollGroveKill). One row per grove, laid out like the creature rows; a tap opens
// its sheet with the one way in, Hunt (owner, Dec 2026: Hunt beside Duel was confusing).

import React, { useMemo, useState } from "react";
import type { GameState, SecretGroveDef } from "../../types/game";
import { calculateEconomyRates } from "../../data/gameData";
import { RESOURCES, SECRET_GROVES } from "../../data/craftingData";
import { fightPreview, getMartial, groveHunt, groveRespawnMs, huntFoeStats, huntProfile } from "../../game/martialEngine";
import type { MartialActions } from "../../hooks/useMartialActions";
import { formatNum } from "../../utils/formatNum";
import { scrollToWork } from "../../utils/scrollToWork";
import { Button, InkIcon, ItemIcon, Panel, ScrollHeader, Sheet, StatTile, cx } from "../ui";
import { LockedList, Tag } from "./parts";
import { groveArt } from "./art";
import { groveCreatureArt } from "../../data/groveCreatures";
import { IdleBadge, RISK, RISK_TONE } from "./HuntingGrounds";

const n = (v: number) => formatNum(Math.round(v));
const fmtMin = (ms: number) => (ms < 60000 ? `${Math.round(ms / 1000)}s` : `${Math.round(ms / 60000)} min`);

export const GroveList: React.FC<{ game: GameState; actions: MartialActions; gateLevel: number }> = ({ game, actions, gateLevel }) => {
  const prof = useMemo(() => huntProfile(game, calculateEconomyRates(game)), [game]);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = SECRET_GROVES.filter((g) => gateLevel >= g.minGateLevel);
  const locked = SECRET_GROVES.filter((g) => gateLevel < g.minGateLevel);
  const hunting = game.activeTask?.kind === "hunt" && game.activeTask.monsterId.startsWith("grove_") ? game.activeTask.monsterId : null;
  const kills = getMartial(game).kills;
  const preview = (g: SecretGroveDef) => {
    const t = groveHunt(g.id);
    return t ? { t, stats: huntFoeStats(t), fp: fightPreview(prof, t.monster, huntFoeStats(t), kills[g.id] ?? 0) } : null;
  };
  const sheetGrove = openId ? SECRET_GROVES.find((g) => g.id === openId) ?? null : null;
  const sheetData = sheetGrove ? preview(sheetGrove) : null;

  return (
    <>
      <ScrollHeader title="Groves" meta={`${open.length}/${SECRET_GROVES.length} open`} className="mb-0 mt-3" />
      {open.length > 0 && (
        <Panel padding="sm">
          <ul className="divide-y divide-[color:var(--hairline)]">
            {open.map((g) => {
              const p = preview(g);
              const isHunting = hunting === g.id;
              return (
                <li key={g.id}>
                  <button type="button" onClick={() => setOpenId(g.id)} className="pressable flex w-full items-center gap-3 py-2.5 text-left">
                    {/* The grove's beast cut out, standing in its lair's violet glow (owner, Dec 2026: “why are groves
                        not cut out”); a vermilion ring while you hunt it. */}
                    <span className={cx("grove-lair relative grid h-14 w-14 shrink-0 place-items-center rounded-full", isHunting && "grove-lair-on")}>
                      <img
                        src={groveCreatureArt(g.id, true) ?? groveArt(g.id)}
                        alt={g.enemyName}
                        decoding="async"
                        loading="lazy"
                        className="relative h-[118%] w-[118%] max-w-none object-contain drop-shadow-[0_3px_5px_rgba(0,0,0,0.35)]"
                      />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-[13.5px] font-bold text-ink">{g.name}</span>
                      <span className="mt-1 flex flex-wrap items-center gap-1">
                        <Tag>Lv {p?.stats.level ?? g.recommendedPower}</Tag>
                        {p && <Tag tone={RISK_TONE[p.fp.risk]}>{RISK[p.fp.risk].label}</Tag>}
                        <Tag tone="violet">{Math.round(g.gearDropChance * 100)}% gear</Tag>
                        {(kills[g.id] ?? 0) > 0 && <Tag>{n(kills[g.id] ?? 0)} slain</Tag>}
                      </span>
                    </span>
                    {isHunting ? (
                      <span className="shrink-0 rounded-full bg-vermilion px-2 py-0.5 text-[11px] font-bold text-white">Hunting</span>
                    ) : (
                      <InkIcon name="chevronRight" size={16} className="shrink-0 text-ink-3" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>
      )}
      {locked.length > 0 && (
        <LockedList
          title="Hidden groves"
          rows={locked.map((g) => ({ id: g.id, name: g.name, sub: `${g.tierLabel} · Lv ${g.recommendedLevel ?? g.recommendedPower}`, req: `Gate Lv.${g.minGateLevel}` }))}
        />
      )}

      <Sheet
        open={Boolean(sheetGrove)}
        onClose={() => setOpenId(null)}
        title={sheetGrove?.name ?? ""}
        subtitle={sheetGrove && sheetData ? `${sheetGrove.enemyName} · Lv ${sheetData.stats.level} · ${sheetGrove.tierLabel}` : undefined}
        footer={
          sheetGrove ? (
            hunting === sheetGrove.id ? (
              <Button variant="ghost" block onClick={() => { actions.stopHunt(); setOpenId(null); }}>
                Stop hunting
              </Button>
            ) : (
              <Button variant="primary" block onClick={() => { actions.startGroveHunt(sheetGrove.id); setOpenId(null); scrollToWork(); }}>
                Hunt {sheetGrove.enemyName}
              </Button>
            )
          ) : undefined
        }
      >
        {sheetGrove && sheetData && (
          <div className="space-y-4">
            <div className="relative -mt-1 flex h-52 items-end justify-center overflow-hidden rounded-lg">
              <div aria-hidden="true" className="absolute inset-0" style={{ background: "radial-gradient(ellipse at 50% 62%, rgba(124,92,196,0.26), transparent 68%)" }} />
              <span aria-hidden="true" className="absolute bottom-2 left-1/2 h-4 w-40 -translate-x-1/2 rounded-[50%] bg-black/35 blur-[6px]" />
              <img
                src={groveArt(sheetGrove.id)}
                alt={sheetGrove.enemyName}
                decoding="async"
                className="relative h-full w-auto max-w-full object-contain object-bottom drop-shadow-[0_8px_16px_rgba(0,0,0,0.45)]"
              />
            </div>
            <p className="text-[12.5px] italic leading-relaxed text-ink-2">{sheetGrove.desc}</p>
            <div className="grid grid-cols-3 gap-2">
              <StatTile label="Health" value={n(sheetData.stats.hp)} />
              <StatTile label="Attack" value={n(sheetData.stats.atk)} tone="vermilion" />
              <StatTile label="Your hit" value={n(sheetData.fp.hit)} tone="gold" />
              <StatTile label="Returns" value={fmtMin(groveRespawnMs(sheetGrove))} />
              <StatTile label="Kills / hour" value={sheetData.fp.killsPerHour.toFixed(1)} />
              <StatTile label="Danger" value={RISK[sheetData.fp.risk].label} tone={sheetData.fp.risk === "hard" || sheetData.fp.risk === "deadly" ? "vermilion" : undefined} />
            </div>
            <IdleBadge game={game} prof={prof} fp={sheetData.fp} />
            <div>
              <div className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">Each kill · {n(kills[sheetGrove.id] ?? 0)} slain</div>
              <div className="flex flex-wrap gap-x-3 gap-y-2">
                <span className="flex items-center text-[12px] font-semibold text-[#8a6418]">{n(sheetGrove.rewardStones)} Spirit Stones</span>
                {sheetGrove.drops.map((d) => (
                  <span key={d.key} className="flex items-center gap-1.5 text-[12px] text-ink-2">
                    <ItemIcon kind="resource" itemKey={d.key} size={28} />
                    <span>
                      {RESOURCES[d.key]?.name ?? d.key}
                      <span className="text-ink-3"> · {d.min === d.max ? d.min : `${d.min}–${d.max}`} · {Math.round(d.chance * 100)}%</span>
                    </span>
                  </span>
                ))}
              </div>
              <p className="mt-2 text-[12px] font-semibold text-[#7a5bb8]">
                Gear · {Math.round(sheetGrove.gearDropChance * 100)}% a kill · tier {sheetGrove.gearDropTier}–{sheetGrove.gearDropTier + 1}
              </p>
            </div>
          </div>
        )}
      </Sheet>
    </>
  );
};
