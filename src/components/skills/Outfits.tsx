// Skilling outfits (data/skills/outfits.ts): the garb panel on a craft's record (four pieces, found or still out
// there, the experience they add) and the small centred card when a piece turns up while you work. Painted cut-outs
// come from src/art/gemini/outfits/<skill>_<piece>.webp; until Gemini paints them a seal of the piece stands in.
import React, { useEffect, useRef, useState } from "react";
import type { GameState, IdleSkillId } from "../../types/game";
import { artFor } from "../../data/artRegistry";
import { SKILL_DEFS } from "../../data/skills/skillDefs";
import {
  OUTFIT_BY_SKILL,
  OUTFIT_PIECES,
  OUTFIT_PIECE_LABEL,
  OUTFIT_PIECE_XP,
  OUTFIT_SET_XP,
  type OutfitPiece,
  outfitArtId,
  outfitOwned,
  outfitXpBonus,
} from "../../data/skills/outfits";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { Panel, ScrollHeader, Seal, Sheet, cx } from "../ui";
import { SkillSeal } from "./skillUi";
import { MasteryPanel } from "./MilestonesList";

const PIECE_GLYPH: Record<OutfitPiece, string> = { head: "冠", body: "衣", sash: "帶", feet: "履" };

/** One piece: its painting when there is one, else its seal; dim and dashed while not yet found. */
export const OutfitPieceArt: React.FC<{ skill: IdleSkillId; piece: OutfitPiece; owned: boolean; size?: number; className?: string }> = ({
  skill,
  piece,
  owned,
  size = 56,
  className,
}) => {
  const art = artFor("outfits", outfitArtId(skill, piece), size <= 64);
  return (
    <span
      className={cx(
        "outfit-piece relative grid place-items-center overflow-hidden rounded-lg",
        owned ? "outfit-piece-owned border border-gold/50" : "border-[1.5px] border-dashed border-ink-2/30",
        className
      )}
      style={{ width: size, height: size }}
    >
      {art ? (
        <img src={art} alt="" className={cx("h-full w-full object-contain p-1", !owned && "opacity-25 grayscale")} draggable={false} />
      ) : (
        <Seal glyph={PIECE_GLYPH[piece]} tone={owned ? "gold" : "muted"} size={Math.round(size * 0.6)} />
      )}
      {!owned && <span className="absolute bottom-0.5 right-1 text-[11px] font-bold text-ink-3">?</span>}
    </span>
  );
};

/** The garb panel on a craft's record. */
const OutfitPanelInner: React.FC<{ game: GameState; skill: IdleSkillId }> = ({ game, skill }) => {
  const def = OUTFIT_BY_SKILL.get(skill);
  if (!def) return null;
  const owned = outfitOwned(game, skill);
  const bonus = outfitXpBonus(game, skill);
  return (
    <Panel animate>
      <ScrollHeader title={def.name} meta={`${owned.length}/${OUTFIT_PIECES.length}`} />
      <div className="grid grid-cols-4 gap-2">
        {OUTFIT_PIECES.map((p) => {
          const has = owned.includes(p);
          return (
            <div key={p} className="flex min-w-0 flex-col items-center text-center">
              <OutfitPieceArt skill={skill} piece={p} owned={has} size={60} />
              <span className={cx("mt-1 w-full truncate text-[11px] font-semibold", has ? "text-ink" : "text-ink-3")}>
                {has ? def.pieces[p] : OUTFIT_PIECE_LABEL[p]}
              </span>
            </div>
          );
        })}
      </div>
      <p className={cx("mt-2.5 text-[11.5px] leading-snug text-ink-3", bonus <= 0 && "sleek-hide")}>
        {bonus > 0 && (
          <b className="font-semibold text-jade">+{Math.round(bonus * 100)}% {SKILL_DEFS[skill].name} XP now. </b>
        )}
        <span className="sleek-hide">
          Found while you work · +{Math.round(OUTFIT_PIECE_XP * 100)}% XP each · +{Math.round(OUTFIT_SET_XP * 100)}% for all four.{" "}
          <i>{def.flavour}</i>
        </span>
      </p>
    </Panel>
  );
};

/** Watches for a newly found piece (GameState.lifeSkills.outfitFinds). */
export function useOutfitFind(game: GameState): [{ skill: IdleSkillId; piece: OutfitPiece } | null, () => void] {
  const finds = game.lifeSkills?.outfitFinds ?? [];
  const seen = useRef(finds[0]?.at ?? 0);
  const [card, setCard] = useState<{ skill: IdleSkillId; piece: OutfitPiece } | null>(null);
  useEffect(() => {
    const top = finds[0];
    if (!top || top.at <= seen.current) return;
    seen.current = top.at;
    setCard({ skill: top.skill as IdleSkillId, piece: top.piece as OutfitPiece });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finds[0]?.at]);
  return [card, () => setCard(null)];
}

/** The small centred card for a found piece: it unfurls out of a gold glow. */
export const OutfitFindCard: React.FC<{ game: GameState; find: { skill: IdleSkillId; piece: OutfitPiece } | null; onClose: () => void }> = ({
  game,
  find,
  onClose,
}) => {
  const def = find ? OUTFIT_BY_SKILL.get(find.skill) : undefined;
  const owned = find ? outfitOwned(game, find.skill).length : 0;
  return (
    <ParchmentDialog
      open={Boolean(find && def)}
      onClose={onClose}
      placement="center"
      width="md"
      closeLabel="Close"
      title={find && def ? def.pieces[find.piece] : ""}
      subtitle={def ? `A piece of the ${def.name}` : undefined}
      leading={<Seal glyph="衣" tone="gold" size={40} stamp="moment" />}
    >
      {find && def && (
        <div className="space-y-2.5 py-1 text-center">
          <div className="outfit-reveal mx-auto w-fit">
            <OutfitPieceArt skill={find.skill} piece={find.piece} owned size={104} />
          </div>
          <p className="text-[13px] font-semibold text-jade">
            +{Math.round(OUTFIT_PIECE_XP * 100)}% {SKILL_DEFS[find.skill].name} XP · {owned}/{OUTFIT_PIECES.length} of the garb
            {owned >= OUTFIT_PIECES.length ? ` · +${Math.round(OUTFIT_SET_XP * 100)}% for the set` : ""}
          </p>
          <p className="text-[12.5px] italic leading-snug text-ink-2">{def.flavour}</p>
        </div>
      )}
    </ParchmentDialog>
  );
};

/**
 * The garb in its craft's hall (owner: “should the garb be visible in the sect house for that craft?”): four small
 * pieces beside the hall's skill bar; a tap opens a pull-down sheet with the garb and the craft's mastery perks.
 */
export const GarbButton: React.FC<{ game: GameState; skill: IdleSkillId }> = ({ game, skill }) => {
  const [open, setOpen] = useState(false);
  const def = OUTFIT_BY_SKILL.get(skill);
  if (!def) return null;
  const owned = outfitOwned(game, skill);
  // Until the first piece of any garb is found, four "?" beside every hall's skill bar said nothing to a new player.
  if (!Object.values(game.lifeSkills.outfits ?? {}).some((ps) => (ps?.length ?? 0) > 0)) return null;
  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="garb-button pressable flex shrink-0 flex-col items-center gap-0.5 rounded-md px-1 py-0.5"
        aria-label={`${def.name}: ${owned.length} of ${OUTFIT_PIECES.length} pieces`}
      >
        <span className="grid grid-cols-2 gap-0.5">
          {OUTFIT_PIECES.map((p) => (
            <OutfitPieceArt key={p} skill={skill} piece={p} owned={owned.includes(p)} size={19} className="rounded-[4px]" />
          ))}
        </span>
        <span className="text-[9.5px] font-bold uppercase tracking-[0.06em] text-ink-3">
          Garb {owned.length}/{OUTFIT_PIECES.length}
        </span>
      </button>
      <Sheet open={open} onClose={() => setOpen(false)} title={def.name} subtitle={SKILL_DEFS[skill].name} leading={<SkillSeal skill={skill} size={34} />}>
        <div className="space-y-4">
          <OutfitPanel game={game} skill={skill} />
          <MasteryPanel game={game} skill={skill} />
        </div>
      </Sheet>
    </>
  );
};

/** The garb panel renders again only when the craft's pieces change (not with every tick). */
export const OutfitPanel = React.memo(
  OutfitPanelInner,
  (a, b) => a.skill === b.skill && a.game.lifeSkills.outfits?.[a.skill] === b.game.lifeSkills.outfits?.[b.skill]
);
