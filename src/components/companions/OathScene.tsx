// A realm sovereign's oath stage played as pages over its painting (data/domains/oath), and, after the third, the
// Sworn ceremony: full screen, her painting, the oath seal stamped, her new title and vow, her realm joining your
// banner and her keepsake (owner, Dec 2026: winning a realm maiden should feel like a major, earned milestone).
import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import "../world/campaign.css";
import type { Companion } from "../../types/game";
import type { OathPage } from "../../data/domains/oath/types";
import type { SceneKeepsake } from "../../data/companionIllustrations";
import { personalize } from "../../game/playerName";
import { usePref, withoutStatNumbers } from "../../game/prefs";
import { emitGearCelebration } from "../skills/craftLoot";
import { Button, InkIcon, ItemIcon, Seal, useSceneLayer } from "../ui";
import { WeddingFrame, WeddingProse } from "./WeddingPages";

export interface OathSceneData {
  companion: Companion;
  /** 0-2: which court stage. */
  stepIndex: number;
  /** "Tea Beneath the Broken Pavilion". */
  stageTitle: string;
  pages: OathPage[];
  /** The stage's painting (tale/<id>_court<n>), else her realm's. */
  art?: string;
  /** "+1 Dao Insight · +8 Affection" under the last page. */
  statLine: string;
  /** The third stage: her vow, then the ceremony. */
  sworn?: {
    title: string;
    line: string;
    realmName: string;
    /** Her Sworn painting (sworn/<id>, 9:16 full screen), when painted. */
    art?: string;
    /** Her realm's painting (the ceremony's backdrop when the stage has none). */
    realmArt?: string;
    keepsake?: SceneKeepsake | null;
    onToCourt: () => void;
  };
}

const STAGE_GLYPH = ["盟", "願", "誓"];

export const OathScene: React.FC<{ scene: OathSceneData; onClose: () => void }> = ({ scene, onClose }) => {
  const [i, setI] = useState(0);
  const [ceremony, setCeremony] = useState(false);
  // Stat numbers only when "Show choice effects" is on (Settings), as in every scene.
  const showNumbers = usePref("showChoiceEffects");
  const statLine = (showNumbers ? scene.statLine : withoutStatNumbers(scene.statLine)) ?? "";
  useEffect(() => {
    setI(0);
    setCeremony(false);
  }, [scene]);
  const pages = scene.pages;
  const page = pages[Math.min(i, pages.length - 1)];
  if (ceremony && scene.sworn) return <SwornCeremony scene={{ ...scene, statLine }} onClose={onClose} />;
  if (!page) return null;
  const last = i >= pages.length - 1;
  const doneLabel = scene.sworn ? "She swears" : "Until tomorrow";
  return (
    <WeddingFrame
      c={scene.companion}
      stage="proposal"
      art={scene.art}
      glyph={STAGE_GLYPH[scene.stepIndex] ?? "誓"}
      title={page.title}
      onClose={onClose}
      footer={
        <Button
          variant="gold"
          fx={last ? "shimmer" : undefined}
          block
          onClick={() => (!last ? setI(i + 1) : scene.sworn ? setCeremony(true) : onClose())}
        >
          {last ? doneLabel : pages[i + 1].title}
        </Button>
      }
    >
      {i === 0 && (
        <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.12em] text-vermilion">
          Court {["I", "II", "III"][scene.stepIndex]} · {scene.stageTitle}
        </p>
      )}
      <WeddingProse key={i} text={personalize(page.text)} />
      {last && !scene.sworn && statLine && <p className="mt-3 text-[12px] font-semibold text-jade">{statLine}</p>}
      <p className="mt-3 text-center text-[11px] tabular-nums text-ink-3">
        {i + 1} / {pages.length}
      </p>
    </WeddingFrame>
  );
};

/** Sworn: full screen over everything, like the conquest's fall. */
const SwornCeremony: React.FC<{ scene: OathSceneData; onClose: () => void }> = ({ scene, onClose }) => {
  const s = scene.sworn!;
  const c = scene.companion;
  const art = s.art ?? scene.art ?? s.realmArt ?? c.portraitUrl;
  // Her keepsake gets its grade's moment once the seal has landed.
  useEffect(() => {
    const k = s.keepsake;
    if (!k) return;
    const t = window.setTimeout(() => emitGearCelebration(k), 2600);
    return () => window.clearTimeout(t);
  }, [s.keepsake]);
  // The one scene entrance and exit; the page beneath rests while the ceremony covers it (ui/useSceneLayer).
  const { sceneClass, leave: closeScene } = useSceneLayer(onClose);
  // Escape and Android's back button close it, like the ✕ (back did nothing here).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeScene();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeScene]);
  return createPortal(
    <div role="dialog" aria-modal="true" aria-label={`${c.name} sworn to you`} className={`${sceneClass} fixed inset-0 z-[60] overflow-y-auto bg-[#120e0b]`}>
      {art && <img src={art} alt="" decoding="async" className="cq-art fixed inset-0 h-full w-full object-cover" />}
      <div className="fixed inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/25" aria-hidden="true" />
      <button
        type="button"
        onClick={closeScene}
        aria-label="Close"
        className="fixed right-3 top-[calc(env(safe-area-inset-top)+12px)] z-[2] grid h-11 w-11 place-items-center rounded-full bg-black/40 text-white"
      >
        <InkIcon name="close" size={18} />
      </button>
      <div className="relative flex min-h-full flex-col items-center justify-center px-6 py-16 text-center">
        <span className="relative grid place-items-center">
          <span aria-hidden="true" className="cq-ray absolute h-56 w-56 rounded-full" style={{ background: "radial-gradient(circle, rgba(232,185,84,0.55), transparent 65%)" }} />
          <span className="cq-seal relative">
            <Seal glyph="誓" tone="vermilion" size={92} stamp />
          </span>
        </span>
        <div className="cq-rise mt-6 text-[12px] font-bold uppercase tracking-[0.24em] text-[#e8b954]" style={{ animationDelay: "1.1s" }}>
          Sworn to you
        </div>
        <h2 className="cq-rise mt-1 font-heading text-[28px] font-extrabold leading-tight text-white" style={{ animationDelay: "1.3s" }}>
          {c.name}
        </h2>
        <p className="cq-rise mt-1 font-heading text-[15px] text-white/85" style={{ animationDelay: "1.5s" }}>
          {personalize(s.title)}
        </p>
        <p className="cq-rise mt-4 max-w-[22rem] font-heading text-[14.5px] italic leading-relaxed text-[#e8b954]" style={{ animationDelay: "1.9s" }}>
          {personalize(s.line)}
        </p>
        <div className="cq-rise mt-6 flex items-center gap-2 rounded-full bg-black/40 px-3 py-1.5" style={{ animationDelay: "2.3s" }}>
          <Seal glyph="印" tone="jade" size={22} />
          <span className="text-[12.5px] font-semibold text-white/90">{s.realmName} · under your banner</span>
        </div>
        {s.keepsake && (
          <div className="cq-rise mt-4 flex w-full max-w-[20rem] items-center gap-3 rounded-xl border border-[#e8b954]/50 bg-black/45 p-3 text-left" style={{ animationDelay: "2.6s" }}>
            <ItemIcon kind="gear" itemKey={s.keepsake.slot} artKey={s.keepsake.recipeId} rarity={s.keepsake.rarity} size={48} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-[#e8b954]">Keepsake</p>
              <p className="font-heading text-[14.5px] leading-snug text-white">{s.keepsake.name}</p>
              <p className="mt-0.5 text-[11.5px] font-semibold text-[#9fd9bd]">{s.keepsake.note}</p>
            </div>
          </div>
        )}
        <p className="cq-rise mt-4 text-[12px] font-semibold text-white/75" style={{ animationDelay: "2.8s" }}>
          {scene.statLine}
        </p>
        <div className="cq-rise mt-6 w-full max-w-[18rem] space-y-2" style={{ animationDelay: "3s" }}>
          <Button
            variant="gold"
            block
            fx="shimmer"
            onClick={() => {
              onClose();
              s.onToCourt();
            }}
          >
            To her court
          </Button>
        </div>
      </div>
    </div>,
    document.body
  );
};
