// Meeting someone at the Mountain Gate: one large pop-up with her portrait, how you meet, and the
// gate steps (talk, stipend or covenant, the oath) done right there, ending with the invitation in.
// Playtest (Nov 2026): the gate questline opened the companion page and its Quests tab; a first
// meeting deserves to show off the illustration and read like a scene.

import React from "react";
import type { Companion, CropKey } from "../../types/game";
import { CROPS } from "../../data/gameData";
import { getCompanionRecruitSteps } from "../../data/companionsRoster";
import { lacquerOf } from "./lacquer";
import { Button, InkIcon } from "../ui";
import { ParchmentDialog } from "../cultivate/ParchmentDialog";
import { DaoImg } from "../DaoImg";
import { ReqChip, type ReqItem } from "./shared";

interface GateMeetingModalProps {
  companion: Companion | null;
  arrivalScene?: string;
  playerName: string;
  stepIndex: number;
  realmStatus: Record<string, "allied" | "dominated" | "destroyed">;
  /** A step may read differently after a main-story choice. */
  storyFlags?: readonly string[];
  stones: number;
  herbs: Record<CropKey, number>;
  playerPower: number;
  qiPillCount: number;
  onAdvance: (companionId: string) => void;
  onClose: () => void;
}

/** *actions* in italics, the rest as speech. */
const Prose: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*[^*]+\*)/g).map((seg, i) =>
      seg.length > 2 && seg.startsWith("*") && seg.endsWith("*") ? (
        <em key={i} className="text-ink-3">
          {seg.slice(1, -1)}
        </em>
      ) : (
        <React.Fragment key={i}>{seg}</React.Fragment>
      )
    )}
  </>
);

export const GateMeetingModal: React.FC<GateMeetingModalProps> = (p) => {
  // Keep the last companion while the dialog animates out.
  const lastRef = React.useRef<Companion | null>(p.companion);
  if (p.companion) lastRef.current = p.companion;
  const c = p.companion ?? lastRef.current;
  if (!c) return null;

  const steps = getCompanionRecruitSteps(c, p.realmStatus, p.storyFlags);
  const idx = Math.min(p.stepIndex, Math.max(0, steps.length - 1));
  const step = steps[idx];
  const last = idx + 1 >= steps.length;
  const reqs: { label: string; met: boolean; item?: ReqItem }[] = [];
  if (step?.reqStones) reqs.push({ label: `${step.reqStones} Stones`, met: p.stones >= step.reqStones });
  if (step?.reqPower) reqs.push({ label: `${step.reqPower} Power`, met: p.playerPower >= step.reqPower });
  if (step?.reqPills) reqs.push({ label: `${step.reqPills} Qi Pill`, met: p.qiPillCount >= step.reqPills, item: { kind: "pill", key: "qiPill" } });
  (Object.entries(step?.reqHerbs ?? {}) as [CropKey, number][]).forEach(([k, amt]) =>
    reqs.push({ label: `${amt} ${CROPS[k].name}`, met: (p.herbs[k] ?? 0) >= amt, item: { kind: "crop", key: k } })
  );
  const canAdvance = Boolean(step) && reqs.every((r) => r.met);
  const pronoun = c.gender === "male" ? "him" : "her";

  return (
    <ParchmentDialog
      open={Boolean(p.companion)}
      onClose={p.onClose}
      placement="center"
      width="lg"
      z={60}
      fullscreen
      bare
      title={`${c.name} at the Mountain Gate`}
      hero={
        <div className="relative h-[54dvh] min-h-[300px] w-full overflow-hidden bg-[#17181d]">
          <DaoImg src={c.portraitUrl} alt={c.name} className="h-full w-full object-cover object-top" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#14151a]/90 via-transparent to-[#14151a]/45" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 px-4 pb-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-gold-2">Visitor</p>
            <h2 className="font-heading text-[24px] leading-tight text-[#fbfaf6]">{c.name}</h2>
            <p className="text-[12.5px] text-[#e7e2d6]">{c.title}</p>
          </div>
          <button
            type="button"
            onClick={p.onClose}
            aria-label="Close"
            className="pressable absolute right-2.5 top-[calc(var(--hero-top,0px)+10px)] grid h-11 w-11 place-items-center rounded-full round-lacquer"
            style={lacquerOf(c.id)}
          >
            <InkIcon name="close" size={18} />
          </button>
        </div>
      }
      footer={
        <div className="space-y-2">
          {reqs.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {reqs.map((r) => (
                <ReqChip key={r.label} {...r} />
              ))}
            </div>
          )}
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="md" onClick={p.onClose}>
              Later
            </Button>
            <Button
              variant="primary"
              size="md"
              className="flex-1"
              fx={canAdvance ? "shimmer" : undefined}
              disabled={!canAdvance}
              onClick={() => p.onAdvance(c.id)}
            >
              {!canAdvance ? "Not yet" : last ? `Invite ${pronoun} into the sect` : "Continue"}
            </Button>
          </div>
        </div>
      }
    >
      <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-vermilion">
        {step ? step.title.replace(/^\d+\.\s*/, "") : "At the gate"} · {idx + 1}/{steps.length}
      </p>
      {idx === 0 && p.arrivalScene && (
        <p className="mt-2 whitespace-pre-wrap text-[13.5px] leading-relaxed text-ink-2">
          <Prose text={p.arrivalScene} />
        </p>
      )}
      {step && (
        <div className="mt-3 space-y-2.5">
          <p className="text-[13px] leading-relaxed text-ink-2">{step.desc}</p>
          <div className="ml-6 rounded-lg rounded-tr-sm border border-jade/30 bg-[#e6f0e6] px-3 py-2 text-[13.5px] leading-relaxed text-[#123d2d]">
            <span className="block font-heading text-[12px] font-bold text-jade">{p.playerName}</span>
            <Prose text={step.dialogueLine} />
          </div>
          <div className="mr-6 rounded-lg rounded-tl-sm border border-[color:var(--thread)] bg-paper-4 px-3 py-2 text-[13.5px] leading-relaxed text-ink">
            <span className="block font-heading text-[12px] font-bold text-gold">{c.name}</span>
            <Prose text={step.replyLine} />
          </div>
        </div>
      )}
    </ParchmentDialog>
  );
};
