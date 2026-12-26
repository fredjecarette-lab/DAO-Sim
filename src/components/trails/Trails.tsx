// Treasure trails (game/trails.ts): the small centred card when a sealed slip turns up, the sheet where you read a
// slip with a companion and follow its riddles one by one, and the slim row that opens it (Character › Life,
// World › Hunt). The casket at the end is a story moment (MomentDialog).
import React, { useEffect, useState } from "react";
import type { GameState, IdleSkillId, JumpTarget } from "../../types/game";
import {
  TRAIL_TIER,
  TRAIL_TIERS,
  abandonTrail,
  getTrails,
  handOver,
  knowsCraft,
  markSlipSeen,
  openSlip,
  searchNeeded,
  stepAnswer,
  stepHint,
  stepMet,
  stepRiddle,
  trailLines,
  type TrailTier,
} from "../../game/trails";
import { huntCompanion, zoneUnlocked } from "../../game/martialEngine";
import { shortName } from "../../data/domains";
import { SKILL_PLACE } from "../skills/skillPlaces";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import { personalize } from "../../game/playerName";
import { Portrait } from "../companions/shared";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { ArtSeal, Button, FoldToggle, ProgressBar, Seal, Sheet, SmoothCollapse, cx } from "../ui";
import { cardMustWait, claimCardTurn } from "../../utils/windowNav";
import { skipWhileClosed } from "../../utils/closedSheet";

type SetGame = React.Dispatch<React.SetStateAction<GameState>>;
const OPEN_EVENT = "dao:open-trails";
/** Opens the trails sheet from anywhere (TrailsHost, mounted by the app). */
export const openTrails = () => window.dispatchEvent(new CustomEvent(OPEN_EVENT));

const canHunt = (game: GameState) => (zi: number) => zoneUnlocked(game, zi);
const craftName = (craft: IdleSkillId) => SKILL_DEFS[craft]?.name ?? craft;

/** The mark of a companion who knows the slip's craft. */
const KnowsMark: React.FC<{ className?: string }> = ({ className }) => (
  <span className={cx("grid h-[18px] w-[18px] place-items-center rounded-full border border-gold bg-paper-2 font-seal text-[10px] leading-none text-gold", className)} aria-hidden="true">
    匠
  </span>
);

/** The slim row that opens the trails (only once you have found a slip). */
export const TrailsRow: React.FC<{ game: GameState; className?: string }> = ({ game, className }) => {
  const t = game.trails;
  if (!t) return null;
  const held = TRAIL_TIERS.filter((k) => (t.slips?.[k] ?? 0) > 0);
  const a = t.active;
  const note = a ? `${TRAIL_TIER[a.tier].name} · ${a.at + 1}/${a.steps.length}` : held.length ? held.map((k) => `${TRAIL_TIER[k].name} ×${t.slips![k]}`).join(" · ") : "None in hand";
  return (
    <button
      type="button"
      onClick={openTrails}
      className={cx("log-row pressable relative flex min-h-[48px] w-full items-center gap-2 rounded-lg border border-gold/35 px-2.5 py-1.5 text-left", className)}
    >
      <Seal glyph="謎" tone={a || held.length ? "gold" : "muted"} size={30} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[12.5px] font-bold text-ink">Treasure Trails</span>
        <span className="block truncate text-[11px] text-ink-3">{note}</span>
      </span>
      {(a || held.length > 0) && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" />}
    </button>
  );
};

// The trail drawn as a gold thread, like the rule under the section headers: a knot for each riddle and the casket
// ringed at its end. Knots behind you filled, yours lit, those ahead open. A short caption says what they are (the
// dots alone left a player guessing, owner, Dec 2026).
export const TrailPath: React.FC<{ at: number; total: number; className?: string; caption?: boolean }> = ({ at, total, className, caption = true }) => (
  <div className={cx("w-full", className)}>
    <div className="flex items-center" role="img" aria-label={at >= 0 ? `Riddle ${at + 1} of ${total}, then the casket` : `${total} riddles, then the casket`}>
      {Array.from({ length: total }, (_, i) => (
        <React.Fragment key={i}>
          <span
            className={cx(
              "shrink-0 rotate-45 rounded-[1.5px] border transition-all duration-300",
              i === at ? "h-3 w-3 border-gold bg-gold shadow-[0_0_8px_var(--gold)]" : i < at ? "h-2 w-2 border-gold/70 bg-gold/70" : "h-2 w-2 border-gold/60"
            )}
          />
          <span className={cx("h-px min-w-3 flex-1", i < at ? "bg-gold/70" : "bg-gold/30")} />
        </React.Fragment>
      ))}
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full border border-gold/70 font-seal text-[14px] leading-none text-gold shadow-[inset_0_0_0_2px_rgba(232,185,84,0.12)]">
        匣
      </span>
    </div>
    {caption && (
      <div className="mt-1 flex justify-between text-[10.5px] font-semibold uppercase tracking-[0.08em] text-ink-3">
        <span className="tabular-nums">{at >= 0 ? `Riddle ${at + 1} / ${total}` : `${total} riddles`}</span>
        <span>Casket</span>
      </div>
    )}
  </div>
);

const ActiveTrailPanel: React.FC<{ game: GameState; setGame: SetGame; onGo: (tab: JumpTarget, sub?: string) => void }> = ({ game, setGame, onGo }) => {
  const t = getTrails(game);
  const a = t.active!;
  const others = TRAIL_TIERS.filter((k) => (t.slips?.[k] ?? 0) > 0);
  const opening = trailLines(a.companionId)?.open;
  const [hint, setHint] = useState<number | null>(null);
  const step = a.steps[a.at];
  const comp = a.companionId ? game.companions.find((c) => c.id === a.companionId) : undefined;
  useEffect(() => setHint(null), [a.at]);
  if (!step) return null;
  const met = stepMet(game, step);
  const go = () => {
    if (step.kind === "hunt") onGo("expeditions", "groves");
    else if (step.kind === "gather") onGo("sect", "gather:mining");
    else if (step.kind === "skill") onGo(SKILL_PLACE[step.skill].tab, SKILL_PLACE[step.skill].sub);
  };
  const have = step.kind === "item" ? game.resources[step.key] ?? 0 : 0;
  return (
    <div className="space-y-3">
      <TrailPath at={a.at} total={a.steps.length} />
      {a.craft && (
        <div className="flex items-center gap-1.5 text-[11.5px] text-ink-3">
          {a.knows && comp && <KnowsMark />}
          <span>
            {craftName(a.craft)}
            {a.knows && comp ? ` · ${comp.name.split(" ").slice(-1)[0]} knows it · faster search · richer casket` : " slip"}
          </span>
        </div>
      )}
      <blockquote className="rounded-lg border border-gold/40 bg-gold/5 px-3 py-3 text-center font-heading text-[15px] italic leading-relaxed text-ink">
        {stepRiddle(step)}
      </blockquote>
      {comp ? (
        <div className="flex items-start gap-2.5">
          <Portrait c={comp} round className="h-10 w-10" />
          <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
            {hint === null ? (
              <>
                {a.at === 0 && opening && <p className="mb-1.5 italic text-ink-2">“{personalize(opening)}”</p>}
                <button type="button" onClick={() => setHint(a.at)} className="pressable rounded-md border border-[color:var(--hairline)] px-2.5 py-1.5 font-semibold text-ink-2">
                  Ask {comp.name.split(" ").slice(-1)[0]}
                </button>
              </>
            ) : (
              <p className="text-ink">“{personalize(stepHint(comp.id, step, a.at) ?? stepAnswer(step))}”</p>
            )}
          </div>
        </div>
      ) : (
        hint === null ? (
          <button type="button" onClick={() => setHint(a.at)} className="text-[12px] font-semibold text-ink-3 underline underline-offset-2">
            Think it over
          </button>
        ) : (
          <p className="text-[12.5px] text-ink-2">{stepAnswer(step)}</p>
        )
      )}
      {(step.kind === "hunt" || step.kind === "gather") && met && (
        <div>
          <div className="mb-1 text-[11.5px] font-semibold text-jade">Searching…</div>
          <ProgressBar size="sm" tone="gold" value={Math.min(1, (a.searchMs ?? 0) / searchNeeded(a))} label="Searching" />
        </div>
      )}
      {step.kind === "item" ? (
        <Button variant="gold" block disabled={have < step.n} onClick={() => setGame((g) => handOver(g) ?? g)}>
          Hand over · {Math.min(have, step.n)}/{step.n}
        </Button>
      ) : !met || step.kind === "skill" ? (
        hint !== null && (
          <Button variant="ghost" block onClick={go}>
            {step.kind === "skill" ? SKILL_PLACE[step.skill].cta : step.kind === "hunt" ? "Hunting grounds" : "Spirit Vein"}
          </Button>
        )
      ) : null}
      <div className="flex items-center gap-1.5 border-t border-[color:var(--hairline)] pt-2.5">
        {others.map((k) => (
          <ArtSeal key={k} category="trails" id={k} glyph={TRAIL_TIER[k].glyph} tone="muted" size={20} label={TRAIL_TIER[k].name} />
        ))}
        <button type="button" onClick={() => setGame(abandonTrail)} className="ml-auto text-[11.5px] font-semibold text-ink-3">
          Set aside
        </button>
      </div>
    </div>
  );
};

/** How many faces the picker shows before "More" (with Alone, two rows of four). */
const PICKER_SHOWN = 7;

/** A held slip: choose who reads it with you, then break the seal. Those who know its craft, your hunting companion and
 *  those closest to you come first; the rest wait under "More" (41 faces in eleven rows was a wall, Dec 2026). */
const SlipPicker: React.FC<{ game: GameState; tier: TrailTier; onOpen: (companionId?: string) => void }> = ({ game, tier, onOpen }) => {
  const craft = getTrails(game).crafts?.[tier];
  const knows = (id: string) => knowsCraft(game, id, craft);
  const mate = huntCompanion(game)?.id;
  const [more, setMore] = useState(false);
  const comps = game.companions
    .filter((c) => c.recruited)
    .sort((a, b) => Number(knows(b.id)) - Number(knows(a.id)) || Number(b.id === mate) - Number(a.id === mate) || b.affection - a.affection);
  const lead = Math.max(PICKER_SHOWN, comps.filter((c) => knows(c.id) || c.id === mate).length);
  const shown = comps.slice(0, lead);
  const rest = comps.slice(lead);
  const face = (c: (typeof comps)[number]) => (
    <button key={c.id} type="button" onClick={() => onOpen(c.id)} className="pressable flex min-w-0 flex-col items-center gap-1">
      <span className="relative">
        <Portrait c={c} round className={cx("h-12 w-12", knows(c.id) && "ring-2 ring-gold/70")} />
        {knows(c.id) && <KnowsMark className="absolute -bottom-0.5 -right-0.5" />}
      </span>
      <span className={cx("w-full truncate text-center text-[10.5px] font-semibold", knows(c.id) ? "text-gold" : "text-ink-2")}>{shortName(c.name)}</span>
    </button>
  );
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Read with</span>
        {craft && (
          <span className="flex items-center gap-1 text-[11px] text-ink-3">
            <KnowsMark /> Knows {craftName(craft)} · richer
          </span>
        )}
      </div>
      <div className="grid grid-cols-4 gap-2">
        {shown.map(face)}
        <button type="button" onClick={() => onOpen(undefined)} className="pressable flex min-w-0 flex-col items-center gap-1">
          <span className="grid h-12 w-12 place-items-center rounded-full border border-dashed border-ink/30 font-heading text-[17px] text-ink-3">独</span>
          <span className="w-full truncate text-center text-[10.5px] font-semibold text-ink-3">Alone</span>
        </button>
      </div>
      {rest.length > 0 && (
        <>
          <button type="button" aria-expanded={more} onClick={() => setMore(!more)} className="pressable tap-40 flex min-h-[32px] items-center gap-1 text-[12px] font-semibold text-gold">
            {more ? "Fewer" : `More · ${rest.length}`} <FoldToggle open={more} />
          </button>
          <SmoothCollapse open={more}>
            <div className="grid grid-cols-4 gap-2 pb-1">{rest.map(face)}</div>
          </SmoothCollapse>
        </>
      )}
      <span className="sr-only">{TRAIL_TIER[tier].name}</span>
    </div>
  );
};

const TrailsSheetView: React.FC<{ game: GameState; setGame: SetGame; open: boolean; onClose: () => void; onJump: (tab: JumpTarget, sub?: string) => void }> = ({
  game,
  setGame,
  open,
  onClose,
  onJump,
}) => {
  const t = getTrails(game);
  const [picking, setPicking] = useState<TrailTier | null>(null);
  const held = TRAIL_TIERS.filter((k) => (t.slips?.[k] ?? 0) > 0);
  const a = t.active;
  const opening = picking && held.includes(picking) ? picking : null;
  const comp = a?.companionId ? game.companions.find((c) => c.id === a.companionId) : undefined;
  return (
    <Sheet
      open={open}
      onClose={() => {
        setPicking(null);
        onClose();
      }}
      title={a ? TRAIL_TIER[a.tier].name : "Treasure Trails"}
      subtitle={a ? (comp ? `with ${comp.name}` : undefined) : undefined}
      leading={a ? <ArtSeal category="trails" id={a.tier} glyph={TRAIL_TIER[a.tier].glyph} tone="gold" size={34} /> : <Seal glyph="謎" tone="gold" size={34} />}
    >
      <div className="space-y-4 pb-2">
        {a && (
          <ActiveTrailPanel
            game={game}
            setGame={setGame}
            onGo={(tab, sub) => {
              onClose();
              onJump(tab, sub);
            }}
          />
        )}
        {!a && held.length === 0 && (
          <div className="flex flex-col items-center gap-2 py-3 text-center">
            <div className="flex gap-2">
              {TRAIL_TIERS.map((k) => (
                <ArtSeal key={k} category="trails" id={k} glyph={TRAIL_TIER[k].glyph} tone="muted" size={32} />
              ))}
            </div>
            <p className="text-[12.5px] text-ink-3">None in hand · found hunting, gathering, crafting</p>
          </div>
        )}
        {!a && held.length > 0 && (
          <ul className="space-y-2">
            {held.map((k) => (
              <li key={k} className={cx("rounded-lg border px-3 py-2.5 transition-colors", opening === k ? "border-gold/60 bg-gold/5" : "border-[color:var(--hairline)]")}>
                <button
                  type="button"
                  aria-expanded={opening === k}
                  onClick={() => setPicking(opening === k ? null : k)}
                  className="pressable flex w-full items-center gap-3 text-left"
                >
                  <ArtSeal category="trails" id={k} glyph={TRAIL_TIER[k].glyph} tone="gold" size={34} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-heading text-[15px] font-bold text-ink">{TRAIL_TIER[k].name}</span>
                    <span className="block text-[11.5px] text-ink-3">
                      {TRAIL_TIER[k].steps} riddles · a casket{t.crafts?.[k] ? ` · ${craftName(t.crafts[k]!)}` : ""}
                    </span>
                  </span>
                  <FoldToggle open={opening === k} />
                </button>
                <SmoothCollapse open={opening === k}>
                  <div className="mt-2.5 space-y-3 border-t border-[color:var(--hairline)] pt-3">
                    <TrailPath at={-1} total={TRAIL_TIER[k].steps} caption={false} className="px-1" />
                    <SlipPicker
                      game={game}
                      tier={k}
                      onOpen={(cid) => {
                        setPicking(null);
                        setGame((g) => openSlip(g, k, cid, canHunt(g)) ?? g);
                      }}
                    />
                  </div>
                </SmoothCollapse>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Sheet>
  );
};
/** Shut, it has nothing to redraw at each game tick (utils/closedSheet.ts). */
const TrailsSheet = React.memo(TrailsSheetView, skipWhileClosed);

/** The new-slip card (small, centred), waiting its turn behind any other window. */
const SlipCard: React.FC<{ game: GameState; setGame: SetGame; hold?: boolean; onRead: () => void }> = ({ game, setGame, hold, onRead }) => {
  const found = getTrails(game).found;
  const pending = found && !found.seen ? found : null;
  const [shown, setShown] = useState<TrailTier | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!pending || shown || hold) return;
    if (cardMustWait()) {
      const t = window.setTimeout(() => setTick((n) => n + 1), 1500);
      return () => window.clearTimeout(t);
    }
    claimCardTurn();
    setShown(pending.tier);
    setGame(markSlipSeen);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pending?.at, hold, tick]);
  const def = shown ? TRAIL_TIER[shown] : null;
  return (
    <ParchmentDialog
      open={Boolean(shown)}
      onClose={() => setShown(null)}
      placement="center"
      width="md"
      closeLabel="Later"
      title={def ? `A ${def.name}` : ""}
      subtitle="A treasure trail · sealed, addressed to nobody"
      leading={shown && def ? <ArtSeal category="trails" id={shown} glyph={def.glyph} tone="gold" size={40} stamp="moment" /> : <Seal glyph="謎" tone="gold" size={40} stamp="moment" />}
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={() => setShown(null)}>
            Later
          </Button>
          <Button
            variant="jade"
            onClick={() => {
              setShown(null);
              onRead();
            }}
          >
            Open
          </Button>
        </div>
      }
    >
      <div className="px-2 py-3">
        <TrailPath at={-1} total={def?.steps ?? 3} />
      </div>
    </ParchmentDialog>
  );
};

export const TrailsHost: React.FC<{ game: GameState; setGame: SetGame; hold?: boolean; onJump: (tab: JumpTarget, sub?: string) => void }> = ({ game, setGame, hold, onJump }) => {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, on);
    return () => window.removeEventListener(OPEN_EVENT, on);
  }, []);
  return (
    <>
      <SlipCard game={game} setGame={setGame} hold={hold || open} onRead={() => setOpen(true)} />
      <TrailsSheet game={game} setGame={setGame} open={open} onClose={() => setOpen(false)} onJump={onJump} />
    </>
  );
};
