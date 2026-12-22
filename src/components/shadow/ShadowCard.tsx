// Under your shadow (game/shadow.ts): word of a threat to someone you protect, your level against the foe's, and your
// answer. Going yourself, a blow crosses the painting and the outcome comes in its place: the fight (won), the foe
// gone before you arrived (fled), beaten back (lost), or what happened without you (left).
import React, { useEffect, useRef, useState } from "react";
import type { GameState } from "../../types/game";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Button, Seal } from "../ui";
import { personalize } from "../../game/playerName";
import { sceneText } from "../ui/SceneText";
import { getShadow, oddsWord, shadowKind, shadowOdds, shadowText, SHADOW_TUNING, type ShadowRecord, type ShadowThreat } from "../../game/shadow";
import { ZONES } from "../../data/martial/zones";
import { artFor } from "../../data/artRegistry";
import { MomentHero } from "../companions/MomentHero";
import { haptic } from "../../utils/haptics";

const OUTCOME_TITLE: Record<ShadowRecord["outcome"], string> = {
  won: "Under your shadow",
  fled: "Fled at your name",
  lost: "Beaten back",
  left: "Without you",
};

const hoursLeft = (t: ShadowThreat, now: number) => Math.max(0, Math.ceil((t.until - now) / 3_600_000));

export const ShadowCard: React.FC<{
  game: GameState;
  /** The threat's card may show now (its turn). */
  open: boolean;
  onGo: () => void;
  onLeave: () => void;
  /** Later (the ✕): it waits on the Abode. */
  onLater: () => void;
  /** The outcome was read. */
  onDone: () => void;
}> = ({ game, open, onGo, onLeave, onLater, onDone }) => {
  const sh = getShadow(game);
  const t = sh.threat ?? null;
  const shown = sh.showing ? (sh.records ?? []).find((r) => r.at === sh.showing) : undefined;
  const [striking, setStriking] = useState(false);
  const timer = useRef(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (!t) setStriking(false);
  }, [t]);
  // Felt once each: a heartbeat when word of the threat comes, and the outcome when it is read.
  const felt = useRef("");
  const threatUp = Boolean(t && open && !shown);
  useEffect(() => {
    const key = shown ? `o${shown.at}` : threatUp && t ? `t${t.at}` : "";
    if (!key || felt.current === key) return;
    felt.current = key;
    if (!shown) haptic.heartbeat();
    else if (shown.outcome === "won") haptic.success();
    else if (shown.outcome === "fled") haptic.strike();
    else if (shown.outcome === "lost") haptic.fail();
  }, [shown, threatUp, t]);

  const subject = shown ?? t;
  const kind = subject ? shadowKind(subject.kind) : undefined;
  const ward = subject?.ward ? game.companions.find((c) => c.id === subject.ward) : undefined;
  const zone = subject ? ZONES[subject.zi] : undefined;
  const painting = zone ? artFor("zones", zone.id, "mid") : undefined;
  const figure = ward ? artFor("figures/companions", ward.id, "mid") : undefined;
  const fill = (s: string) => (subject ? personalize(shadowText(game, s, subject)) : "");
  const visible = Boolean(kind && (shown || (t && open)));

  if (!visible || !kind || !subject) {
    return <ParchmentDialog open={false} onClose={onLater} title="">{null}</ParchmentDialog>;
  }

  // ------------------------------------------------------------------ the outcome
  if (shown) {
    const good = shown.outcome === "won" || shown.outcome === "fled";
    const text = shown.outcome === "won" ? kind.won[shown.tale ?? 0] : shown.outcome === "fled" ? kind.fled : shown.outcome === "lost" ? kind.lost : kind.left;
    const renown = 3 + Math.floor(shown.foeLevel / 15);
    return (
      <ParchmentDialog
        open
        onClose={onDone}
        placement="center"
        width="md"
        closeLabel="Close"
        title={OUTCOME_TITLE[shown.outcome]}
        subtitle={`${kind.title} · ${zone?.name ?? ""}`}
        leading={<Seal glyph={good ? "護" : shown.outcome === "lost" ? "傷" : "寂"} tone={good ? "vermilion" : "muted"} size={36} stamp="moment" />}
        hero={<MomentHero painting={painting} figure={figure} motes={good ? "gold" : "ink"} rays={good} count={good ? 14 : 8} />}
        footer={
          <Button variant="gold" className="w-full" onClick={onDone}>
            {good ? "The world will talk" : "Close"}
          </Button>
        }
      >
        <div className="space-y-3 py-1">
          <p className="mh-quote whitespace-pre-wrap">{sceneText(fill(text))}</p>
          <div className="mh-chip-row flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
            {good && (
              <>
                <span className="rounded-full bg-gold/15 px-2.5 py-1 text-ink-2">+{(shown.stones ?? 0).toLocaleString("en-GB")} stones</span>
                <span className="rounded-full bg-jade/12 px-2.5 py-1 text-jade">+{renown} Renown</span>
                <span className="rounded-full bg-vermilion/10 px-2.5 py-1 text-vermilion">+1 Dread</span>
                {ward && (
                  <span className="rounded-full bg-paper-3 px-2.5 py-1 text-ink-2">
                    {ward.gender === "male" ? `+${SHADOW_TUNING.wardBond} Brotherhood` : `+${SHADOW_TUNING.wardBond}♥`} · +{SHADOW_TUNING.wardBond} Trust
                  </span>
                )}
              </>
            )}
            {shown.outcome === "lost" && ward && <span className="rounded-full bg-paper-3 px-2.5 py-1 text-ink-2">+1 Trust · you came</span>}
            {shown.outcome === "left" && ward && (
              <span className="rounded-full bg-vermilion/10 px-2.5 py-1 text-vermilion">
                −{SHADOW_TUNING.leftBond}
                {ward.gender === "male" ? " Brotherhood" : "♥"}
              </span>
            )}
          </div>
        </div>
      </ParchmentDialog>
    );
  }

  // ------------------------------------------------------------------ the threat
  const threat = t!;
  const odds = shadowOdds(game, threat.foeLevel);
  const word = oddsWord(odds.chance, odds.flees);
  const pct = Math.round(odds.chance * 100);
  const tone = odds.flees || odds.chance >= 0.7 ? "bg-jade" : odds.chance >= 0.45 ? "bg-gold" : "bg-vermilion";
  const go = () => {
    if (striking) return;
    setStriking(true);
    haptic.slash();
    timer.current = window.setTimeout(onGo, 620);
  };
  return (
    <ParchmentDialog
      open
      onClose={onLater}
      placement="center"
      width="md"
      closeLabel="Later"
      title={kind.title}
      subtitle={`${zone?.name ?? ""} · ${hoursLeft(threat, Date.now())}h`}
      leading={<Seal glyph="護" tone="vermilion" size={36} stamp="moment" />}
      hero={
        <MomentHero painting={painting} figure={figure} motes="embers" count={10}>
          {striking && (
            <>
              <div className="mh-flash" aria-hidden="true" />
              <div className="mh-strike" aria-hidden="true" />
            </>
          )}
        </MomentHero>
      }
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" disabled={striking} onClick={onLeave}>
            Let it be
          </Button>
          <Button variant="gold" fx="shimmer" disabled={striking} onClick={go}>
            {odds.flees ? "Send your seal" : "Go yourself"}
          </Button>
        </div>
      }
    >
      <div className="space-y-3 py-1">
        <p className="mh-quote whitespace-pre-wrap">{sceneText(fill(kind.setup))}</p>
        <div className="mh-chip-row space-y-1.5">
          <div className="flex items-baseline justify-between gap-3 text-[12px]">
            <span className="shrink-0 whitespace-nowrap font-bold text-ink">You · Lv.{odds.level}</span>
            <span className="flex min-w-0 items-baseline justify-end gap-1 text-ink-3">
              <span className="truncate">{threat.foe}</span>
              <span className="shrink-0 whitespace-nowrap font-bold text-vermilion">Lv.{threat.foeLevel}</span>
            </span>
          </div>
          <div className="odds-bar">
            <div className={`odds-fill ${tone}`} style={{ width: `${odds.flees ? 100 : pct}%` }} />
          </div>
          <p className="text-[11.5px] font-semibold text-ink-2">
            {word}
            {!odds.flees && ` · ${pct}%`}
          </p>
        </div>
      </div>
    </ParchmentDialog>
  );
};

/** On the Abode while a threat waits for you. */
export const ShadowSlip: React.FC<{ game: GameState; onOpen: () => void }> = ({ game, onOpen }) => {
  const t = getShadow(game).threat;
  const kind = t ? shadowKind(t.kind) : undefined;
  if (!t || !kind) return null;
  const odds = shadowOdds(game, t.foeLevel);
  return (
    <button
      type="button"
      onClick={onOpen}
      className="pressable anim-unroll flex min-h-[56px] w-full items-center gap-2.5 rounded-[2px_8px_8px_2px] border-l-4 border-vermilion bg-paper-4 px-3 py-2 text-left shadow-[0_1px_3px_rgba(20,20,30,0.15)]"
    >
      <Seal glyph="護" tone="vermilion" size={32} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13.5px] font-bold text-ink">{kind.title}</span>
        <span className="block truncate text-[11.5px] text-ink-3">
          {ZONES[t.zi]?.name} · Lv.{t.foeLevel} · {oddsWord(odds.chance, odds.flees)} · {hoursLeft(t, Date.now())}h
        </span>
      </span>
      <span className="shrink-0 pl-1 text-[13px] font-bold cta-link text-vermilion">Go ›</span>
    </button>
  );
};
