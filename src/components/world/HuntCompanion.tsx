// The companion who hunts beside you (World › Hunt): the block on the Martial Path panel and the picker.
// One companion at most; each brings two effects of their own (src/data/martial/huntCompanions.ts),
// shown as compact lines and as what they change in your hunt (kills and XP per hour, how long you last).

import React, { useMemo, useState } from "react";
import { SKILL_TUNING } from "../../data/skills/tuning";
import type { Companion, GameState } from "../../types/game";
import type { MonsterDef, MonsterStats } from "../../types/martial";
import { fightPreview, huntCompanion, huntCompanionChoices, huntProfile, idleEndurance, getMartial } from "../../game/martialEngine";
import { huntPerkLabel, huntPerks } from "../../data/martial/huntCompanions";
import { calculateEconomyRates } from "../../data/gameData";
import { DaoImg } from "../DaoImg";
import { Button, Seal, Sheet, cx } from "../ui";

/** What the hunt is measured against: the creature you hunt now, or a fair one in your best open region. */
export interface HuntRef {
  monster: MonsterDef;
  ms: MonsterStats;
  kills: number;
}

const Avatar: React.FC<{ c: Companion; size?: number; dim?: boolean }> = ({ c, size = 40, dim }) => (
  <span
    className={cx("relative block shrink-0 overflow-hidden rounded-full border-2 border-gold/60 bg-paper-3", dim && "opacity-50")}
    style={{ width: size, height: size }}
  >
    <DaoImg src={c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
  </span>
);

/** The two effects, one compact line each: "Fights beside you · +18% damage". */
export const PerkLines: React.FC<{ c: Companion; className?: string }> = ({ c, className }) => (
  <ul className={cx("space-y-0.5", className)}>
    {huntPerks(c).map((d, i) => {
      const l = huntPerkLabel(d);
      return (
        <li key={i} className="flex min-w-0 flex-wrap items-baseline gap-x-1 text-[11.5px] leading-snug">
          <span className={cx("shrink-0 font-semibold", i === 0 ? "text-ink-2" : "text-[#8a6418]")}>{l.title}</span>
          <span className="min-w-0 text-ink-3">· {l.effect}</span>
        </li>
      );
    })}
  </ul>
);

const pctDiff = (a: number, b: number) => (b > 0 ? Math.round((a / b - 1) * 100) : 0);
const fmtHours = (h: number) => (h === Infinity || h >= SKILL_TUNING.offlineCapHours ? `${SKILL_TUNING.offlineCapHours} h+` : h >= 1 ? `${h.toFixed(1)} h` : `${Math.max(1, Math.round(h * 60))} min`);

/** What a companion changes in this hunt, compared with hunting alone. */
function impact(game: GameState, ref: HuntRef, companionId: string | null) {
  const rates = calculateEconomyRates(game);
  const alone = huntProfile(game, rates, null);
  const withC = huntProfile(game, rates, companionId);
  const fa = fightPreview(alone, ref.monster, ref.ms, ref.kills);
  const fw = fightPreview(withC, ref.monster, ref.ms, ref.kills);
  return {
    kills: pctDiff(fw.killsPerHour, fa.killsPerHour),
    xp: pctDiff(fw.xpPerHour, fa.xpPerHour),
    lastsAlone: idleEndurance(game, alone, fa).hours,
    lastsWith: idleEndurance(game, withC, fw).hours,
  };
}

const ImpactLine: React.FC<{ game: GameState; refHunt: HuntRef; companionId: string }> = ({ game, refHunt, companionId }) => {
  const d = impact(game, refHunt, companionId);
  const parts = [
    d.kills ? `${d.kills > 0 ? "+" : ""}${d.kills}% kills/h` : "",
    // XP follows kills, so it is only worth its own number when the companion adds to it.
    d.xp && d.xp !== d.kills ? `${d.xp > 0 ? "+" : ""}${d.xp}% XP/h` : "",
    fmtHours(d.lastsWith) !== fmtHours(d.lastsAlone) ? `lasts ${fmtHours(d.lastsAlone)} → ${fmtHours(d.lastsWith)}` : "",
  ].filter(Boolean);
  if (!parts.length) return null;
  return (
    <span className="block text-[11.5px] leading-snug">
      <span className="font-semibold text-ink-2">Together</span>
      <span className="font-semibold tabular-nums text-jade"> · {parts.join(" · ")}</span>
    </span>
  );
};

/** The block on the Martial Path panel: who hunts beside you, their effects, and the picker. */
export const HuntCompanionBlock: React.FC<{ game: GameState; refHunt: HuntRef | null; onPick: (id: string | null) => void }> = ({
  game,
  refHunt,
  onPick,
}) => {
  const [open, setOpen] = useState(false);
  const chosenId = getMartial(game).companionId;
  const comp = huntCompanion(game);
  const chosen = chosenId ? game.companions.find((c) => c.id === chosenId) : undefined;
  const awayNote = chosen && !comp ? `${chosen.name} is away; you hunt alone until ${chosen.gender === "male" ? "he" : "she"} returns.` : null;
  return (
    <div className="mt-2.5 rounded-md border border-ink/10 bg-paper-2/70 p-2.5">
      <div className="flex items-center gap-2.5">
        <button type="button" className="pressable shrink-0" onClick={() => setOpen(true)} aria-label="Choose a hunting companion">
          {comp ? <Avatar c={comp} /> : <Seal glyph="伴" tone="muted" size={40} />}
        </button>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-bold text-ink">{comp ? comp.name : "Hunting alone"}</div>
          <div className="text-[11.5px] leading-snug text-ink-3">
            {comp ? `${comp.combatRole} · Lv ${comp.level} · hunts beside you` : awayNote ?? "One companion can hunt beside you, each in their own way."}
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
          {comp ? "Change" : "Choose"}
        </Button>
      </div>
      {/* Their two effects and what they change in this hunt, at full width so nothing is cut off. */}
      {comp && (
        <div className="mt-1.5 border-t border-[color:var(--hairline)] pt-1.5">
          <PerkLines c={comp} />
          {refHunt && <ImpactLine game={game} refHunt={refHunt} companionId={comp.id} />}
        </div>
      )}
      <HuntCompanionSheet game={game} refHunt={refHunt} open={open} onClose={() => setOpen(false)} onPick={onPick} />
    </div>
  );
};

type RoleFilter = "all" | Companion["combatRole"];
const ROLES: { id: RoleFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "Vanguard", label: "Vanguard" },
  { id: "Tactician", label: "Tactician" },
  { id: "Support", label: "Support" },
];

/** The picker: everyone free to hunt, filtered by role, strongest bond first. */
export const HuntCompanionSheet: React.FC<{
  game: GameState;
  refHunt: HuntRef | null;
  open: boolean;
  onClose: () => void;
  onPick: (id: string | null) => void;
}> = ({ game, refHunt, open, onClose, onPick }) => {
  const [role, setRole] = useState<RoleFilter>("all");
  const current = huntCompanion(game)?.id ?? null;
  const free = useMemo(() => (open ? huntCompanionChoices(game) : []), [open, game]);
  const away = useMemo(
    () => (open ? game.companions.filter((c) => c.recruited && !c.staysInDomain && !free.some((f) => f.id === c.id)) : []),
    [open, game, free]
  );
  const list = free
    .filter((c) => role === "all" || c.combatRole === role)
    .sort((a, b) => Number(b.id === current) - Number(a.id === current) || b.level - a.level || b.affection - a.affection);
  const pick = (id: string | null) => {
    onPick(id);
    onClose();
  };
  return (
    <Sheet open={open} onClose={onClose} title="Hunting companion" subtitle="One companion hunts beside you. Their effects grow with their level and your bond.">
      <div className="no-scrollbar -mx-1 mb-2 flex gap-1.5 overflow-x-auto px-1 pb-0.5" role="radiogroup" aria-label="Role">
        {ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            role="radio"
            aria-checked={role === r.id}
            onClick={() => setRole(r.id)}
            className={cx(
              "pressable shrink-0 rounded-full border px-3 py-1.5 text-[12px] font-semibold",
              role === r.id ? "border-gold bg-paper-4 text-ink shadow-[0_0_0_1px_var(--gold)]" : "border-ink/15 text-ink-3"
            )}
          >
            {r.label}
          </button>
        ))}
      </div>
      <ul className="divide-y divide-[color:var(--hairline)]">
        <li>
          <button type="button" className="pressable flex w-full items-center gap-2.5 py-2 text-left" onClick={() => pick(null)}>
            <Seal glyph="獨" tone="muted" size={40} />
            <span className="min-w-0 flex-1">
              <span className="block text-[13px] font-bold text-ink">Hunt alone</span>
              <span className="block text-[11.5px] text-ink-3">No companion beside you.</span>
            </span>
            {current === null && <Seal glyph="選" tone="jade" size={24} />}
          </button>
        </li>
        {list.map((c) => (
          <li key={c.id}>
            <button type="button" className="pressable flex w-full items-start gap-2.5 py-2 text-left" onClick={() => pick(c.id)}>
              <Avatar c={c} />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline gap-1.5">
                  <span className="truncate text-[13px] font-bold text-ink">{c.name}</span>
                  <span className="shrink-0 text-[11px] text-ink-3">
                    {c.combatRole} · Lv {c.level}
                  </span>
                </span>
                <PerkLines c={c} className="mt-0.5" />
                {refHunt && <ImpactLine game={game} refHunt={refHunt} companionId={c.id} />}
              </span>
              {current === c.id && <Seal glyph="選" tone="jade" size={24} />}
            </button>
          </li>
        ))}
        {list.length === 0 && (
          <li className="py-3 text-[12px] text-ink-3">{free.length === 0 ? "No companion is free to hunt yet: recruit one at the Grand Gate." : "No one of this role is free."}</li>
        )}
      </ul>
      {away.length > 0 && role === "all" && (
        <p className="mt-2 text-[11.5px] leading-snug text-ink-3">Away on missions or expeditions: {away.map((c) => c.name).join(", ")}.</p>
      )}
    </Sheet>
  );
};
