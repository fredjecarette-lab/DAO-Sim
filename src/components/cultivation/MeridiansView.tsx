import React, { useEffect, useRef, useState } from "react";
import { bringToTop, settle } from "../../utils/pageScroll";
import { ItemLink } from "../shell/ItemLink";
import { useSleek } from "../../utils/uiStyle";
import { Tag } from "../world/parts";
import type { GameState, PillKey, ResourceKey } from "../../types/game";
import { CHANNELS, ChannelId, acupointId, ACUPOINT_COUNT } from "../../data/cultivation/meridians";
import { REALMS, PILLS, calculateEconomyRates } from "../../data/gameData";
import { RESOURCES } from "../../data/craftingData";
import { getDish } from "../../data/skills/recipes";
import { formatDuration } from "../../data/timedActions";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { acupointCostFor, acupointStatus, canOpenAcupoint } from "../../game/cultivationEngine";
import { Button, Panel, QiBar, ScrollHeader, Seal, TimedBar } from "../ui";
import { AcupointPearl, ChartChannel, MeridianChart } from "./MeridianChart";
import { cx } from "../ui/cx";
import { Toggle } from "../ui/Toggle";
import { formatQi } from "./format";

interface MeridiansViewProps {
  game: GameState;
  onOpenAcupoint: (id: string) => void;
  /** "Open in turn": the next ready acupoint starts as each one finishes. */
  onSetOpenInTurn?: (on: boolean) => void;
}

function itemName(kind: string, key: string): string {
  if (kind === "pill") return PILLS.find((p) => p.key === (key as PillKey))?.name ?? key;
  if (kind === "dish") return getDish(key)?.name ?? key;
  return RESOURCES[key as ResourceKey]?.name ?? key;
}

/** To the channel before or after. */
const RoundStep: React.FC<{ dir: 1 | -1; onClick: () => void }> = ({ dir, onClick }) => (
  <button type="button" onClick={onClick} aria-label={dir < 0 ? "The channel before" : "The next channel"}
    className={cx("round-jade pressable absolute bottom-3 grid h-11 w-11 place-items-center rounded-full text-[20px] leading-none", dir < 0 ? "left-3" : "right-3")}>
    {dir < 0 ? "‹" : "›"}
  </button>
);

/** Meridians & extraordinary vessels: the body chart and the selected channel's acupoints. */
export const MeridiansView: React.FC<MeridiansViewProps> = ({ game, onOpenAcupoint, onSetOpenInTurn }) => {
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
    // The figure and, under him, its points and the one “Open” button.
    settle(() => bringToTop(stageRef.current, 12));
  };
  const stageRef = useRef<HTMLDivElement>(null);
  const step = (d: number) => setSelected(CHANNELS[(CHANNELS.findIndex((x) => x.id === ch.id) + d + CHANNELS.length) % CHANNELS.length].id);
  const shortName = (name: string) => name.replace(/ (Meridian|Vessel)$/, "");
  const sleek = useSleek();

  return (
    <div className="space-y-4">
      <Panel animate>
        <ScrollHeader title="Meridians & Vessels" meta={`${opened}/${ACUPOINT_COUNT} acupoints`} />
        {/* The figure, and the chosen channel right under him: what you tap answers where you look. */}
        <div ref={stageRef} className="mc-stage">
          <MeridianChart channels={channels} selectedChannelId={selected} onSelectChannel={setSelected} dantianFill={reserveFill} className="w-[72%] max-w-[320px] py-2" />
          <RoundStep dir={-1} onClick={() => step(-1)} />
          <RoundStep dir={1} onClick={() => step(1)} />
        </div>
        <div className="mt-3">
          <div className="mb-1.5 flex items-center gap-2.5">
            <Seal glyph={{ metal: "金", wood: "木", water: "水", fire: "火", earth: "土" }[ch.element]} tone="ink" size={28} />
            <h3 className="min-w-0 flex-1 font-display text-[17px] font-bold leading-tight text-ink">{ch.name}</h3>
            <span className="flex gap-1.5">
              {channels.find((x) => x.id === ch.id)!.acupoints.map((a) => (
                <AcupointPearl key={a.id} state={a.state} element={ch.element} size={13} />
              ))}
            </span>
          </div>
        {sleek ? (
          <div className="flex flex-wrap gap-1">
            <Tag>{ch.kind === "vessel" ? "Vessel" : "Meridian"}</Tag>
            <Tag tone="jade">Full: {ch.bonusText}</Tag>
            {ch.reqRealm > game.realmIndex && <Tag tone="vermilion">Needs {REALMS[ch.reqRealm]?.name}</Tag>}
          </div>
        ) : (
          <p className="text-[12.5px] text-ink-2">
            {ch.kind === "vessel" ? "Extraordinary vessel" : "Primary meridian"} · completed: <b className="text-jade">{ch.bonusText}</b>
            {ch.reqRealm > game.realmIndex && <span className="text-vermilion"> · needs {REALMS[ch.reqRealm]?.name}</span>}
          </p>
        )}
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
                      {cost.item && (
                        <>
                          {" · "}
                          <ItemLink kind={cost.item.kind} itemKey={cost.item.key}>
                            {cost.item.qty}× {itemName(cost.item.kind, cost.item.key)}
                          </ItemLink>
                        </>
                      )}
                    </p>
                  )}
                  {st === "locked" && <p className="text-[11.5px] text-ink-3">{sleek ? "After the previous" : "Needs the previous acupoint"}</p>}
                  {st === "open" && <p className="text-[11.5px] text-jade">Open</p>}
                  {st === "opening" && <p className="text-[11.5px] text-gold">Opening…</p>}
                </div>
                {st === "available" && (
                  <Button
                    variant={sleek ? "ghost" : "jade"}
                    size="sm"
                    className={cx("shrink-0", sleek && can.ok && "!text-jade")}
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
        <p className={cx("mt-1.5 text-[11.5px] leading-snug text-ink-3", sleek && "hidden")}>
          Qi comes from your current layer, never drops you a layer · free with Meridian Pills, the World-Tree Covenant, Body
          Tempering milestones
        </p>
        </div>
        {c.opening && opening && (
          <div className="mt-2.5 flex items-center gap-2.5 rounded-lg bg-paper-4 px-2.5 py-2">
            <Seal glyph="穴" tone="jade" size={26} />
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-[12.5px] font-semibold leading-snug text-ink">
                Opening {opening.acupoints[Number(c.opening.id.split(":")[1])]} · {opening.name}
              </p>
              <TimedBar className="mt-1" size="sm" startedAt={c.opening.startedAt} endsAt={c.opening.endsAt} label="Acupoint opening" />
            </div>
            <span className="shrink-0 text-[12px] font-bold tabular-nums text-jade">{formatDuration(openingLeft)}</span>
          </div>
        )}
      </Panel>

      <Panel animate>
        {sleek ? (
          <div className="mb-3 flex flex-wrap gap-1">
            <Tag tone="jade">+{Math.round(T.acupointQi * 100)}% Qi each</Tag>
            <Tag>+{T.acupointPower} Power each</Tag>
          </div>
        ) : (
          <p className="mb-3 text-[12px] leading-snug text-ink-3">
            Each acupoint +{Math.round(T.acupointQi * 100)}% Qi, +{T.acupointPower} Power · a full channel adds its own bonus
          </p>
        )}
        <div className="rounded-lg bg-paper-4 px-3 py-2">
          {readyPoints > 0 ? (
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-gold" aria-hidden="true" />
              <p className="min-w-0 flex-1 text-[13px] font-semibold leading-snug text-ink">
                {readyPoints} acupoint{readyPoints === 1 ? "" : "s"} ready to open
              </p>
              <Button variant={sleek ? "ghost" : "gold"} size="sm" className={cx("shrink-0", sleek && "!text-[#8a6418]")} onClick={nextReady}>
                {readyChannels.length > 1 || !readyChannels.some((x) => x.id === selected) ? "Show next" : "Shown above"}
              </Button>
            </div>
          ) : (
            <p className="text-[12.5px] leading-snug text-ink-3">{sleek ? "Nothing to open" : "Nothing to open · channels open in order, some need a higher realm"}</p>
          )}
          {onSetOpenInTurn && (readyPoints > 1 || c.openInTurn) && (
            <Toggle
              className="mt-1 w-full border-t border-[color:var(--hairline)] pt-1"
              on={Boolean(c.openInTurn)}
              onChange={onSetOpenInTurn}
              label="Open in turn"
              sub={c.openInTurn ? "Each starts as the last opens" : "One after another, Qi and stones permitting"}
            />
          )}
        </div>
        {(["meridian", "vessel"] as const).map((kind) => (
          <div key={kind} className="mt-3">
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.1em] text-ink-3">
              {kind === "meridian" ? "Primary meridians" : "Extraordinary vessels"}
            </p>
            {/* Every channel in view at once: four even tiles a row (12 meridians, 8 vessels), no sideways strip. */}
            <div className="grid grid-cols-4 gap-2">
              {channels
                .filter((x) => x.kind === kind)
                .map((x) => {
                  const sel = x.id === selected;
                  const done = x.acupoints.every((a) => a.state === "open");
                  return (
                    <button
                      key={x.id}
                      type="button"
                      onClick={() => {
                        setSelected(x.id);
                        settle(() => bringToTop(stageRef.current, 12));
                      }}
                      aria-pressed={sel}
                      className={cx(
                        "pressable flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1.5 rounded-lg border px-0.5 py-1.5 text-center",
                        sel ? "border-gold bg-gold/15" : "border-ink/15 bg-paper-2"
                      )}
                    >
                      <span className="flex gap-1">
                        {x.acupoints.map((a) => (
                          <AcupointPearl key={a.id} state={a.state} element={x.element} />
                        ))}
                      </span>
                      <span className={cx("line-clamp-2 w-full break-words text-[11px] font-semibold leading-[1.25]", done ? "text-jade" : "text-ink")}>{shortName(x.name)}</span>
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
        <div className="mt-3">
          <div className="mb-1 flex items-baseline justify-between gap-2 text-[12px]">
            <span className="font-semibold text-ink-2">Dantian reserve</span>
            <span className="truncate tabular-nums text-ink-3">
              {formatQi(c.reserve)} / {formatQi(rates.cultivation.reserveCap)}
            </span>
          </div>
          <QiBar level={reserveFill} tone="gold" label="Dantian reserve" />
          {!sleek && (
            <p className="mt-1 text-[11.5px] leading-snug text-ink-3">
              Holds Qi past the peak layer · pours into the next realm
            </p>
          )}
        </div>
      </Panel>
    </div>
  );
};
