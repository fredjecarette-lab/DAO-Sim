import React, { useEffect, useState } from "react";
import type { GameState, PillKey, ResourceKey } from "../../types/game";
import { CHANNELS, ChannelId, acupointId, ACUPOINT_COUNT } from "../../data/cultivation/meridians";
import { REALMS, PILLS, calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import { getDish } from "../../data/skills/recipes";
import { formatDuration } from "../../data/timedActions";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { acupointCostFor, acupointStatus, canOpenAcupoint } from "../../game/cultivationEngine";
import { Button, Panel, ProgressBar, ScrollHeader, Seal } from "../ui";
import { ChannelGlyph, ChartChannel, MeridianChart } from "./MeridianChart";
import { cx } from "../ui/cx";
import { formatQi } from "./format";

interface MeridiansViewProps {
  game: GameState;
  onOpenAcupoint: (id: string) => void;
}

function itemName(kind: string, key: string): string {
  if (kind === "pill") return PILLS.find((p) => p.key === (key as PillKey))?.name ?? key;
  if (kind === "dish") return getDish(key)?.name ?? key;
  return RESOURCES[key as ResourceKey]?.name ?? key;
}

/** Meridians & extraordinary vessels: the body chart and the selected channel's acupoints. */
export const MeridiansView: React.FC<MeridiansViewProps> = ({ game, onOpenAcupoint }) => {
  const c = game.cultivation;
  const [selected, setSelected] = useState<ChannelId | null>(() => {
    const firstOpenable = CHANNELS.find((ch) => [0, 1, 2].some((i) => acupointStatus(game, acupointId(ch.id, i)) === "available"));
    return firstOpenable?.id ?? "lung";
  });
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!c.opening) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 1000);
    return () => window.clearInterval(id);
  }, [c.opening]);

  const channels: ChartChannel[] = CHANNELS.map((ch) => ({
    id: ch.id,
    kind: ch.kind,
    name: ch.name,
    element: ch.element,
    acupoints: ch.acupoints.map((name, i) => ({ id: acupointId(ch.id, i), name, state: acupointStatus(game, acupointId(ch.id, i)) })),
  }));
  const rates = calculateEconomyRates(game);
  const reserveFill = rates.cultivation.reserveCap > 0 ? c.reserve / rates.cultivation.reserveCap : 0;
  const ch = CHANNELS.find((x) => x.id === selected) ?? CHANNELS[0];
  const opened = c.acupoints.length;
  const opening = c.opening ? CHANNELS.find((x) => c.opening?.id.startsWith(`${x.id}:`)) : null;
  const openingLeft = c.opening ? Math.max(0, c.opening.endsAt - Date.now()) : 0;
  // What can be opened right now, and a quick way to go to it.
  const readyChannels = channels.filter((x) => x.acupoints.some((a) => a.state === "available"));
  const readyPoints = channels.reduce((t, x) => t + x.acupoints.filter((a) => a.state === "available").length, 0);
  const nextReady = () => {
    const i = readyChannels.findIndex((x) => x.id === selected);
    const next = readyChannels[(i + 1) % readyChannels.length];
    if (next) setSelected(next.id);
  };
  const shortName = (name: string) => name.replace(/ (Meridian|Vessel)$/, "");

  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Meridians & Vessels" meta={`${opened}/${ACUPOINT_COUNT} acupoints`} />
        <p className="mb-1 text-[12px] leading-snug text-ink-3">
          Each acupoint: +{Math.round(T.acupointQi * 100)}% Qi and +{T.acupointPower} power. Open a whole channel for its own bonus. Tap a
          channel on the figure or below to see it.
        </p>
        <MeridianChart channels={channels} selectedChannelId={selected} onSelectChannel={setSelected} dantianFill={reserveFill} />

        {/* Picking a channel without aiming at a thin line: one button per channel, with its three
            acupoints and a gold mark when one can be opened now. */}
        <div className="mt-3 rounded-lg bg-paper-4 px-3 py-2">
          {readyPoints > 0 ? (
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-gold" aria-hidden="true" />
              <p className="min-w-0 flex-1 text-[13px] font-semibold leading-snug text-ink">
                {readyPoints} acupoint{readyPoints === 1 ? "" : "s"} ready to open
              </p>
              <Button variant="gold" size="sm" className="shrink-0" onClick={nextReady}>
                {readyChannels.length > 1 || !readyChannels.some((x) => x.id === selected) ? "Show next" : "Shown below"}
              </Button>
            </div>
          ) : (
            <p className="text-[12.5px] leading-snug text-ink-3">Nothing to open right now: each channel opens in order, and some need a higher realm.</p>
          )}
        </div>
        {(["meridian", "vessel"] as const).map((kind) => (
          <div key={kind} className="mt-2.5">
            <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">
              {kind === "meridian" ? "Primary meridians" : "Extraordinary vessels"}
            </p>
            <div className="no-scrollbar -mx-1 flex snap-x gap-1.5 overflow-x-auto px-1 pb-1">
              {channels
                .filter((x) => x.kind === kind)
                .map((x) => {
                  const sel = x.id === selected;
                  const ready = x.acupoints.some((a) => a.state === "available");
                  const done = x.acupoints.every((a) => a.state === "open");
                  return (
                    <button
                      key={x.id}
                      type="button"
                      onClick={() => setSelected(x.id)}
                      aria-pressed={sel}
                      className={cx(
                        "pressable relative flex min-h-[48px] shrink-0 snap-start items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-left",
                        sel ? "border-vermilion bg-vermilion/10" : ready ? "border-gold/70 bg-gold/10" : "border-ink/15 bg-paper-2"
                      )}
                    >
                      <ChannelGlyph channel={x} size={24} />
                      <span className={cx("text-[12.5px] font-semibold leading-tight", done ? "text-jade" : "text-ink")}>
                        {shortName(x.name)}
                      </span>
                      {ready && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-gold ring-2 ring-paper-2" aria-label="ready" />}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
        <div className="mt-2">
          <div className="mb-1 flex items-baseline justify-between gap-2 text-[12px]">
            <span className="font-semibold text-ink-2">Dantian reserve</span>
            <span className="truncate tabular-nums text-ink-3">
              {formatQi(c.reserve)} / {formatQi(rates.cultivation.reserveCap)}
            </span>
          </div>
          <ProgressBar value={reserveFill} tone="gold" size="sm" label="Dantian reserve" />
          <p className="mt-1 text-[11.5px] leading-snug text-ink-3">
            At the peak layer, extra Qi is stored here and pours into your next realm after a breakthrough.
          </p>
        </div>
        {c.opening && opening && (
          <div className="mt-2.5 flex items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-2">
            <Seal glyph="穴" tone="jade" size={26} />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">
                Opening {opening.acupoints[Number(c.opening.id.split(":")[1])]} · {opening.name}
              </p>
              <ProgressBar
                className="mt-1"
                size="sm"
                value={1 - openingLeft / Math.max(1, c.opening.endsAt - c.opening.startedAt)}
                label="Acupoint opening"
              />
            </div>
            <span className="shrink-0 text-[12px] font-bold tabular-nums text-jade">{formatDuration(openingLeft)}</span>
          </div>
        )}
      </Panel>

      <Panel animate>
        <ScrollHeader
          title={ch.name}
          right={<Seal glyph={{ metal: "金", wood: "木", water: "水", fire: "火", earth: "土" }[ch.element]} tone="ink" size={24} />}
        />
        <p className="text-[12.5px] text-ink-2">
          {ch.kind === "vessel" ? "Extraordinary vessel" : "Primary meridian"} · completed: <b className="text-jade">{ch.bonusText}</b>
          {ch.reqRealm > game.realmIndex && <span className="text-vermilion"> · needs {REALMS[ch.reqRealm]?.name}</span>}
        </p>
        <ul className="mt-1.5 divide-y divide-[color:var(--hairline)]">
          {ch.acupoints.map((name, i) => {
            const id = acupointId(ch.id, i);
            const st = acupointStatus(game, id);
            const cost = acupointCostFor(game, id);
            const can = canOpenAcupoint(game, id);
            return (
              <li key={id} className="flex min-h-[52px] items-center gap-2.5 py-1.5">
                <Seal
                  glyph={st === "open" ? "通" : st === "opening" ? "開" : "穴"}
                  tone={st === "open" ? "jade" : st === "opening" ? "gold" : st === "available" ? "vermilion" : "muted"}
                  size={26}
                />
                <div className="min-w-0 flex-1">
                  <p className="line-clamp-2 text-[13px] font-semibold leading-snug text-ink">{name}</p>
                  {st === "available" && (
                    <p className="text-[11.5px] leading-snug text-ink-3">
                      <span className={cost.qiAvailable >= cost.qi ? "" : "text-vermilion"}>{formatQi(cost.qi)} Qi</span>
                      {" · "}
                      <span className={game.stones >= cost.stones ? "" : "text-vermilion"}>{formatQi(cost.stones)} stones</span>
                      {" · "}
                      {formatDuration(cost.seconds * 1000)}
                      {cost.item && ` · ${cost.item.qty}× ${itemName(cost.item.kind, cost.item.key)}`}
                    </p>
                  )}
                  {st === "locked" && <p className="text-[11.5px] text-ink-3">Open the previous acupoint first</p>}
                  {st === "open" && <p className="text-[11.5px] text-jade">Open</p>}
                  {st === "opening" && <p className="text-[11.5px] text-gold">Opening…</p>}
                </div>
                {st === "available" && (
                  <Button
                    variant="jade"
                    size="sm"
                    className="shrink-0"
                    disabled={!can.ok}
                    title={can.reason}
                    onClick={() => onOpenAcupoint(id)}
                  >
                    Open
                  </Button>
                )}
              </li>
            );
          })}
        </ul>
        {(() => {
          const id = ch.acupoints.map((_, i) => acupointId(ch.id, i)).find((x) => acupointStatus(game, x) === "available");
          const why = id ? canOpenAcupoint(game, id) : null;
          return why && !why.ok ? <p className="mt-1 text-[11.5px] text-vermilion">{why.reason}</p> : null;
        })()}
        <p className="mt-1.5 text-[11.5px] leading-snug text-ink-3">
          Qi is paid from the Qi gathered inside your current layer, so it never drops you a layer. Meridian Pills, the World-Tree
          Covenant and Body Tempering milestones open acupoints for free.
        </p>
      </Panel>
    </div>
  );
};
