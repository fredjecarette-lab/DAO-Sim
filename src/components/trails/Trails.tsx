// Treasure trails (game/trails.ts): the small centred card when a sealed slip turns up, the sheet where you read a
// slip with a companion and follow its riddles one by one, and the slim row that opens it (Character › Life,
// World › Hunt). The casket at the end is a story moment (MomentDialog).
import React, { useEffect, useState } from "react";
import type { GameState, JumpTarget } from "../../types/game";
import {
  TRAIL_TIER,
  TRAIL_TIERS,
  TRAIL_TUNING,
  abandonTrail,
  getTrails,
  handOver,
  markSlipSeen,
  openSlip,
  stepAnswer,
  stepHint,
  stepMet,
  stepRiddle,
  trailLines,
  type TrailTier,
} from "../../game/trails";
import { zoneUnlocked } from "../../game/martialEngine";
import { SKILL_PLACE } from "../skills/skillPlaces";
import { personalize } from "../../game/playerName";
import { Portrait } from "../companions/shared";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button, ProgressBar, Seal, Sheet, cx } from "../ui";

type SetGame = React.Dispatch<React.SetStateAction<GameState>>;
const OPEN_EVENT = "dao:open-trails";
/** Opens the trails sheet from anywhere (TrailsHost, mounted by the app). */
export const openTrails = () => window.dispatchEvent(new CustomEvent(OPEN_EVENT));

const canHunt = (game: GameState) => (zi: number) => zoneUnlocked(game, zi);

/** The slim row that opens the trails (only once you have found a slip). */
export const TrailsRow: React.FC<{ game: GameState; className?: string }> = ({ game, className }) => {
  const t = game.trails;
  if (!t) return null;
  const held = TRAIL_TIERS.filter((k) => (t.slips?.[k] ?? 0) > 0);
  const a = t.active;
  const note = a ? `${TRAIL_TIER[a.tier].name} · ${a.at + 1}/${a.steps.length}` : held.length ? held.map((k) => TRAIL_TIER[k].name).join(" · ") : "No slip in hand";
  return (
    <button
      type="button"
      onClick={openTrails}
      className={cx("log-row pressable flex min-h-[48px] w-full items-center gap-2.5 rounded-lg border border-gold/35 px-2.5 py-1.5 text-left", className)}
    >
      <Seal glyph="謎" tone={a || held.length ? "gold" : "muted"} size={30} />
      <span className="min-w-0 flex-1">
        <span className="block text-[12.5px] font-bold text-ink">Treasure Trails</span>
        <span className="block truncate text-[11px] text-ink-3">{note}</span>
      </span>
      {(a || held.length > 0) && <span className="h-2 w-2 shrink-0 rounded-full bg-gold shadow-[0_0_6px_var(--gold)]" />}
      <span className="shrink-0 text-[15px] text-ink-3" aria-hidden="true">›</span>
    </button>
  );
};

/** One dot per riddle: the one you are on lit, those behind you greyed, those ahead plain. */
const StepDots: React.FC<{ at: number; total: number }> = ({ at, total }) => (
  <div className="flex items-center justify-center gap-1.5" aria-label={`Riddle ${at + 1} of ${total}`}>
    {Array.from({ length: total }, (_, i) => (
      <span
        key={i}
        className={cx(
          "h-2.5 rounded-full transition-all",
          i === at ? "w-6 bg-gold shadow-[0_0_6px_var(--gold)]" : i < at ? "w-2.5 bg-ink/20" : "w-2.5 border border-gold/60"
        )}
      />
    ))}
  </div>
);

const ActiveTrailPanel: React.FC<{ game: GameState; setGame: SetGame; onGo: (tab: JumpTarget, sub?: string) => void }> = ({ game, setGame, onGo }) => {
  const a = getTrails(game).active!;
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
      <StepDots at={a.at} total={a.steps.length} />
      <blockquote className="rounded-lg border border-gold/40 bg-gold/5 px-3 py-3 text-center font-heading text-[15px] italic leading-relaxed text-ink">
        {stepRiddle(step)}
      </blockquote>
      {comp ? (
        <div className="flex items-start gap-2.5">
          <Portrait c={comp} round className="h-10 w-10" />
          <div className="min-w-0 flex-1 text-[12.5px] leading-snug">
            {hint === null ? (
              <button type="button" onClick={() => setHint(a.at)} className="pressable rounded-md border border-[color:var(--hairline)] px-2.5 py-1.5 font-semibold text-ink-2">
                Ask {comp.name.split(" ").slice(-1)[0]}
              </button>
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
          <div className="mb-1 text-[11.5px] font-semibold text-jade">Searching here…</div>
          <ProgressBar size="sm" tone="gold" value={Math.min(1, (a.searchMs ?? 0) / TRAIL_TUNING.searchMs)} label="Searching" />
        </div>
      )}
      {step.kind === "item" ? (
        <Button variant="gold" block disabled={have < step.n} onClick={() => setGame((g) => handOver(g) ?? g)}>
          Hand over · {Math.min(have, step.n)}/{step.n}
        </Button>
      ) : !met || step.kind === "skill" ? (
        hint !== null && (
          <Button variant="ghost" block onClick={go}>
            {step.kind === "skill" ? SKILL_PLACE[step.skill].cta : step.kind === "hunt" ? "To the hunting grounds" : "To the Spirit Vein"}
          </Button>
        )
      ) : null}
      <button type="button" onClick={() => setGame(abandonTrail)} className="block w-full text-center text-[11.5px] text-ink-3 underline underline-offset-2">
        Put the slip aside
      </button>
    </div>
  );
};

/** A held slip: choose who reads it with you, then break the seal. */
const SlipPicker: React.FC<{ game: GameState; tier: TrailTier; onOpen: (companionId?: string) => void }> = ({ game, tier, onOpen }) => {
  const comps = game.companions.filter((c) => c.recruited).sort((a, b) => b.affection - a.affection);
  return (
    <div className="space-y-2">
      <div className="text-[11px] font-bold uppercase tracking-[0.08em] text-gold">Read it with</div>
      <div className="grid grid-cols-4 gap-2">
        {comps.map((c) => (
          <button key={c.id} type="button" onClick={() => onOpen(c.id)} className="pressable flex min-w-0 flex-col items-center gap-1">
            <Portrait c={c} round className="h-12 w-12" />
            <span className="w-full truncate text-center text-[10.5px] font-semibold text-ink-2">{c.name.split(" ").slice(-1)[0]}</span>
          </button>
        ))}
      </div>
      <button type="button" onClick={() => onOpen(undefined)} className="text-[11.5px] font-semibold text-ink-3 underline underline-offset-2">
        Read it alone
      </button>
      <span className="sr-only">{TRAIL_TIER[tier].name}</span>
    </div>
  );
};

const TrailsSheet: React.FC<{ game: GameState; setGame: SetGame; open: boolean; onClose: () => void; onJump: (tab: JumpTarget, sub?: string) => void }> = ({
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
  const lines = trailLines(a?.companionId);
  const done = TRAIL_TIERS.filter((k) => (t.done?.[k] ?? 0) > 0);
  return (
    <Sheet
      open={open}
      onClose={() => {
        setPicking(null);
        onClose();
      }}
      title={a ? TRAIL_TIER[a.tier].name : "Treasure Trails"}
      subtitle={a ? (lines ? personalize(lines.open) : "An old hand’s riddles, one at a time") : "Sealed slips turn up while you hunt, gather and craft"}
      leading={<Seal glyph={a ? TRAIL_TIER[a.tier].glyph : "謎"} tone="gold" size={34} />}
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
        {!a && held.length === 0 && <p className="text-[12.5px] leading-snug text-ink-2">No slip in hand. One turns up about once an hour of hunting, gathering or crafting; the further afield, the finer the slip.</p>}
        {!a && held.length > 0 && (
          <div className="space-y-2">
            {held.map((k) => (
              <div key={k} className={cx("rounded-lg border px-2.5 py-2", opening === k ? "border-gold/70 bg-gold/5" : "border-[color:var(--hairline)]")}>
                <button type="button" onClick={() => setPicking(opening === k ? null : k)} className="pressable flex w-full items-center gap-2.5 text-left">
                  <Seal glyph={TRAIL_TIER[k].glyph} tone="gold" size={32} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] font-bold text-ink">{TRAIL_TIER[k].name}</span>
                    <span className="block text-[11px] text-ink-3">{TRAIL_TIER[k].steps} riddles</span>
                  </span>
                  <span className="text-[12px] font-semibold text-gold">Break the seal</span>
                </button>
                {opening === k && (
                  <div className="mt-2.5 border-t border-[color:var(--hairline)] pt-2.5">
                    <SlipPicker
                      game={game}
                      tier={k}
                      onOpen={(cid) => {
                        setPicking(null);
                        setGame((g) => openSlip(g, k, cid, canHunt(g)) ?? g);
                      }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {a && held.length > 0 && <p className="text-[11.5px] text-ink-3">Also in hand: {held.map((k) => TRAIL_TIER[k].name).join(", ")}</p>}
        {done.length > 0 && <p className="text-[11.5px] text-ink-3">Followed to the end: {done.map((k) => `${TRAIL_TIER[k].name} ×${t.done?.[k]}`).join(" · ")}</p>}
      </div>
    </Sheet>
  );
};

/** The new-slip card (small, centred), waiting its turn behind any other window. */
const SlipCard: React.FC<{ game: GameState; setGame: SetGame; hold?: boolean; onRead: () => void }> = ({ game, setGame, hold, onRead }) => {
  const found = getTrails(game).found;
  const pending = found && !found.seen ? found : null;
  const [shown, setShown] = useState<TrailTier | null>(null);
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (!pending || shown || hold) return;
    if (document.querySelector('[role="dialog"]')) {
      const t = window.setTimeout(() => setTick((n) => n + 1), 1500);
      return () => window.clearTimeout(t);
    }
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
      subtitle="Sealed, and addressed to nobody"
      leading={<Seal glyph={def?.glyph ?? "謎"} tone="gold" size={40} stamp="moment" />}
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
            Read it
          </Button>
        </div>
      }
    >
      <p className="py-1 text-center text-[13px] italic leading-snug text-ink-2">
        Someone long ago left riddles for whoever found this. At the end of them, a casket. Read it with a companion, or alone.
      </p>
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
