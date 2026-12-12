// Court patronage's story moments (game/patronage.ts): a funded tier's scene, the trouble and your answer, the
// grand opening with its keepsake; and the small card that says trouble has come. Scenes are full screen with ✕
// (WeddingFrame, like her tale and dream); the notice is a small centred card. Paintings are drop-in art:
// ventures/<companion id> (the venture itself) and ventures/trouble_<type> (one per kind of trouble); until they
// exist, her portrait stands in.
import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import type { TroubleChoice } from "../../types/patronage";
import {
  PATRONAGE_RULES,
  troubleExtraText,
  grandOpening,
  tierScene,
  troubleAnswer,
  troubleOptionReady,
  ventureFor,
  ventureStory,
} from "../../game/patronage";
import { artFor } from "../../data/artRegistry";
import { combatLevel } from "../../game/martialEngine";
import { ventureDuelLevel } from "../../game/ventureDuel";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Prose } from "../journal/FateLedger";
import { Button, Seal, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { WeddingFrame } from "./WeddingPages";
import { troubleNeedsOwnPainting, ventureArtFilter, ventureArtPosition } from "../../data/patronage/ventureArtFocus";

/** The venture's painting: "mid" inside a page, the original full screen, `true` for a small row picture. */
export const ventureArt = (id: string, size: boolean | "mid" = false) => artFor("ventures", id, size);
/**
 * Which painting the trouble scene shows: its own (ventures/trouble_<companion id>) if painted; else the shared one
 * of its kind, unless that one doesn't fit this story (TROUBLE_OWN_PAINTING), where her venture's painting stands in.
 */
const troubleArtId = (id: string): string | undefined => {
  if (artFor("ventures", `trouble_${id}`)) return `trouble_${id}`;
  const type = ventureStory(id)?.trouble.type;
  if (type && !troubleNeedsOwnPainting(id) && artFor("ventures", `trouble_${type}`)) return `trouble_${type}`;
  return ventureArt(id) ? id : undefined;
};
export const troubleArt = (id: string) => {
  const art = troubleArtId(id);
  return art ? artFor("ventures", art) : undefined;
};
/** The venture painting's crop and tint: a sketch until funded, colour with each round. */
export const ventureArtStyle = (id: string, tiersFunded: number, y?: string): React.CSSProperties => ({
  objectPosition: ventureArtPosition(id, y),
  filter: ventureArtFilter(tiersFunded),
});

const KIND_GLYPH: Record<TroubleChoice, string> = { pay: "◆", dread: "威", renown: "名", duel: "劍", trust: "信" };

/** A funded tier's scene (the third is the grand opening, ending in its celebration). */
export const TierScene: React.FC<{ c: Companion; game: GameState; tier: number; onClose: () => void }> = ({ c, game, tier, onClose }) => {
  const v = ventureFor(c.id);
  if (!v) return null;
  const t = v.tiers[tier];
  const grand = tier === 2;
  const paras = grand ? grandOpening(game, c.id) : [tierScene(game, c.id, tier)];
  return (
    <WeddingFrame
      c={c}
      stage="proposal"
      art={ventureArt(c.id) ?? c.portraitUrl}
      artStyle={ventureArt(c.id) ? ventureArtStyle(c.id, tier + 1) : undefined}
      wide={!!ventureArt(c.id)}
      glyph={grand ? "慶" : "業"}
      title={grand ? "Grand opening" : t.title}
      onClose={onClose}
      footer={
        <Button variant="gold" block onClick={onClose}>
          {grand ? "Raise a cup" : "Continue"}
        </Button>
      }
    >
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gold">{grand ? `${v.name} · ${t.title}` : v.name}</p>
      <div className="space-y-2.5">
        {paras.map((p, i) => (
          <Prose key={i} text={p} />
        ))}
      </div>
      {grand ? (
        <div className="anim-unroll mt-4 flex items-center gap-3 rounded-xl border border-gold/50 bg-gold/10 p-3">
          <Seal glyph="慶" tone="gold" size={40} stamp="moment" />
          <div className="min-w-0 flex-1">
            <p className="font-heading text-[15px] leading-snug text-ink">{v.special.name}</p>
            <p className="text-[11.5px] leading-snug text-ink-3">{v.special.text}</p>
            <p className="mt-1 text-[12px] font-semibold text-jade">
              {t.effectText} · {v.special.effectText}
            </p>
          </div>
        </div>
      ) : (
        <p className="mt-3 text-[12px] font-semibold text-jade">{t.effectText} · this life</p>
      )}
    </WeddingFrame>
  );
};

/** The trouble, full screen: what happened, then your answer (2–3 options), then how it played out. */
export const TroubleScene: React.FC<{
  c: Companion;
  game: GameState;
  onAnswer: (id: string, choice: TroubleChoice) => void;
  onClose: () => void;
}> = ({ c, game, onAnswer, onClose }) => {
  const story = ventureStory(c.id);
  const answered = troubleAnswer(game, c.id);
  const [picked, setPicked] = useState<TroubleChoice | null>(null);
  if (!story) return null;
  const tr = story.trouble;
  const shown = answered ?? (picked ? tr.options.find((o) => o.kind === picked) : undefined);
  const lv = combatLevel(game);
  const duelLv = ventureDuelLevel(game);
  const him = c.gender === "male";
  return (
    <WeddingFrame
      c={c}
      stage="proposal"
      art={troubleArt(c.id) ?? c.portraitUrl}
      artStyle={troubleArt(c.id) ? { objectPosition: ventureArtPosition(troubleArtId(c.id) ?? c.id) } : undefined}
      wide={!!troubleArt(c.id)}
      glyph="禍"
      title={tr.title}
      onClose={onClose}
      footer={
        shown ? (
          <Button variant="gold" block onClick={onClose}>
            Continue
          </Button>
        ) : undefined
      }
    >
      <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">Trouble · {ventureFor(c.id)?.name}</p>
      <Prose text={tr.scene} />
      {shown ? (
        <div className="anim-unroll mt-4 border-l-2 border-gold/60 pl-3">
          <Prose text={shown.outcome} />
          <p className="mt-2 text-[12px] font-semibold text-jade">
            {shown.memory} · {troubleExtraText(shown.kind, him)}
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          {tr.options.map((o) => {
            const ready = troubleOptionReady(game, o.kind, lv);
            const extra = troubleExtraText(o.kind, him);
            return (
              <button
                key={o.kind}
                type="button"
                disabled={!ready.ok}
                onClick={() => {
                  // Steel is fought out first (game/ventureDuel.ts): the answer is given only by winning.
                  if (o.kind !== "duel") setPicked(o.kind);
                  onAnswer(c.id, o.kind);
                }}
                className={cx(
                  "pressable flex w-full items-center gap-3 rounded-xl border border-[color:var(--hairline)] bg-paper-4 p-3 text-left",
                  !ready.ok && "opacity-55"
                )}
              >
                <Seal glyph={KIND_GLYPH[o.kind]} tone={o.kind === "dread" ? "vermilion" : o.kind === "trust" ? "jade" : "gold"} size={32} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-semibold leading-snug text-ink">{o.label}</span>
                  <span className="block text-[11.5px] text-ink-3">
                    {o.kind === "pay" && `${PATRONAGE_RULES.troublePay.toLocaleString()}◆ · `}
                    {o.kind === "duel" && `Duel · Lv ${duelLv} · `}
                    {ready.ok ? (o.kind === "duel" ? `${extra} · gear` : extra) : `Needs ${ready.need}`}
                  </span>
                </span>
              </button>
            );
          })}
        </div>
      )}
    </WeddingFrame>
  );
};

/** Small centred card: trouble has come to her venture. */
export const TroubleCard: React.FC<{ c: Companion | null; onFace: () => void; onLater: () => void }> = ({ c, onFace, onLater }) => {
  const story = c ? ventureStory(c.id) : undefined;
  const v = c ? ventureFor(c.id) : undefined;
  return (
    <ParchmentDialog
      open={Boolean(c && story && v)}
      onClose={onLater}
      placement="center"
      closeLabel="Later"
      title={story?.trouble.title ?? ""}
      subtitle={v?.name}
      leading={
        c ? (
          <span className="block h-11 w-11 overflow-hidden rounded-full ring-2 ring-vermilion/70">
            <DaoImg src={c.portraitUrl} alt="" className="h-full w-full object-cover object-top" />
          </span>
        ) : undefined
      }
      footer={
        <div className="grid grid-cols-2 gap-2">
          <Button variant="ghost" onClick={onLater}>
            Later
          </Button>
          <Button variant="primary" onClick={onFace}>
            Face it
          </Button>
        </div>
      }
    >
      {c && story && (
        <p className="py-1 text-[13px] leading-relaxed text-ink-2">
          {c.name}’s venture · <span className="font-semibold text-ink">{story.trouble.rival}</span>
        </p>
      )}
    </ParchmentDialog>
  );
};
