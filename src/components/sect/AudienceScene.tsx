// The Throne's story moments (game/throne.ts), full screen with ✕ (WeddingFrame, like the ventures' scenes):
// the Seal scene, when a companion takes an office's seal; and the audience: the case, the court's say (each holder
// backs a ruling, shown with its numbered seal), the Empress, the rulings (path seals like story choices), then the
// outcome with the holders' reactions and one fact line. Art is drop-in: throne/seal_rite, audience/<id>, the
// region's zones/<id>, throne/hall; petitioners/<figure> and seals/<office> cut-outs. Nothing breaks when missing.
import React, { useState } from "react";
import type { Companion, GameState } from "../../types/game";
import type { AudiencePetition, OfficeId } from "../../types/throne";
import { officeDef } from "../../data/throne/offices";
import { artFor } from "../../data/artRegistry";
import { ZONES } from "../../data/martial/zones";
import {
  courtVoices,
  empressSay,
  isFit,
  rulingAffordable,
  rulingFacts,
  rulingResult,
  rulingsShown,
  sealLine,
  type RulingResult,
} from "../../game/throne";
import { personalize } from "../../game/playerName";
import { ArtSeal, Button, Seal, cx } from "../ui";
import { DaoImg } from "../DaoImg";
import { Portrait } from "../companions/shared";
import { WeddingFrame, WeddingProse } from "../companions/WeddingPages";
import { sceneText } from "../ui/SceneText";
import { throneHallArt } from "./ThroneHall";

const NUM = ["一", "二", "三", "四", "五", "六"];
const PATH_SEAL = { right: { glyph: "仙", tone: "jade" }, demon: { glyph: "魔", tone: "vermilion" }, villain: { glyph: "衡", tone: "gold" } } as const;
const personal = (name: string) => name.split(" ").slice(-2).join(" ");
const Label: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <p className={cx("mb-2 text-[11px] font-bold uppercase tracking-[0.1em] text-gold", className)}>{children}</p>
);

/** A companion takes the seal: their line, the seal, what the office now gives. */
export const SealScene: React.FC<{ c: Companion; office: OfficeId; onClose: () => void }> = ({ c, office, onClose }) => {
  const d = officeDef(office);
  const rite = artFor("throne", "seal_rite");
  const fit = isFit(office, c.id);
  return (
    <WeddingFrame
      c={c}
      stage="proposal"
      art={rite ?? c.portraitUrl}
      wide={Boolean(rite)}
      glyph={d.seal}
      title={d.name}
      onClose={onClose}
      footer={
        <Button variant="gold" block onClick={onClose}>
          Continue
        </Button>
      }
    >
      <Label>{c.name}</Label>
      <WeddingProse text={personalize(sealLine(office, c.id))} />
      <div className="anim-unroll mt-4 flex items-center gap-3 rounded-xl border border-gold/50 bg-gold/10 p-3">
        <ArtSeal category="seals" id={office} glyph={d.seal} tone="gold" size={44} stamp="moment" />
        <div className="min-w-0 flex-1">
          <p className="font-heading text-[15px] leading-snug text-ink">{d.name}</p>
          <p className="text-[12px] font-semibold text-jade">
            {d.perk}
            {fit ? "" : " · 60%"}
          </p>
        </div>
      </div>
    </WeddingFrame>
  );
};

/** The case's painting: its own, else its region's, else the hall. */
const caseArt = (p: AudiencePetition) =>
  artFor("audience", p.id) ?? (ZONES[p.region] ? artFor("zones", ZONES[p.region].id, "mid") : undefined) ?? throneHallArt();

/** One audience, from the case to the outcome. `onRule` applies the ruling; the scene keeps showing what came of it. */
export const AudienceScene: React.FC<{
  game: GameState;
  petition: AudiencePetition;
  onRule: (petitionId: string, ruling: number) => void;
  onClose: () => void;
}> = ({ game, petition: p, onRule, onClose }) => {
  const [done, setDone] = useState<{ i: number; res: RulingResult; facts: string[]; voices: ReturnType<typeof courtVoices> } | null>(null);
  const voices = done?.voices ?? courtVoices(game, p);
  const empress = empressSay(game, p);
  const shown = rulingsShown(game, p);
  /** A ruling's number as shown (hidden ones skipped). */
  const numberOf = (i: number) => shown.findIndex((x) => x.i === i);
  const figure = artFor("petitioners", p.petitioner.figure, "mid");
  const region = ZONES[p.region]?.name;
  const pick = (i: number) => {
    const res = rulingResult(game, p, i);
    setDone({ i, res, facts: rulingFacts(game, p, res), voices });
    onRule(p.id, i);
  };
  const chosen = done ? p.rulings[done.i] : null;
  return (
    <WeddingFrame
      stage="proposal"
      art={caseArt(p)}
      wide
      glyph="朝"
      title={p.title}
      onClose={onClose}
      footer={
        done ? (
          <Button variant="gold" block onClick={onClose}>
            Continue
          </Button>
        ) : undefined
      }
    >
      <Label>{region ? `Audience · ${region}` : "Audience"}</Label>
      <div className="flex items-start gap-3">
        {figure && <DaoImg src={figure} alt="" className="h-28 w-20 shrink-0 object-contain object-bottom" />}
        <div className="min-w-0 flex-1">
          <p className="mb-1 text-[12.5px] font-semibold text-ink-2">{p.petitioner.name}</p>
          <WeddingProse text={personalize(p.text)} />
        </div>
      </div>

      {(voices.length > 0 || empress) && (
        <div className="mt-4">
          <Label className="text-ink-3">The court</Label>
          <ul className="space-y-3">
            {voices.map((v) => {
              const n = v.leans !== undefined ? numberOf(v.leans) : -1;
              return (
                <li key={v.office} className="flex items-start gap-2.5">
                  <Portrait c={v.c} round className="h-10 w-10" />
                  <div className="min-w-0 flex-1">
                    <p className="flex items-center gap-1.5 text-[12px] font-semibold text-ink-2">
                      <span className="truncate">{personal(v.c.name)}</span>
                      <span className="shrink-0 text-ink-3">· {officeDef(v.office).name}</span>
                      {n >= 0 && <Seal glyph={NUM[n]} tone="gold" size={18} label={`Backs ruling ${n + 1}`} className="ml-auto shrink-0" />}
                    </p>
                    <p className="text-[13.5px] leading-relaxed text-ink">
                      <WeddingInline text={personalize(v.line)} />
                    </p>
                  </div>
                </li>
              );
            })}
            {empress && (
              <li className="flex items-start gap-2.5">
                <Portrait c={empress.c} round className="h-10 w-10 ring-2 ring-gold" />
                <div className="min-w-0 flex-1">
                  <p className="text-[12px] font-semibold text-ink-2">
                    {personal(empress.c.name)} <span className="text-ink-3">· Empress</span>
                  </p>
                  <p className="text-[13.5px] leading-relaxed text-ink">
                    <WeddingInline text={personalize(empress.line)} />
                  </p>
                </div>
              </li>
            )}
          </ul>
        </div>
      )}

      {done && chosen ? (
        <div className="anim-unroll mt-4 border-l-2 border-gold/60 pl-3">
          <p className="mb-1.5 text-[12.5px] font-semibold text-ink-2">{chosen.label}</p>
          <WeddingProse text={personalize(chosen.outcome)} />
          {done.voices.some((v) => v.leans !== undefined && p.reactions?.[v.office]) && (
            <ul className="mt-3 space-y-2">
              {done.voices.map((v) => {
                const pair = p.reactions?.[v.office];
                if (!pair || v.leans === undefined) return null;
                const pleased = v.leans === done.i;
                return (
                  <li key={v.office} className="flex items-start gap-2">
                    <Portrait c={v.c} round className={cx("h-7 w-7", pleased ? "ring-2 ring-jade" : "ring-2 ring-vermilion/70")} />
                    <p className="min-w-0 flex-1 text-[13px] leading-relaxed text-ink-2">
                      <WeddingInline text={personalize(pleased ? pair[0] : pair[1])} />
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
          {done.facts.length > 0 && <p className="mt-3 text-[12px] font-semibold text-jade">{done.facts.join(" · ")}</p>}
        </div>
      ) : (
        <div className="mt-4 space-y-2">
          <Label className="text-vermilion">Your ruling</Label>
          {shown.map(({ r, i }, n) => {
            const seal = r.path ? PATH_SEAL[r.path] : null;
            const backers = voices.filter((v) => v.leans === i);
            const afford = rulingAffordable(game, r);
            return (
              <button
                key={i}
                type="button"
                data-ruling={i}
                disabled={!afford}
                onClick={() => pick(i)}
                className={cx(
                  "pressable flex min-h-[52px] w-full items-center gap-2.5 rounded-lg border border-gold/50 bg-paper-4 px-3 py-2 text-left hover:border-vermilion",
                  !afford && "opacity-55"
                )}
              >
                <Seal glyph={NUM[n]} tone="gold" size={22} />
                <span className="min-w-0 flex-1">
                  <span className="block text-[13.5px] font-semibold leading-snug text-ink">{r.label}</span>
                  {((r.stones ?? 0) < 0 || r.req?.office) && (
                    <span className="block text-[11.5px] text-ink-3">
                      {[(r.stones ?? 0) < 0 ? `${Math.abs(r.stones ?? 0).toLocaleString()}◆` : "", r.req?.office ? `${officeDef(r.req.office).name}'s find` : ""]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  )}
                </span>
                {backers.length > 0 && (
                  <span className="flex shrink-0 -space-x-1.5">
                    {backers.map((v) => (
                      <Portrait key={v.office} c={v.c} round className="h-6 w-6 shadow-[0_0_0_1.5px_var(--paper-4)]" />
                    ))}
                  </span>
                )}
                {seal && <Seal glyph={seal.glyph} tone={seal.tone} size={24} />}
              </button>
            );
          })}
        </div>
      )}
    </WeddingFrame>
  );
};

/** One paragraph of scene text inline (*actions* in italics). */
const WeddingInline: React.FC<{ text: string }> = ({ text }) => <>{sceneText(text, "text-ink-3")}</>;
