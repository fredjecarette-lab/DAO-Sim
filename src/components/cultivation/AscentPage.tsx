import React, { useEffect, useRef } from "react";
import type { GameState } from "../../types/game";
import { REALMS } from "../../data/gameData";
import { CULTIVATION_TUNING as T } from "../../data/cultivation/tuning";
import { layerProgress } from "../../data/cultivation/layers";
import { REALM_STAGES, realmStage } from "../../data/cultivation/names";
import { ASCENT_REALMS, STAGE_GLYPHS } from "../../data/cultivation/ascent";
import { artFor } from "../../data/artRegistry";
import { DaoImg } from "../DaoImg";
import { FullScreenPage, Panel, Seal, cx } from "../ui";

/** Early 1-3 · Middle 4-6 · Late 7-8 · Peak 9: the nine layers of a realm as pips, filled to where you stand. */
const LAYER_GROUPS: { label: string; layers: number[] }[] = [
  { label: "Early", layers: [1, 2, 3] },
  { label: "Middle", layers: [4, 5, 6] },
  { label: "Late", layers: [7, 8] },
  { label: "Peak", layers: [9] },
];

const LayerPips: React.FC<{ layer: number; full: boolean }> = ({ layer, full }) => (
  <div className="flex items-start gap-2.5" aria-label={`Layer ${layer} of 9`}>
    {LAYER_GROUPS.map((g) => (
      <div key={g.label} className="flex flex-col items-center gap-1" style={{ flexGrow: g.layers.length }}>
        <div className="flex w-full justify-center gap-1">
          {g.layers.map((l) => (
            <span
              key={l}
              className={cx(
                "h-3 flex-1 rounded-full",
                l < layer || full ? "bg-jade" : l === layer ? "bg-gold shadow-[0_0_6px_var(--gold)]" : "bg-ink/12"
              )}
            />
          ))}
        </div>
        <span className={cx("text-[10.5px] font-semibold uppercase tracking-[0.12em]", g.layers.includes(layer) ? "text-gold" : "text-ink-3")}>
          {g.label}
        </span>
      </div>
    ))}
  </div>
);

/** A realm's seal on the thread: its painted emblem if any, else its glyph. */
const RealmSeal: React.FC<{ index: number; state: "done" | "here" | "ahead" }> = ({ index, state }) => {
  const r = ASCENT_REALMS[index];
  const art = artFor("ascent", r.id, true);
  return (
    // On paper, so the thread behind does not show through a faded seal.
    <span
      className={cx(
        "relative z-[1] grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-paper-2",
        state === "here" && "ascent-here ring-2 ring-gold",
        state === "done" && "ring-1 ring-jade/60",
        state === "ahead" && "ring-1 ring-ink/20"
      )}
    >
      <span className={cx("grid h-full w-full place-items-center", state === "ahead" && "opacity-55")}>
        {art ? (
          <DaoImg src={art} alt="" className={cx("h-full w-full object-cover", state === "ahead" && "grayscale")} />
        ) : (
          <Seal glyph={r.glyph} size={44} tone={state === "here" ? "gold" : state === "done" ? "jade" : "muted"} />
        )}
      </span>
    </span>
  );
};

/** The whole path at a glance: five great stages, eighteen realms, nine layers in each. Summit first; opens on you. */
export const AscentPage: React.FC<{ open: boolean; onClose: () => void; game: GameState }> = ({ open, onClose, game }) => {
  const here = useRef<HTMLLIElement>(null);
  const lp = layerProgress(game.realmIndex, game.qi);
  const stage = realmStage(game.realmIndex);
  const summit = artFor("ascent", "summit", "mid");
  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => here.current?.scrollIntoView({ block: "center" }), 380);
    return () => window.clearTimeout(t);
  }, [open]);

  return (
    <FullScreenPage open={open} onClose={onClose} title="The Ascent" subtitle={`${stage.name} Stage · ${REALMS[game.realmIndex].name}`}>
      <div className="mx-auto max-w-2xl space-y-4 px-4 pb-16 pt-4">
        {summit && <DaoImg src={summit} alt="The mountain of the path" className="block aspect-video w-full rounded-xl object-cover" />}

        <Panel>
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-gold">Nine layers</p>
          <p className="mt-0.5 font-heading text-[17px] font-bold leading-tight text-ink">
            {lp.peakFull ? "Peak · Qi full" : `${lp.stage} · Layer ${lp.layer}`}
          </p>
          <div className="mt-3">
            <LayerPips layer={lp.layer} full={lp.peakFull} />
          </div>
          <p className="mt-3 text-[11.5px] leading-snug text-ink-3">
            Each layer +{Math.round(T.layerQiPerLayer * 100)}% Qi · +{(T.layerPowerPerLayer * 100).toFixed(1).replace(/\.0$/, "")}% Power · Peak full → breakthrough
          </p>
        </Panel>

        <ol className="relative">
          {/* The thread up the mountain, behind the seals. */}
          <span aria-hidden="true" className="absolute bottom-6 left-[21px] top-6 w-[2px] bg-gold/35" />
          {[...REALM_STAGES].reverse().map((s) => {
            const si = REALM_STAGES.indexOf(s);
            const realms = Array.from({ length: s.to - s.from + 1 }, (_, i) => s.to - i);
            const reached = game.realmIndex >= s.from;
            return (
              <li key={s.name} className="relative">
                <div className={cx("relative mb-2 mt-5 flex items-center gap-3 overflow-hidden rounded-lg py-2 pl-14 pr-3", si === stage.index ? "bg-gold/10" : "bg-ink/[0.035]")}>
                  <span aria-hidden="true" className={cx("pointer-events-none absolute -right-1 -top-3 font-heading text-[64px] leading-none", reached ? "text-gold/15" : "text-ink/[0.06]")}>
                    {STAGE_GLYPHS[si]}
                  </span>
                  <div className="relative min-w-0">
                    <p className={cx("text-[12px] font-bold uppercase tracking-[0.2em]", reached ? "text-gold" : "text-ink-3")}>{s.name} Stage</p>
                    <p className="text-[12px] leading-snug text-ink-3">{s.blurb}</p>
                  </div>
                </div>
                <ol className="space-y-1">
                  {realms.map((ri) => {
                    const st = ri < game.realmIndex ? "done" : ri === game.realmIndex ? "here" : "ahead";
                    const r = REALMS[ri];
                    return (
                      <li key={ri} ref={st === "here" ? here : undefined} className={cx("flex gap-3 rounded-lg py-2 pr-2", st === "here" && "bg-gold/[0.07]")}>
                        <RealmSeal index={ri} state={st} />
                        <div className="min-w-0 flex-1 pt-0.5">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className={cx("font-heading text-[15px] font-bold leading-tight", st === "ahead" ? "text-ink-2" : "text-ink")}>{r.name}</p>
                            {st === "here" ? (
                              <span className="shrink-0 text-[11px] font-bold text-gold">You</span>
                            ) : st === "done" ? (
                              <span className="shrink-0 text-[12px] font-bold text-jade" aria-label="Passed">
                                ✓
                              </span>
                            ) : null}
                          </div>
                          <p className="text-[11.5px] font-semibold text-ink-3">{r.titlePrefix}</p>
                          <p className={cx("mt-1 text-[12.5px] leading-snug", st === "ahead" ? "text-ink-3" : "text-ink-2")}>{ASCENT_REALMS[ri].lore}</p>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </li>
            );
          })}
        </ol>
      </div>
    </FullScreenPage>
  );
};
