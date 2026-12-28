// A station's standing order (game/standingCraft.ts): what it makes by itself while its hands are free, and the stock
// it stops at. One line while none is set.
import React, { useState } from "react";
import type { GameState } from "../../types/game";
import { PILLS } from "../../data/gameData";
import { FORGE_RECIPES, SCROLL_RECIPES } from "../../data/craftingData";
import { DISHES, TEMPERING_SESSIONS } from "../../data/skills/recipes";
import { planCraft } from "../../game/skillsEngine";
import { STANDING_RULES, standingRests, standingStock, type StandingCraft, type StandingStation } from "../../game/standingCraft";
import { formatNum } from "../../utils/formatNum";
import { AmountPicker, Button, ChoicePicker, ItemIcon, Panel, ScrollHeader, Seal, cx } from "../ui";
import { fmtSec } from "./skillUi";

const NONE = "none";

/** What a station can make, the highest first (the forge's one-off tools are left out). */
const makes = (station: StandingStation): { id: string; name: string; req: number; icon: React.ReactNode }[] => {
  const list =
    station === "alchemy" ? PILLS.map((p) => ({ id: p.key as string, name: p.name, req: p.reqSkillLevel, icon: <ItemIcon kind="pill" itemKey={p.key} size={32} /> }))
    : station === "scribe" ? SCROLL_RECIPES.map((r) => ({ id: r.key as string, name: r.name, req: r.reqSkillLevel, icon: <ItemIcon kind="scroll" itemKey={r.key} size={32} /> }))
    : station === "cooking" ? DISHES.map((d) => ({ id: d.id, name: d.name, req: d.reqLevel, icon: <ItemIcon kind="dish" itemKey={d.id} size={32} /> }))
    : station === "tempering" ? TEMPERING_SESSIONS.map((d) => ({ id: d.id, name: d.name, req: d.reqLevel, icon: <Seal glyph="煉" tone="ink" size={30} /> }))
    : FORGE_RECIPES.filter((r) => !r.dropOnly).map((r) => ({ id: r.id, name: r.name, req: r.reqSkillLevel, icon: <ItemIcon kind="gear" itemKey={r.slot} artKey={r.id} size={32} /> }));
  return list.sort((a, b) => b.req - a.req);
};

export const StandingOrder: React.FC<{ game: GameState; station: StandingStation; onSet: (station: StandingStation, order: StandingCraft | null) => void }> = ({ game, station, onSet }) => {
  const [marking, setMarking] = useState(false);
  const order = game.standingCraft?.[station] ?? null;
  const rests = standingRests(game, station);
  const open = makes(station)
    .map((m) => ({ ...m, plan: planCraft(game, station, m.id) }))
    .filter((m) => m.plan && !m.plan.blocked);
  if (!open.length) return null;
  const counted = station !== "tempering";
  const chosen = open.find((m) => m.id === order?.id);
  const held = order ? standingStock(game, station, order.id) : 0;
  const mark = order?.keep ? formatNum(order.keep) : "∞";
  return (
    <Panel padding="sm">
      <ScrollHeader
        title="Standing order"
        meta={order ? <span className={cx("font-semibold", rests === "short" ? "text-vermilion" : "text-jade")}>{rests === "stocked" ? "Stocked" : rests === "short" ? "Short of materials" : rests === "hall" ? "Kept for the next hall" : "At work"}</span> : undefined}
      />
      <div className="flex items-stretch gap-2">
        <ChoicePicker
          className="flex-1"
          label="Standing order"
          value={order?.id ?? NONE}
          onChange={(id) => onSet(station, id === NONE ? null : { id, keep: order?.keep })}
          options={[
            { value: NONE, label: "None" },
            ...open.map((m) => ({ value: m.id, label: m.name, sub: [fmtSec(m.plan!.unitMs), `+${m.plan!.xp} XP`, ...(counted ? [`${formatNum(standingStock(game, station, m.id))} held`] : [])].join(" · "), icon: m.icon })),
          ]}
        />
        {order && counted && (
          <Button variant="ghost" size="sm" className="h-[44px] shrink-0 self-start whitespace-nowrap tabular-nums" aria-label="Stock to stop at" onClick={() => setMarking(true)}>
            {formatNum(held)} / {mark}
          </Button>
        )}
      </div>
      {order && counted && (
        <AmountPicker
          open={marking}
          onClose={() => setMarking(false)}
          title="Keep in stock"
          leading={chosen?.icon}
          subtitle={`${chosen?.name ?? ""} · ${formatNum(held)} held`}
          max={station === "forge" ? 100 : 5000}
          initial={order.keep ?? 200}
          quick={station === "forge" ? [5, STANDING_RULES.forgeKeep, 25, 50] : [50, 200, 500, 1000]}
          confirmLabel={(n) => `Keep ${n.toLocaleString("en-GB")}`}
          onConfirm={(n) => onSet(station, { id: order.id, keep: n })}
          secondary={station === "forge" ? undefined : { label: "No limit", onClick: () => onSet(station, { id: order.id }) }}
        />
      )}
    </Panel>
  );
};
